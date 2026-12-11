"use strict";

(() => {
  const params = new URLSearchParams(location.search);
  if (params.get("config") === "1" && window.SITE_CONFIG) {
    if (window.parent !== window) {
      window.parent.postMessage({ type: "rostislove-config", config: window.SITE_CONFIG }, location.protocol === "file:" ? "*" : location.origin);
    }
    return;
  }

  const copy = {
    ru: {
      skip: "К содержимому",
      language: "Язык",
      slogan: "Снимайте с любовью",
      intro: "Бесплатная программа для Windows. Сочетания клавиш и клики появляются прямо в ролике, рядом ваше лицо в кружке камеры. После остановки ролик уже в буфере, Ctrl+V, и он в чате.",
      headline: "Запись экрана, где видно, что вы нажимаете",
      pageTitle: "Запись экрана с показом клавиш для Windows, бесплатно",
      store: "Скачать в Microsoft Store",
      platform: "Windows 10 и 11, 107 МБ, версия {version}. Без аккаунта, рекламы и водяного знака.",
      features: "Что умеет программа",
      keysTitle: "Видно, что вы нажали",
      keysBody: "Сочетания клавиш и клики мыши появляются табличками прямо в ролике, и зрителю не нужно переспрашивать.",
      clipTitle: "Стоп, Ctrl+V, и ролик в чате",
      clipBody: "После остановки ролик уже в буфере. Гифка для задачи, README или Discord делается одной кнопкой.",
      camTitle: "Лицо в кружке поверх экрана",
      camBody: "Как кружок в Telegram, только поверх записи. Голос с шумоподавлением и звук компьютера в том же ролике.",
      faqTitle: "Вопросы",
      q1: "Это бесплатно?",
      a1: "Да. Всё, что есть в программе, бесплатно, без водяного знака, аккаунта и лимита времени. Сумма на странице загрузки это добровольная поддержка, за неё ничего не открывается.",
      q2: "Почему Windows показывает синее окно?",
      a2: 'Его видит каждая новая программа без платной подписи. Нажмите "Подробнее", затем "Выполнить в любом случае". Не хотите этого окна, ставьте из Microsoft Store. Там программу проверил Microsoft, и она обновляется сама.',
      qSafe: "Код закрыт. Как понять, что программа безопасна?",
      aSafe: "Верить мне на слово не нужно. Установщик с сайта проверен на VirusTotal десятками антивирусов, ",
      aSafeLink: "вот отчёт по текущей версии",
      aSafeEnd: ". Копию в Microsoft Store перед публикацией проверил ещё и Microsoft.",
      q3: "Зачем, если есть OBS?",
      a3: "Для эфиров и длинных уроков со сценами OBS сильнее. Здесь задача короче. Ctrl+Alt+R, обвели область, рассказали, стоп, Ctrl+V. Клавиши без плагина, камера без сцены.",
      q4: "Что программа делает с нажатыми клавишами?",
      a4: "Видит нажатия, только пока показ включён кнопкой и на экране рамка записи. Никуда их не записывает и не отправляет. Буквы в стандартных полях пароля Windows не показывает. Перед вводом пароля в браузере нажмите паузу, на паузе ничего не рисуется.",
      q5: "Куда сохраняются записи и уходит ли что-то в сеть?",
      a5: "Записи остаются на вашем компьютере, в папке, которую вы выбрали. Аккаунтов, рекламы и аналитики нет. Копия с сайта через минуту после запуска и потом дважды в день спрашивает у сайта номер новой версии, копия из Store не делает и этого.",
      blueWindow: 'Установщик пока без платной подписи, поэтому Windows может показать синее окно. Нажмите "Подробнее", затем "Выполнить в любом случае". Если не хотите этого окна, ',
      blueWindowStore: "ставьте из Microsoft Store",
      authorTitle: "Кто делает",
      authorBody: "Делаю программу сам. Я Ростислав, 3D-художник и AI-продюсер, среди моих проектов Atomic Heart и S.T.A.L.K.E.R. 2. Каждый день записываю экран для команды и сделал инструмент, которым самому хочется пользоваться. Пишите на ",
      downloadTitle: "Скачайте Rostislove Recorder",
      downloadBody: "Бесплатно, для Windows 10 и 11.",
      download: "Скачать",
      payHint: "Понимаем, сначала хочется попробовать. Если понравится, возвращайтесь и поддержите.",
      payLabel: "Выберите сумму",
      freeAmount: "Бесплатно",
      custom: "Своя сумма",
      customLabel: "Своя сумма в долларах",
      payButton: "Оплатить $",
      freeButton: "Скачать",
      theme: "Оформление",
      themeDark: "Тёмная",
      themePorcelain: "Фарфор",
      installer: "Установщик для Windows 10 и 11",
      windowsNote: 'Если Windows покажет синее окно, нажмите "Подробнее", потом "Выполнить в любом случае".',
      supportTitle: "Поддержите автора",
      supportBody: "Программа бесплатная. Если нравится, можно поддержать автора.",
      supportButton: "Поддержать",
      privacy: "Политика конфиденциальности",
      ffmpeg: "Внутри работает FFmpeg по ",
      license: "лицензии GPL v3",
      back: "На главную",
      scene: "Запись окна Blender: нажатые клавиши на табличках, лицо автора в кружке камеры и панель записи",
      description: "Бесплатная запись экрана для Windows 10 и 11. Нажатые клавиши и клики видны прямо в ролике, камера кружком, ролик сразу в буфере. Без водяного знака."
    },
    en: {
      skip: "Skip to content",
      language: "Language",
      slogan: "Record with love",
      intro: "Free for Windows. Shortcuts and clicks appear right in the video, next to your face in the camera circle. When you stop, the clip is already on your clipboard, so Ctrl+V puts it in the chat.",
      headline: "The screen recorder that shows what you press",
      pageTitle: "Free Windows screen recorder that shows your keystrokes",
      store: "Get it from Microsoft Store",
      platform: "Windows 10 and 11, 107 MB, version {version}. No account, no ads, no watermark.",
      features: "What it does",
      keysTitle: "Keys you can see",
      keysBody: "Shortcuts and mouse clicks appear as labels right in the video, so nobody has to ask what you pressed.",
      clipTitle: "Stop, Ctrl+V, and it's in the chat",
      clipBody: "When you stop, the clip is already on your clipboard. A GIF for a ticket, a README or Discord takes one button.",
      camTitle: "Your face in a circle on top",
      camBody: "Your camera sits over the recording, and your voice with noise reduction and the computer sound go into the same clip.",
      faqTitle: "Questions",
      q1: "Is it really free?",
      a1: "Yes. Everything in the app is free, with no watermark, no account and no time limit. The amount on the download page is optional support, and it doesn't unlock anything.",
      q2: "Why does Windows show a blue window?",
      a2: 'Windows shows it for every new app without a paid signature. Click "More info", then "Run anyway". If you\'d rather not see it, install from the Microsoft Store, where Microsoft has checked the app and it updates itself.',
      qSafe: "The code is closed. How do I know it's safe?",
      aSafe: "You don't have to take my word for it. The installer from this site has been checked on VirusTotal by dozens of antivirus engines, ",
      aSafeLink: "here is the report for the current version",
      aSafeEnd: ". The Microsoft Store copy was also checked by Microsoft before it was published.",
      q3: "Why not just use OBS?",
      a3: "OBS is better for streams and long tutorials with scenes. This is for shorter jobs. Ctrl+Alt+R, drag a box, talk, stop, Ctrl+V. Keys without a plugin, camera without a scene.",
      q4: "What does it do with the keys I press?",
      a4: "It sees them only while the keys button is on and a recording frame is on screen. It never saves or sends them. It doesn't show letters typed into standard Windows password fields. Before typing a password in a browser, press pause, nothing is drawn while paused.",
      q5: "Where do recordings go, and does anything go online?",
      a5: "Recordings stay on your computer, in the folder you choose. There are no accounts, ads or analytics. The copy from this site checks for a new version a minute after it starts and then twice a day. The Store copy doesn't do even that.",
      blueWindow: 'The installer doesn\'t have a paid signature yet, so Windows may show a blue window. Click "More info", then "Run anyway". If you\'d rather not see it, ',
      blueWindowStore: "install from the Microsoft Store",
      authorTitle: "Who makes it",
      authorBody: "I make this app myself. I'm Rostislav, a 3D artist and AI producer, my projects include Atomic Heart and S.T.A.L.K.E.R. 2. I record my screen for my team every day, and I built the tool I wanted to use. Write to me at ",
      downloadTitle: "Download Rostislove Recorder",
      downloadBody: "Free, for Windows 10 and 11.",
      download: "Download",
      payHint: "We get that you want to try it first. If you like it, come back and support it.",
      payLabel: "Choose an amount",
      freeAmount: "Free",
      custom: "Your amount",
      customLabel: "Your amount in dollars",
      payButton: "Pay $",
      freeButton: "Download",
      theme: "Theme",
      themeDark: "Dark",
      themePorcelain: "Porcelain",
      installer: "Installer for Windows 10 and 11",
      windowsNote: 'If Windows shows a blue window, choose "More info", then "Run anyway".',
      supportTitle: "Support the author",
      supportBody: "The program is free. If you enjoy it, you can support its author.",
      supportButton: "Support the author",
      privacy: "Privacy policy",
      ffmpeg: "Powered by FFmpeg under the ",
      license: "GPL v3 license",
      back: "Back to home",
      scene: "Recording a Blender window: pressed keys on labels, the author's face in the camera circle and the recording panel",
      description: "Free screen recorder for Windows 10 and 11. Keys and clicks show right in the video, camera in a circle, clip copied on stop. No watermark, no account."
    }
  };

  const storageKey = "rostislove-language";
  const isPrivacy = document.body.dataset.page === "privacy";
  // The main page has an address for each language since 6 December 2026: / in English, /ru/ in Russian, so search
  // engines index both. "home" says which one this is; the privacy page has none and switches its text in place.
  // The root still follows the visitor's language in place, as before. The pages for search queries (body
  // data-page="article") are written in one language each, and RU and EN lead to the twin page named in hreflang.
  // Paths go from the folder of site.js, which is the root of the site on every page.
  const home = document.documentElement.dataset.home;
  const isArticle = document.body.dataset.page === "article";
  const own = home || (isArticle ? document.documentElement.lang : null);
  const fixedLanguage = own === "ru" || isArticle ? own : null;
  const root = new URL("./", document.currentScript?.src || location.href);
  const local = address => new URL(new URL(address).pathname.replace(/^\//, "") + (location.protocol === "file:" ? "index.html" : ""), root).href;
  const pageOf = lang => local(lang === "ru" ? "https://rostislove.app/ru/" : "https://rostislove.app/");
  const homeLinks = [...document.querySelectorAll('a[href="index.html"], a[href="./"], a[href="../"]')];
  const privacyLinks = [...document.querySelectorAll('a[href*="privacy.html"]')];
  let language;
  let configuration = {};
  // The version in the line under the download button comes from version.json, the file the app checks for updates,
  // so the page never names an old one; 2.10 until it has loaded.
  // Its sha256 is the hash of that installer, and the VirusTotal link in the questions is built from it,
  // so each release needs the new hash there and the new file uploaded to VirusTotal.
  let siteVersion = "2.10";
  fetch(new URL("version.json", root), { cache: "no-store" }).then(r => r.json()).then(j => {
    const report = document.getElementById("virustotal");
    if (report && /^[0-9a-f]{64}$/i.test(j.sha256 || "")) report.href = `https://www.virustotal.com/gui/file/${j.sha256.toLowerCase()}`;
    const parts = String(j.version || "").split(".");
    if (parts.length >= 2) { siteVersion = parts[2] && parts[2] !== "0" ? parts.slice(0, 3).join(".") : parts.slice(0, 2).join("."); if (language) setLanguage(language); }
  }).catch(() => {});

  function preferredLanguage() {
    if (fixedLanguage) return fixedLanguage;
    let stored;
    try { stored = localStorage.getItem(storageKey); } catch {}
    const requested = params.get("lang");
    if (requested === "ru" || requested === "en") return requested;
    if (stored === "ru" || stored === "en") return stored;
    return (navigator.language || "en").toLowerCase().startsWith("ru") ? "ru" : "en";
  }

  function setLanguage(next, remember = false) {
    language = next === "ru" ? "ru" : "en";
    const text = copy[language];
    document.documentElement.lang = language;
    document.querySelectorAll("[data-text]").forEach(node => {
      if (text[node.dataset.text] !== undefined) node.textContent = text[node.dataset.text].replace("{version}", siteVersion);
    });
    document.querySelectorAll("[data-label]").forEach(node => node.setAttribute("aria-label", text[node.dataset.label]));
    document.querySelectorAll("[data-language]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    document.querySelectorAll("[data-policy]").forEach(article => { article.hidden = article.dataset.policy !== language; });
    homeLinks.forEach(link => { link.href = language === "ru" ? pageOf("ru") : `${pageOf("en")}?lang=en`; });
    privacyLinks.forEach(link => { link.href = new URL(`privacy.html?lang=${language}`, root).href; });
    const scene = document.getElementById("scene");
    if (scene) {
      scene.src = new URL(`images/scene-${language === "ru" ? "ru" : "en"}.png`, root).href;
      scene.alt = text.scene;
    }
    document.querySelectorAll("[data-store]").forEach(img => {
      img.closest(".store").classList.remove("loaded");
      // Microsoft keeps the Russian badge as "ru", not "ru-ru" (that one answers 404).
      img.src = `https://get.microsoft.com/images/${language === "ru" ? "ru" : "en-us"}%20${document.documentElement.dataset.theme === "porcelain" ? "light" : "dark"}.svg`;
    });
    updatePay();
    if (!isArticle) {
      document.title = isPrivacy ? `${text.privacy} | Rostislove Recorder` : `${text.pageTitle} | Rostislove Recorder`;
      const description = document.querySelector('meta[name="description"]');
      if (description) description.content = isPrivacy ? `${text.privacy}. Rostislove Recorder.` : text.description;
    }
    if (remember) {
      try { localStorage.setItem(storageKey, language); } catch {}
      try {
        const address = new URL(location.href);
        address.searchParams.set("lang", language);
        history.replaceState(null, "", address);
      } catch {}
    }
  }

  // The amount works as on PureRef: $10 is chosen, $5, Free and your own amount are next to it. Above zero the button
  // opens Gumroad with that amount filled in; at zero it turns into Download, starts the installer and shows the Store below.
  // Free stands in sight (Rostislav, 26 November 2026): hidden behind a typed zero, people took the app for a paid one.
  // Free chosen by default was tried on 5 December 2026 and taken back the same evening: with no amount chosen, nobody
  // would support the app, and Free is right there anyway (Rostislav).
  const payButton = document.getElementById("pay-button");
  const customAmount = document.getElementById("custom-amount");
  const downloads = document.getElementById("downloads");

  function chosenAmount() {
    const picked = document.querySelector('input[name="amount"]:checked');
    if (!picked) return 0;
    const value = picked.value === "custom" ? Number(String(customAmount.value).replace(",", ".")) : Number(picked.value);
    return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : 0;
  }

  function updatePay() {
    if (!payButton) return;
    const text = copy[language];
    const amount = chosenAmount();
    payButton.textContent = amount > 0 ? `${text.payButton}${amount}` : text.freeButton;
  }

  function pay() {
    const amount = chosenAmount();
    const shop = configuration.GUMROAD_URL;
    if (amount > 0 && shop) {
      location.href = `${shop}${shop.includes("?") ? "&" : "?"}price=${amount}&wanted=true`;
      return;
    }
    downloads.hidden = false;
    downloads.scrollIntoView({ behavior: "smooth", block: "nearest" });
    // At zero the button downloads the installer at once (27 November 2026): people pressed Download, saw no file
    // and thought the button was broken. The Store stays below for those who prefer it.
    if (configuration.EXE_URL) location.href = configuration.EXE_URL;
  }

  if (payButton) {
    document.querySelectorAll('input[name="amount"]').forEach(input => input.addEventListener("change", updatePay));
    customAmount.addEventListener("focus", () => { customAmount.closest("label").querySelector("input[type=radio]").checked = true; updatePay(); });
    customAmount.addEventListener("input", () => { customAmount.closest("label").querySelector("input[type=radio]").checked = true; updatePay(); });
    payButton.addEventListener("click", pay);
  }

  // The top Download button glides down to the amounts (27 November 2026). CSS scroll-behavior jumped at once in
  // Rostislav's Chrome, so the page moves itself. With animations turned off in Windows it still jumps, as asked.
  // Turning the wheel or touching the screen stops the glide. The skip link keeps the plain jump, it moves focus.
  // An old style.css with scroll-behavior: smooth can still sit in a cache; inline auto keeps each step instant.
  document.documentElement.style.scrollBehavior = "auto";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let glide = 0;
  function glideTo(target, gap = 32) {
    cancelAnimationFrame(glide);
    const top = document.documentElement.scrollHeight - innerHeight;
    const end = Math.max(0, Math.min(target.getBoundingClientRect().top + scrollY - gap, top));
    const start = scrollY;
    const distance = end - start;
    if (calm.matches || Math.abs(distance) < 2) { window.scrollTo(0, end); return; }
    const duration = Math.min(900, 400 + Math.abs(distance) * 0.2);
    const began = performance.now();
    const step = now => {
      const t = Math.min(1, (now - began) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
      window.scrollTo(0, start + distance * eased);
      if (t < 1) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  }
  ["wheel", "touchstart"].forEach(type => window.addEventListener(type, () => cancelAnimationFrame(glide), { passive: true }));
  document.querySelectorAll('a[href^="#"]:not(.skip)').forEach(link => link.addEventListener("click", event => {
    const target = document.getElementById(link.getAttribute("href").slice(1));
    if (!target) return;
    event.preventDefault();
    history.pushState(null, "", link.getAttribute("href"));
    glideTo(target);
  }));

  function webAddress(value) {
    try {
      const url = new URL(String(value || "").trim());
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch { return ""; }
  }

  function applyConfiguration(config) {
    const email = String(config.CONTACT_EMAIL || "").trim();
    configuration = {
      SITE_URL: webAddress(config.SITE_URL),
      STORE_URL: webAddress(config.STORE_URL),
      EXE_URL: webAddress(config.EXE_URL),
      GUMROAD_URL: webAddress(config.GUMROAD_URL),
      CONTACT_EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : ""
    };
    document.querySelectorAll("[data-optional]").forEach(node => { node.hidden = !configuration[node.dataset.optional]; });
    document.querySelectorAll("[data-link]").forEach(link => {
      const key = link.dataset.link;
      const value = configuration[key];
      if (!value) { link.removeAttribute("href"); return; }
      link.href = key === "CONTACT_EMAIL" ? `mailto:${value}` : value;
      if (key === "CONTACT_EMAIL") link.textContent = value;
    });
    // The main pages carry their canonical address in the HTML, the privacy page gets it here.
    if (configuration.SITE_URL && !document.querySelector('link[rel="canonical"]')) {
      const canonical = document.createElement("link");
      canonical.rel = "canonical";
      const base = configuration.SITE_URL.replace(/index\.html$/, "").replace(/\/?$/, "/");
      canonical.href = isPrivacy ? new URL("privacy.html", base).href : base;
      document.head.append(canonical);
    }
    // Without a Gumroad link the amounts step aside: the download is free and shown at once.
    const free = !configuration.GUMROAD_URL;
    document.querySelectorAll("[data-paid]").forEach(node => { node.hidden = free; });
    const hint = document.getElementById("pay-hint");
    if (hint) {
      hint.dataset.text = free ? "downloadBody" : "payHint";
      if (language) hint.textContent = copy[language][hint.dataset.text];
    }
    if (free && downloads) downloads.hidden = false;
    document.body.dataset.configReady = "true";
  }

  document.querySelectorAll("[data-store]").forEach(img => {
    img.addEventListener("load", () => img.closest(".store").classList.add("loaded"));
    img.addEventListener("error", () => img.closest(".store").classList.remove("loaded"));
  });
  // On a page with its own language the other language is the other address from hreflang: RU on / opens /ru/,
  // EN on a Russian search page opens its English twin.
  document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => {
    const next = button.dataset.language === "ru" ? "ru" : "en";
    const twin = own && next !== own && document.querySelector(`link[rel="alternate"][hreflang="${next}"]`);
    if (twin) {
      try { localStorage.setItem(storageKey, next); } catch {}
      location.href = local(twin.href);
      return;
    }
    if (fixedLanguage) return;
    setLanguage(next, true);
  }));

  // Two themes as in the program: the dark one and warm porcelain. The choice is remembered; the head of each page
  // applies it before the first paint.
  const themeKey = "rostislove-theme";
  function setTheme(next, remember = false) {
    const theme = next === "porcelain" ? "porcelain" : "dark";
    if (theme === "porcelain") document.documentElement.dataset.theme = "porcelain";
    else delete document.documentElement.dataset.theme;
    document.querySelectorAll("[data-theme-choice]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme)));
    if (remember) { try { localStorage.setItem(themeKey, theme); } catch {} }
    if (language) setLanguage(language);
  }
  document.querySelectorAll("[data-theme-choice]").forEach(button => button.addEventListener("click", () => setTheme(button.dataset.themeChoice, true)));
  setTheme(document.documentElement.dataset.theme === "porcelain" ? "porcelain" : "dark");
  setLanguage(preferredLanguage());
  window.addEventListener("storage", event => {
    if (fixedLanguage) return;
    if (event.key === storageKey && (event.newValue === "ru" || event.newValue === "en")) setLanguage(event.newValue);
  });

  if (window.SITE_CONFIG) {
    applyConfiguration(window.SITE_CONFIG);
  } else if (isPrivacy) {
    // Адреса читаются из главной страницы, в том числе при открытии файла с диска.
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.tabIndex = -1;
    frame.setAttribute("aria-hidden", "true");
    const receive = event => {
      if (event.source !== frame.contentWindow || event.data?.type !== "rostislove-config") return;
      if (location.protocol !== "file:" && event.origin !== location.origin) return;
      applyConfiguration(event.data.config || {});
      window.removeEventListener("message", receive);
      frame.remove();
    };
    window.addEventListener("message", receive);
    frame.src = "index.html?config=1";
    document.body.append(frame);
  }
})();
