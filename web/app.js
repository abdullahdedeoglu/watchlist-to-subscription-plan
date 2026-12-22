const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("file-input");
const langSelect = document.getElementById("lang-select");
const countrySelect = document.getElementById("country-select");
const progressPanel = document.getElementById("progress");
const progressFill = document.getElementById("progress-bar-fill");
const progressDetail = document.getElementById("progress-detail");
const progressPercent = document.getElementById("progress-percent");
const summaryEl = document.getElementById("summary");
const resultsEl = document.getElementById("results");
const controlSideEl = document.getElementById("control-side");
const controlMainEl = document.getElementById("control-main");
const footerEl = document.getElementById("footer-notes");
const rematchModal = document.getElementById("rematch-modal");
const rematchTitle = document.getElementById("rematch-title");
const rematchClose = document.getElementById("rematch-close");
const rematchBody = document.getElementById("rematch-body");
const rematchSearchInput = document.getElementById("rematch-search-input");
const rematchSearchBtn = document.getElementById("rematch-search-btn");
const randomModal = document.getElementById("random-modal");
const randomClose = document.getElementById("random-close");
const randomBody = document.getElementById("random-body");
const randomPoolPanelEl = document.getElementById("random-pool-panel");
const randomPoolChipsEl = document.getElementById("random-pool-chips");
const clearWatchlistBtn = document.getElementById("clear-watchlist-btn");
const addFilmModal = document.getElementById("add-film-modal");
const addFilmTitleEl = document.getElementById("add-film-title");
const addFilmClose = document.getElementById("add-film-close");
const addFilmBody = document.getElementById("add-film-body");
const addFilmSearchInput = document.getElementById("add-film-search-input");
const addFilmSearchBtn = document.getElementById("add-film-search-btn");
const movieSearchInput = document.getElementById("movie-search-input");
const movieSearchClear = document.getElementById("movie-search-clear");
const feedbackOpenBtn = document.getElementById("feedback-open");
const feedbackModal = document.getElementById("feedback-modal");
const feedbackClose = document.getElementById("feedback-close");
const feedbackMovieInput = document.getElementById("feedback-movie-input");
const feedbackMovieResults = document.getElementById("feedback-movie-results");
const feedbackMovieSelected = document.getElementById("feedback-movie-selected");
const feedbackMessage = document.getElementById("feedback-message");
const feedbackErrorEl = document.getElementById("feedback-error");
const feedbackSubmitBtn = document.getElementById("feedback-submit");
const feedbackSuccessEl = document.getElementById("feedback-success");

const OWNED_STORAGE_KEY = "watchlist-owned-platforms";
const WATCHED_STORAGE_KEY = "watchlist-watched";
const COUNTRY_STORAGE_KEY = "watchlist-country";
const RANDOM_POOL_STORAGE_KEY = "watchlist-random-pool";
const LANG_STORAGE_KEY = "watchlist-lang";
const LANG_MANUAL_STORAGE_KEY = "watchlist-lang-manual";

// --- Cok dilli metinler ---
// Yeni bir dil eklerken: asagidaki her anahtara o dilde bir deger ekle,
// lang-select'e <option> ekle, detectLang'a da o dili tanit.
const I18N = {
  tr: {
    pageTitle: "WatchPlan – Letterboxd Watchlist'ine Göre Abonelik Sırası",
    brandName: "WatchPlan",
    feedbackLink: "Geri Bildirim",
    feedbackModalTitle: "Geri Bildirim",
    feedbackMovieLabel: "Hangi film hakkında? (opsiyonel)",
    feedbackMoviePlaceholder: "Listende ara...",
    feedbackMessageLabel: "Mesajın",
    feedbackMessagePlaceholder: "Ne olduğunu anlat...",
    feedbackSubmitBtn: "Gönder",
    feedbackSubmitBtnWorking: "Gönderiliyor...",
    feedbackThanks: "Site veya film hatalarında geri dönütleriniz için teşekkürler! 🙏",
    feedbackEmptyError: "Bir mesaj yazmalısın.",
    feedbackSendError: "Gönderilemedi, lütfen biraz sonra tekrar dene.",
    subtitle: "Letterboxd watchlist CSV'ni sürükle, hangi sırada hangi platforma abone olman gerektiğini gör.",
    howtoSummary: "Nasıl Kullanılır?",
    howtoStep1: "Letterboxd'da <strong>Profil → Watchlist → Export watchlist</strong> yoluna git, bir <code>.csv</code> dosyası doğrudan iner.",
    howtoStep2: "1. adımı video olarak izle (56 sn)",
    howtoVideoPlayLabel: "Videoyu oynat",
    howtoStep3: "O CSV dosyasını aşağıdaki alana sürükle-bırak (ya da tıkla ve seç).",
    howtoStep4: "Üst taraftaki ülkenin doğru olduğuna bak, değilse değiştir.",
    howtoStep5: "Arama bitince hangi sırayla hangi platforma abone olacağını görürsün.",
    howtoStep6: "Poster'in sağ üstündeki <strong class=\"ic-ok\">&check;</strong> izledim işaretler, sol üstteki <strong class=\"ic-warn\">&#9888;</strong> eşleşmeyi kontrol etmeni önerir.",
    devModeLabel: "Geliştirici Modu",
    devClearBtn: "Cache'i Temizle",
    devClearBtnWorking: "Temizleniyor...",
    devClearConfirm: "JustWatch eşleştirme cache'i tamamen silinsin mi? Bir sonraki aramada tüm filmler sıfırdan aranacak.",
    countryLabel: "Ülke",
    langLabel: "Dil",
    dropzoneText: "CSV Dosyasını Buraya Sürükle",
    dropzoneSub: "Ya da tıkla ve seç",
    presetImdb: "IMDb Top 250 Yükle",
    presetLetterboxd: "Letterboxd Top 500 Yükle",
    presetLoading: "Yükleniyor...",
    presetConfirm: (count) =>
      `Bu, JustWatch'ta ${count} film için tek seferlik büyük bir arama başlatacak. Zaten denediysen art arda tekrar tetiklemekten kaçın - JustWatch'un API'sini geçici olarak bloklayabilir. Devam edilsin mi?`,
    clearWatchlistBtn: "Listeyi Kaldır",
    clearWatchlistBtnWorking: "Kaldırılıyor...",
    progressTitle: "JustWatch'ta Aranıyor…",
    progressLoading: "Yükleniyor...",
    progressCacheCheck: "Cache kontrol ediliyor...",
    progressPhaseIndex: (done, total) => `JustWatch kataloğu taranıyor (${done}/${total})`,
    progressPhaseBatch: (done, total) => `Filmler ön aranıyor (${done}/${total})`,
    progressError: "Hata: ",
    fileTypeAlert: "Lütfen bir .csv dosyası seç.",
    randomPoolLabel: "Rastgele film önerisi hangi platformlar arasından seçilsin?\n(boş bırakırsan tüm watchlist)",
    randomPickBtn: "🎲 Rastgele Film Seç",
    randomTriggerTitle: "Rastgele Film Seç",
    shareTriggerTitle: "Planını Paylaş",
    shareModalTitle: 'Planını <span class="accent">Paylaş</span>',
    shareNote: "Görselde film adları yok, sadece platformlar ve sayılar var.",
    shareSend: "Paylaş",
    shareSave: "Görseli İndir",
    shareLink: "Linki Kopyala",
    shareLinkDone: "Kopyalandı",
    shareClose: "Kapat",
    shareListLabel: "Letterboxd Watchlist",
    shareHeadline: (films, services) => [`${films} filmi`, `${services} platformda`, "bitiriyorum."],
    shareOwned: "Zaten Bende Var",
    shareMore: (n) => `+${n} platform daha`,
    shareQuestion: "Seninki kaç platform?",
    randomEmptyPool: "Bu havuzda seçilebilecek film kalmadı - başka platform seç ya da izlenenleri geri al.",
    randomNoOffers: "Bu film hiçbir platformda abonelikle bulunamadı.",
    randomRerollBtn: "Başka Film",
    markWatchedBtn: "İzledim İşaretle",
    rematchTitlePrefix: "Eşleşmeyi Kontrol Et",
    rematchSubtitle: (m) => `${m.title} (${m.year}) için JustWatch sonuçları`,
    rematchSearching: "Aranıyor...",
    rematchNoResults: "Sonuç bulunamadı. Farklı bir isimle tekrar dene.",
    rematchSaving: "Kaydediliyor...",
    rematchSearchPlaceholder: "Farklı bir isimle JustWatch'ta ara...",
    rematchSearchBtn: "Ara",
    randomModalTitle: 'Rastgele <span class="accent">Film</span>',
    sidebarTitle: "Abonelik Sırası",
    ownedBadge: "Sahibim",
    ownedCheckTitle: "Bu platforma zaten sahipsen işaretle",
    statPlatformCount: "Platform",
    statNewMovies: "Yeni Abonelikle Film",
    statAlreadyOwned: "Zaten Sende Var",
    statWatched: "İzledin",
    statRentBuy: "Kirala/Satın Al ile İzlenebilir",
    statNowhere: "Hiçbir Yerde Yok",
    statNeedsReview: "Eşleşme Kontrolü Önerilir",
    statTotal: "Toplam Watchlist",
    catalogBadge: (name) => `${name} Kataloğu`,
    watchedToggleTitle: "İzledim İşaretle",
    reviewToggleTitle: "Eşleşme yanlış olabilir, kontrol et",
    justwatchMatchNote: (m) => `JustWatch: ${m.matched_title} (${m.matched_year ?? "?"})`,
    alsoOnPrefix: "Ayrıca:",
    alreadyAvailableTitle: (platforms, count) => `Zaten izleyebilirsin · ${platforms} (${count} film)`,
    orderLabel: (n) => `${n}. Sıra`,
    movieCountLabel: (n) => `${n} film`,
    rentBuyTitle: (n) => `Kirala/Satın Al ile İzleyebilirsin (${n})`,
    rentLabel: "Kirala",
    buyLabel: "Satın Al",
    nowhereTitle: (n) => `Hiçbir platformda abonelikle bulunamadı (${n})`,
    watchedListTitle: (n) => `İzlediğin Filmler (${n})`,
    undoBtn: "Geri Al",
    removedTitle: (n) => `Watchlist'ten Çıkmış (${n})`,
    errorsTitle: (n) => `Eşleştirilemeyen Filmler (${n})`,
    addFilmTriggerTitle: "Film Ekle",
    removeToggleTitle: "Listeden Kaldır",
    confirmCancel: "Vazgeç",
    removeFilmTitle: "Film Kaldırılsın Mı?",
    removeFilmOk: "Kaldır",
    presetConfirmTitle: "Büyük Arama Başlatılsın Mı?",
    presetConfirmOk: "Devam Et",
    removeFilmConfirm: "Bu film watchlist'ten kalıcı olarak kaldırılsın mı? (Letterboxd'daki gerçek watchlist'ini etkilemez, sadece bu araçtaki görünümü.)",
    movieSearchPlaceholder: "Listende ara...",
    searchNoResults: "Bu isimle eşleşen film bulunamadı.",
  },
  en: {
    pageTitle: "WatchPlan – Streaming Subscription Order for Your Letterboxd Watchlist",
    brandName: "WatchPlan",
    feedbackLink: "Feedback",
    feedbackModalTitle: "Feedback",
    feedbackMovieLabel: "Which movie is this about? (optional)",
    feedbackMoviePlaceholder: "Search your list...",
    feedbackMessageLabel: "Your message",
    feedbackMessagePlaceholder: "Tell us what happened...",
    feedbackSubmitBtn: "Send",
    feedbackSubmitBtnWorking: "Sending...",
    feedbackThanks: "Thanks for the feedback on site or movie issues! 🙏",
    feedbackEmptyError: "You need to write a message.",
    feedbackSendError: "Couldn't send, please try again in a bit.",
    subtitle: "Drag in your Letterboxd watchlist CSV and see which order to subscribe to which platform.",
    howtoSummary: "How Does This Work?",
    howtoStep1: "On Letterboxd, go to <strong>Profile → Watchlist → Export watchlist</strong>; a <code>.csv</code> file downloads directly.",
    howtoStep2: "Watch step 1 as a video (56s)",
    howtoVideoPlayLabel: "Play the video",
    howtoStep3: "Drag that CSV file onto the box below (or click and choose it).",
    howtoStep4: "Check that the country above is yours, or change it.",
    howtoStep5: "When the search finishes, you'll see which platform to subscribe to in which order.",
    howtoStep6: "The <strong class=\"ic-ok\">&check;</strong> on a poster's top-right marks it watched; the <strong class=\"ic-warn\">&#9888;</strong> on the top-left suggests checking the match.",
    devModeLabel: "Developer Mode",
    devClearBtn: "Clear Cache",
    devClearBtnWorking: "Clearing...",
    devClearConfirm: "Clear the entire JustWatch match cache? Every movie will be searched from scratch next time.",
    countryLabel: "Country",
    langLabel: "Language",
    dropzoneText: "Drag Your CSV File Here",
    dropzoneSub: "Or click to choose",
    presetImdb: "Load IMDb Top 250",
    presetLetterboxd: "Load Letterboxd Top 500",
    presetLoading: "Loading...",
    presetConfirm: (count) =>
      `This will run one big search for ${count} movies on JustWatch. If you've already tried it, avoid triggering it again back-to-back - it can get JustWatch's API to temporarily block you. Continue?`,
    clearWatchlistBtn: "Remove List",
    clearWatchlistBtnWorking: "Removing...",
    progressTitle: "Searching JustWatch…",
    progressLoading: "Loading...",
    progressCacheCheck: "Checking cache...",
    progressPhaseIndex: (done, total) => `Scanning JustWatch catalog (${done}/${total})`,
    progressPhaseBatch: (done, total) => `Pre-searching movies (${done}/${total})`,
    progressError: "Error: ",
    fileTypeAlert: "Please choose a .csv file.",
    randomPoolLabel: "Which platforms should random picks come from?\n(leave empty for the whole watchlist)",
    randomPickBtn: "🎲 Pick a Random Movie",
    randomTriggerTitle: "Pick a Random Movie",
    shareTriggerTitle: "Share Your Plan",
    shareModalTitle: 'Share Your <span class="accent">Plan</span>',
    shareNote: "No movie titles in the image, only services and counts.",
    shareSend: "Share",
    shareSave: "Download Image",
    shareLink: "Copy Link",
    shareLinkDone: "Copied",
    shareClose: "Close",
    shareListLabel: "Letterboxd Watchlist",
    shareHeadline: (films, services) => [
      `${films} ${films === 1 ? "movie" : "movies"}`,
      `on ${services} ${services === 1 ? "service" : "services"}`,
      "in this order.",
    ],
    shareOwned: "Already Have",
    shareMore: (n) => `+${n} more ${n === 1 ? "service" : "services"}`,
    shareQuestion: "How many does yours take?",
    randomEmptyPool: "No movies left in this pool - pick another platform or undo some watched movies.",
    randomNoOffers: "This movie isn't available with a subscription anywhere.",
    randomRerollBtn: "Another One",
    markWatchedBtn: "Mark as Watched",
    rematchTitlePrefix: "Check the Match",
    rematchSubtitle: (m) => `JustWatch results for ${m.title} (${m.year})`,
    rematchSearching: "Searching...",
    rematchNoResults: "No results found. Try a different search term.",
    rematchSaving: "Saving...",
    rematchSearchPlaceholder: "Search JustWatch with a different name...",
    rematchSearchBtn: "Search",
    randomModalTitle: 'Random <span class="accent">Movie</span>',
    sidebarTitle: "Subscription Order",
    ownedBadge: "Owned",
    ownedCheckTitle: "Check if you already have this platform",
    statPlatformCount: "Platforms",
    statNewMovies: "Movies With New Subs",
    statAlreadyOwned: "Already Have",
    statWatched: "Watched",
    statRentBuy: "Rent/Buy Available",
    statNowhere: "Unavailable Anywhere",
    statNeedsReview: "Matches to Review",
    statTotal: "Total Watchlist",
    catalogBadge: (name) => `${name} Catalog`,
    watchedToggleTitle: "Mark as Watched",
    reviewToggleTitle: "Match might be wrong, check it",
    justwatchMatchNote: (m) => `JustWatch: ${m.matched_title} (${m.matched_year ?? "?"})`,
    alsoOnPrefix: "Also on:",
    alreadyAvailableTitle: (platforms, count) => `You can already watch these · ${platforms} (${count} movies)`,
    orderLabel: (n) => `Step ${n}`,
    movieCountLabel: (n) => `${n} movies`,
    rentBuyTitle: (n) => `Available to Rent/Buy (${n})`,
    rentLabel: "Rent",
    buyLabel: "Buy",
    nowhereTitle: (n) => `Not available with a subscription anywhere (${n})`,
    watchedListTitle: (n) => `Movies You've Watched (${n})`,
    undoBtn: "Undo",
    removedTitle: (n) => `Removed From Your Watchlist (${n})`,
    errorsTitle: (n) => `Movies That Couldn't Be Matched (${n})`,
    addFilmTriggerTitle: "Add a Movie",
    removeToggleTitle: "Remove From List",
    confirmCancel: "Cancel",
    removeFilmTitle: "Remove This Movie?",
    removeFilmOk: "Remove",
    presetConfirmTitle: "Start a Big Search?",
    presetConfirmOk: "Continue",
    removeFilmConfirm: "Permanently remove this movie from your watchlist here? (Doesn't touch your actual Letterboxd watchlist, just this tool's view of it.)",
    movieSearchPlaceholder: "Search your list...",
    searchNoResults: "No movie matches that name.",
  },
};

// Acilis dili: elle secilen dil > /en adresi > tarayici dili. Arama motorlari
// icin sadece adres belirler; yoksa Ingilizce tarayiciyla gelen Googlebot
// Turkce ana sayfayi Ingilizce sanar.
function detectLang() {
  const pathIsEn = /^\/en\/?$/.test(location.pathname);
  if (/bot|crawl|spider/i.test(navigator.userAgent)) return pathIsEn ? "en" : "tr";
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  if (localStorage.getItem(LANG_MANUAL_STORAGE_KEY) === "1" && I18N[saved]) return saved;
  if (pathIsEn) return "en";
  return (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en";
}

// Adres cubugu dille ayni kalsin ki kopyalanan link dogru karti gostersin.
function syncUrlToLang() {
  const path = currentLang === "en" ? "/en" : "/";
  if (location.pathname !== path) history.replaceState(null, "", path + location.search + location.hash);
}

// Ilk ziyarette ulke tahmini: saat dilimi (tarayici dilinden daha guvenilir;
// Turkiye'de Ingilizce tarayici kullanan cok). Listede yoksa tarayici bolgesi.
const TIMEZONE_COUNTRY = {
  "Europe/Istanbul": "TR", "Asia/Istanbul": "TR", Turkey: "TR", "Europe/London": "GB", "Europe/Berlin": "DE",
  "Europe/Paris": "FR", "Europe/Madrid": "ES", "Atlantic/Canary": "ES", "Europe/Rome": "IT",
  "Europe/Amsterdam": "NL", "Europe/Lisbon": "PT", "Europe/Warsaw": "PL", "Europe/Stockholm": "SE",
  "Europe/Moscow": "RU", "Asia/Tokyo": "JP", "Asia/Seoul": "KR", "Asia/Kolkata": "IN", "Asia/Calcutta": "IN",
  "America/Sao_Paulo": "BR", "America/Fortaleza": "BR", "America/Bahia": "BR", "America/Recife": "BR",
  "America/Manaus": "BR", "America/Mexico_City": "MX", "America/Monterrey": "MX", "America/Tijuana": "MX",
  "America/Buenos_Aires": "AR", "America/Toronto": "CA", "America/Vancouver": "CA", "America/Edmonton": "CA",
  "America/Winnipeg": "CA", "America/Halifax": "CA", "America/Montreal": "CA", "America/New_York": "US",
  "America/Chicago": "US", "America/Denver": "US", "America/Phoenix": "US", "America/Los_Angeles": "US",
  "America/Detroit": "US", "America/Anchorage": "US", "Pacific/Honolulu": "US",
};

function detectCountry(codes, fallback) {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const guess =
    TIMEZONE_COUNTRY[zone] ||
    (zone.startsWith("Australia/") && "AU") ||
    (zone.startsWith("America/Argentina/") && "AR") ||
    (navigator.language || "").split("-")[1]?.toUpperCase();
  if (codes.includes(guess)) return guess;
  return currentLang === "tr" ? fallback : "US";
}

let currentLang = "tr";

// Cerezsiz sayac (bkz. stats.py): yalnizca olay adi, kaynak, dil ve ulke
// gider. /stats sayfasini acan tarayici (site sahibi) sayilmaz.
function track(event, source = "") {
  if (localStorage.getItem("watchplan-no-count") === "1") return;
  fetch("/api/hit", {
    method: "POST",
    keepalive: true,
    body: JSON.stringify({ event, source, lang: currentLang, country: countrySelect.value }),
  }).catch(() => {});
}

// Kaynak: linkteki ?ref= (ya da utm_source), yoksa gelinen site.
function visitSource() {
  const params = new URLSearchParams(location.search);
  const tag = params.get("ref") || params.get("utm_source");
  if (tag) return tag;
  try {
    const host = new URL(document.referrer).hostname;
    return host === location.hostname ? "" : host;
  } catch {
    return "";
  }
}

function t(key, ...args) {
  const entry = (I18N[currentLang] || I18N.en)[key];
  return typeof entry === "function" ? entry(...args) : entry;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of document.querySelectorAll("[data-i18n-html]")) {
    el.innerHTML = t(el.dataset.i18nHtml);
  }
  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  }
  for (const el of document.querySelectorAll("[data-i18n-aria-label]")) {
    el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel));
  }
}

// Nasil-kullanilir videosu: sayfa acilir acilmaz YouTube'dan hicbir sey
// cekmesin diye (gizlilik + performans) sadece bir kapak resmi/play butonu
// gosteriyoruz; tiklaninca gercek iframe DOM'a ekleniyor ve otomatik baslatiyor.
const howtoVideoFacade = document.getElementById("howto-video-facade");
howtoVideoFacade?.addEventListener("click", () => {
  const wrap = document.getElementById("howto-video");
  wrap.innerHTML =
    '<iframe src="https://www.youtube-nocookie.com/embed/iC9Uty4MaeU?autoplay=1" ' +
    'title="Letterboxd watchlist export" frameborder="0" ' +
    'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
    "allowfullscreen></iframe>";
});

function setLang(lang, manual) {
  currentLang = I18N[lang] ? lang : "en";
  if (langSelect) langSelect.value = currentLang;
  if (manual) {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    localStorage.setItem(LANG_MANUAL_STORAGE_KEY, "1");
  }
  syncUrlToLang();
  applyStaticTranslations();
  renderCountryOptions();
  if (lastRawPlan) applyAndRender();
}

langSelect?.addEventListener("change", () => setLang(langSelect.value, true));

function getRandomPoolPlatforms() {
  try {
    return JSON.parse(localStorage.getItem(RANDOM_POOL_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function setRandomPoolPlatforms(list) {
  localStorage.setItem(RANDOM_POOL_STORAGE_KEY, JSON.stringify(list));
}

function getOwnedPlatforms() {
  try {
    return JSON.parse(localStorage.getItem(OWNED_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function setOwnedPlatforms(list) {
  localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify(list));
}

function getWatched() {
  try {
    return JSON.parse(localStorage.getItem(WATCHED_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function setWatched(list) {
  localStorage.setItem(WATCHED_STORAGE_KEY, JSON.stringify(list));
}

function toggleWatched(uri) {
  const set = new Set(getWatched());
  if (set.has(uri)) set.delete(uri);
  else set.add(uri);
  setWatched(Array.from(set));
}

let COUNTRIES_LIST = [];
let DEFAULT_COUNTRY_CODE = "TR";

function countryDisplayName(code) {
  const c = COUNTRIES_LIST.find((c) => c.code === code);
  if (!c) return code;
  return c[`name_${currentLang}`] || c.name_en || c.name_tr;
}

function renderCountryOptions() {
  if (!COUNTRIES_LIST.length) return;
  const current = countrySelect.value;
  countrySelect.innerHTML = "";
  for (const c of COUNTRIES_LIST) {
    const opt = document.createElement("option");
    opt.value = c.code;
    opt.textContent = `${countryDisplayName(c.code)} (${c.code})`;
    countrySelect.appendChild(opt);
  }
  countrySelect.value = current || DEFAULT_COUNTRY_CODE;
}

async function loadCountries() {
  // Metinler ulke listesini beklemeden cevrilsin, yanlis dil gorunup kaybolmasin
  currentLang = detectLang();
  if (langSelect) langSelect.value = currentLang;
  syncUrlToLang();
  applyStaticTranslations();

  const res = await fetch("/api/countries");
  const { countries, default: defaultCountry } = await res.json();
  COUNTRIES_LIST = countries;
  DEFAULT_COUNTRY_CODE = defaultCountry;

  const savedCountry = localStorage.getItem(COUNTRY_STORAGE_KEY);
  const initialCountry = savedCountry && countries.some((c) => c.code === savedCountry)
    ? savedCountry
    : detectCountry(countries.map((c) => c.code), defaultCountry);

  renderCountryOptions();
  countrySelect.value = initialCountry;
}

let lastCsvText = null;
let lastRawPlan = null;
// null = gercek watchlist, aksi halde tiklanan preset'in kimligi ("imdb-top-250" /
// "letterboxd-top-500"). Ulke/dil degisince ya da dev-cache temizlenince ayni
// veriyi yeniden yuklerken hangi cache/kalici depoyu kullanacagimizi belirler.
let lastPreset = null;

countrySelect?.addEventListener("change", () => {
  localStorage.setItem(COUNTRY_STORAGE_KEY, countrySelect.value);
  if (lastCsvText) uploadCsv(lastCsvText, lastPreset);
});

async function init() {
  await loadCountries();
  track("view", visitSource());
  const res = await fetch("/api/last-watchlist");
  const { csv, preset } = await res.json();
  if (csv) {
    lastCsvText = csv;
    uploadCsv(csv, preset || null);
  }
}

init();

// --- GELISTIRME ARACI - sadece ?dev=1 ile gorunur ---
// Gelistirme bitince bu blogu, index.html'deki #dev-tools bolumunu ve
// server.py'daki /api/clear-cache endpoint'ini birlikte kaldir.
if (new URLSearchParams(location.search).has("dev")) {
  const devTools = document.getElementById("dev-tools");
  const devClearBtn = document.getElementById("dev-clear-cache-btn");
  devTools?.classList.remove("hidden");
  devClearBtn?.addEventListener("click", async () => {
    if (!confirm(t("devClearConfirm"))) return;
    devClearBtn.disabled = true;
    devClearBtn.textContent = t("devClearBtnWorking");
    await fetch("/api/clear-cache", { method: "POST" });
    devClearBtn.disabled = false;
    devClearBtn.textContent = t("devClearBtn");
    if (lastCsvText) uploadCsv(lastCsvText, lastPreset);
  });
}

const PLATFORM_COLORS = {
  "Netflix": "#E50914",
  "Amazon Prime Video": "#00A8E1",
  "Disney Plus": "#113CCF",
  "TV+": "#a1a1a6",
  "Apple TV+": "#a1a1a6",
  "MUBI": "#3ECF8E",
  "Crunchyroll": "#F47521",
  "HBO Max": "#8B5CF6",
  "BluTV": "#1F87F5",
  "Exxen": "#7A2FF0",
  "Gain": "#00C6AE",
};

function colorForPlatform(name) {
  if (PLATFORM_COLORS[name]) return PLATFORM_COLORS[name];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 65%, 55%)`;
}

// Kumanda paneli: soldaki sira listesi (bilet + kisayol satirlari) tek bir
// platformu/kategoriyi secili tutar, sag tarafta sadece onun icerigi gorunur.
// Boylece sonuclar tek uzun bir sutunda asagi kaymak yerine, sabit yukseklikli
// bir panelde gezilir. `activePanelKey` render'lar arasinda hangi sekmenin
// secili kaldigini hatirlar (izlendi/sahip-olunan degisince sifirlanmaz).
let activePanelKey = null;

// Watchlist'in kendi icinde ("bu filmi hangi platformda oneriyorsun?")
// hizlica arama yapabilmek icin. Sunucuya gitmeden, elimizdeki plan
// uzerinde normalize edilmis baslik karsilastirmasiyla filtreleniyor.
let searchQuery = "";
let lastDerivedPlan = null;

function normalizeSearchText(value) {
  return (value || "")
    .toString()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function movieMatchesSearch(movie, normalizedQuery) {
  return normalizeSearchText(movie.title).includes(normalizedQuery);
}

// --- Geri bildirim modali ---
// Kullanici isterse mevcut plan icinden bir film secip mesajina ekleyebilir
// - JustWatch'ta neyle eslestigini (matched_title/matched_year) de mesaja
// otomatik ekliyoruz, boylece yanlis eslesme bildirimlerinde manuel detay
// yazmasina gerek kalmiyor.
let feedbackSelectedMovie = null;

function allPlanMovies(plan) {
  if (!plan) return [];
  const seen = new Set();
  const out = [];
  const push = (movie) => {
    if (!movie || !movie.uri || seen.has(movie.uri)) return;
    seen.add(movie.uri);
    out.push(movie);
  };
  for (const movie of plan.already_available || []) push(movie);
  for (const movies of Object.values(plan.platform_movies || {})) {
    for (const movie of movies) push(movie);
  }
  for (const movie of plan.rent_buy_available || []) push(movie);
  for (const movie of plan.not_available_anywhere || []) push(movie);
  return out;
}

function closeFeedbackModal() {
  feedbackModal.classList.add("hidden");
}

function clearFeedbackMovieSelection() {
  feedbackSelectedMovie = null;
  feedbackMovieSelected.classList.add("hidden");
  feedbackMovieSelected.innerHTML = "";
}

function selectFeedbackMovie(movie) {
  feedbackSelectedMovie = movie;
  feedbackMovieInput.value = "";
  feedbackMovieResults.classList.add("hidden");
  feedbackMovieResults.innerHTML = "";

  feedbackMovieSelected.innerHTML = "";
  const label = document.createElement("span");
  label.textContent = `${movie.title} (${movie.year})`;
  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "feedback-movie-selected-clear";
  clearBtn.title = t("removeToggleTitle");
  clearBtn.textContent = "×";
  clearBtn.addEventListener("click", clearFeedbackMovieSelection);
  feedbackMovieSelected.appendChild(label);
  feedbackMovieSelected.appendChild(clearBtn);
  feedbackMovieSelected.classList.remove("hidden");
}

function resetFeedbackForm() {
  feedbackMovieInput.value = "";
  feedbackMovieResults.classList.add("hidden");
  feedbackMovieResults.innerHTML = "";
  clearFeedbackMovieSelection();
  feedbackMessage.value = "";
  feedbackErrorEl.classList.add("hidden");
  feedbackErrorEl.textContent = "";
  feedbackSuccessEl.classList.add("hidden");
  feedbackSubmitBtn.disabled = false;
  feedbackSubmitBtn.classList.remove("hidden");
  feedbackSubmitBtn.textContent = t("feedbackSubmitBtn");
}

feedbackOpenBtn.addEventListener("click", () => {
  resetFeedbackForm();
  feedbackModal.classList.remove("hidden");
});

feedbackClose.addEventListener("click", closeFeedbackModal);
feedbackModal.addEventListener("click", (e) => {
  if (e.target === feedbackModal) closeFeedbackModal();
});

feedbackMovieInput.addEventListener("input", () => {
  const query = normalizeSearchText(feedbackMovieInput.value.trim());
  feedbackMovieResults.innerHTML = "";
  if (!query || !lastDerivedPlan) {
    feedbackMovieResults.classList.add("hidden");
    return;
  }
  const matches = allPlanMovies(lastDerivedPlan)
    .filter((movie) => movieMatchesSearch(movie, query))
    .slice(0, 8);
  if (!matches.length) {
    feedbackMovieResults.classList.add("hidden");
    return;
  }
  for (const movie of matches) {
    const row = document.createElement("div");
    row.className = "feedback-movie-result-row";
    const titleEl = document.createElement("span");
    titleEl.textContent = movie.title;
    const yearEl = document.createElement("span");
    yearEl.className = "yr";
    yearEl.textContent = movie.year;
    row.appendChild(titleEl);
    row.appendChild(yearEl);
    row.addEventListener("click", () => selectFeedbackMovie(movie));
    feedbackMovieResults.appendChild(row);
  }
  feedbackMovieResults.classList.remove("hidden");
});

feedbackSubmitBtn.addEventListener("click", async () => {
  const message = feedbackMessage.value.trim();
  feedbackErrorEl.classList.add("hidden");
  if (!message) {
    feedbackErrorEl.textContent = t("feedbackEmptyError");
    feedbackErrorEl.classList.remove("hidden");
    return;
  }

  feedbackSubmitBtn.disabled = true;
  feedbackSubmitBtn.textContent = t("feedbackSubmitBtnWorking");
  try {
    const movie = feedbackSelectedMovie
      ? {
          title: feedbackSelectedMovie.title,
          year: feedbackSelectedMovie.year,
          matched_title: feedbackSelectedMovie.matched_title,
          matched_year: feedbackSelectedMovie.matched_year,
          uri: feedbackSelectedMovie.uri,
        }
      : null;
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, movie }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "gonderilemedi");
    feedbackSuccessEl.classList.remove("hidden");
    feedbackSubmitBtn.classList.add("hidden");
  } catch (err) {
    feedbackErrorEl.textContent = t("feedbackSendError");
    feedbackErrorEl.classList.remove("hidden");
    feedbackSubmitBtn.disabled = false;
    feedbackSubmitBtn.textContent = t("feedbackSubmitBtn");
  }
});

movieSearchInput?.addEventListener("input", () => {
  searchQuery = normalizeSearchText(movieSearchInput.value.trim());
  movieSearchClear.classList.toggle("hidden", !movieSearchInput.value);
  if (lastDerivedPlan) renderResults(lastDerivedPlan);
});

movieSearchClear?.addEventListener("click", () => {
  movieSearchInput.value = "";
  searchQuery = "";
  movieSearchClear.classList.add("hidden");
  movieSearchInput.focus();
  if (lastDerivedPlan) renderResults(lastDerivedPlan);
});

// Tek, duz bir platform listesi - grup yok. Sira, her platformun toplam
// (izlenmemis) film sayisina gore sabittir ve sahip-olma isaretlemesinden
// ETKILENMEZ, boylece bir platformu sahiplendiginde yeri degismez, kaybolmaz.
// Bilet uzerindeki numara herhangi bir "en iyi sira" algoritmasindan degil,
// listedeki sirasindan geliyor (sahip olunanlar sayilmadan 1'den basliyor) -
// boylece numaralar hep bosluksuz ve listeyle ayni sirada gorunur.
function controlRoomEntries(plan) {
  const owned = new Set(plan.owned_platforms || []);

  // Kategori kisayollari (zaten sende var / kirala-satin al / hicbir yerde
  // yok) listenin EN USTUNDE - ozellikle "zaten sende var" bir platformu
  // sahiplendiginde aninda belirir, asagi kaydirmadan gorunsun diye.
  const entries = [];
  if (plan.already_available && plan.already_available.length) {
    entries.push({ key: "already", type: "already" });
  }
  if (plan.rent_buy_available && plan.rent_buy_available.length) {
    entries.push({ key: "rentbuy", type: "rentbuy" });
  }
  if (plan.not_available_anywhere.length) {
    entries.push({ key: "nowhere", type: "nowhere" });
  }

  const platforms = Object.keys(plan.platform_movies || {})
    .filter((p) => (plan.platform_movies[p] || []).length)
    .sort((a, b) => plan.platform_movies[b].length - plan.platform_movies[a].length);

  let counter = 0;
  for (const platform of platforms) {
    const isOwned = owned.has(platform);
    if (!isOwned) counter++;
    entries.push({
      key: `platform:${platform}`,
      type: "platform",
      platform,
      movies: plan.platform_movies[platform],
      owned: isOwned,
      order: isOwned ? null : counter,
    });
  }
  return entries;
}

function toggleOwnedPlatform(platform, isOwned) {
  const current = new Set(getOwnedPlatforms());
  if (isOwned) current.add(platform);
  else current.delete(platform);
  setOwnedPlatforms(Array.from(current));
  applyAndRender();
}

function sidebarRow(entry, plan) {
  if (entry.type === "platform") {
    const leftSlot = entry.owned
      ? `<span class="hticket-owned-badge">${t("ownedBadge")}</span>`
      : entry.order
      ? `<span class="hticket-order">${String(entry.order).padStart(2, "0")}</span>`
      : "<span></span>";
    const el = document.createElement("div");
    el.className = "hticket";
    el.innerHTML = `
      <div class="hticket-top">
        ${leftSlot}
        <span class="platform-count">${t("movieCountLabel", entry.movies.length)}</span>
      </div>
      <div class="hticket-perf"></div>
      <div class="hticket-bottom">
        <input type="checkbox" class="hticket-owned-check" title="${t("ownedCheckTitle")}" ${entry.owned ? "checked" : ""} />
        <span class="hticket-name">${entry.platform}</span>
      </div>
    `;
    const checkbox = el.querySelector(".hticket-owned-check");
    checkbox.addEventListener("click", (e) => e.stopPropagation());
    checkbox.addEventListener("change", () => toggleOwnedPlatform(entry.platform, checkbox.checked));
    return el;
  }

  const label = { already: t("statAlreadyOwned"), rentbuy: t("statRentBuy"), nowhere: t("statNowhere") }[entry.type];
  const count = {
    already: (plan.already_available || []).length,
    rentbuy: (plan.rent_buy_available || []).length,
    nowhere: plan.not_available_anywhere.length,
  }[entry.type];
  const el = document.createElement("div");
  el.className = `side-link side-link--${entry.type}`;
  el.innerHTML = `<span>${label}</span><b>${count}</b>`;
  return el;
}

function panelForEntry(entry, plan) {
  const panel = document.createElement("div");
  panel.className = "panel active";

  const head = document.createElement("div");
  head.className = "platform-header";

  if (entry.type === "platform") {
    const badge = entry.owned
      ? `<span class="platform-month cat-positive">${t("ownedBadge")}</span>`
      : entry.order
      ? `<span class="platform-month">${t("orderLabel", entry.order)}</span>`
      : "";
    head.innerHTML = `
      ${badge}
      <span class="platform-name">${entry.platform}</span>
      <span class="platform-count">${t("movieCountLabel", entry.movies.length)}</span>
    `;
    panel.appendChild(head);
    const bar = document.createElement("div");
    bar.className = "platform-bar";
    bar.style.background = colorForPlatform(entry.platform);
    panel.appendChild(bar);
    const grid = document.createElement("div");
    grid.className = "control-grid";
    for (const movie of entry.movies) grid.appendChild(movieCard(movie, entry.platform));
    panel.appendChild(grid);
    return panel;
  }

  if (entry.type === "already") {
    head.innerHTML = `<span class="platform-name cat-positive">${t("statAlreadyOwned")}</span>`;
    panel.appendChild(head);
    const sub = document.createElement("p");
    sub.className = "control-main-sub";
    sub.textContent = t("alreadyAvailableTitle", plan.owned_platforms.join(", "), plan.already_available.length);
    panel.appendChild(sub);
    const grid = document.createElement("div");
    grid.className = "control-grid";
    for (const movie of plan.already_available) {
      const hrefPlatform = (movie.offers || [])
        .map((o) => o.platform)
        .find((p) => plan.owned_platforms.includes(p));
      grid.appendChild(movieCard(movie, hrefPlatform, plan.owned_platforms));
    }
    panel.appendChild(grid);
    return panel;
  }

  if (entry.type === "rentbuy") {
    head.innerHTML = `<span class="platform-name cat-warn">${t("statRentBuy")}</span>`;
    panel.appendChild(head);
    const sub = document.createElement("p");
    sub.className = "control-main-sub";
    sub.textContent = t("rentBuyTitle", plan.rent_buy_available.length);
    panel.appendChild(sub);
    const grid = document.createElement("div");
    grid.className = "control-grid";
    for (const movie of plan.rent_buy_available) grid.appendChild(rentBuyCard(movie));
    panel.appendChild(grid);
    return panel;
  }

  // nowhere
  head.innerHTML = `<span class="platform-name cat-dim">${t("statNowhere")}</span>`;
  panel.appendChild(head);
  const sub = document.createElement("p");
  sub.className = "control-main-sub";
  sub.textContent = t("nowhereTitle", plan.not_available_anywhere.length);
  panel.appendChild(sub);
  const grid = document.createElement("div");
  grid.className = "nowhere-grid";
  for (const movie of plan.not_available_anywhere) grid.appendChild(nowhereChip(movie));
  panel.appendChild(grid);
  return panel;
}

function nowhereChip(movie) {
  const chip = document.createElement("span");
  chip.className = "nowhere-chip" + (movie.needs_review ? " needs-review" : "");
  // Uyari isareti etiketin solunda; ucgeni CSS ciziyor.
  const mark = movie.needs_review ? `<span class="review-mark" aria-hidden="true"></span>` : "";
  chip.innerHTML = `${mark}${movie.title} <span class="yr">${movie.year}</span>`;
  if (movie.needs_review) {
    chip.title = t("reviewToggleTitle");
    chip.addEventListener("click", () => openRematchModal(movie));
  }
  return chip;
}

function searchGroup(labelText, labelClass, movies, buildGrid) {
  const group = document.createElement("div");
  group.className = "search-group";
  const head = document.createElement("div");
  head.className = "platform-header";
  head.innerHTML = `
    <span class="platform-name ${labelClass}">${labelText}</span>
    <span class="platform-count">${t("movieCountLabel", movies.length)}</span>
  `;
  group.appendChild(head);
  group.appendChild(buildGrid(movies));
  return group;
}

function renderSearchPanel(plan, normalizedQuery) {
  const panel = document.createElement("div");
  panel.className = "panel active search-panel";

  const groups = [];

  const already = (plan.already_available || []).filter((m) => movieMatchesSearch(m, normalizedQuery));
  if (already.length) {
    groups.push(
      searchGroup(t("statAlreadyOwned"), "cat-positive", already, (movies) => {
        const grid = document.createElement("div");
        grid.className = "control-grid";
        for (const movie of movies) {
          const hrefPlatform = (movie.offers || []).map((o) => o.platform).find((p) => plan.owned_platforms.includes(p));
          grid.appendChild(movieCard(movie, hrefPlatform, plan.owned_platforms));
        }
        return grid;
      })
    );
  }

  const platforms = Object.keys(plan.platform_movies || {}).sort(
    (a, b) => plan.platform_movies[b].length - plan.platform_movies[a].length
  );
  for (const platform of platforms) {
    const matches = (plan.platform_movies[platform] || []).filter((m) => movieMatchesSearch(m, normalizedQuery));
    if (!matches.length) continue;
    groups.push(
      searchGroup(platform, "", matches, (movies) => {
        const grid = document.createElement("div");
        grid.className = "control-grid";
        for (const movie of movies) grid.appendChild(movieCard(movie, platform));
        return grid;
      })
    );
  }

  const rentbuy = (plan.rent_buy_available || []).filter((m) => movieMatchesSearch(m, normalizedQuery));
  if (rentbuy.length) {
    groups.push(
      searchGroup(t("statRentBuy"), "cat-warn", rentbuy, (movies) => {
        const grid = document.createElement("div");
        grid.className = "control-grid";
        for (const movie of movies) grid.appendChild(rentBuyCard(movie));
        return grid;
      })
    );
  }

  const nowhere = (plan.not_available_anywhere || []).filter((m) => movieMatchesSearch(m, normalizedQuery));
  if (nowhere.length) {
    groups.push(
      searchGroup(t("statNowhere"), "cat-dim", nowhere, (movies) => {
        const grid = document.createElement("div");
        grid.className = "nowhere-grid";
        for (const movie of movies) grid.appendChild(nowhereChip(movie));
        return grid;
      })
    );
  }

  if (!groups.length) {
    const empty = document.createElement("p");
    empty.className = "control-main-sub";
    empty.textContent = t("searchNoResults");
    panel.appendChild(empty);
    return panel;
  }

  for (const group of groups) panel.appendChild(group);
  return panel;
}

["dragenter", "dragover"].forEach((evt) =>
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  })
);

["dragleave", "drop"].forEach((evt) =>
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
  })
);

dropzone.addEventListener("drop", (e) => {
  const file = e.dataTransfer.files[0];
  if (file) handleFile(file);
});

dropzone.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
  if (fileInput.files[0]) handleFile(fileInput.files[0]);
});

for (const btn of document.querySelectorAll(".csv-action-btn[data-preset]")) {
  btn.addEventListener("click", async () => {
    const ok = await confirmDialog({
      title: t("presetConfirmTitle"),
      message: t("presetConfirm", btn.dataset.count),
      okText: t("presetConfirmOk"),
    });
    if (!ok) return;
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = t("presetLoading");
    try {
      const res = await fetch(btn.dataset.preset);
      const csvText = await res.text();
      lastCsvText = csvText;
      track("preset");
      uploadCsv(csvText, btn.dataset.presetId);
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });
}

clearWatchlistBtn?.addEventListener("click", async () => {
  const originalText = clearWatchlistBtn.textContent;
  clearWatchlistBtn.disabled = true;
  clearWatchlistBtn.textContent = t("clearWatchlistBtnWorking");
  try {
    await fetch("/api/clear-watchlist", { method: "POST" });
  } finally {
    clearWatchlistBtn.disabled = false;
    clearWatchlistBtn.textContent = originalText;
  }

  if (currentPollTimer) clearInterval(currentPollTimer);
  lastCsvText = null;
  lastRawPlan = null;
  lastPreset = null;
  activePanelKey = null;
  searchQuery = "";
  if (movieSearchInput) movieSearchInput.value = "";
  movieSearchClear?.classList.add("hidden");
  dropzone.classList.remove("compact");
  progressPanel.classList.add("hidden");
  summaryEl.classList.add("hidden");
  resultsEl.classList.add("hidden");
  footerEl.classList.add("hidden");
});

function handleFile(file) {
  if (!file.name.toLowerCase().endsWith(".csv")) {
    alert(t("fileTypeAlert"));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    lastCsvText = reader.result;
    track("upload");
    uploadCsv(lastCsvText, null);
  };
  reader.readAsText(file, "utf-8");
}

async function uploadCsv(csvText, preset = null) {
  lastPreset = preset;
  activePanelKey = null;
  searchQuery = "";
  if (movieSearchInput) movieSearchInput.value = "";
  movieSearchClear?.classList.add("hidden");
  resultsEl.classList.add("hidden");
  summaryEl.classList.add("hidden");
  footerEl.classList.add("hidden");
  dropzone.classList.add("compact");
  progressPanel.classList.remove("hidden");
  progressFill.classList.remove("busy");
  progressFill.style.width = "6%";
  progressPercent.textContent = "";
  progressDetail.textContent = t("progressLoading");

  const res = await fetch("/api/upload", {
    method: "POST",
    body: JSON.stringify({
      csv: csvText,
      country: countrySelect.value,
      owned_platforms: getOwnedPlatforms(),
      preset,
    }),
  });
  const { job_id } = await res.json();
  pollStatus(job_id);
}

let currentPollTimer = null;

function pollStatus(jobId) {
  if (currentPollTimer) clearInterval(currentPollTimer);
  const timer = (currentPollTimer = setInterval(async () => {
    const res = await fetch(`/api/status/${jobId}`);
    const job = await res.json();

    // "search" (asil film-basina arama) asamasinda gercek yuzdeyi biliyoruz.
    // "index"/"batch" (katalog taramasi / toplu on-arama) asamalarinda da
    // gercek done/total sayaci var ama bunlari TEK bir surekli yuzdeye
    // karistirmiyoruz (asamalar arasi geri sicrama kafa karistirir) - onun
    // yerine barı "busy" (canli/animasyonlu) yapip, gercek sayilari metinde
    // gosteriyoruz. Boylece kullanici hem "bir sey oluyor" hissini hem de
    // dogru bilgiyi ayni anda goruyor.
    if (job.total > 0 && job.phase === "search") {
      const pct = Math.max(6, Math.round((job.done / job.total) * 100));
      progressFill.classList.remove("busy");
      progressFill.style.width = pct + "%";
      progressPercent.textContent = pct + "%";
      progressDetail.textContent = `[${job.done}/${job.total}] ${job.current}`;
    } else if (job.total > 0 && (job.phase === "index" || job.phase === "batch")) {
      progressFill.classList.add("busy");
      const key = job.phase === "index" ? "progressPhaseIndex" : "progressPhaseBatch";
      progressDetail.textContent = t(key, job.done, job.total);
    } else if (job.status === "running") {
      progressFill.classList.add("busy");
      progressDetail.textContent = t("progressCacheCheck");
    }

    if (job.status === "done") {
      clearInterval(timer);
      progressFill.classList.remove("busy");
      progressFill.style.width = "100%";
      setTimeout(() => {
        progressPanel.classList.add("hidden");
        lastRawPlan = job.result;
        applyAndRender();
      }, 200);
    } else if (job.status === "error") {
      clearInterval(timer);
      progressFill.classList.remove("busy");
      progressDetail.textContent = t("progressError") + job.error;
    }
  }, 400));
}

// --- Client-side yeniden hesaplama (sahip olunan platformlar + izlenenler) ---
// Sunucudan gelen ham plan (lastRawPlan) her platformun TUM filmlerini icerir.
// Sahip olunan platform / izlendi isaretlemesi degistiginde sunucuya gitmeden,
// burada aninda yeniden hesaplanir - agdaki tek maliyet ilk CSV/ulke islemidir.

function buildMovieUniverse(rawPlan) {
  const map = new Map();
  for (const movies of Object.values(rawPlan.movies_by_platform || {})) {
    for (const m of movies) map.set(m.uri, m);
  }
  for (const m of rawPlan.not_available_anywhere || []) map.set(m.uri, m);
  return map;
}

function intersectionCount(setA, setB) {
  const [small, big] = setA.size < setB.size ? [setA, setB] : [setB, setA];
  let count = 0;
  for (const x of small) if (big.has(x)) count++;
  return count;
}

function computeDerivedPlan(rawPlan) {
  const owned = new Set(getOwnedPlatforms());
  const watched = new Set(getWatched());
  const universe = buildMovieUniverse(rawPlan);
  const moviesByPlatform = rawPlan.movies_by_platform || {};
  const platforms = Object.keys(moviesByPlatform);

  const filmsByPlatform = {};
  for (const platform of platforms) {
    const uris = new Set();
    for (const movie of moviesByPlatform[platform]) {
      if (!watched.has(movie.uri)) uris.add(movie.uri);
    }
    filmsByPlatform[platform] = uris;
  }

  // Sira almasa da (baska platformlarda zaten kapsandigi veya sahip olundugu
  // icin), her platform kendi kataloguyla ayri ayri gezilebilsin diye tam
  // (izlenmemis) film listesini de sakliyoruz.
  const platformMovies = {};
  for (const platform of platforms) {
    platformMovies[platform] = [...filmsByPlatform[platform]]
      .map((uri) => universe.get(uri))
      .sort((a, b) => a.title.localeCompare(b.title));
  }

  const alreadySet = new Set();
  const alreadyAvailable = [];
  for (const platform of platforms) {
    if (!owned.has(platform)) continue;
    for (const uri of filmsByPlatform[platform]) {
      if (!alreadySet.has(uri)) {
        alreadySet.add(uri);
        alreadyAvailable.push(universe.get(uri));
      }
    }
  }
  alreadyAvailable.sort((a, b) => a.title.localeCompare(b.title));

  const uncovered = new Set();
  for (const uris of Object.values(filmsByPlatform)) {
    for (const uri of uris) uncovered.add(uri);
  }
  for (const uri of alreadySet) uncovered.delete(uri);

  const monthlyPlan = [];
  let month = 1;
  while (uncovered.size > 0) {
    let bestPlatform = null;
    let bestCount = -1;
    for (const platform of platforms) {
      const count = intersectionCount(filmsByPlatform[platform], uncovered);
      if (count > bestCount) {
        bestCount = count;
        bestPlatform = platform;
      }
    }
    if (bestCount <= 0) break;
    const covered = [...filmsByPlatform[bestPlatform]].filter((uri) => uncovered.has(uri));
    const movies = covered.map((uri) => universe.get(uri)).sort((a, b) => a.title.localeCompare(b.title));
    monthlyPlan.push({ month, platform: bestPlatform, movies });
    for (const uri of covered) uncovered.delete(uri);
    month++;
  }

  // Abonelikle hicbir yerde bulunamayan filmler icin: kirala/satin al secenegi
  // olanlari ayri bir bolume, hic secenegi olmayanlari "hicbir yerde yok"a ayir.
  const noSubscription = (rawPlan.not_available_anywhere || []).filter((m) => !watched.has(m.uri));
  const rentBuyMovies = noSubscription.filter((m) => (m.rent_buy_offers || []).length > 0);
  const nowhereMovies = noSubscription.filter((m) => !(m.rent_buy_offers || []).length);

  const watchedMovies = Array.from(watched)
    .map((uri) => universe.get(uri))
    .filter(Boolean)
    .sort((a, b) => a.title.localeCompare(b.title));

  return {
    ...rawPlan,
    monthly_plan: monthlyPlan,
    already_available: alreadyAvailable,
    not_available_anywhere: nowhereMovies,
    rent_buy_available: rentBuyMovies,
    owned_platforms: Array.from(owned).sort(),
    watched_movies: watchedMovies,
    platform_movies: platformMovies,
  };
}

function applyAndRender() {
  if (!lastRawPlan) return;
  const derived = computeDerivedPlan(lastRawPlan);
  renderSummary(derived);
  renderRandomPoolChips(derived);
  renderResults(derived);
  renderFooterNotes(derived);
}

// --- Rastgele film oner ---
// Tetikleyici buton artik sidebar'in sag ust kosesinde (bkz. renderResults);
// hangi platformlardan secilecegini belirleyen tikler ise rastgele-film
// modalinin icinde, katlanir bir panelde duruyor - sayfada ayrica yer kaplamaz.

function renderRandomPoolChips(plan) {
  const platforms = Object.keys(plan.movies_by_platform || {});
  if (!platforms.length) {
    randomPoolPanelEl.classList.add("hidden");
    return;
  }

  const selected = new Set(getRandomPoolPlatforms());
  randomPoolChipsEl.innerHTML = "";

  for (const platform of platforms) {
    const label = document.createElement("label");
    label.className = "owned-chip" + (selected.has(platform) ? " checked" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = selected.has(platform);
    checkbox.addEventListener("change", () => {
      const current = new Set(getRandomPoolPlatforms());
      if (checkbox.checked) current.add(platform);
      else current.delete(platform);
      setRandomPoolPlatforms(Array.from(current));
      label.classList.toggle("checked", checkbox.checked);
      showRandomPick();
    });

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(platform));
    randomPoolChipsEl.appendChild(label);
  }

  randomPoolPanelEl.classList.remove("hidden");
}

function randomPool() {
  if (!lastRawPlan) return [];
  const moviesByPlatform = lastRawPlan.movies_by_platform || {};
  const poolPlatforms = getRandomPoolPlatforms();
  const platformsToUse = poolPlatforms.length ? poolPlatforms : Object.keys(moviesByPlatform);
  const watched = new Set(getWatched());
  const universe = buildMovieUniverse(lastRawPlan);

  const uris = new Set();
  for (const platform of platformsToUse) {
    for (const movie of moviesByPlatform[platform] || []) {
      if (!watched.has(movie.uri)) uris.add(movie.uri);
    }
  }
  return Array.from(uris).map((uri) => universe.get(uri)).filter(Boolean);
}

function showRandomPick() {
  randomModal.classList.remove("hidden");
  const pool = randomPool();
  if (!pool.length) {
    randomBody.innerHTML = t("randomEmptyPool");
    return;
  }
  const movie = pool[Math.floor(Math.random() * pool.length)];
  renderRandomResult(movie);
}

function renderRandomResult(movie) {
  randomBody.innerHTML = "";

  const wrap = document.createElement("div");
  wrap.className = "random-result";

  const poster = document.createElement("div");
  poster.className = "random-poster";
  if (movie.poster) poster.style.backgroundImage = `url("${movie.poster}")`;
  wrap.appendChild(poster);

  const title = document.createElement("div");
  title.className = "random-title";
  title.textContent = `${movie.title} (${movie.year})`;
  wrap.appendChild(title);

  const links = document.createElement("div");
  links.className = "random-links";
  if (movie.offers && movie.offers.length) {
    for (const offer of movie.offers) {
      const a = document.createElement("a");
      a.className = "random-link";
      a.href = offer.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = offer.platform;
      links.appendChild(a);
    }
  } else {
    links.textContent = t("randomNoOffers");
  }
  wrap.appendChild(links);

  const actions = document.createElement("div");
  actions.className = "random-actions";

  const rerollBtn = document.createElement("button");
  rerollBtn.type = "button";
  rerollBtn.className = "random-btn";
  rerollBtn.textContent = t("randomRerollBtn");
  rerollBtn.addEventListener("click", showRandomPick);

  const watchedBtn = document.createElement("button");
  watchedBtn.type = "button";
  watchedBtn.className = "undo-watched-btn";
  watchedBtn.textContent = t("markWatchedBtn");
  watchedBtn.addEventListener("click", () => {
    toggleWatched(movie.uri);
    closeRandomModal();
    applyAndRender();
  });

  actions.appendChild(rerollBtn);
  actions.appendChild(watchedBtn);
  wrap.appendChild(actions);

  randomBody.appendChild(wrap);
}

function closeRandomModal() {
  randomModal.classList.add("hidden");
  randomBody.innerHTML = "";
}

randomClose.addEventListener("click", closeRandomModal);
randomModal.addEventListener("click", (e) => {
  if (e.target === randomModal) closeRandomModal();
});

// --- Yanlis eslesme duzeltme (rematch) modali ---

let rematchMovie = null;

function closeRematchModal() {
  rematchModal.classList.add("hidden");
  rematchBody.innerHTML = "";
  rematchSearchInput.value = "";
  rematchMovie = null;
}

rematchClose.addEventListener("click", closeRematchModal);
rematchModal.addEventListener("click", (e) => {
  if (e.target === rematchModal) closeRematchModal();
});

rematchSearchBtn.addEventListener("click", () => {
  const query = rematchSearchInput.value.trim();
  if (query && rematchMovie) runRematchSearch(rematchMovie, query);
});
rematchSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    rematchSearchBtn.click();
  }
});

function openRematchModal(movie) {
  rematchMovie = movie;
  rematchModal.classList.remove("hidden");
  rematchTitle.innerHTML = `${t("rematchTitlePrefix")}<span class="sub">${t("rematchSubtitle", movie)}</span>`;
  rematchSearchInput.value = movie.title;
  runRematchSearch(movie, movie.title);
}

// Aday sonuc grid'i hem rematch (yanlis eslesme duzeltme) hem de yeni film
// ekleme modalinda ayni sekilde gorunur - render mantigi burada ortak.
function renderCandidateGrid(container, candidates, onSelect) {
  container.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "candidate-grid";
  for (const candidate of candidates) {
    const card = document.createElement("div");
    card.className = "candidate-card";

    const poster = document.createElement("div");
    poster.className = "candidate-poster";
    if (candidate.poster) poster.style.backgroundImage = `url("${candidate.poster}")`;

    const title = document.createElement("div");
    title.className = "candidate-title";
    title.textContent = candidate.matched_title;

    const year = document.createElement("div");
    year.className = "candidate-year";
    year.textContent = candidate.matched_year ?? "?";

    card.appendChild(poster);
    card.appendChild(title);
    card.appendChild(year);

    if (candidate.platforms && candidate.platforms.length) {
      const platforms = document.createElement("div");
      platforms.className = "candidate-platforms";
      platforms.textContent = candidate.platforms.join(", ");
      card.appendChild(platforms);
    }

    card.addEventListener("click", () => onSelect(candidate));
    grid.appendChild(card);
  }
  container.appendChild(grid);
}

async function runRematchSearch(movie, query) {
  rematchBody.innerHTML = t("rematchSearching");

  const res = await fetch("/api/rematch", {
    method: "POST",
    body: JSON.stringify({ title: query, year: movie.year, country: countrySelect.value }),
  });
  const { candidates, error } = await res.json();

  if (error || !candidates || !candidates.length) {
    rematchBody.textContent = error || t("rematchNoResults");
    return;
  }

  renderCandidateGrid(rematchBody, candidates, (candidate) => confirmMatch(movie, candidate));
}

async function confirmMatch(movie, candidate) {
  rematchBody.innerHTML = t("rematchSaving");
  await fetch("/api/confirm-match", {
    method: "POST",
    body: JSON.stringify({
      uri: movie.uri,
      title: movie.title,
      year: movie.year,
      country: countrySelect.value,
      candidate,
      preset: lastPreset,
    }),
  });
  closeRematchModal();
  if (lastCsvText) uploadCsv(lastCsvText, lastPreset);
}

// --- CSV'den bagimsiz film ekleme ---
// Ayni rematch arama akisini kullanir: JustWatch'ta ara, sonuclardan birini
// sec. Secilen film hem eslesme olarak cache'e hem de "manuel eklendi"
// olarak sunucudaki overrides dosyasina yazilir - bir sonraki CSV
// yuklemesinde/sayfa acilisinda kaybolmaz.

function closeAddFilmModal() {
  addFilmModal.classList.add("hidden");
  addFilmBody.innerHTML = "";
  addFilmSearchInput.value = "";
}

addFilmClose.addEventListener("click", closeAddFilmModal);
addFilmModal.addEventListener("click", (e) => {
  if (e.target === addFilmModal) closeAddFilmModal();
});

addFilmSearchBtn.addEventListener("click", () => {
  const query = addFilmSearchInput.value.trim();
  if (query) runAddFilmSearch(query);
});
addFilmSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addFilmSearchBtn.click();
  }
});

function openAddFilmModal() {
  addFilmModal.classList.remove("hidden");
  addFilmTitleEl.textContent = t("addFilmTriggerTitle");
  addFilmBody.innerHTML = "";
  addFilmSearchInput.value = "";
  addFilmSearchInput.focus();
}

async function runAddFilmSearch(query) {
  addFilmBody.innerHTML = t("rematchSearching");

  const res = await fetch("/api/rematch", {
    method: "POST",
    body: JSON.stringify({ title: query, year: "", country: countrySelect.value }),
  });
  const { candidates, error } = await res.json();

  if (error || !candidates || !candidates.length) {
    addFilmBody.textContent = error || t("rematchNoResults");
    return;
  }

  renderCandidateGrid(addFilmBody, candidates, addFilm);
}

async function addFilm(candidate) {
  addFilmBody.innerHTML = t("rematchSaving");
  await fetch("/api/add-film", {
    method: "POST",
    body: JSON.stringify({
      title: candidate.matched_title,
      year: candidate.matched_year != null ? String(candidate.matched_year) : "",
      candidate,
      country: countrySelect.value,
      preset: lastPreset,
    }),
  });
  closeAddFilmModal();
  if (lastCsvText) uploadCsv(lastCsvText, lastPreset);
}

// Tarayici confirm() yerine sitenin kendi onay penceresi (mobilde alttan
// acilan panel). Promise<boolean> doner.
const confirmModal = document.getElementById("confirm-modal");
const confirmTitle = document.getElementById("confirm-title");
const confirmMessage = document.getElementById("confirm-message");
const confirmOk = document.getElementById("confirm-ok");
const confirmCancel = document.getElementById("confirm-cancel");

function confirmDialog({ title, message, okText, danger = false }) {
  return new Promise((resolve) => {
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    confirmOk.textContent = okText;
    confirmOk.classList.toggle("confirm-btn--danger", danger);
    const previousFocus = document.activeElement;
    confirmModal.classList.remove("hidden");
    confirmOk.focus();

    function finish(result) {
      confirmModal.classList.add("hidden");
      confirmOk.removeEventListener("click", onOk);
      confirmCancel.removeEventListener("click", onCancel);
      confirmModal.removeEventListener("click", onBackdrop);
      document.removeEventListener("keydown", onKey);
      previousFocus?.focus?.();
      resolve(result);
    }
    const onOk = () => finish(true);
    const onCancel = () => finish(false);
    const onBackdrop = (e) => { if (e.target === confirmModal) finish(false); };
    const onKey = (e) => { if (e.key === "Escape") finish(false); };
    confirmOk.addEventListener("click", onOk);
    confirmCancel.addEventListener("click", onCancel);
    confirmModal.addEventListener("click", onBackdrop);
    document.addEventListener("keydown", onKey);
  });
}

async function removeFilm(uri) {
  const ok = await confirmDialog({
    title: t("removeFilmTitle"),
    message: t("removeFilmConfirm"),
    okText: t("removeFilmOk"),
    danger: true,
  });
  if (!ok) return;
  await fetch("/api/remove-film", {
    method: "POST",
    body: JSON.stringify({ uri, preset: lastPreset }),
  });
  if (lastCsvText) uploadCsv(lastCsvText, lastPreset);
}

function countNeedsReview(plan) {
  let count = 0;
  for (const step of plan.monthly_plan) count += step.movies.filter((m) => m.needs_review).length;
  count += (plan.already_available || []).filter((m) => m.needs_review).length;
  count += (plan.not_available_anywhere || []).filter((m) => m.needs_review).length;
  count += (plan.rent_buy_available || []).filter((m) => m.needs_review).length;
  return count;
}

function renderSummary(plan) {
  const totalMovies = plan.monthly_plan.reduce((sum, s) => sum + s.movies.length, 0);
  summaryEl.innerHTML = "";

  const countryName = countryDisplayName(plan.country);
  const badge = document.createElement("div");
  badge.className = "country-badge";
  badge.textContent = t("catalogBadge", countryName);
  summaryEl.appendChild(badge);

  const secondaryStats = [
    { num: plan.monthly_plan.length, label: t("statPlatformCount") },
    { num: totalMovies, label: t("statNewMovies") },
    { num: plan.already_available.length, label: t("statAlreadyOwned") },
    { num: plan.watched_movies.length, label: t("statWatched") },
    { num: plan.rent_buy_available.length, label: t("statRentBuy") },
    { num: plan.not_available_anywhere.length, label: t("statNowhere") },
    { num: countNeedsReview(plan), label: t("statNeedsReview") },
    { num: plan.total_movies, label: t("statTotal") },
  ];
  const row = document.createElement("div");
  row.className = "stat-row-secondary";
  for (const s of secondaryStats) {
    const div = document.createElement("div");
    div.className = "summary-stat-sm";
    div.innerHTML = `<span class="num">${s.num}</span><span class="label">${s.label}</span>`;
    row.appendChild(div);
  }
  summaryEl.appendChild(row);

  summaryEl.classList.remove("hidden");
}

function movieCard(movie, platformName, excludePlatforms) {
  const exclude = excludePlatforms || (platformName ? [platformName] : []);

  const a = document.createElement("a");
  a.className = "movie-card";
  const offer = (movie.offers || []).find((o) => o.platform === platformName);
  a.href = offer ? offer.url : movie.uri;
  a.target = "_blank";
  a.rel = "noopener";

  const poster = document.createElement("div");
  poster.className = "movie-poster";
  if (movie.poster) {
    poster.style.backgroundImage = `url("${movie.poster}")`;
  } else {
    poster.textContent = movie.title.charAt(0).toUpperCase();
  }

  const watchedBtn = document.createElement("button");
  watchedBtn.className = "watched-toggle";
  watchedBtn.type = "button";
  watchedBtn.title = t("watchedToggleTitle");
  watchedBtn.textContent = "✓";
  watchedBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatched(movie.uri);
    applyAndRender();
  });
  poster.appendChild(watchedBtn);

  if (movie.needs_review) {
    const reviewBtn = document.createElement("button");
    reviewBtn.className = "review-toggle";
    reviewBtn.type = "button";
    reviewBtn.title = t("reviewToggleTitle");
    reviewBtn.textContent = "⚠";
    reviewBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openRematchModal(movie);
    });
    poster.appendChild(reviewBtn);
  }

  const removeBtn = document.createElement("button");
  removeBtn.className = "remove-toggle";
  removeBtn.type = "button";
  removeBtn.title = t("removeToggleTitle");
  removeBtn.textContent = "✕";
  removeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    removeFilm(movie.uri);
  });
  poster.appendChild(removeBtn);

  const title = document.createElement("div");
  title.className = "movie-title";
  title.textContent = movie.title;

  const year = document.createElement("div");
  year.className = "movie-year";
  year.textContent = movie.year;

  a.appendChild(poster);
  a.appendChild(title);
  a.appendChild(year);

  if (movie.needs_review && movie.matched_title) {
    const reviewNote = document.createElement("div");
    reviewNote.className = "movie-also-on movie-review-note";
    reviewNote.textContent = t("justwatchMatchNote", movie);
    a.appendChild(reviewNote);
  }

  const others = (movie.offers || []).map((o) => o.platform).filter((p) => !exclude.includes(p));
  if (others.length) {
    const alsoOn = document.createElement("div");
    alsoOn.className = "movie-also-on";
    alsoOn.textContent = `${t("alsoOnPrefix")} ${others.join(", ")}`;
    alsoOn.title = others.join(", ");
    a.appendChild(alsoOn);
  }

  return a;
}

function rentBuyCard(movie) {
  const card = document.createElement("div");
  card.className = "movie-card";

  const poster = document.createElement("div");
  poster.className = "movie-poster";
  if (movie.poster) {
    poster.style.backgroundImage = `url("${movie.poster}")`;
  } else {
    poster.textContent = movie.title.charAt(0).toUpperCase();
  }

  const watchedBtn = document.createElement("button");
  watchedBtn.className = "watched-toggle";
  watchedBtn.type = "button";
  watchedBtn.title = t("watchedToggleTitle");
  watchedBtn.textContent = "✓";
  watchedBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatched(movie.uri);
    applyAndRender();
  });
  poster.appendChild(watchedBtn);

  if (movie.needs_review) {
    const reviewBtn = document.createElement("button");
    reviewBtn.className = "review-toggle";
    reviewBtn.type = "button";
    reviewBtn.title = t("reviewToggleTitle");
    reviewBtn.textContent = "⚠";
    reviewBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openRematchModal(movie);
    });
    poster.appendChild(reviewBtn);
  }

  const removeBtn = document.createElement("button");
  removeBtn.className = "remove-toggle";
  removeBtn.type = "button";
  removeBtn.title = t("removeToggleTitle");
  removeBtn.textContent = "✕";
  removeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    removeFilm(movie.uri);
  });
  poster.appendChild(removeBtn);

  const title = document.createElement("div");
  title.className = "movie-title";
  title.textContent = movie.title;

  const year = document.createElement("div");
  year.className = "movie-year";
  year.textContent = movie.year;

  card.appendChild(poster);
  card.appendChild(title);
  card.appendChild(year);

  if (movie.needs_review && movie.matched_title) {
    const reviewNote = document.createElement("div");
    reviewNote.className = "movie-also-on movie-review-note";
    reviewNote.textContent = t("justwatchMatchNote", movie);
    card.appendChild(reviewNote);
  }

  const prices = document.createElement("div");
  prices.className = "rentbuy-prices";
  const sorted = [...(movie.rent_buy_offers || [])].sort(
    (a, b) => (a.price_value ?? Infinity) - (b.price_value ?? Infinity)
  );
  for (const offer of sorted) {
    const link = document.createElement("a");
    link.className = "rentbuy-chip";
    link.href = offer.url;
    link.target = "_blank";
    link.rel = "noopener";
    const typeLabel = t(offer.type === "RENT" ? "rentLabel" : "buyLabel");
    const provider = document.createElement("span");
    provider.className = "rentbuy-provider";
    provider.textContent = offer.platform;
    const deal = document.createElement("span");
    deal.textContent = offer.price ? `${typeLabel} · ${offer.price}` : typeLabel;
    link.append(provider, deal);
    prices.appendChild(link);
  }
  card.appendChild(prices);

  return card;
}

function renderResults(plan) {
  lastDerivedPlan = plan;
  const entries = controlRoomEntries(plan);

  if (!entries.length) {
    resultsEl.classList.add("hidden");
    return;
  }

  if (searchQuery) {
    controlSideEl.classList.add("hidden");
    controlMainEl.innerHTML = "";
    controlMainEl.appendChild(renderSearchPanel(plan, searchQuery));
    resultsEl.classList.remove("hidden");
    return;
  }
  controlSideEl.classList.remove("hidden");

  if (!activePanelKey || !entries.some((e) => e.key === activePanelKey)) {
    // Ilk acilista kategori kisayollari degil, gercek abonelik onerisi
    // (ilk platform bileti) secili gelsin - kategoriler sadece listede en
    // ustte gorunsun diye orada, varsayilan odak yine plan onerisinde.
    const firstPlatform = entries.find((e) => e.type === "platform");
    activePanelKey = (firstPlatform || entries[0]).key;
  }

  controlSideEl.innerHTML = "";
  controlMainEl.innerHTML = "";

  const sideHeader = document.createElement("div");
  sideHeader.className = "control-side-header";
  const sideTitle = document.createElement("div");
  sideTitle.className = "control-side-title";
  sideTitle.textContent = t("sidebarTitle");
  sideHeader.appendChild(sideTitle);
  const headerBtns = document.createElement("div");
  headerBtns.className = "control-side-header-btns";

  const addFilmBtn = document.createElement("button");
  addFilmBtn.type = "button";
  addFilmBtn.className = "random-trigger-btn random-trigger-btn--add";
  addFilmBtn.title = t("addFilmTriggerTitle");
  addFilmBtn.setAttribute("aria-label", t("addFilmTriggerTitle"));
  addFilmBtn.addEventListener("click", openAddFilmModal);
  headerBtns.appendChild(addFilmBtn);

  const randomBtn = document.createElement("button");
  randomBtn.type = "button";
  randomBtn.className = "random-trigger-btn random-trigger-btn--dice";
  randomBtn.title = t("randomTriggerTitle");
  randomBtn.setAttribute("aria-label", t("randomTriggerTitle"));
  randomBtn.addEventListener("click", showRandomPick);
  headerBtns.appendChild(randomBtn);

  if (plan.monthly_plan.length || plan.already_available.length) {
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "random-trigger-btn random-trigger-btn--share";
    shareBtn.title = t("shareTriggerTitle");
    shareBtn.setAttribute("aria-label", t("shareTriggerTitle"));
    shareBtn.addEventListener("click", () => openShareModal(plan));
    headerBtns.appendChild(shareBtn);
  }

  sideHeader.appendChild(headerBtns);
  controlSideEl.appendChild(sideHeader);

  // Biletler ayri bir kapta - mobilde bu kap yatay kaydirilan serit oluyor,
  // baslik ve +/zar butonlari ise ustunde sabit kaliyor.
  const sideList = document.createElement("div");
  sideList.className = "control-side-list";
  controlSideEl.appendChild(sideList);

  let sawCategory = false;
  let dividerPlaced = false;
  for (const entry of entries) {
    if (entry.type !== "platform") {
      sawCategory = true;
    } else if (sawCategory && !dividerPlaced) {
      const divider = document.createElement("div");
      divider.className = "side-divider";
      sideList.appendChild(divider);
      dividerPlaced = true;
    }

    const row = sidebarRow(entry, plan);
    row.classList.toggle("active", entry.key === activePanelKey);
    row.addEventListener("click", () => {
      activePanelKey = entry.key;
      renderResults(plan);
    });
    sideList.appendChild(row);
  }

  const activeEntry = entries.find((e) => e.key === activePanelKey);
  controlMainEl.appendChild(panelForEntry(activeEntry, plan));

  resultsEl.classList.remove("hidden");
}

function renderFooterNotes(plan) {
  footerEl.innerHTML = "";
  let any = false;

  if (plan.watched_movies && plan.watched_movies.length) {
    any = true;
    const box = document.createElement("details");
    box.className = "note-box";
    const summary = document.createElement("summary");
    summary.textContent = t("watchedListTitle", plan.watched_movies.length);
    box.appendChild(summary);
    const ul = document.createElement("ul");
    for (const m of plan.watched_movies) {
      const li = document.createElement("li");
      li.textContent = `${m.title} (${m.year}) `;
      const undoBtn = document.createElement("button");
      undoBtn.className = "undo-watched-btn";
      undoBtn.type = "button";
      undoBtn.textContent = t("undoBtn");
      undoBtn.addEventListener("click", () => {
        toggleWatched(m.uri);
        applyAndRender();
      });
      li.appendChild(undoBtn);
      ul.appendChild(li);
    }
    box.appendChild(ul);
    footerEl.appendChild(box);
  }

  if (plan.removed_from_watchlist.length) {
    any = true;
    const box = document.createElement("details");
    box.className = "note-box";
    box.innerHTML = `<summary>${t("removedTitle", plan.removed_from_watchlist.length)}</summary>
      <ul>${plan.removed_from_watchlist.map((m) => `<li>${m.title} (${m.year})</li>`).join("")}</ul>`;
    footerEl.appendChild(box);
  }

  if (plan.errors.length) {
    any = true;
    const box = document.createElement("details");
    box.className = "note-box error";
    box.innerHTML = `<summary>${t("errorsTitle", plan.errors.length)}</summary>
      <ul>${plan.errors.map((e) => `<li>${e.title} (${e.year}) &mdash; ${e.error}</li>`).join("")}</ul>`;
    footerEl.appendChild(box);
  }

  if (any) footerEl.classList.remove("hidden");
}

// ---------- Dil/ulke menusu ----------
// Tarayicinin standart acilir listesi yerine sitenin kendi menusu, dugmenin
// hemen altinda. Asil <select> yerinde kalir (secili deger onda gorunur,
// diger kod onu dinler); ustune seffaf bir dugme biner, secim yapilinca
// select'e "change" olayi gonderilir.
function enhancePicker(select, labelKey) {
  if (!select) return;
  const wrap = document.createElement("span");
  wrap.className = "picker";
  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");

  const hit = document.createElement("button");
  hit.type = "button";
  hit.className = "picker-hit";
  hit.setAttribute("aria-haspopup", "listbox");
  hit.setAttribute("aria-expanded", "false");
  wrap.appendChild(hit);

  const menu = document.createElement("ul");
  menu.className = "picker-menu";
  menu.setAttribute("role", "listbox");
  wrap.appendChild(menu);

  function label() {
    const opt = select.options[select.selectedIndex];
    hit.setAttribute("aria-label", `${t(labelKey)}: ${opt ? opt.textContent : ""}`);
  }

  function items() { return [...menu.querySelectorAll(".picker-item")]; }

  function open() {
    label();
    menu.innerHTML = "";
    for (const opt of select.options) {
      const li = document.createElement("li");
      li.className = "picker-item";
      li.setAttribute("role", "option");
      li.tabIndex = -1;
      li.dataset.value = opt.value;
      li.textContent = opt.textContent;
      if (opt.value === select.value) li.setAttribute("aria-selected", "true");
      menu.appendChild(li);
    }
    wrap.classList.add("open");
    hit.setAttribute("aria-expanded", "true");
    const current = menu.querySelector('[aria-selected="true"]') || items()[0];
    current?.focus({ preventScroll: true });
    current?.scrollIntoView({ block: "nearest" });
    document.addEventListener("pointerdown", onOutside, true);
  }

  function close(returnFocus) {
    if (!wrap.classList.contains("open")) return;
    wrap.classList.remove("open");
    hit.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", onOutside, true);
    if (returnFocus) hit.focus({ preventScroll: true });
  }

  function choose(value) {
    close(true);
    if (value === select.value) return;
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    label();
  }

  function onOutside(e) { if (!wrap.contains(e.target)) close(false); }

  hit.addEventListener("click", () => (wrap.classList.contains("open") ? close(true) : open()));
  menu.addEventListener("click", (e) => {
    const li = e.target.closest(".picker-item");
    if (li) choose(li.dataset.value);
  });
  menu.addEventListener("keydown", (e) => {
    const list = items();
    const i = list.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); list[Math.min(i + 1, list.length - 1)]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); list[Math.max(i - 1, 0)]?.focus(); }
    else if (e.key === "Home") { e.preventDefault(); list[0]?.focus(); }
    else if (e.key === "End") { e.preventDefault(); list[list.length - 1]?.focus(); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (i >= 0) choose(list[i].dataset.value); }
    else if (e.key === "Escape") { e.preventDefault(); close(true); }
    else if (e.key === "Tab") close(false);
  });
  hit.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
  });

  // dil degisince ya da ulke listesi yeniden kurulunca etiket guncel kalsin
  select.addEventListener("change", label);
  new MutationObserver(label).observe(select, { childList: true, subtree: true, characterData: true });
  label();
}

enhancePicker(langSelect, "langLabel");
enhancePicker(countrySelect, "countryLabel");

// iOS Safari dokunmatik ekranda :active durumunu ancak sayfada bir
// touchstart dinleyicisi varsa uygular; basma tepkileri icin gerekli.
document.addEventListener("touchstart", () => {}, { passive: true });
