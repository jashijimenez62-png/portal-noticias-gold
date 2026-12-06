(function () {
  'use strict';

  const FALLBACK_IMG = 'assets/fallback-news.svg';
  const PAGE_SIZE = window.AURUM_PAGE_SIZE || 16;

  const I18N = {
    es: {
      searchPlaceholder: 'Buscar noticias, mercados, ciencia...',
      clearSearch: 'Limpiar búsqueda',
      countryLabel: 'País',
      langLabel: 'Idioma',
      withPhoto: 'Con Foto',
      allCountries: 'Todos',
      allLanguages: 'Todos',
      themeToggleTitle: 'Cambiar tema claro/oscuro',
      menuToggleTitle: 'Abrir menú',
      breakingBadge: 'ÚLTIMA HORA',
      cacheLive: 'Caché activa · 0 créditos extra',
      cacheFresh: 'Sincronizado con API · TTL 15 min',
      cacheDemo: 'Modo Demostración',
      demoBanner:
        'Modo Demostración activo: mostrando catálogo editorial curado. Configura NEWSDATA_API_KEY en .env o Vercel para noticias en vivo.',
      categories: {
        top: 'Principales',
        business: 'Negocios',
        technology: 'Tecnología',
        science: 'Ciencia',
        health: 'Salud',
        sports: 'Deportes',
        entertainment: 'Entretenimiento',
        world: 'Mundo'
      },
      readMore: 'Leer más',
      minRead: 'min de lectura',
      wordsLabel: 'palabras',
      prevPage: 'Anterior',
      nextPage: 'Siguiente',
      pageInfo: (p, total) => `Página ${p} de ${total}`,
      emptyTitle: 'No se encontraron noticias para este filtro',
      emptyDesc: 'Prueba con otra categoría, país, idioma o limpia el término de búsqueda.',
      resetFilters: 'Restablecer filtros',
      modalTabFull: 'Noticia Completa',
      modalTabWeb: 'Vista Web',
      closeModal: 'Cerrar',
      officialSource: 'Ir a la fuente oficial',
      keyTakeawaysTitle: 'Puntos Clave / Key Takeaways',
      takeawayFact: 'Hecho central:',
      takeawayContext: 'Contexto y seguimiento:',
      takeawaySources: 'Fuente verificada:',
      originalLangNotice: (orig, active) =>
        `Idioma original: ${orig.toUpperCase()} · Vista adaptada para lectura y voz en ${active.toUpperCase()}.`,
      extractingFull: 'Extrayendo texto completo del artículo desde la fuente original...',
      extractFallbackNote:
        'La fuente externa restringió la extracción directa o el texto ya está resumido. Se muestra el reportaje disponible de forma íntegra.',
      webReload: 'Recargar',
      webBlockedTitle: 'La fuente oficial bloquea la vista incrustada (X-Frame-Options / CSP)',
      webBlockedDesc:
        'Por políticas de seguridad del sitio editorial, esta página no puede mostrarse dentro de un marco embebido.',
      webBackFull: 'Volver a Noticia Completa',
      ttsPlay: 'Escuchar',
      ttsPause: 'Pausar',
      ttsResume: 'Reanudar',
      ttsStop: 'Detener',
      ttsReady: 'Listo para narrar en',
      ttsSpeaking: 'Narrando artículo en',
      ttsPaused: 'Narración en pausa',
      shareWhatsApp: 'WhatsApp',
      shareX: 'Compartir en X',
      shareNative: 'Compartir',
      copyLink: 'Copiar enlace',
      copiedLink: '¡Enlace copiado!',
      justNow: 'Hace unos segundos',
      minsAgo: (n) => `Hace ${n} min`,
      hoursAgo: (n) => `Hace ${n} h`,
      yesterday: 'Ayer',
      daysAgo: (n) => `Hace ${n} días`,
      backTop: 'Volver arriba'
    },
    en: {
      searchPlaceholder: 'Search news, markets, science...',
      clearSearch: 'Clear search',
      countryLabel: 'Country',
      langLabel: 'Language',
      withPhoto: 'With Photo',
      allCountries: 'All',
      allLanguages: 'All',
      themeToggleTitle: 'Toggle light/dark theme',
      menuToggleTitle: 'Toggle menu',
      breakingBadge: 'BREAKING NEWS',
      cacheLive: 'Cache hit · 0 extra credits',
      cacheFresh: 'Synced with API · 15m TTL',
      cacheDemo: 'Demo Mode',
      demoBanner:
        'Demo Mode active: displaying curated editorial feed. Set NEWSDATA_API_KEY in .env or Vercel for live news.',
      categories: {
        top: 'Top Stories',
        business: 'Business',
        technology: 'Technology',
        science: 'Science',
        health: 'Health',
        sports: 'Sports',
        entertainment: 'Entertainment',
        world: 'World'
      },
      readMore: 'Read more',
      minRead: 'min read',
      wordsLabel: 'words',
      prevPage: 'Previous',
      nextPage: 'Next',
      pageInfo: (p, total) => `Page ${p} of ${total}`,
      emptyTitle: 'No articles matched your current filters',
      emptyDesc: 'Try another category, country, language, or clear your search query.',
      resetFilters: 'Reset filters',
      modalTabFull: 'Full Article',
      modalTabWeb: 'Web View',
      closeModal: 'Close',
      officialSource: 'Go to official source',
      keyTakeawaysTitle: 'Key Takeaways',
      takeawayFact: 'Core fact:',
      takeawayContext: 'Context & coverage:',
      takeawaySources: 'Verified source:',
      originalLangNotice: (orig, active) =>
        `Source language: ${orig.toUpperCase()} · Adapted reading & voice mode in ${active.toUpperCase()}.`,
      extractingFull: 'Extracting full article text from the original publisher...',
      extractFallbackNote:
        'The publisher restricted direct scraping or provided a concise feed. Full available report shown below.',
      webReload: 'Reload',
      webBlockedTitle: 'Official source blocks embedded framing (X-Frame-Options / CSP)',
      webBlockedDesc:
        'Due to the publisher security policy, this page cannot be displayed inside an embedded frame.',
      webBackFull: 'Back to Full Article',
      ttsPlay: 'Listen',
      ttsPause: 'Pause',
      ttsResume: 'Resume',
      ttsStop: 'Stop',
      ttsReady: 'Ready to read in',
      ttsSpeaking: 'Reading aloud in',
      ttsPaused: 'Narration paused',
      shareWhatsApp: 'WhatsApp',
      shareX: 'Share on X',
      shareNative: 'Share',
      copyLink: 'Copy link',
      copiedLink: 'Link copied!',
      justNow: 'Just now',
      minsAgo: (n) => `${n}m ago`,
      hoursAgo: (n) => `${n}h ago`,
      yesterday: 'Yesterday',
      daysAgo: (n) => `${n}d ago`,
      backTop: 'Back to top'
    },
    fr: {
      searchPlaceholder: 'Rechercher actualités, marchés, science...',
      clearSearch: 'Effacer la recherche',
      countryLabel: 'Pays',
      langLabel: 'Langue',
      withPhoto: 'Avec photo',
      allCountries: 'Tous',
      allLanguages: 'Toutes',
      themeToggleTitle: 'Basculer thème clair/sombre',
      menuToggleTitle: 'Ouvrir le menu',
      breakingBadge: 'À LA UNE',
      cacheLive: 'Cache actif · 0 crédit supplémentaire',
      cacheFresh: 'Synchronisé avec API · TTL 15 min',
      cacheDemo: 'Mode Démo',
      demoBanner:
        'Mode Démo actif : catalogue éditorial sélectionné. Configurez NEWSDATA_API_KEY dans .env ou Vercel pour le direct.',
      categories: {
        top: 'À la une',
        business: 'Économie',
        technology: 'Technologie',
        science: 'Science',
        health: 'Santé',
        sports: 'Sports',
        entertainment: 'Culture',
        world: 'Monde'
      },
      readMore: 'Lire plus',
      minRead: 'min de lecture',
      wordsLabel: 'mots',
      prevPage: 'Précédent',
      nextPage: 'Suivant',
      pageInfo: (p, total) => `Page ${p} sur ${total}`,
      emptyTitle: 'Aucun article trouvé pour ces filtres',
      emptyDesc: 'Essayez une autre catégorie, un autre pays ou effacez la recherche.',
      resetFilters: 'Réinitialiser les filtres',
      modalTabFull: 'Article Complet',
      modalTabWeb: 'Vue Web',
      closeModal: 'Fermer',
      officialSource: 'Aller à la source officielle',
      keyTakeawaysTitle: 'Points Clés / Key Takeaways',
      takeawayFact: 'Fait principal :',
      takeawayContext: 'Contexte :',
      takeawaySources: 'Source vérifiée :',
      originalLangNotice: (orig, active) =>
        `Langue source : ${orig.toUpperCase()} · Lecture et voix adaptées en ${active.toUpperCase()}.`,
      extractingFull: 'Extraction de l’article complet depuis la source officielle...',
      extractFallbackNote:
        'La source a limité l’extraction directe. Le texte éditorial disponible est affiché intégralement.',
      webReload: 'Actualiser',
      webBlockedTitle: 'La source officielle bloque l’affichage intégré (X-Frame-Options / CSP)',
      webBlockedDesc:
        'Pour des raisons de sécurité de l’éditeur, cette page ne peut pas s’ouvrir dans un cadre intégré.',
      webBackFull: 'Retour à l’article complet',
      ttsPlay: 'Écouter',
      ttsPause: 'Pause',
      ttsResume: 'Reprendre',
      ttsStop: 'Arrêter',
      ttsReady: 'Prêt pour lecture en',
      ttsSpeaking: 'Lecture vocale en',
      ttsPaused: 'Lecture en pause',
      shareWhatsApp: 'WhatsApp',
      shareX: 'Partager sur X',
      shareNative: 'Partager',
      copyLink: 'Copier le lien',
      copiedLink: 'Lien copié !',
      justNow: 'À l’instant',
      minsAgo: (n) => `Il y a ${n} min`,
      hoursAgo: (n) => `Il y a ${n} h`,
      yesterday: 'Hier',
      daysAgo: (n) => `Il y a ${n} j`,
      backTop: 'Haut de page'
    }
  };

  const state = {
    uiLang: localStorage.getItem('aurum_ui_lang') || 'es',
    theme: localStorage.getItem('aurum_theme') || 'dark',
    category: 'top',
    q: '',
    country: 'all',
    language: 'all',
    imageOnly: false,
    page: 1,
    currentArticles: [],
    activeArticle: null,
    activeTab: 'full',
    extractedCache: new Map(),
    translationCache: new Map(),
    tts: {
      playing: false,
      paused: false,
      volume: Number(localStorage.getItem('aurum_tts_vol') ?? 0.9),
      chunks: [],
      chunkIndex: 0
    }
  };

  if (![0, 1].includes(state.tts.volume) && (state.tts.volume < 0 || state.tts.volume > 1)) {
    state.tts.volume = 0.9;
  }

  const cacheManager = new window.NewsCacheManager({ pageSize: PAGE_SIZE });
  const dom = {};

  function cacheDom() {
    dom.header = document.getElementById('stickyHeader');
    dom.searchInput = document.getElementById('searchInput');
    dom.clearSearchBtn = document.getElementById('clearSearchBtn');
    dom.countrySelect = document.getElementById('countrySelect');
    dom.languageSelect = document.getElementById('languageSelect');
    dom.imageToggle = document.getElementById('imageToggle');
    dom.uiLangSelect = document.getElementById('uiLangSelect');
    dom.themeToggleBtn = document.getElementById('themeToggleBtn');
    dom.mobileMenuBtn = document.getElementById('mobileMenuBtn');
    dom.controlsDrawer = document.getElementById('controlsDrawer');
    dom.categoryBar = document.getElementById('categoryBar');
    dom.tickerText = document.getElementById('tickerText');
    dom.cacheStatus = document.getElementById('cacheStatus');
    dom.demoBanner = document.getElementById('demoBanner');
    dom.newsGrid = document.getElementById('newsGrid');
    dom.emptyState = document.getElementById('emptyState');
    dom.resetFiltersBtn = document.getElementById('resetFiltersBtn');
    dom.paginationBar = document.getElementById('paginationBar');

    // Modal
    dom.modalOverlay = document.getElementById('articleModal');
    dom.modalCloseBtn = document.getElementById('modalCloseBtn');
    dom.tabFullBtn = document.getElementById('tabFullBtn');
    dom.tabWebBtn = document.getElementById('tabWebBtn');
    dom.modalOfficialLink = document.getElementById('modalOfficialLink');
    dom.fullViewPanel = document.getElementById('fullViewPanel');
    dom.webViewPanel = document.getElementById('webViewPanel');

    // Full view elements
    dom.modalLangNotice = document.getElementById('modalLangNotice');
    dom.modalBadges = document.getElementById('modalBadges');
    dom.modalTitle = document.getElementById('modalTitle');
    dom.modalMeta = document.getElementById('modalMeta');
    dom.modalHeroImg = document.getElementById('modalHeroImg');
    dom.takeawaysBox = document.getElementById('takeawaysBox');
    dom.modalBodyParagraphs = document.getElementById('modalBodyParagraphs');
    dom.extractionStatus = document.getElementById('extractionStatus');

    // TTS controls
    dom.ttsPlayBtn = document.getElementById('ttsPlayBtn');
    dom.ttsPauseBtn = document.getElementById('ttsPauseBtn');
    dom.ttsStopBtn = document.getElementById('ttsStopBtn');
    dom.ttsDot = document.getElementById('ttsDot');
    dom.ttsStatusText = document.getElementById('ttsStatusText');
    dom.ttsVolDownBtn = document.getElementById('ttsVolDownBtn');
    dom.ttsVolUpBtn = document.getElementById('ttsVolUpBtn');
    dom.ttsVolSlider = document.getElementById('ttsVolSlider');
    dom.ttsVolBadge = document.getElementById('ttsVolBadge');

    // Share buttons
    dom.shareWhatsAppBtn = document.getElementById('shareWhatsAppBtn');
    dom.shareXBtn = document.getElementById('shareXBtn');
    dom.shareNativeBtn = document.getElementById('shareNativeBtn');
    dom.copyLinkBtn = document.getElementById('copyLinkBtn');

    // WebView elements
    dom.webReloadBtn = document.getElementById('webReloadBtn');
    dom.webOfficialBtn = document.getElementById('webOfficialBtn');
    dom.webIframe = document.getElementById('webIframe');
    dom.webBlockedCard = document.getElementById('webBlockedCard');
    dom.webBackFullBtn = document.getElementById('webBackFullBtn');
    dom.backTopBtn = document.getElementById('backTopBtn');
  }

  function t() {
    return I18N[state.uiLang] || I18N.es;
  }

  function escapeHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('aurum_theme', state.theme);
    if (dom.themeToggleBtn) {
      dom.themeToggleBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    }
  }

  function formatRelativeTime(isoDate) {
    const dict = t();
    const parsed = Date.parse(isoDate || '');
    if (!parsed || Number.isNaN(parsed)) return dict.justNow;
    const diffSec = Math.max(0, Math.floor((Date.now() - parsed) / 1000));
    if (diffSec < 45) return dict.justNow;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return dict.minsAgo(diffMin);
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return dict.hoursAgo(diffHr);
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay === 1) return dict.yesterday;
    return dict.daysAgo(diffDay);
  }

  function detectArticleLang(article) {
    const raw = String(article.language || '').toLowerCase();
    if (raw.startsWith('en')) return 'en';
    if (raw.startsWith('fr')) return 'fr';
    return 'es';
  }

  async function translateTextIfNeeded(text, sourceLang, targetLang) {
    const clean = String(text || '').trim();
    if (!clean || sourceLang === targetLang) return clean;

    const cacheKey = `${sourceLang}->${targetLang}:${clean.slice(0, 140)}:${clean.length}`;
    if (state.translationCache.has(cacheKey)) {
      return state.translationCache.get(cacheKey);
    }

    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        clean.slice(0, 480)
      )}&langpair=${encodeURIComponent(`${sourceLang}|${targetLang}`)}`;
      const resp = await fetch(url);
      if (resp.ok) {
        const data = await resp.json();
        const translated =
          data && data.responseData && data.responseData.translatedText
            ? String(data.responseData.translatedText).trim()
            : '';
        if (translated && !translated.toUpperCase().includes('MYMEMORY WARNING')) {
          state.translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch {
      // Fallback silencioso al texto original si no hay red externa
    }

    state.translationCache.set(cacheKey, clean);
    return clean;
  }

  async function localizeArticleForReader(article, targetLang) {
    const srcLang = detectArticleLang(article);
    const baseTitle = article.title || '';
    const baseDesc = article.description || article.content || '';
    const rawContent = article.content || article.description || '';

    const rawParagraphs = rawContent
      .split(/\n+/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    if (srcLang === targetLang) {
      return {
        title: baseTitle,
        description: baseDesc,
        paragraphs: rawParagraphs.length ? rawParagraphs : [baseDesc],
        sourceLang: srcLang,
        translated: false
      };
    }

    const [tTitle, tDesc] = await Promise.all([
      translateTextIfNeeded(baseTitle, srcLang, targetLang),
      translateTextIfNeeded(baseDesc, srcLang, targetLang)
    ]);

    const tParagraphs = [];
    for (const p of rawParagraphs.slice(0, 6)) {
      tParagraphs.push(await translateTextIfNeeded(p, srcLang, targetLang));
    }

    return {
      title: tTitle || baseTitle,
      description: tDesc || baseDesc,
      paragraphs: tParagraphs.length ? tParagraphs : [tDesc || baseDesc],
      sourceLang: srcLang,
      translated: true
    };
  }

  function applyI18nToStaticUI() {
    const dict = t();
    document.documentElement.lang = state.uiLang;

    if (dom.searchInput) dom.searchInput.placeholder = dict.searchPlaceholder;
    if (dom.clearSearchBtn) dom.clearSearchBtn.title = dict.clearSearch;
    if (dom.themeToggleBtn) dom.themeToggleBtn.title = dict.themeToggleTitle;
    if (dom.mobileMenuBtn) dom.mobileMenuBtn.title = dict.menuToggleTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] && typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-cat]').forEach((btn) => {
      const cat = btn.getAttribute('data-cat');
      const labelEl = btn.querySelector('.cat-label');
      if (labelEl && dict.categories[cat]) {
        labelEl.textContent = dict.categories[cat];
      }
    });

    if (dom.demoBanner) {
      dom.demoBanner.textContent = dict.demoBanner;
    }

    updateTicker();
    updateTtsUi();
  }

  function updateTicker() {
    if (!dom.tickerText) return;
    const dict = t();
    if (!state.currentArticles || state.currentArticles.length === 0) {
      dom.tickerText.textContent = `${dict.breakingBadge}: AURUM NEWS — ${dict.categories[state.category] || ''}`;
      return;
    }
    const headlines = state.currentArticles
      .slice(0, 6)
      .map((a) => a.title)
      .filter(Boolean)
      .join('  ✦  ');
    dom.tickerText.textContent = `${dict.breakingBadge}: ${headlines}`;
  }

  function renderSkeletons() {
    if (!dom.newsGrid) return;
    dom.emptyState.hidden = true;
    const cards = Array.from({ length: PAGE_SIZE }, () => `
      <article class="news-card skeleton-card" aria-hidden="true">
        <div class="card-media skeleton-box"></div>
        <div class="card-body">
          <div class="skeleton-line short"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line med"></div>
          <div class="card-footer">
            <div class="skeleton-line tiny"></div>
            <div class="skeleton-btn"></div>
          </div>
        </div>
      </article>
    `).join('');
    dom.newsGrid.innerHTML = cards;
  }

  function estimateReadingMinutes(text = '') {
    const words = String(text).trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  function renderCards(articles) {
    const dict = t();
    state.currentArticles = articles || [];

    if (!articles || articles.length === 0) {
      dom.newsGrid.innerHTML = '';
      dom.emptyState.hidden = false;
      dom.paginationBar.innerHTML = '';
      updateTicker();
      return;
    }

    dom.emptyState.hidden = true;

    dom.newsGrid.innerHTML = articles
      .map((art, idx) => {
        const rawImg = String(art.image_url || '').trim();
        const imgSrc = rawImg || FALLBACK_IMG;
        const catSlug = Array.isArray(art.category) && art.category[0] ? art.category[0] : state.category;
        const catLabel = dict.categories[catSlug] || catSlug;
        const sourceName = art.source_id || 'AURUM NEWS';
        const relTime = formatRelativeTime(art.pubDate);
        const titleText = art.title || 'Sin titular';
        const snippet = window.NewsCacheManager.truncateToWords(
          art.description || art.content || titleText,
          20
        );
        const mins = estimateReadingMinutes(`${titleText} ${art.description || ''} ${art.content || ''}`);

        return `
          <article class="news-card" data-idx="${idx}">
            <div class="card-media">
              <img
                src="${escapeHtml(imgSrc)}"
                alt="${escapeHtml(titleText)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
              />
            </div>
            <div class="card-body">
              <div class="card-meta-row">
                <span class="badge-cat">${escapeHtml(catLabel)}</span>
                <span class="badge-source">${escapeHtml(sourceName)}</span>
                <span class="card-time">${escapeHtml(relTime)}</span>
              </div>
              <h2 class="card-title">${escapeHtml(titleText)}</h2>
              <p class="card-summary">${escapeHtml(snippet)}</p>
              <div class="card-footer">
                <span class="read-time">${mins} ${escapeHtml(dict.minRead)}</span>
                <button type="button" class="btn-read-more" data-open-idx="${idx}">
                  ${escapeHtml(dict.readMore)}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    dom.newsGrid.querySelectorAll('[data-open-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.getAttribute('data-open-idx'));
        if (state.currentArticles[index]) {
          openArticleModal(state.currentArticles[index]);
        }
      });
    });

    updateTicker();
  }

  function renderPagination(meta) {
    const dict = t();
    if (!dom.paginationBar) return;

    const current = meta.page || 1;
    const total = Math.max(1, meta.totalPages || 1);

    if (state.currentArticles.length === 0) {
      dom.paginationBar.innerHTML = '';
      return;
    }

    const pages = [];
    const startPage = Math.max(1, current - 2);
    const endPage = Math.min(total, current + 2);
    for (let p = startPage; p <= endPage; p++) {
      pages.push(p);
    }

    dom.paginationBar.innerHTML = `
      <button type="button" class="page-btn" id="prevPageBtn" ${!meta.hasPrevPage ? 'disabled' : ''}>
        ← ${escapeHtml(dict.prevPage)}
      </button>
      <div class="page-numbers">
        ${pages
          .map(
            (p) => `
          <button
            type="button"
            class="page-num ${p === current ? 'is-active' : ''}"
            data-page="${p}"
          >${p}</button>
        `
          )
          .join('')}
      </div>
      <span class="page-indicator">${escapeHtml(dict.pageInfo(current, total))}</span>
      <button type="button" class="page-btn" id="nextPageBtn" ${!meta.hasNextPage ? 'disabled' : ''}>
        ${escapeHtml(dict.nextPage)} →
      </button>
    `;

    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => loadNewsPage(current - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => loadNewsPage(current + 1));
    }
    dom.paginationBar.querySelectorAll('[data-page]').forEach((numBtn) => {
      numBtn.addEventListener('click', () => {
        loadNewsPage(Number(numBtn.getAttribute('data-page')));
      });
    });
  }

  async function fetchBatchFromBackend(filters) {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.q) params.set('q', filters.q);
    if (filters.country && filters.country !== 'all') params.set('country', filters.country);
    if (filters.language && filters.language !== 'all') params.set('language', filters.language);
    if (filters.imageOnly) params.set('image', '1');
    if (filters.page) params.set('page', filters.page);

    const resp = await fetch(`/api/news?${params.toString()}`);
    const data = await resp.json().catch(() => ({}));

    if (!resp.ok || data.status === 'error') {
      throw new Error(data.message || `Error HTTP ${resp.status}`);
    }

    if (data.demoMode) {
      return {
        results: window.AURUM_MOCK_DATA ? window.AURUM_MOCK_DATA.getFilteredMockArticles(filters) : [],
        nextPage: null,
        demoMode: true
      };
    }

    return {
      results: Array.isArray(data.results) ? data.results : [],
      nextPage: data.nextPage || null,
      demoMode: false
    };
  }

  async function loadNewsPage(targetPage = 1) {
    stopTts();
    state.page = Math.max(1, targetPage);
    renderSkeletons();

    const filters = {
      category: state.category,
      q: state.q,
      country: state.country,
      language: state.language,
      imageOnly: state.imageOnly
    };

    const outcome = await cacheManager.loadPage({
      pageNumber: state.page,
      filters,
      fetchBatchFn: fetchBatchFromBackend,
      fallbackFn: (f) =>
        window.AURUM_MOCK_DATA ? window.AURUM_MOCK_DATA.getFilteredMockArticles(f) : []
    });

    state.page = outcome.page;
    if (dom.demoBanner) {
      dom.demoBanner.hidden = !outcome.demoMode;
    }

    const dict = t();
    if (dom.cacheStatus) {
      if (outcome.demoMode) {
        dom.cacheStatus.textContent = dict.cacheDemo;
      } else if (outcome.fromCache) {
        dom.cacheStatus.textContent = dict.cacheLive;
      } else {
        dom.cacheStatus.textContent = dict.cacheFresh;
      }
    }

    renderCards(outcome.articles);
    renderPagination(outcome);
  }

  // ================= TTS (Web Speech API) =================
  function getVoiceForLang(langCode) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = langCode === 'en' ? 'en' : langCode === 'fr' ? 'fr' : 'es';
    const preferred =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(`${prefix}-ES`)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(`${prefix}-US`)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(`${prefix}-FR`)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
    return preferred || null;
  }

  function splitTextForSpeech(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [clean];
    const chunks = [];
    let current = '';

    for (const s of sentences) {
      const part = s.trim();
      if (!part) continue;
      if ((current + ' ' + part).length > 240 && current) {
        chunks.push(current.trim());
        current = part;
      } else {
        current = current ? `${current} ${part}` : part;
      }
    }
    if (current) chunks.push(current.trim());
    return chunks;
  }

  function updateTtsUi() {
    const dict = t();
    const langTag = state.uiLang.toUpperCase();
    const pct = Math.round(state.tts.volume * 100);

    if (dom.ttsVolSlider) dom.ttsVolSlider.value = String(pct);
    if (dom.ttsVolBadge) dom.ttsVolBadge.textContent = `${pct}%`;
    if (dom.ttsDot) dom.ttsDot.classList.toggle('is-active', state.tts.playing && !state.tts.paused);

    if (dom.ttsStatusText) {
      if (state.tts.playing && !state.tts.paused) {
        dom.ttsStatusText.textContent = `${dict.ttsSpeaking} ${langTag}`;
      } else if (state.tts.paused) {
        dom.ttsStatusText.textContent = `${dict.ttsPaused} (${langTag})`;
      } else {
        dom.ttsStatusText.textContent = `${dict.ttsReady} ${langTag}`;
      }
    }
  }

  function stopTts() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.tts.playing = false;
    state.tts.paused = false;
    state.tts.chunks = [];
    state.tts.chunkIndex = 0;
    updateTtsUi();
  }

  function speakNextChunk() {
    if (!('speechSynthesis' in window)) return;
    if (state.tts.chunkIndex >= state.tts.chunks.length) {
      stopTts();
      return;
    }

    const chunkText = state.tts.chunks[state.tts.chunkIndex];
    const utterance = new SpeechSynthesisUtterance(chunkText);
    const langLocale = state.uiLang === 'en' ? 'en-US' : state.uiLang === 'fr' ? 'fr-FR' : 'es-ES';
    utterance.lang = langLocale;
    utterance.volume = state.tts.volume;
    const voice = getVoiceForLang(state.uiLang);
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (!state.tts.playing) return;
      state.tts.chunkIndex += 1;
      speakNextChunk();
    };

    utterance.onerror = () => {
      state.tts.chunkIndex += 1;
      if (state.tts.playing && state.tts.chunkIndex < state.tts.chunks.length) {
        speakNextChunk();
      } else {
        stopTts();
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  function startTts() {
    if (!('speechSynthesis' in window) || !state.activeArticle) return;
    stopTts();

    const paragraphs = Array.from(dom.modalBodyParagraphs.querySelectorAll('p')).map((p) => p.textContent);
    const fullNarration = `${dom.modalTitle.textContent}. ${paragraphs.join(' ')}`;
    const chunks = splitTextForSpeech(fullNarration);
    if (!chunks.length) return;

    state.tts.chunks = chunks;
    state.tts.chunkIndex = 0;
    state.tts.playing = true;
    state.tts.paused = false;
    updateTtsUi();
    speakNextChunk();
  }

  function pauseTts() {
    if (!('speechSynthesis' in window) || !state.tts.playing) return;
    window.speechSynthesis.pause();
    state.tts.paused = true;
    updateTtsUi();
  }

  function resumeTts() {
    if (!('speechSynthesis' in window)) return;
    if (state.tts.paused) {
      window.speechSynthesis.resume();
      state.tts.paused = false;
      updateTtsUi();
    } else if (!state.tts.playing) {
      startTts();
    }
  }

  function setVolumeLevel(pct) {
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    state.tts.volume = clamped / 100;
    localStorage.setItem('aurum_tts_vol', String(state.tts.volume));
    updateTtsUi();
  }

  // ================= MODAL, EXTRACTOR & WEBVIEW =================
  function setModalTab(tabName) {
    stopTts();
    state.activeTab = tabName === 'web' ? 'web' : 'full';
    const isFull = state.activeTab === 'full';

    dom.tabFullBtn.classList.toggle('is-active', isFull);
    dom.tabWebBtn.classList.toggle('is-active', !isFull);
    dom.fullViewPanel.hidden = !isFull;
    dom.webViewPanel.hidden = isFull;

    if (!isFull && state.activeArticle) {
      loadWebView(state.activeArticle.link);
    }
  }

  function loadWebView(url) {
    dom.webBlockedCard.hidden = true;
    dom.webIframe.hidden = false;
    const safeUrl = url && /^https?:\/\//i.test(url) ? url : 'https://newsdata.io/';
    dom.webIframe.src = safeUrl;
  }

  async function openArticleModal(article) {
    stopTts();
    state.activeArticle = article;
    const dict = t();

    const officialUrl = article.link && /^https?:\/\//i.test(article.link) ? article.link : 'https://newsdata.io/';
    dom.modalOfficialLink.href = officialUrl;
    dom.webOfficialBtn.href = officialUrl;

    const imgUrl = String(article.image_url || '').trim() || FALLBACK_IMG;
    dom.modalHeroImg.src = imgUrl;
    dom.modalHeroImg.alt = article.title || 'Artículo AURUM NEWS';
    dom.modalHeroImg.onerror = () => {
      dom.modalHeroImg.onerror = null;
      dom.modalHeroImg.src = FALLBACK_IMG;
    };

    const catSlug = Array.isArray(article.category) && article.category[0] ? article.category[0] : state.category;
    const catLabel = dict.categories[catSlug] || catSlug;
    const sourceName = article.source_id || 'AURUM NEWS';
    dom.modalBadges.innerHTML = `
      <span class="badge-cat">${escapeHtml(catLabel)}</span>
      <span class="badge-source">${escapeHtml(sourceName)}</span>
    `;

    const localized = await localizeArticleForReader(article, state.uiLang);
    dom.modalTitle.textContent = localized.title;

    if (localized.translated) {
      dom.modalLangNotice.hidden = false;
      dom.modalLangNotice.textContent = dict.originalLangNotice(localized.sourceLang, state.uiLang);
    } else {
      dom.modalLangNotice.hidden = true;
    }

    const authorName =
      Array.isArray(article.creator) && article.creator.length
        ? article.creator.join(', ')
        : sourceName;
    const dateStr = article.pubDate ? new Date(article.pubDate).toLocaleString() : '';

    let paragraphs = [...localized.paragraphs];
    if (paragraphs.length < 2 && article.link && /^https?:\/\//i.test(article.link)) {
      dom.extractionStatus.hidden = false;
      dom.extractionStatus.textContent = dict.extractingFull;

      let extracted = state.extractedCache.get(article.link);
      if (!extracted) {
        try {
          const resp = await fetch(`/api/article-full?url=${encodeURIComponent(article.link)}`);
          if (resp.ok) {
            extracted = await resp.json();
            state.extractedCache.set(article.link, extracted);
          }
        } catch {
          extracted = null;
        }
      }

      if (extracted && Array.isArray(extracted.paragraphs) && extracted.paragraphs.length > 0) {
        const translatedExtra = [];
        for (const p of extracted.paragraphs.slice(0, 8)) {
          translatedExtra.push(await translateTextIfNeeded(p, localized.sourceLang, state.uiLang));
        }
        paragraphs = translatedExtra;
        dom.extractionStatus.hidden = true;
      } else {
        dom.extractionStatus.textContent = dict.extractFallbackNote;
      }
    } else {
      dom.extractionStatus.hidden = true;
    }

    const fullText = paragraphs.join(' ');
    const wordCount = fullText.trim().split(/\s+/).filter(Boolean).length;
    const mins = estimateReadingMinutes(fullText);

    dom.modalMeta.textContent = `${sourceName} · ${authorName}${dateStr ? ` · ${dateStr}` : ''} · ${wordCount} ${dict.wordsLabel} · ${mins} ${dict.minRead}`;

    dom.takeawaysBox.innerHTML = `
      <h3>${escapeHtml(dict.keyTakeawaysTitle)}</h3>
      <p><strong>${escapeHtml(dict.takeawayFact)}</strong> ${escapeHtml(localized.title)}</p>
      <p><strong>${escapeHtml(dict.takeawayContext)}</strong> ${escapeHtml(
      paragraphs[0] || localized.description || ''
    )}</p>
      <p><strong>${escapeHtml(dict.takeawaySources)}</strong> ${escapeHtml(sourceName)}</p>
    `;

    dom.modalBodyParagraphs.innerHTML = paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('');

    setModalTab('full');
    updateTtsUi();
    dom.modalOverlay.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeArticleModal() {
    stopTts();
    dom.modalOverlay.hidden = true;
    document.body.classList.remove('modal-open');
    dom.webIframe.src = 'about:blank';
    state.activeArticle = null;
  }

  function bindEvents() {
    let searchTimer = null;
    if (dom.searchInput) {
      dom.searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = !val;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          state.q = val.trim();
          loadNewsPage(1);
        }, 400);
      });
    }

    if (dom.clearSearchBtn) {
      dom.clearSearchBtn.addEventListener('click', () => {
        dom.searchInput.value = '';
        dom.clearSearchBtn.hidden = true;
        state.q = '';
        loadNewsPage(1);
      });
    }

    if (dom.countrySelect) {
      dom.countrySelect.addEventListener('change', (e) => {
        state.country = e.target.value;
        loadNewsPage(1);
      });
    }

    if (dom.languageSelect) {
      dom.languageSelect.addEventListener('change', (e) => {
        state.language = e.target.value;
        loadNewsPage(1);
      });
    }

    if (dom.imageToggle) {
      dom.imageToggle.addEventListener('change', (e) => {
        state.imageOnly = Boolean(e.target.checked);
        loadNewsPage(1);
      });
    }

    if (dom.uiLangSelect) {
      dom.uiLangSelect.value = state.uiLang;
      dom.uiLangSelect.addEventListener('change', async (e) => {
        state.uiLang = e.target.value;
        localStorage.setItem('aurum_ui_lang', state.uiLang);
        applyI18nToStaticUI();
        renderCards(state.currentArticles);
        if (state.activeArticle && !dom.modalOverlay.hidden) {
          await openArticleModal(state.activeArticle);
        }
      });
    }

    if (dom.themeToggleBtn) {
      dom.themeToggleBtn.addEventListener('click', () => {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }

    if (dom.mobileMenuBtn && dom.controlsDrawer) {
      dom.mobileMenuBtn.addEventListener('click', () => {
        dom.controlsDrawer.classList.toggle('is-open');
      });
    }

    if (dom.categoryBar) {
      dom.categoryBar.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          dom.categoryBar.querySelectorAll('[data-cat]').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          state.category = btn.getAttribute('data-cat') || 'top';
          loadNewsPage(1);
        });
      });
    }

    if (dom.resetFiltersBtn) {
      dom.resetFiltersBtn.addEventListener('click', () => {
        state.category = 'top';
        state.q = '';
        state.country = 'all';
        state.language = 'all';
        state.imageOnly = false;
        if (dom.searchInput) dom.searchInput.value = '';
        if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = true;
        if (dom.countrySelect) dom.countrySelect.value = 'all';
        if (dom.languageSelect) dom.languageSelect.value = 'all';
        if (dom.imageToggle) dom.imageToggle.checked = false;
        dom.categoryBar.querySelectorAll('[data-cat]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-cat') === 'top');
        });
        loadNewsPage(1);
      });
    }

    // Modal controls
    if (dom.modalCloseBtn) dom.modalCloseBtn.addEventListener('click', closeArticleModal);
    if (dom.modalOverlay) {
      dom.modalOverlay.addEventListener('click', (e) => {
        if (e.target === dom.modalOverlay) closeArticleModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dom.modalOverlay && !dom.modalOverlay.hidden) {
        closeArticleModal();
      }
    });

    if (dom.tabFullBtn) dom.tabFullBtn.addEventListener('click', () => setModalTab('full'));
    if (dom.tabWebBtn) dom.tabWebBtn.addEventListener('click', () => setModalTab('web'));

    if (dom.webReloadBtn) {
      dom.webReloadBtn.addEventListener('click', () => {
        if (state.activeArticle) loadWebView(state.activeArticle.link);
      });
    }
    if (dom.webBackFullBtn) {
      dom.webBackFullBtn.addEventListener('click', () => setModalTab('full'));
    }

    // TTS buttons
    if (dom.ttsPlayBtn) dom.ttsPlayBtn.addEventListener('click', startTts);
    if (dom.ttsPauseBtn) dom.ttsPauseBtn.addEventListener('click', pauseTts);
    if (dom.ttsStopBtn) dom.ttsStopBtn.addEventListener('click', stopTts);
    if (dom.ttsVolDownBtn) {
      dom.ttsVolDownBtn.addEventListener('click', () => {
        setVolumeLevel(Math.round(state.tts.volume * 100) - 10);
      });
    }
    if (dom.ttsVolUpBtn) {
      dom.ttsVolUpBtn.addEventListener('click', () => {
        setVolumeLevel(Math.round(state.tts.volume * 100) + 10);
      });
    }
    if (dom.ttsVolSlider) {
      dom.ttsVolSlider.addEventListener('input', (e) => setVolumeLevel(e.target.value));
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => updateTtsUi();
    }

    // Share buttons
    if (dom.shareWhatsAppBtn) {
      dom.shareWhatsAppBtn.addEventListener('click', () => {
        if (!state.activeArticle) return;
        const text = `${state.activeArticle.title} - ${state.activeArticle.link}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      });
    }
    if (dom.shareXBtn) {
      dom.shareXBtn.addEventListener('click', () => {
        if (!state.activeArticle) return;
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            state.activeArticle.title
          )}&url=${encodeURIComponent(state.activeArticle.link)}`,
          '_blank',
          'noopener,noreferrer'
        );
      });
    }
    if (dom.shareNativeBtn) {
      dom.shareNativeBtn.addEventListener('click', async () => {
        if (!state.activeArticle) return;
        if (navigator.share) {
          try {
            await navigator.share({
              title: state.activeArticle.title,
              url: state.activeArticle.link
            });
          } catch {
            // Cancelado por usuario
          }
        } else if (navigator.clipboard && dom.copyLinkBtn) {
          await navigator.clipboard.writeText(state.activeArticle.link);
          dom.copyLinkBtn.textContent = t().copiedLink;
        }
      });
    }
    if (dom.copyLinkBtn) {
      dom.copyLinkBtn.addEventListener('click', async () => {
        if (!state.activeArticle) return;
        try {
          await navigator.clipboard.writeText(state.activeArticle.link);
          const prev = t().copyLink;
          dom.copyLinkBtn.textContent = t().copiedLink;
          setTimeout(() => {
            dom.copyLinkBtn.textContent = prev;
          }, 1800);
        } catch {
          // Ignorar si no hay permiso
        }
      });
    }

    if (dom.backTopBtn) {
      dom.backTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    cacheDom();
    applyTheme(state.theme);
    applyI18nToStaticUI();
    bindEvents();
    loadNewsPage(1);
  });
})();