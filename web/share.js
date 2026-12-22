// Paylasim karti: plani 1080x1350'lik bir gorsele cizer. Her sey tarayicida
// olur, sunucuya gorsel gitmez. app.js'teki t(), track() ve lastPreset'i
// kullanir; oradan sonra yuklenir.
const shareModal = document.getElementById("share-modal");
const shareCanvas = document.getElementById("share-canvas");
const shareSend = document.getElementById("share-send");
const shareSave = document.getElementById("share-save");
const shareLink = document.getElementById("share-link");

const SHARE_MAX_ROWS = 5;
const SHARE_PRESET_NAMES = { "imdb-top-250": "IMDb Top 250", "letterboxd-top-500": "Letterboxd Top 500" };

function shareUrl() {
  return `${location.origin}${currentLang === "en" ? "/en" : "/"}?ref=share`;
}

function loadShareImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function shareData(plan) {
  const ownedUsed = plan.owned_platforms.filter((p) => plan.platform_movies[p]?.length).length;
  const rows = plan.monthly_plan.map((step, i) => ({
    order: String(i + 1).padStart(2, "0"),
    name: step.platform,
    count: step.movies.length,
  }));
  if (plan.already_available.length) {
    rows.unshift({ order: "✓", name: t("shareOwned"), count: plan.already_available.length, owned: true });
  }
  return {
    rows,
    films: rows.reduce((sum, row) => sum + row.count, 0),
    services: plan.monthly_plan.length + ownedUsed,
  };
}

// Metni genislige sigana kadar kucultur
function fitText(ctx, text, font, size, maxWidth) {
  do {
    ctx.font = font(size);
    size -= 2;
  } while (ctx.measureText(text).width > maxWidth && size > 16);
}

function drawTicket(ctx, row, x, y, w, h) {
  const notch = 14;
  const mid = y + h / 2;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.clip();
  // centikler: bilet sekli, iki yandan yarim daire eksik
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.moveTo(x + notch, mid);
  ctx.arc(x, mid, notch, 0, Math.PI * 2, true);
  ctx.moveTo(x + w + notch, mid);
  ctx.arc(x + w, mid, notch, 0, Math.PI * 2, true);
  ctx.clip("evenodd");
  ctx.fillStyle = "#22231d";
  ctx.fillRect(x, y, w, h);
  const gold = ctx.createLinearGradient(x, y, x + 24, y + h);
  const stops = row.owned ? ["#4f8f81", "#a5d8cb", "#5f9f91"] : ["#a87938", "#f4d695", "#b98c47"];
  stops.forEach((color, i) => gold.addColorStop(i / 2, color));
  ctx.fillStyle = gold;
  ctx.fillRect(x, y, 24, h);
  ctx.strokeStyle = "rgba(241, 233, 216, 0.22)";
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 7]);
  ctx.beginPath();
  ctx.moveTo(x + 142, y + 16);
  ctx.lineTo(x + 142, y + h - 16);
  ctx.stroke();
  ctx.restore();

  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = row.owned ? "#79b7a8" : "#dab56d";
  ctx.font = '600 42px "Fira Sans", sans-serif';
  ctx.fillText(row.order, x + 84, mid + 2);
  ctx.textAlign = "right";
  ctx.fillStyle = "#cfc6b3";
  ctx.font = '400 30px "Fira Sans", sans-serif';
  const count = t("movieCountLabel", row.count);
  ctx.fillText(count, x + w - 40, mid + 2);
  const nameWidth = w - 172 - 70 - ctx.measureText(count).width;
  ctx.textAlign = "left";
  ctx.fillStyle = "#f1e9d8";
  fitText(ctx, row.name, (s) => `600 ${s}px "Source Serif 4", serif`, 40, nameWidth);
  ctx.fillText(row.name, x + 172, mid + 2);
}

async function drawShareCard(plan) {
  const { rows, films, services } = shareData(plan);
  const [burn, beam, mark, wordmark] = await Promise.all([
    ...["edge-burn", "beam-v2", "logo-mark", "wordmark"].map((n) => loadShareImage(`/assets/${n}.webp`)),
    document.fonts.load('italic 900 100px "Source Serif 4"', "ğışİ"),
    document.fonts.load('600 40px "Source Serif 4"', "ğışİ"),
    document.fonts.load('600 42px "Fira Sans"', "ğışİ"),
    document.fonts.load('400 30px "Fira Sans"', "ğışİ"),
    document.fonts.load('500 26px "IBM Plex Mono"', "ğışİ"),
  ]);
  const ctx = shareCanvas.getContext("2d");
  const W = shareCanvas.width;
  const H = shareCanvas.height;
  const left = 90;
  const width = W - left * 2;

  ctx.fillStyle = "#0d0e0c";
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(burn, 0, 0, W, H);
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.5;
  ctx.drawImage(beam, 420, 40, 620, 330);
  ctx.restore();

  const markH = 92;
  const markW = (mark.width / mark.height) * markH;
  ctx.drawImage(mark, left, 84, markW, markH);
  const wordW = 380;
  const wordH = (wordmark.height / wordmark.width) * wordW;
  ctx.drawImage(wordmark, left + markW + 20, 84 + (markH - wordH) / 2, wordW, wordH);

  // Liste adi ve ulke
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = "#dab56d";
  const list = SHARE_PRESET_NAMES[lastPreset] || t("shareListLabel");
  const label = `${list} · ${countryDisplayName(countrySelect.value).toLocaleUpperCase(currentLang)}`;
  ctx.font = '500 26px "IBM Plex Mono", monospace';
  ctx.fillText(label, left, 262);

  t("shareHeadline", films, services).forEach((line, i) => {
    ctx.fillStyle = i === 1 ? "#e8be70" : "#f1e9d8";
    fitText(ctx, line, (s) => `italic 900 ${s}px "Source Serif 4", serif`, 104, width);
    ctx.fillText(line, left - 4, 372 + i * 102);
  });

  const shown = rows.slice(0, SHARE_MAX_ROWS);
  const rowH = 92;
  shown.forEach((row, i) => drawTicket(ctx, row, left, 634 + i * (rowH + 12), width, rowH));
  const hiddenRows = rows.length - shown.length;
  if (hiddenRows > 0) {
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillStyle = "#cfc6b3";
    ctx.font = '400 28px "Fira Sans", sans-serif';
    ctx.fillText(t("shareMore", hiddenRows), left, 634 + shown.length * (rowH + 12) + 30);
  }

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#f1e9d8";
  ctx.textAlign = "left";
  ctx.font = '400 32px "Fira Sans", sans-serif';
  ctx.fillText(t("shareQuestion"), left, H - 78);
  ctx.textAlign = "right";
  ctx.fillStyle = "#dab56d";
  ctx.font = '600 32px "Fira Sans", sans-serif';
  ctx.fillText("watchplan.onrender.com", W - left, H - 78);

  shareCanvas.setAttribute("aria-label", t("shareHeadline", films, services).join(" "));
}

function shareFile() {
  return new Promise((resolve) =>
    shareCanvas.toBlob((blob) => resolve(new File([blob], "watchplan.png", { type: "image/png" })), "image/png")
  );
}

let shareReady = null; // paylasim penceresi tiklamadan hemen sonra acilmali, dosya onceden hazir dursun

async function openShareModal(plan) {
  shareReady = null;
  shareLink.textContent = t("shareLink");
  shareSend.classList.add("hidden");
  shareSave.disabled = true;
  shareCanvas.getContext("2d").clearRect(0, 0, shareCanvas.width, shareCanvas.height);
  shareModal.classList.remove("hidden");
  track("share_open");
  await drawShareCard(plan);
  shareReady = await shareFile();
  shareSave.disabled = false;
  shareSend.classList.toggle("hidden", !navigator.canShare?.({ files: [shareReady] }));
}

function closeShareModal() {
  shareModal.classList.add("hidden");
}

document.getElementById("share-close").addEventListener("click", closeShareModal);
shareModal.addEventListener("click", (e) => {
  if (e.target === shareModal) closeShareModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeShareModal();
});

shareSend.addEventListener("click", async () => {
  if (!shareReady) return;
  try {
    await navigator.share({ files: [shareReady], text: shareUrl() });
    track("share_send");
  } catch {
    // kullanici paylasim penceresini kapatti
  }
});

shareSave.addEventListener("click", () => {
  if (!shareReady) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(shareReady);
  a.download = shareReady.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  track("share_save");
});

shareLink.addEventListener("click", async () => {
  await navigator.clipboard.writeText(shareUrl());
  shareLink.textContent = t("shareLinkDone");
  setTimeout(() => (shareLink.textContent = t("shareLink")), 2000);
  track("share_link");
});
