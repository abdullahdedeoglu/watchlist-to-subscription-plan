"""Cerezsiz ziyaret sayaci.

Kisi bazli hicbir sey saklanmaz: her gun icin yalnizca toplam sayilar
(Redis hash) ve gunluk tekil ziyaretci tahmini (HyperLogLog) tutulur.
Tekil sayim, IP + tarayici bilgisinin gune ozel anahtarla ozetinden yapilir;
ozetin kendisi de saklanmaz, HyperLogLog'dan geri cikarilamaz.

Yerelde (Upstash yokken) sayilar sadece bellekte durur.
"""

import hashlib
import hmac
import json
import re
import threading
import urllib.request
import uuid
from datetime import datetime, timedelta, timezone

import storage

TZ = timezone(timedelta(hours=3))  # gun sinirlari Turkiye saatine gore
KEEP_SECONDS = 400 * 24 * 3600
EVENTS = {"view", "upload", "preset", "share_open", "share_save", "share_send", "share_link"}
BOT_RE = re.compile(r"bot|crawl|spider|slurp|preview|headless|monitor|facebookexternalhit|curl|python", re.I)
SOURCE_RE = re.compile(r"[^a-z0-9.\-_]")

_SECRET = (storage.UPSTASH_TOKEN or uuid.uuid4().hex).encode()
_LOCK = threading.Lock()
_LOCAL_COUNTS: dict[str, dict[str, int]] = {}
_LOCAL_VISITORS: dict[str, set] = {}


def is_bot(user_agent: str) -> bool:
    return not user_agent or bool(BOT_RE.search(user_agent))


def _day(offset: int = 0) -> str:
    return (datetime.now(TZ) - timedelta(days=offset)).strftime("%Y-%m-%d")


def _pipeline(commands: list[list]) -> list:
    req = urllib.request.Request(
        f"{storage.UPSTASH_URL}/pipeline",
        data=json.dumps(commands).encode("utf-8"),
        method="POST",
        headers={"Authorization": f"Bearer {storage.UPSTASH_TOKEN}", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        return [item.get("result") for item in json.loads(resp.read().decode("utf-8"))]


def record(event: str, source: str, lang: str, country: str, ip: str, user_agent: str) -> None:
    """lang ve country'nin gecerli degerler oldugunu cagiran taraf garanti eder."""
    day = _day()
    fields = [f"event:{event}"]
    visitor = None
    if event == "view":
        clean = SOURCE_RE.sub("", source.lower().removeprefix("www."))[:40] or "dogrudan"
        fields += [f"source:{clean}", f"lang:{lang}", f"country:{country}"]
        visitor = hmac.new(_SECRET, f"{day}|{ip}|{user_agent}".encode(), hashlib.sha256).hexdigest()[:24]

    if not storage.IS_PRODUCTION:
        with _LOCK:
            counts = _LOCAL_COUNTS.setdefault(day, {})
            for field in fields:
                counts[field] = counts.get(field, 0) + 1
            if visitor:
                _LOCAL_VISITORS.setdefault(day, set()).add(visitor)
        return

    commands = [["HINCRBY", f"stats:{day}", field, 1] for field in fields]
    commands.append(["EXPIRE", f"stats:{day}", KEEP_SECONDS])
    if visitor:
        commands.append(["PFADD", f"stats:uv:{day}", visitor])
        commands.append(["EXPIRE", f"stats:uv:{day}", KEEP_SECONDS])
    _pipeline(commands)


def report(days: int = 30) -> list[dict]:
    """En yeniden eskiye, gun gun: {day, visitors, counts}."""
    keys = [_day(i) for i in range(days)]
    if not storage.IS_PRODUCTION:
        with _LOCK:
            return [
                {"day": d, "visitors": len(_LOCAL_VISITORS.get(d, ())), "counts": dict(_LOCAL_COUNTS.get(d, {}))}
                for d in keys
            ]
    results = _pipeline([["HGETALL", f"stats:{d}"] for d in keys] + [["PFCOUNT", f"stats:uv:{d}"] for d in keys])
    out = []
    for i, d in enumerate(keys):
        flat = results[i] or []
        counts = {flat[j]: int(flat[j + 1]) for j in range(0, len(flat), 2)}
        out.append({"day": d, "visitors": int(results[days + i] or 0), "counts": counts})
    return out
