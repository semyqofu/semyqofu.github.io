(() => {
  const PALETTES = {
    indigo: { ru: 'Индиго', en: 'Indigo', lightMeta: '#4E42C9', darkMeta: '#131218' },
    mint: { ru: 'Мята', en: 'Mint', lightMeta: '#006B54', darkMeta: '#0F1512' },
    terracotta: { ru: 'Терракота', en: 'Terracotta', lightMeta: '#B34E00', darkMeta: '#19120E' },
    sky: { ru: 'Небо', en: 'Sky', lightMeta: '#00639B', darkMeta: '#101418' },
  };
  const PALETTE_ORDER = ['indigo', 'mint', 'terracotta', 'sky'];

  const PROJECTS = [
    {
      id: 'qohub',
      name: 'qohub',
      platform: 'android',
      version: 'v1.0.0',
      site: 'https://semyqofu.github.io/qohub/',
      repo: 'https://github.com/semyqofu/qohub',
      ru: 'Личный магазин Android-приложений с GitHub API и обновлением APK',
      en: 'Personal Android app store with GitHub API & APK updates',
    },
    {
      id: 'aliasyou',
      name: 'Alias You',
      platform: 'android',
      version: 'v2.2.2',
      site: 'https://semyqofu.github.io/AliasYou/',
      repo: 'https://github.com/semyqofu/AliasYou',
      ru: 'Игра в слова с ИИ (Gemini/GigaChat) и 10 000+ слов офлайн',
      en: 'Party word game with Gemini/GigaChat AI and 10,000+ offline words',
    },
    {
      id: 'sswi',
      name: 'SSWI',
      platform: 'linux',
      version: 'C11 · Wayland',
      site: 'https://semyqofu.github.io/sswi',
      repo: 'https://github.com/semyqofu/sswi',
      ru: 'Сезонный оверлей для Hyprland: снег, сакура, лето и дождь',
      en: 'Seasonal Wayland overlay: snow, sakura, summer meadow & rain',
    },
    {
      id: 'secuex',
      name: 'Secuex',
      platform: 'android',
      version: 'v0.2.0',
      site: 'https://semyqofu.github.io/secuex/',
      repo: 'https://github.com/semyqofu/secuex',
      ru: 'Matrix-клиент на чистом Kotlin с Olm/Megolm E2EE и LRA',
      en: 'Pure Kotlin Matrix client with Olm/Megolm E2EE & LRA haptics',
    },
    {
      id: 'exprule',
      name: 'Exprule',
      platform: 'android',
      version: 'v2.0.0',
      site: 'https://semyqofu.github.io/exprule/',
      repo: 'https://github.com/semyqofu/Exprule',
      ru: 'Мульти-источниковый Booru-просмотрщик в M3E: 8 источников, истории и ExoPlayer',
      en: 'Multi-source M3E Booru viewer: 8 sources, stories & ExoPlayer',
    },
    {
      id: 'exschool',
      name: 'Exschool',
      platform: 'android',
      version: 'v1.0.0',
      site: 'https://semyqofu.github.io/exschool/',
      repo: 'https://github.com/semyqofu/exschool',
      ru: 'Дневник «Моя школа» в M3E: оценки с весами и AES-256-GCM',
      en: 'My School diary in M3E: weighted grades & AES-256-GCM',
    },
  ];

  const I18N = {
    ru: {
      'nav.terminal': 'Терминал',
      'nav.projects': 'Проекты',
      'nav.about': 'Подход',
      'hero.eyebrow': 'Material 3 Expressive · Android & Linux · dev hub',
      'hero.title': 'Привет, я semyqofu — начинающий разработчик',
      'hero.subtitle': 'Пишу лёгкие и живые приложения на <strong>Kotlin</strong>, <strong>Jetpack Compose</strong> (Material 3 Expressive) и нативном <strong>C11</strong> для Linux Wayland. Попробуйте интерактивный терминал — нажмите <code>whoami</code>, чтобы познакомиться ближе.',
      'hero.whoami': 'Запустить whoami',
      'hero.projectsBtn': 'Мои проекты',
      'stats.projectsLabel': 'Проекты',
      'stats.stackLabel': 'Стек',
      'stats.designLabel': 'Стиль',
      'term.status': 'zsh · interactive',
      'term.inputLabel': 'Команда терминала',
      'term.placeholder': 'Введи whoami или help…',
      'term.caption': 'Нажмите <strong>whoami</strong> или введите свою команду — поддерживаются история (↑/↓) и <code>Tab</code>.',
      'projects.kicker': 'Проекты',
      'projects.title': 'Сделано с вниманием к деталям',
      'projects.lead': 'Инструменты для повседневных задач, общения, игр в компании и уютного Linux-десктопа — все с открытым исходным кодом.',
      'projects.filterAll': 'Все · 6',
      'projects.filterAndroid': 'Android · 5',
      'projects.filterLinux': 'Linux · 1',
      'projects.openSite': 'Открыть сайт',
      'proj.qohub.desc': 'Личный магазин Android-приложений с GitHub в дизайне M3 Expressive: живые релизы и APK через GitHub API, локализованная документация RU/EN, отслеживание установленных версий, 4 палитры и AMOLED-режим.',
      'proj.exschool.desc': 'Лёгкий клиент для электронного дневника «Моя школа» (gosuslugi.ru/school) в дизайне M3 Expressive: расписание со свайпами, домашние задания с морфингом карточек, оценки с весами, посещаемость и шифрование сессии AES-256-GCM.',
      'proj.secuex.desc': 'Matrix-клиент на чистом Kotlin без тяжёлого Rust SDK: оптимистичная отправка, экспериментальный Olm/Megolm E2EE, фоновый онлайн и уведомления, свои папки, смена языка без моргания и настроенный LRA-виброотклик.',
      'proj.aliasyou.desc': 'Яркая игра в слова для компании со свайпами и пружинной физикой M3E. Генерирует уникальные колоды через Google Gemini и Сбер GigaChat, либо работает полностью офлайн с базой из 10 000+ слов (RU/EN, 5 уровней).',
      'proj.sswi.desc': 'Лёгкий нативный сезонный оверлей на C11 для Hyprland и композиторов с wlr-layer-shell. Зима с сугробами, интерактивными снеговиками, трактором и салютом; весенняя сакура; летний луг с бабочками, одуванчиками и светлячками; осенний листопад и дождь. VSync, 0.0% CPU на паузе, трей и CLI.',
      'proj.sswi.chipSeasons': '4 сезона',
      'proj.exprule.desc': 'Мульти-источниковый Booru-просмотрщик на Kotlin и Jetpack Compose в дизайне M3 Expressive: разные источники (Zerochan, Alcy, yande.re, Konachan, Danbooru, waifu.im, Gelbooru, Rule34) в одной ленте, поиск по тегам, читалка историй с закладками, Media3 ExoPlayer и RU/EN без моргания.',
      'proj.exprule.chipSources': '8 источников',
      'about.kicker': 'О подходе',
      'about.title': 'Зачем и как я всё это делаю',
      'about.soulTitle': 'Для себя, друзей и души',
      'about.soulText': 'Каждый проект начинается с реального желания: удобного дневника без тормозов, живого Matrix-клиента без тяжеловесных обёрток, игры для посиделок или снега на рабочем столе Linux. Без рекламы, трекеров и лишней мишуры.',
      'about.m3eTitle': 'Material 3 Expressive',
      'about.m3eText': 'Тональные поверхности, органические формы, пружинная физика, адаптивные палитры и аккуратный виброотклик — интерфейс должен быть тактильным и приятным.',
      'about.perfTitle': 'Лёгкость и приватность',
      'about.perfText': 'Нативный C11 на десктопе, чистый Kotlin на Android, шифрование токенов через Android Keystore (AES-256-GCM) и минимум зависимостей.',
      'cta.kicker': 'Открытый код',
      'cta.title': 'Заглядывайте в репозитории на GitHub',
      'cta.text': 'Исходный код, свежие релизы APK и инструкции по сборке живут в моём профиле. Буду рад звёздам, идеям и баг-репортам.',
      'cta.copyUrl': 'Копировать ссылку',
      'snack.copied': 'Ссылка скопирована',
      'snack.palette': 'Палитра: ',
    },
    en: {
      'nav.terminal': 'Terminal',
      'nav.projects': 'Projects',
      'nav.about': 'Approach',
      'hero.eyebrow': 'Material 3 Expressive · Android & Linux · dev hub',
      'hero.title': 'Hi, I’m semyqofu — building apps for life and the soul',
      'hero.subtitle': 'I craft lightweight, tactile apps with <strong>Kotlin</strong>, <strong>Jetpack Compose</strong> (Material 3 Expressive), and native <strong>C11</strong> for Linux Wayland. Try the interactive terminal — click <code>whoami</code> to say hello.',
      'hero.whoami': 'Run whoami',
      'hero.projectsBtn': 'View projects',
      'stats.projectsLabel': 'Projects',
      'stats.stackLabel': 'Stack',
      'stats.designLabel': 'Style',
      'term.status': 'zsh · interactive',
      'term.inputLabel': 'Terminal command',
      'term.placeholder': 'Type whoami or help…',
      'term.caption': 'Click <strong>whoami</strong> or type a command — supports history (↑/↓) and <code>Tab</code> autocomplete.',
      'projects.kicker': 'Projects',
      'projects.title': 'Built with care for every detail',
      'projects.lead': 'Open-source tools for everyday life, messaging, party games, and a cozy Linux desktop.',
      'projects.filterAll': 'All · 6',
      'projects.filterAndroid': 'Android · 5',
      'projects.filterLinux': 'Linux · 1',
      'projects.openSite': 'Open site',
      'proj.qohub.desc': 'Personal Android app store for GitHub projects in M3 Expressive: live releases & APK installer via GitHub API, localized RU/EN docs, installed version tracking, 4 palettes, and AMOLED mode.',
      'proj.exschool.desc': 'Lightweight Android client for the “My School” diary (gosuslugi.ru/school) in M3 Expressive: swipeable schedule, morphing homework cards, weighted grades, attendance, and AES-256-GCM session encryption.',
      'proj.secuex.desc': 'Pure Kotlin Matrix client without a heavy Rust SDK: optimistic sending, experimental Olm/Megolm E2EE, persistent online sync & notifications, custom folders, flicker-free language switching, and tuned LRA haptics.',
      'proj.aliasyou.desc': 'Vibrant party word game with M3E swipe spring physics. Generates unique decks via Google Gemini and Sber GigaChat, or plays fully offline with 10,000+ words (RU/EN, 5 difficulty modes).',
      'proj.sswi.desc': 'Lightweight native C11 seasonal overlay for Hyprland and wlr-layer-shell compositors. Winter snowdrifts, interactive snowmen, snowplow & fireworks; spring sakura; summer meadow with butterflies & fireflies; autumn leaves & rain. VSync, 0.0% idle CPU, tray & CLI.',
      'proj.sswi.chipSeasons': '4 seasons',
      'proj.exprule.desc': 'Multi-source Booru viewer built with Kotlin and Jetpack Compose in M3 Expressive: various sources (Zerochan, Alcy, yande.re, Konachan, Danbooru, waifu.im, Gelbooru, Rule34) in one feed, tag search, tiled story reader with bookmarks, Media3 ExoPlayer, and flicker-free RU/EN.',
      'proj.exprule.chipSources': '8 sources',
      'about.kicker': 'Approach',
      'about.title': 'Why and how I build things',
      'about.soulTitle': 'For myself, friends & the soul',
      'about.soulText': 'Every app starts from a real itch: a snappy school diary, a clean Matrix client without bulky wrappers, a word game for game nights, or snow on my Linux desktop. Zero ads, zero trackers.',
      'about.m3eTitle': 'Material 3 Expressive',
      'about.m3eText': 'Tonal surfaces, organic shapes, spring motion, adaptive color palettes, and crisp haptics — interfaces should feel tactile and joyful.',
      'about.perfTitle': 'Lightweight & private',
      'about.perfText': 'Native C11 on desktop, pure Kotlin on Android, encrypted token storage via Android Keystore (AES-256-GCM), and minimal dependencies.',
      'cta.kicker': 'Open source',
      'cta.title': 'Explore the repos on GitHub',
      'cta.text': 'Source code, APK releases, and build instructions live on my GitHub profile. Stars, ideas, and bug reports are always welcome.',
      'cta.copyUrl': 'Copy link',
      'snack.copied': 'Link copied',
      'snack.palette': 'Palette: ',
    },
  };

  const COMMANDS = [
    'whoami',
    'ls projects',
    'projects',
    'stack',
    'neofetch',
    'links',
    'help',
    'clear',
    'date',
    'echo',
    'open qohub',
    'open aliasyou',
    'open sswi',
    'open secuex',
    'open exprule',
    'open exschool',
    'theme dark',
    'theme light',
    'lang ru',
    'lang en',
    'palette indigo',
    'palette mint',
    'palette terracotta',
    'palette sky',
  ];

  let lang = 'ru';
  let history = [];
  let historyIndex = -1;
  let snackbarTimer = null;

  try {
    const savedLang = localStorage.getItem('semyqofu-lang');
    if (savedLang === 'ru' || savedLang === 'en') lang = savedLang;
  } catch (_) {}

  const root = document.documentElement;
  const metaTheme = document.getElementById('metaThemeColor');
  const langLabel = document.getElementById('langLabel');
  const termScreen = document.getElementById('termScreen');
  const termOutput = document.getElementById('termOutput');
  const termForm = document.getElementById('termForm');
  const termInput = document.getElementById('termInput');
  const snackbar = document.getElementById('snackbar');

  function isDarkActive() {
    const explicit = root.getAttribute('data-theme');
    if (explicit === 'dark') return true;
    if (explicit === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function updateMetaThemeColor() {
    if (!metaTheme) return;
    const p = root.getAttribute('data-palette') || 'indigo';
    const def = PALETTES[p] || PALETTES.indigo;
    metaTheme.setAttribute('content', isDarkActive() ? def.darkMeta : def.lightMeta);
  }

  function showSnackbar(message) {
    if (!snackbar) return;
    snackbar.textContent = message;
    snackbar.hidden = false;
    clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(() => {
      snackbar.hidden = true;
    }, 2400);
  }

  function applyLanguage(nextLang) {
    lang = nextLang;
    root.lang = lang;
    try { localStorage.setItem('semyqofu-lang', lang); } catch (_) {}

    if (langLabel) {
      langLabel.textContent = lang === 'ru' ? 'EN' : 'RU';
    }

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && dict[key]) el.setAttribute('placeholder', dict[key]);
    });
  }

  function toggleTheme() {
    const next = isDarkActive() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('semyqofu-theme', next); } catch (_) {}
    updateMetaThemeColor();
  }

  function setPalette(name, notify = true) {
    if (!PALETTES[name]) return;
    root.setAttribute('data-palette', name);
    try { localStorage.setItem('semyqofu-palette', name); } catch (_) {}
    updateMetaThemeColor();
    if (notify) {
      showSnackbar(I18N[lang]['snack.palette'] + PALETTES[name][lang]);
    }
  }

  function cyclePalette() {
    const current = root.getAttribute('data-palette') || 'indigo';
    const next = PALETTE_ORDER[(PALETTE_ORDER.indexOf(current) + 1) % PALETTE_ORDER.length];
    setPalette(next, true);
  }

  // ---- Terminal Helpers ----
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function scrollTermBottom() {
    if (!termScreen) return;
    termScreen.scrollTop = termScreen.scrollHeight;
  }

  function appendWelcome() {
    if (!termOutput) return;
    termOutput.textContent = '';

    const entry = el('div', 'term-entry');
    const banner = el('div', 'term-banner');

    const title = el('p', 'term-line');
    title.append(el('span', 'term-banner__accent', 'semyqofu.github.io'));
    title.append(el('span', 'term-banner__muted', ' · M3E shell v1.0'));

    const hint = el('p', 'term-line term-banner__muted');
    hint.textContent = lang === 'ru'
      ? 'Нажми кнопку whoami ниже или введи команду (help — список команд).'
      : 'Click the whoami button below or type a command (help — command list).';

    banner.append(title, hint);
    entry.append(banner);

    const idleLine = el('p', 'term-line term-cmd-echo');
    idleLine.id = 'termIdleLine';
    idleLine.append(el('span', 'term-cmd-echo__prompt', '❯'));
    idleLine.append(el('span', 'term-banner__muted', lang === 'ru' ? ' жду команду ' : ' waiting for input '));
    idleLine.append(el('span', 'term-cursor'));
    entry.append(idleLine);

    termOutput.append(entry);
  }

  function removeIdleLine() {
    const idle = document.getElementById('termIdleLine');
    if (idle) idle.remove();
  }

  function renderWhoami() {
    const wrap = el('div', 'term-whoami-card');

    const head = el('div', 'term-whoami-head');
    const avatar = document.createElement('img');
    avatar.src = 'assets/avatar-cookie.png';
    avatar.className = 'term-whoami-avatar';
    avatar.alt = 'semyqofu';
    avatar.width = 44;
    avatar.height = 44;
    const headText = el('div');
    headText.append(el('div', 'term-whoami-name', 'semyqofu'));
    headText.append(el(
      'div',
      'term-whoami-role',
      lang === 'ru' ? 'программист · indie dev' : 'developer · indie dev'
    ));
    head.append(avatar, headText);

    const kv = el('div', 'term-kv');
    const rows = lang === 'ru'
      ? [
          ['bio', 'Делаю приложения — полезные для себя, друзей и просто для души. Без рекламы и лишней суеты.'],
          ['stack', 'Kotlin, Jetpack Compose, Material 3 Expressive, C11, Wayland / Hyprland'],
          ['focus', 'Нативная скорость, приватность, шифрование и тактильный UI'],
          ['apps', 'qohub, Alias You, SSWI, Secuex, Exprule, Exschool'],
        ]
      : [
          ['bio', 'Building apps that are genuinely useful — for myself, friends, and simply for the soul. No ads, no clutter.'],
          ['stack', 'Kotlin, Jetpack Compose, Material 3 Expressive, C11, Wayland / Hyprland'],
          ['focus', 'Native speed, privacy, encryption, and tactile UI'],
          ['apps', 'qohub, Alias You, SSWI, Secuex, Exprule, Exschool'],
        ];

    rows.forEach(([k, v]) => {
      kv.append(el('span', 'term-kv__k', k + ':'));
      kv.append(el('span', 'term-kv__v', v));
    });

    const footerLine = el('p', 'term-line term-banner__muted');
    const jumpProjects = el('button', 'term-inline-link', lang === 'ru' ? '→ перейти к проектам' : '→ jump to projects');
    jumpProjects.type = 'button';
    jumpProjects.addEventListener('click', () => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
    const sep = document.createTextNode('  ·  ');
    const ghLink = el('a', 'term-inline-link', 'github.com/semyqofu');
    ghLink.href = 'https://github.com/semyqofu';
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    footerLine.append(jumpProjects, sep, ghLink);

    wrap.append(head, kv, footerLine);
    return wrap;
  }

  function renderProjectsList() {
    const list = el('div', 'term-list');
    PROJECTS.forEach((p) => {
      const a = el('a', 'term-proj-row');
      a.href = p.site;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const left = el('span');
      left.append(el('span', 'term-proj-name', p.name));
      left.append(document.createTextNode('  '));
      left.append(el('span', 'term-proj-meta', p.version));

      const right = el('span', 'term-banner__accent', '↗');
      a.append(left, right);
      list.append(a);
    });
    return list;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;

    history.unshift(cmd);
    if (history.length > 30) history.pop();
    historyIndex = -1;

    const lower = cmd.toLowerCase();

    if (lower === 'clear' || lower === 'cls') {
      appendWelcome();
      return;
    }

    removeIdleLine();

    const entry = el('div', 'term-entry');
    const echo = el('p', 'term-line term-cmd-echo');
    echo.append(el('span', 'term-cmd-echo__prompt', '❯'));
    echo.append(document.createTextNode(cmd));
    entry.append(echo);

    if (lower === 'whoami') {
      entry.append(renderWhoami());
    } else if (lower === 'ls' || lower === 'ls projects' || lower === 'projects') {
      const intro = el('p', 'term-line term-banner__muted', lang === 'ru'
        ? `Найдено проектов: ${PROJECTS.length} (кликни, чтобы открыть):`
        : `Found ${PROJECTS.length} projects (click to open):`);
      entry.append(intro, renderProjectsList());
    } else if (lower === 'stack') {
      const box = el('div', 'term-banner');
      const kv = el('div', 'term-kv');
      [
        ['android', 'Kotlin · Jetpack Compose · Material 3 Expressive · Coroutines'],
        ['linux', 'C11 · Cairo · gtk-layer-shell · Wayland / Hyprland'],
        ['crypto', 'Android Keystore (AES-256-GCM) · Bouncy Castle (Olm/Megolm)'],
        ['media', 'Media3 ExoPlayer · Coil · Retrofit · OkHttp'],
      ].forEach(([k, v]) => {
        kv.append(el('span', 'term-kv__k', k + ':'));
        kv.append(el('span', 'term-kv__v', v));
      });
      box.append(kv);
      entry.append(box);
    } else if (lower === 'neofetch') {
      const box = el('div', 'term-banner');
      const kv = el('div', 'term-kv');
      [
        ['user', 'semyqofu@github.io'],
        ['os', 'Android (M3E) + Arch / CachyOS Wayland'],
        ['shell', 'semyqofu-web-zsh 1.0'],
        ['theme', `${(root.getAttribute('data-palette') || 'indigo')} (${isDarkActive() ? 'dark' : 'light'})`],
        ['lang', lang.toUpperCase()],
        ['repos', `${PROJECTS.length} featured`],
      ].forEach(([k, v]) => {
        kv.append(el('span', 'term-kv__k', k));
        kv.append(el('span', 'term-kv__v', v));
      });
      box.append(kv);
      entry.append(box);
    } else if (lower === 'links') {
      const list = el('div', 'term-list');
      [
        ['GitHub', 'https://github.com/semyqofu'],
        ...PROJECTS.map((p) => [p.name, p.site]),
      ].forEach(([label, url]) => {
        const a = el('a', 'term-proj-row');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.append(el('span', 'term-proj-name', label));
        a.append(el('span', 'term-proj-meta', url.replace('https://', '')));
        list.append(a);
      });
      entry.append(list);
    } else if (lower === 'help' || lower === '?') {
      const box = el('div', 'term-banner');
      const kv = el('div', 'term-kv');
      const items = lang === 'ru'
        ? [
            ['whoami', 'кто я и чем занимаюсь'],
            ['ls projects', 'список моих проектов'],
            ['stack', 'технологии и инструменты'],
            ['neofetch', 'сводка окружения'],
            ['links', 'все ссылки на сайты и GitHub'],
            ['open <app>', 'открыть сайт проекта'],
            ['theme dark|light', 'переключить тему'],
            ['palette <name>', 'indigo / mint / terracotta / sky'],
            ['lang ru|en', 'сменить язык'],
            ['clear', 'очистить вывод'],
          ]
        : [
            ['whoami', 'about me & what I build'],
            ['ls projects', 'list featured projects'],
            ['stack', 'languages & tools'],
            ['neofetch', 'environment summary'],
            ['links', 'all project & GitHub links'],
            ['open <app>', 'open a project site'],
            ['theme dark|light', 'switch color mode'],
            ['palette <name>', 'indigo / mint / terracotta / sky'],
            ['lang ru|en', 'switch language'],
            ['clear', 'clear terminal output'],
          ];
      items.forEach(([k, v]) => {
        kv.append(el('span', 'term-kv__k', k));
        kv.append(el('span', 'term-kv__v', v));
      });
      box.append(kv);
      entry.append(box);
    } else if (lower === 'date') {
      entry.append(el('p', 'term-line term-banner__muted', new Date().toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US')));
    } else if (lower.startsWith('echo ')) {
      entry.append(el('p', 'term-line', cmd.slice(5)));
    } else if (lower.startsWith('open ')) {
      const target = lower.slice(5).trim();
      const proj = PROJECTS.find((p) => p.id === target || p.name.toLowerCase() === target);
      if (proj) {
        entry.append(el('p', 'term-line term-banner__accent', (lang === 'ru' ? 'Открываю ' : 'Opening ') + proj.site));
        window.open(proj.site, '_blank', 'noopener,noreferrer');
      } else {
        entry.append(el('p', 'term-line term-banner__muted', lang === 'ru'
          ? `Проект «${target}» не найден. Доступны: ${PROJECTS.map((p) => p.id).join(', ')}`
          : `Project "${target}" not found. Try: ${PROJECTS.map((p) => p.id).join(', ')}`));
      }
    } else if (lower === 'theme dark' || lower === 'theme light') {
      const t = lower.split(' ')[1];
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('semyqofu-theme', t); } catch (_) {}
      updateMetaThemeColor();
      entry.append(el('p', 'term-line term-banner__accent', (lang === 'ru' ? 'Тема переключена: ' : 'Theme set to: ') + t));
    } else if (lower.startsWith('palette ')) {
      const name = lower.slice(8).trim();
      if (PALETTES[name]) {
        setPalette(name, false);
        entry.append(el('p', 'term-line term-banner__accent', (lang === 'ru' ? 'Палитра: ' : 'Palette: ') + PALETTES[name][lang]));
      } else {
        entry.append(el('p', 'term-line term-banner__muted', 'indigo | mint | terracotta | sky'));
      }
    } else if (lower === 'lang ru' || lower === 'lang en') {
      applyLanguage(lower.split(' ')[1]);
      entry.append(el('p', 'term-line term-banner__accent', 'Language: ' + lang.toUpperCase()));
    } else if (lower === 'sudo' || lower.startsWith('sudo ')) {
      entry.append(el('p', 'term-line term-banner__muted', lang === 'ru'
        ? 'semyqofu уже в sudoers (но здесь достаточно whoami 😄)'
        : 'semyqofu is already in sudoers (try whoami instead 😄)'));
    } else {
      entry.append(el('p', 'term-line term-banner__muted', lang === 'ru'
        ? `command not found: ${cmd} — введи help или нажми whoami`
        : `command not found: ${cmd} — type help or click whoami`));
    }

    termOutput.append(entry);
    scrollTermBottom();
  }

  // ---- Project Filter ----
  function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-chip');
    const cards = document.querySelectorAll('.project-card');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        cards.forEach((card) => {
          const platform = card.getAttribute('data-platform');
          card.hidden = filter !== 'all' && platform !== filter;
        });
      });
    });
  }

  // ---- Subtle Scroll Reveal ----
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    items.forEach((item) => item.classList.add('is-ready'));
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach((item) => obs.observe(item));
  }

  // ---- Event Wiring ----
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('paletteCycleBtn')?.addEventListener('click', cyclePalette);
  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLanguage(lang === 'ru' ? 'en' : 'ru');
  });

  document.getElementById('heroWhoamiBtn')?.addEventListener('click', () => {
    document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    runCommand('whoami');
    termInput?.focus({ preventScroll: true });
  });

  document.getElementById('termClearTopBtn')?.addEventListener('click', () => runCommand('clear'));

  document.querySelectorAll('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) runCommand(cmd);
      termInput?.focus({ preventScroll: true });
    });
  });

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!termInput) return;
    const val = termInput.value;
    termInput.value = '';
    runCommand(val);
  });

  termInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex += 1;
        termInput.value = history[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex -= 1;
        termInput.value = history[historyIndex];
      } else {
        historyIndex = -1;
        termInput.value = '';
      }
    } else if (e.key === 'Tab') {
      const val = termInput.value.trim().toLowerCase();
      if (!val) return;
      const match = COMMANDS.find((c) => c.startsWith(val));
      if (match) {
        e.preventDefault();
        termInput.value = match;
      }
    }
  });

  document.getElementById('copyUrlBtn')?.addEventListener('click', async () => {
    const url = 'https://semyqofu.github.io/';
    try {
      await navigator.clipboard.writeText(url);
      showSnackbar(I18N[lang]['snack.copied'] + ': ' + url);
    } catch (_) {
      showSnackbar(url);
    }
  });

  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', updateMetaThemeColor);

  // ---- Init ----
  applyLanguage(lang);
  updateMetaThemeColor();
  appendWelcome();
  initFilters();
  initReveal();
})();
