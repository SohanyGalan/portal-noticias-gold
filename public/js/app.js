/**
 * ✨ SOHA NEWS — Controlador principal
 * DOM · i18n (ES/EN/FR) · Paginación de 16 · Traducción automática · Modal dual
 * Extractor de artículo completo · Motor TTS multiidioma · Efectos Art Déco
 * Autoría: Sohany Galán García (github.com/SohanyGalan)
 */
import { NewsCacheManager, PAGE_SIZE } from './cacheManager.js';
import { getMockNews } from './mockData.js';

/* ==========================================================================
   0. CONFIGURACIÓN
   ========================================================================== */
const FALLBACK_IMG = '/assets/fallback-news.svg';
const WORDS_PER_MINUTE = 200;
const SEARCH_DEBOUNCE_MS = 400;
const LOCALES = { es: 'es-ES', en: 'en-US', fr: 'fr-FR' };
const CATEGORIES = ['top', 'business', 'technology', 'science', 'health', 'sports', 'entertainment', 'world'];

/** Enlaces públicos de la autora/autor (tomados de github.com/SohanyGalan). */
const GITHUB_USER = 'SohanyGalan';
const AUTHOR_LINKS = [
  { id: 'github', icon: 'fa-brands fa-github', label: 'GitHub @SohanyGalan', href: 'https://github.com/SohanyGalan' },
  { id: 'linkedin', icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sohany-gal%C3%A1n-3a9131322' },
  { id: 'portfolio', icon: 'fa-solid fa-id-card', label: 'Portafolio', href: 'https://portafolio-sohany-galan.vercel.app' },
  { id: 'instagram', icon: 'fa-brands fa-instagram', label: 'Instagram', href: 'https://www.instagram.com/sohaaaa_galan_' },
  { id: 'email', icon: 'fa-solid fa-envelope', label: 'Email', href: 'mailto:SohanyGalan@gmail.com' }
];

const LANG_NAME_TO_CODE = {
  spanish: 'es', english: 'en', french: 'fr', portuguese: 'pt', italian: 'it', german: 'de', catalan: 'ca',
  dutch: 'nl', arabic: 'ar', chinese: 'zh', japanese: 'ja', russian: 'ru', korean: 'ko', hindi: 'hi', turkish: 'tr'
};

/* ==========================================================================
   1. DICCIONARIO I18N
   ========================================================================== */
const I18N = {
  es: {
    skip: 'Saltar al contenido', close: 'Cerrar', edition: 'Edición Áurea', onAir: 'EN DIRECTO',
    demoBanner: 'Modo Demostración: no hay NEWSDATA_API_KEY configurada. Estás viendo el catálogo curado de SOHA.',
    demoQuota: 'Cuota de NewsData.io agotada (HTTP 429): mostramos el catálogo curado sin gastar más créditos.',
    demoOffline: 'Sin conexión con el servidor de noticias: mostramos el catálogo curado de SOHA.',
    searchLabel: 'Buscar noticias', searchPlaceholder: 'Buscar en el archivo dorado…', clearSearch: 'Limpiar búsqueda',
    menu: 'Abrir filtros', country: 'País', allCountries: 'Todos', newsLanguage: 'Idioma noticias', allLanguages: 'Todos',
    uiLanguage: 'Interfaz', withPhoto: 'Con Foto', themeToggle: 'Cambiar tema claro/oscuro', categoriesLabel: 'Categorías',
    cat_top: 'Principales', cat_business: 'Negocios', cat_technology: 'Tecnología', cat_science: 'Ciencia', cat_health: 'Salud',
    cat_sports: 'Deportes', cat_entertainment: 'Entretenimiento', cat_world: 'Mundo',
    breaking: 'ÚLTIMA HORA', frontPage: 'Portada', titleSuffix: 'del día', searchTitle: 'Resultados para',
    paginationLabel: 'Paginación de noticias',
    resultsInfo: 'Página {page} · {count} noticias en pantalla · {total} en caché',
    readMore: 'Leer más', readTime: '{n} min de lectura', prev: 'Anterior', next: 'Siguiente', page: 'Página',
    noResults: 'No encontramos noticias con estos filtros. Prueba con otra búsqueda, país o idioma.',
    retry: 'Reintentar', errorGeneric: 'No se pudieron cargar las noticias.',
    cacheLive: 'EN VIVO · {n} petición(es)', cacheHit: 'CACHÉ · 0 créditos', cacheDemo: 'DEMO · catálogo curado',
    cacheQuota: 'CUOTA AGOTADA · catálogo', cacheError: 'ERROR · sin datos', cacheLoading: 'Cargando…',
    justNow: 'Hace unos segundos', minAgo: 'Hace {n} min', hAgo: 'Hace {n} h', yesterday: 'Ayer', daysAgo: 'Hace {n} días',
    metaSource: 'Fuente', metaAuthor: 'Autor', metaDate: 'Fecha', metaCategory: 'Categoría', metaWords: 'Palabras', metaReadTime: 'Lectura',
    keyTakeaways: 'Puntos clave', centralFact: 'Hecho central', context: 'Contexto inmediato', verifiedSources: 'Fuentes verificadas',
    extracting: 'Extrayendo el reportaje completo desde la fuente original…',
    extractFailed: 'La fuente original no permitió extraer el texto completo. Mostramos el resumen disponible; puedes leerla íntegra en la fuente oficial.',
    translating: 'Traduciendo al castellano…', originalLang: 'Idioma original', readingLang: 'Lectura y narración',
    showOriginal: 'Ver original', showTranslation: 'Ver traducción', translateFailed: 'Traducción no disponible: se muestra el texto original.',
    ttsIdle: 'Listo para narrar', ttsPlaying: 'Narrando…', ttsPaused: 'Narración en pausa', ttsUnsupported: 'Tu navegador no soporta la narración por voz.',
    ttsListen: 'Escuchar artículo', ttsPause: 'Pausar', ttsResume: 'Reanudar', ttsStop: 'Detener', ttsVoice: 'Voz',
    volume: 'Volumen', volumeDown: 'Bajar volumen', volumeUp: 'Subir volumen',
    share: 'Compartir', copyLink: 'Copiar enlace', copied: '¡Enlace copiado!', goSource: 'Ir a la fuente oficial',
    tabRead: 'Noticia completa', tabWeb: 'Vista web', reload: 'Recargar',
    webLoading: 'Verificando si la fuente permite la vista integrada…',
    webBlockedTitle: 'Esta fuente protege su contenido',
    webBlockedText: 'El portal original no permite mostrarse dentro de otras webs (X-Frame-Options / CSP). Puedes seguir leyendo la noticia completa aquí mismo o abrirla en su sitio oficial.',
    backToReading: 'Volver a la lectura completa',
    unknownAuthor: 'Redacción', extractedFrom: 'Texto extraído de', summaryOnly: 'Resumen de la agencia', aurumCheck: 'Curaduría editorial SOHA',
    translatedTag: 'TRAD.',
    authorKicker: 'Perfil de desarrollo', authorRole: 'Desarrollo Web · Ingeniería en Sistemas y Computación · República Dominicana', badgeCountry: 'República Dominicana',
    bio1: 'Hola, soy Sohany Galán García, de República Dominicana. Me apasionan la programación y la gestión de proyectos, y siempre busco nuevos retos para seguir creciendo en el desarrollo de software.',
    bio2: 'Bachiller Técnico en Desarrollo y Administración de Aplicaciones Informáticas. Actualmente curso Ingeniería en Sistemas y Computación.',
    bio3: 'Me encanta descubrir nuevas tecnologías y ponerme a prueba en proyectos reales: tiendas online con carrito y facturas PDF, portafolios interactivos, informes digitales con Next.js y ahora SOHA NEWS.',
    stackLang: 'Lenguajes y Backend', stackTools: 'Herramientas y Despliegue', featured: 'Proyectos destacados', portfolio: 'Portafolio',
    ghSub: 'Mi perfil en GitHub', ghRepos: 'repos públicos', ghFollowers: 'seguidores', ghText: 'Código abierto de mis proyectos web: e-commerce, portafolios, informes digitales y este portal de noticias.', ghCta: 'Ver mi GitHub',
    footerAbout: 'Periodismo global con estándar de oro: datos en tiempo real, lectura completa sin salir del portal, traducción automática y narración por voz.',
    footerExplore: 'Explorar', footerTech: 'Tecnología', footerRights: 'Diseño y desarrollo: Sohany Galán García. Todos los derechos reservados.',
    backToTop: 'Volver arriba',
    cities: ['Madrid', 'Nueva York', 'Sto. Domingo', 'Tokio'],
    langNames: { es: 'Español', en: 'Inglés', fr: 'Francés', pt: 'Portugués', it: 'Italiano', de: 'Alemán', auto: 'Detectado' }
  },
  en: {
    skip: 'Skip to content', close: 'Close', edition: 'Golden Edition', onAir: 'LIVE',
    demoBanner: 'Demo Mode: no NEWSDATA_API_KEY configured. You are browsing the SOHA curated catalogue.',
    demoQuota: 'NewsData.io quota exhausted (HTTP 429): showing the curated catalogue without spending more credits.',
    demoOffline: 'No connection to the news server: showing the SOHA curated catalogue.',
    searchLabel: 'Search news', searchPlaceholder: 'Search the golden archive…', clearSearch: 'Clear search',
    menu: 'Open filters', country: 'Country', allCountries: 'All', newsLanguage: 'News language', allLanguages: 'All',
    uiLanguage: 'Interface', withPhoto: 'With Photo', themeToggle: 'Toggle light/dark theme', categoriesLabel: 'Categories',
    cat_top: 'Top Stories', cat_business: 'Business', cat_technology: 'Technology', cat_science: 'Science', cat_health: 'Health',
    cat_sports: 'Sports', cat_entertainment: 'Entertainment', cat_world: 'World',
    breaking: 'BREAKING NEWS', frontPage: 'Front Page', titleSuffix: 'of the day', searchTitle: 'Results for',
    paginationLabel: 'News pagination',
    resultsInfo: 'Page {page} · {count} stories on screen · {total} cached',
    readMore: 'Read more', readTime: '{n} min read', prev: 'Previous', next: 'Next', page: 'Page',
    noResults: 'No stories match these filters. Try another search, country or language.',
    retry: 'Retry', errorGeneric: 'The news could not be loaded.',
    cacheLive: 'LIVE · {n} request(s)', cacheHit: 'CACHE · 0 credits', cacheDemo: 'DEMO · curated catalogue',
    cacheQuota: 'QUOTA EXHAUSTED · catalogue', cacheError: 'ERROR · no data', cacheLoading: 'Loading…',
    justNow: 'A few seconds ago', minAgo: '{n} min ago', hAgo: '{n} h ago', yesterday: 'Yesterday', daysAgo: '{n} days ago',
    metaSource: 'Source', metaAuthor: 'Author', metaDate: 'Date', metaCategory: 'Category', metaWords: 'Words', metaReadTime: 'Reading',
    keyTakeaways: 'Key Takeaways', centralFact: 'Core fact', context: 'Immediate context', verifiedSources: 'Verified sources',
    extracting: 'Extracting the full story from the original source…',
    extractFailed: 'The original source did not allow extracting the full text. Showing the available summary; read it in full at the official source.',
    translating: 'Translating into English…', originalLang: 'Original language', readingLang: 'Reading & narration',
    showOriginal: 'Show original', showTranslation: 'Show translation', translateFailed: 'Translation unavailable: showing original text.',
    ttsIdle: 'Ready to narrate', ttsPlaying: 'Narrating…', ttsPaused: 'Narration paused', ttsUnsupported: 'Your browser does not support voice narration.',
    ttsListen: 'Listen to article', ttsPause: 'Pause', ttsResume: 'Resume', ttsStop: 'Stop', ttsVoice: 'Voice',
    volume: 'Volume', volumeDown: 'Volume down', volumeUp: 'Volume up',
    share: 'Share', copyLink: 'Copy link', copied: 'Link copied!', goSource: 'Go to official source',
    tabRead: 'Full story', tabWeb: 'Web view', reload: 'Reload',
    webLoading: 'Checking whether the source allows embedded viewing…',
    webBlockedTitle: 'This source protects its content',
    webBlockedText: 'The original site does not allow being displayed inside other websites (X-Frame-Options / CSP). Keep reading the full story right here or open it on its official site.',
    backToReading: 'Back to full reading',
    unknownAuthor: 'Newsroom', extractedFrom: 'Text extracted from', summaryOnly: 'Agency summary', aurumCheck: 'SOHA editorial curation',
    translatedTag: 'TRANSL.',
    authorKicker: 'Developer profile', authorRole: 'Web Development · Systems & Computer Engineering · Dominican Republic', badgeCountry: 'Dominican Republic',
    bio1: 'Hi, I am Sohany Galán García, from the Dominican Republic. Programming and project management are my passion, and I am always looking for new challenges to keep growing in software development.',
    bio2: 'Technical Baccalaureate in Software Application Development and Administration. Currently studying Systems and Computer Engineering.',
    bio3: 'I love discovering new technologies and testing myself on real projects: online stores with shopping carts and PDF invoices, interactive portfolios, digital reports with Next.js and now SOHA NEWS.',
    stackLang: 'Languages & Backend', stackTools: 'Tools & Deployment', featured: 'Featured projects', portfolio: 'Portfolio',
    ghSub: 'My GitHub profile', ghRepos: 'public repos', ghFollowers: 'followers', ghText: 'Open source code of my web projects: e-commerce, portfolios, digital reports and this news portal.', ghCta: 'Visit my GitHub',
    footerAbout: 'Global journalism with a gold standard: real-time data, full reading without leaving the portal, automatic translation and voice narration.',
    footerExplore: 'Explore', footerTech: 'Technology', footerRights: 'Design & development: Sohany Galán García. All rights reserved.',
    backToTop: 'Back to top',
    cities: ['Madrid', 'New York', 'Santo Domingo', 'Tokyo'],
    langNames: { es: 'Spanish', en: 'English', fr: 'French', pt: 'Portuguese', it: 'Italian', de: 'German', auto: 'Detected' }
  },
  fr: {
    skip: 'Aller au contenu', close: 'Fermer', edition: 'Édition Dorée', onAir: 'EN DIRECT',
    demoBanner: 'Mode Démonstration : aucune NEWSDATA_API_KEY configurée. Vous consultez le catalogue sélectionné d’SOHA.',
    demoQuota: 'Quota NewsData.io épuisé (HTTP 429) : affichage du catalogue sélectionné sans dépenser de crédits.',
    demoOffline: 'Pas de connexion au serveur d’actualités : affichage du catalogue sélectionné d’SOHA.',
    searchLabel: 'Rechercher des actualités', searchPlaceholder: 'Rechercher dans l’archive dorée…', clearSearch: 'Effacer la recherche',
    menu: 'Ouvrir les filtres', country: 'Pays', allCountries: 'Tous', newsLanguage: 'Langue des actus', allLanguages: 'Toutes',
    uiLanguage: 'Interface', withPhoto: 'Avec photo', themeToggle: 'Basculer thème clair/sombre', categoriesLabel: 'Catégories',
    cat_top: 'À la une', cat_business: 'Économie', cat_technology: 'Technologie', cat_science: 'Science', cat_health: 'Santé',
    cat_sports: 'Sports', cat_entertainment: 'Divertissement', cat_world: 'Monde',
    breaking: 'DERNIÈRE MINUTE', frontPage: 'Une', titleSuffix: 'du jour', searchTitle: 'Résultats pour',
    paginationLabel: 'Pagination des actualités',
    resultsInfo: 'Page {page} · {count} articles à l’écran · {total} en cache',
    readMore: 'Lire la suite', readTime: '{n} min de lecture', prev: 'Précédent', next: 'Suivant', page: 'Page',
    noResults: 'Aucun article ne correspond à ces filtres. Essayez une autre recherche, un autre pays ou une autre langue.',
    retry: 'Réessayer', errorGeneric: 'Impossible de charger les actualités.',
    cacheLive: 'EN DIRECT · {n} requête(s)', cacheHit: 'CACHE · 0 crédit', cacheDemo: 'DÉMO · catalogue',
    cacheQuota: 'QUOTA ÉPUISÉ · catalogue', cacheError: 'ERREUR · aucune donnée', cacheLoading: 'Chargement…',
    justNow: 'Il y a quelques secondes', minAgo: 'Il y a {n} min', hAgo: 'Il y a {n} h', yesterday: 'Hier', daysAgo: 'Il y a {n} jours',
    metaSource: 'Source', metaAuthor: 'Auteur', metaDate: 'Date', metaCategory: 'Catégorie', metaWords: 'Mots', metaReadTime: 'Lecture',
    keyTakeaways: 'Points clés', centralFact: 'Fait central', context: 'Contexte immédiat', verifiedSources: 'Sources vérifiées',
    extracting: 'Extraction de l’article complet depuis la source originale…',
    extractFailed: 'La source originale n’a pas permis d’extraire le texte complet. Voici le résumé disponible ; lisez l’intégralité sur la source officielle.',
    translating: 'Traduction en français…', originalLang: 'Langue originale', readingLang: 'Lecture et narration',
    showOriginal: 'Voir l’original', showTranslation: 'Voir la traduction', translateFailed: 'Traduction indisponible : texte original affiché.',
    ttsIdle: 'Prêt à narrer', ttsPlaying: 'Narration en cours…', ttsPaused: 'Narration en pause', ttsUnsupported: 'Votre navigateur ne prend pas en charge la narration vocale.',
    ttsListen: 'Écouter l’article', ttsPause: 'Pause', ttsResume: 'Reprendre', ttsStop: 'Arrêter', ttsVoice: 'Voix',
    volume: 'Volume', volumeDown: 'Baisser le volume', volumeUp: 'Monter le volume',
    share: 'Partager', copyLink: 'Copier le lien', copied: 'Lien copié !', goSource: 'Aller à la source officielle',
    tabRead: 'Article complet', tabWeb: 'Vue web', reload: 'Recharger',
    webLoading: 'Vérification de l’affichage intégré autorisé par la source…',
    webBlockedTitle: 'Cette source protège son contenu',
    webBlockedText: 'Le site original n’autorise pas son affichage dans d’autres sites (X-Frame-Options / CSP). Continuez la lecture complète ici ou ouvrez-le sur son site officiel.',
    backToReading: 'Revenir à la lecture complète',
    unknownAuthor: 'Rédaction', extractedFrom: 'Texte extrait de', summaryOnly: 'Résumé de l’agence', aurumCheck: 'Curation éditoriale SOHA',
    translatedTag: 'TRAD.',
    authorKicker: 'Profil de développement', authorRole: 'Développement Web · Ingénierie des Systèmes et Informatique · République dominicaine', badgeCountry: 'République dominicaine',
    bio1: 'Bonjour, je suis Sohany Galán García, de République dominicaine. La programmation et la gestion de projets me passionnent, et je cherche toujours de nouveaux défis pour continuer à progresser en développement logiciel.',
    bio2: 'Baccalauréat technique en Développement et Administration d’Applications Informatiques. Actuellement en études d’Ingénierie des Systèmes et Informatique.',
    bio3: 'J’adore découvrir de nouvelles technologies et me mettre à l’épreuve sur des projets réels : boutiques en ligne avec panier et factures PDF, portfolios interactifs, rapports numériques avec Next.js et maintenant SOHA NEWS.',
    stackLang: 'Langages et Backend', stackTools: 'Outils et Déploiement', featured: 'Projets phares', portfolio: 'Portfolio',
    ghSub: 'Mon profil GitHub', ghRepos: 'dépôts publics', ghFollowers: 'abonnés', ghText: 'Le code open source de mes projets web : e-commerce, portfolios, rapports numériques et ce portail d’actualités.', ghCta: 'Voir mon GitHub',
    footerAbout: 'Un journalisme mondial au standard d’or : données en temps réel, lecture complète sans quitter le portail, traduction automatique et narration vocale.',
    footerExplore: 'Explorer', footerTech: 'Technologie', footerRights: 'Conception et développement : Sohany Galán García. Tous droits réservés.',
    backToTop: 'Retour en haut',
    cities: ['Madrid', 'New York', 'Saint-Domingue', 'Tokyo'],
    langNames: { es: 'Espagnol', en: 'Anglais', fr: 'Français', pt: 'Portugais', it: 'Italien', de: 'Allemand', auto: 'Détectée' }
  }
};

/* ==========================================================================
   2. ESTADO Y REFERENCIAS DOM
   ========================================================================== */
const storage = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* noop */ } }
};

const state = {
  ui: ['es', 'en', 'fr'].includes(storage.get('aurum_lang', 'es')) ? storage.get('aurum_lang', 'es') : 'es',
  theme: storage.get('aurum_theme', 'light') === 'dark' ? 'dark' : 'light',
  category: 'top', q: '', country: 'all', language: 'all', image: false,
  page: 1, items: [], lastResult: null, apiMode: 'unknown', loadToken: 0, bannerDismissed: false
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const el = {
  html: document.documentElement,
  grid: $('#newsGrid'), pagination: $('#pagination'), status: $('#statusBox'),
  sectionTitle: $('#sectionTitle'), resultsInfo: $('#resultsInfo'),
  ticker: $('#tickerTrack'), cache: $('#cacheStatus'),
  search: $('#searchInput'), clear: $('#clearSearch'),
  country: $('#countrySelect'), language: $('#languageSelect'), uiLang: $('#uiLangSelect'), image: $('#imageSwitch'),
  theme: $('#themeToggle'), menu: $('#menuToggle'), controls: $('#controlsPanel'), categories: $('#categoryList'),
  demoBanner: $('#demoBanner'), demoText: $('#demoBannerText'), demoClose: $('#demoClose'),
  clocks: $('#worldClocks'), editionDate: $('#editionDate'), year: $('#year'), footerCats: $('#footerCats'), socials: $('#socialLinks'),
  backToTop: $('#backToTop'), toast: $('#toast'),
  modal: $('#newsModal'), dialog: $('#newsModal .modal-dialog'), modalClose: $('#modalClose'),
  tabRead: $('#tabRead'), tabWeb: $('#tabWeb'), paneRead: $('#paneRead'), paneWeb: $('#paneWeb'),
  readScroll: $('#readScroll'), progress: $('#readingProgress'),
  rImage: $('#readerImage'), rBadges: $('#readerBadges'), rTitle: $('#readerTitle'), rLead: $('#readerLead'),
  rLang: $('#langIndicator'), rMeta: $('#readerMeta'), rBody: $('#readerBody'), rTakeaways: $('#takeawaysList'),
  ttsConsole: $('#ttsConsole'), ttsStatus: $('#ttsStatus'), ttsVoice: $('#ttsVoice'),
  ttsPlay: $('#ttsPlay'), ttsPause: $('#ttsPause'), ttsResume: $('#ttsResume'), ttsStop: $('#ttsStop'),
  volDown: $('#volDown'), volUp: $('#volUp'), volRange: $('#volRange'), volBadge: $('#volBadge'), volIcon: $('#volIcon'),
  shareWa: $('#shareWa'), shareX: $('#shareX'), shareNative: $('#shareNative'), copyLink: $('#copyLink'), sourceLink: $('#sourceLink'),
  webFrame: $('#webFrame'), webUrl: $('#webUrl'), webReload: $('#webReload'), webSource: $('#webSource'), webClose: $('#webClose'),
  webLoading: $('#webLoading'), webBlocked: $('#webBlocked'), webBackToRead: $('#webBackToRead'), webBlockedSource: $('#webBlockedSource')
};

const cache = new NewsCacheManager({ endpoint: '/api/news', pageSize: PAGE_SIZE, fallbackProvider: (p) => getMockNews(p) });

/* ==========================================================================
   3. UTILIDADES
   ========================================================================== */
const tr = (key, vars = {}) => {
  const raw = (I18N[state.ui] && I18N[state.ui][key]) ?? I18N.es[key] ?? key;
  return typeof raw === 'string' ? raw.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '')) : raw;
};

const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => { try { const x = new URL(u, location.href); return ['http:', 'https:'].includes(x.protocol) ? x.href : ''; } catch { return ''; } };
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const countWords = (text) => String(text || '').split(/\s+/).filter(Boolean).length;
const readingMinutes = (words) => Math.max(1, Math.round(words / WORDS_PER_MINUTE));
const firstSentence = (text) => { const m = String(text || '').match(/^.*?[.!?…](\s|$)/); return (m ? m[0] : String(text || '')).trim(); };

function langCodeOf(article) {
  const raw = String(article.language || '').toLowerCase();
  if (/^[a-z]{2}$/.test(raw)) return raw;
  return LANG_NAME_TO_CODE[raw] || 'auto';
}

function relativeTime(iso) {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  const diff = Math.max(0, (Date.now() - ts) / 1000);
  if (diff < 60) return tr('justNow');
  if (diff < 3600) return tr('minAgo', { n: Math.floor(diff / 60) });
  if (diff < 86400) return tr('hAgo', { n: Math.floor(diff / 3600) });
  if (diff < 172800) return tr('yesterday');
  return tr('daysAgo', { n: Math.floor(diff / 86400) });
}

function fullDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat(LOCALES[state.ui], { dateStyle: 'full', timeStyle: 'short' }).format(d);
}

function categoryLabel(article) {
  const c = (article.category && article.category[0]) || state.category;
  return CATEGORIES.includes(c) ? tr(`cat_${c}`) : (c.charAt(0).toUpperCase() + c.slice(1));
}

function articleParagraphsFromContent(article) {
  if (Array.isArray(article.content)) return article.content.filter(Boolean);
  const text = String(article.content || '').trim();
  if (text.length < 400) return [];
  return text.split(/\n{1,}/).map((p) => p.trim()).filter((p) => p.length > 30);
}

function toRoman(num) {
  const map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, s] of map) while (num >= v) { out += s; num -= v; }
  return out;
}

function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.toast.classList.remove('show'), 2400);
}

/* ==========================================================================
   4. TRADUCCIÓN AUTOMÁTICA (con caché en RAM + sessionStorage)
   ========================================================================== */
const TR_PREFIX = 'aurum_tr_v1:';
const translationMemory = new Map();

function trCacheGet(key) {
  if (translationMemory.has(key)) return translationMemory.get(key);
  try { const v = sessionStorage.getItem(TR_PREFIX + key); if (v !== null) { translationMemory.set(key, v); return v; } } catch { /* noop */ }
  return null;
}
function trCacheSet(key, value) {
  translationMemory.set(key, value);
  try { sessionStorage.setItem(TR_PREFIX + key, value); } catch { /* sin espacio: solo RAM */ }
}
const hashText = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return `${s.length}:${(h >>> 0).toString(36)}`; };

async function translateTexts(texts, target, source = 'auto') {
  const result = texts.slice();
  const pending = [];
  texts.forEach((text, i) => {
    if (!text || !text.trim()) return;
    const hit = trCacheGet(`${target}|${hashText(text)}`);
    if (hit !== null) result[i] = hit; else pending.push(i);
  });
  if (!pending.length) return { texts: result, ok: true };

  let ok = true;
  for (let start = 0; start < pending.length; start += 40) {
    const slice = pending.slice(start, start + 40);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts: slice.map((i) => texts[i]), target, source, ui: state.ui })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message || 'translate');
      slice.forEach((i, j) => {
        const value = data.translations[j] || texts[i];
        result[i] = value;
        trCacheSet(`${target}|${hashText(texts[i])}`, value);
      });
    } catch {
      // Respaldo: algunos hostings (p. ej. Vercel) son bloqueados por el traductor;
      // en ese caso traducimos directamente desde el navegador del visitante.
      const fallback = await translateInBrowser(slice.map((i) => texts[i]), target, source);
      if (!fallback) { ok = false; continue; }
      slice.forEach((i, j) => {
        result[i] = fallback[j];
        trCacheSet(`${target}|${hashText(texts[i])}`, fallback[j]);
      });
    }
  }
  return { texts: result, ok };
}

/** Traduce en el navegador (máx. 6 peticiones simultáneas, textos troceados por frases). */
async function translateInBrowser(list, target, source = 'auto') {
  const translateOne = async (text) => {
    if (!text || !text.trim()) return text;
    const parts = text.length <= 1800 ? [text] : text.match(/[^.!?…]+[.!?…]*\s*/g).reduce((acc, s) => {
      if ((acc[acc.length - 1] || '').length + s.length > 1800) acc.push(s); else acc[acc.length - 1] = (acc[acc.length - 1] || '') + s;
      return acc;
    }, ['']);
    const out = [];
    for (const part of parts.filter(Boolean)) {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=${encodeURIComponent(source)}&tl=${target}&q=${encodeURIComponent(part)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`translate ${res.status}`);
      const data = await res.json();
      out.push((data[0] || []).map((s) => s[0]).join(''));
    }
    return out.join(' ');
  };
  try {
    const results = new Array(list.length);
    const queue = list.map((text, i) => ({ text, i }));
    const worker = async () => { while (queue.length) { const { text, i } = queue.shift(); results[i] = await translateOne(text); } };
    await Promise.all(Array.from({ length: Math.min(6, queue.length) }, worker));
    return results;
  } catch {
    return null;
  }
}

/* ==========================================================================
   5. TEMA E INTERNACIONALIZACIÓN
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme;
  el.html.setAttribute('data-theme', theme);
  storage.set('aurum_theme', theme);
  $('meta[name="theme-color"]').setAttribute('content', theme === 'light' ? '#FFFFFF' : '#150A13');
}

function applyI18n() {
  el.html.lang = state.ui;
  $$('[data-i18n]').forEach((node) => { node.textContent = tr(node.dataset.i18n); });
  $$('[data-i18n-attr]').forEach((node) => {
    node.dataset.i18nAttr.split('|').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (attr && key) node.setAttribute(attr.trim(), tr(key.trim()));
    });
  });
  el.uiLang.value = state.ui;
  renderSectionTitle();
  renderEdition();
  renderFooterCats();
  renderDemoBanner();
  if (state.lastResult) { renderResultsInfo(); renderCacheStatus(); renderPagination(); }
}

function renderSectionTitle() {
  if (state.q) {
    el.sectionTitle.innerHTML = `${escapeHtml(tr('searchTitle'))} <em>“${escapeHtml(state.q)}”</em>`;
  } else {
    el.sectionTitle.innerHTML = `${escapeHtml(tr(`cat_${state.category}`))} <em>${escapeHtml(tr('titleSuffix'))}</em>`;
  }
}

function renderEdition() {
  const now = new Date();
  const date = new Intl.DateTimeFormat(LOCALES[state.ui], { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  el.editionDate.textContent = `${date} · ${toRoman(now.getFullYear())}`;
  el.year.textContent = now.getFullYear();
  renderClocks();
}

const CLOCK_ZONES = ['Europe/Madrid', 'America/New_York', 'America/Santo_Domingo', 'Asia/Tokyo'];
function renderClocks() {
  const cities = tr('cities');
  const now = new Date();
  el.clocks.innerHTML = CLOCK_ZONES.map((zone, i) => {
    const time = new Intl.DateTimeFormat(LOCALES[state.ui], { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(now);
    return `<li>${escapeHtml(cities[i])} <b>${escapeHtml(time)}</b></li>`;
  }).join('');
}

function renderFooterCats() {
  el.footerCats.innerHTML = CATEGORIES.slice(0, 5).map((c) => `<li><a href="#main" data-footer-cat="${c}">${escapeHtml(tr(`cat_${c}`))}</a></li>`).join('');
}

function renderSocials() {
  el.socials.innerHTML = AUTHOR_LINKS.filter((l) => l.href).map((l) =>
    `<a class="btn btn-outline btn-sm" href="${escapeHtml(l.href)}" ${l.href.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener noreferrer"'}>
       <i class="${l.icon}" aria-hidden="true"></i>${escapeHtml(l.label)}</a>`).join('');
}

function renderDemoBanner() {
  const r = state.lastResult;
  const show = !state.bannerDismissed && (state.apiMode === 'demo' || (r && r.demo));
  el.demoBanner.hidden = !show;
  if (!show) return;
  const reason = r && r.reason;
  el.demoText.textContent = reason === 'quota' ? tr('demoQuota') : reason === 'offline' ? tr('demoOffline') : tr('demoBanner');
}

/* ==========================================================================
   6. RENDER DE NOTICIAS
   ========================================================================== */
function renderSkeleton() {
  el.grid.setAttribute('aria-busy', 'true');
  el.grid.innerHTML = Array.from({ length: PAGE_SIZE }, () => `
    <div class="card skeleton" aria-hidden="true">
      <div class="card-media"></div>
      <div class="card-body">
        <div class="card-meta"><span class="sk sk-line" style="width:40%"></span><span class="sk sk-line" style="width:22%"></span></div>
        <div class="sk sk-title" style="width:92%"></div><div class="sk sk-title" style="width:70%"></div>
        <div class="sk sk-line" style="width:100%"></div><div class="sk sk-line" style="width:96%"></div><div class="sk sk-line" style="width:60%"></div>
        <div class="card-footer"><span class="sk sk-line" style="width:30%"></span><span class="sk" style="width:110px;height:40px;border-radius:99px"></span></div>
      </div>
    </div>`).join('');
}

function summaryOf(article, text) {
  const base = text || article.description || articleParagraphsFromContent(article)[0] || article.title;
  return NewsCacheManager.truncateToWords(base, 20);
}

function estimateWords(article) {
  const paras = articleParagraphsFromContent(article);
  const words = countWords(paras.join(' ')) || countWords(article.description) * 6;
  return Math.max(words, 180);
}

function cardHtml(article, i) {
  const n = (state.page - 1) * PAGE_SIZE + i + 1;
  const img = safeUrl(article.image_url) || FALLBACK_IMG;
  const source = article.source_name || hostOf(article.link) || 'SOHA';
  const icon = safeUrl(article.source_icon);
  const mins = readingMinutes(estimateWords(article));
  return `
  <article class="card" style="--i:${i}" data-index="${i}">
    <div class="card-media">
      <img src="${escapeHtml(img)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback>
      <span class="foil" aria-hidden="true"></span>
      <span class="card-index" aria-hidden="true">Nº ${String(n).padStart(2, '0')}</span>
      <span class="card-seal">${escapeHtml(categoryLabel(article))}</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="chip" title="${escapeHtml(source)}">${icon ? `<img src="${escapeHtml(icon)}" alt="" loading="lazy" referrerpolicy="no-referrer" data-hide-on-error>` : '<i class="fa-solid fa-feather-pointed" aria-hidden="true"></i>'}${escapeHtml(source)}</span>
        <time class="time" datetime="${escapeHtml(article.pubDate || '')}"><i class="fa-regular fa-clock" aria-hidden="true"></i>${escapeHtml(relativeTime(article.pubDate))}</time>
      </div>
      <h3 class="card-title" data-role="title">${escapeHtml(article.title)}</h3>
      <p class="card-summary" data-role="summary">${escapeHtml(summaryOf(article))}</p>
      <div class="card-footer">
        <span class="read-time"><i class="fa-solid fa-hourglass-half" aria-hidden="true"></i>${escapeHtml(tr('readTime', { n: mins }))}<span class="translated-flag" data-role="flag" hidden>${escapeHtml(tr('translatedTag'))}</span></span>
        <button class="btn btn-gold btn-sm" type="button" data-open="${i}">${escapeHtml(tr('readMore'))}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
      </div>
    </div>
  </article>`;
}

function renderCards() {
  el.grid.setAttribute('aria-busy', 'false');
  el.grid.innerHTML = state.items.map(cardHtml).join('');
  document.dispatchEvent(new CustomEvent('soha:render'));
}

async function translateCards(token) {
  const targets = state.items.map((a, i) => ({ a, i })).filter(({ a }) => langCodeOf(a) !== state.ui);
  if (!targets.length) return;
  const texts = targets.flatMap(({ a }) => [a.title, a.description || articleParagraphsFromContent(a)[0] || '']);
  const { texts: out, ok } = await translateTexts(texts, state.ui);
  if (token !== state.loadToken || !ok) return;
  targets.forEach(({ a, i }, k) => {
    const card = el.grid.querySelector(`.card[data-index="${i}"]`);
    if (!card) return;
    a._tr = { lang: state.ui, title: out[k * 2], description: out[k * 2 + 1] };
    card.querySelector('[data-role="title"]').textContent = a._tr.title;
    card.querySelector('[data-role="summary"]').textContent = summaryOf(a, a._tr.description);
    card.querySelector('[data-role="flag"]').hidden = false;
  });
  renderTicker();
  document.dispatchEvent(new CustomEvent('soha:translated'));
}

function renderTicker() {
  const titles = state.items.slice(0, 10).map((a) => (a._tr && a._tr.lang === state.ui ? a._tr.title : a.title));
  if (!titles.length) { el.ticker.innerHTML = '<span>SOHA NEWS</span>'; return; }
  const html = titles.map((t) => `<span>${escapeHtml(t)}</span>`).join('');
  el.ticker.innerHTML = html + html; // duplicado para bucle infinito
  el.ticker.style.animationDuration = `${Math.max(30, titles.join(' ').length / 9)}s`;
}

function renderCacheStatus() {
  const r = state.lastResult;
  if (!r) { el.cache.dataset.state = 'live'; el.cache.textContent = tr('cacheLoading'); return; }
  if (r.error) { el.cache.dataset.state = 'error'; el.cache.textContent = tr('cacheError'); return; }
  if (r.demo) { el.cache.dataset.state = 'demo'; el.cache.textContent = r.reason === 'quota' ? tr('cacheQuota') : tr('cacheDemo'); return; }
  if (r.fromCache) { el.cache.dataset.state = 'cache'; el.cache.textContent = tr('cacheHit'); return; }
  el.cache.dataset.state = 'live'; el.cache.textContent = tr('cacheLive', { n: r.requestsMade });
}

function renderResultsInfo() {
  const r = state.lastResult;
  el.resultsInfo.textContent = r && !r.error ? tr('resultsInfo', { page: r.page, count: r.items.length, total: r.total }) : '';
}

function pageButton(p, label, opts = {}) {
  const { disabled = false, current = false, cls = '', aria = '' } = opts;
  return `<button class="page-btn ${cls}" type="button" data-page="${p}" ${disabled ? 'disabled' : ''} ${current ? 'aria-current="page"' : ''} ${aria ? `aria-label="${escapeHtml(aria)}"` : ''}>${label}</button>`;
}

function renderPagination() {
  const r = state.lastResult;
  if (!r || r.error || !r.items.length) { el.pagination.innerHTML = ''; return; }
  const last = r.totalKnownPages + (r.hasMore ? 1 : 0);
  const cur = r.page;
  const pages = new Set([1, last, cur - 1, cur, cur + 1].filter((p) => p >= 1 && p <= last));
  const sorted = [...pages].sort((a, b) => a - b);
  let list = '';
  sorted.forEach((p, idx) => {
    if (idx > 0 && p - sorted[idx - 1] > 1) list += '<li><span class="page-gap" aria-hidden="true">···</span></li>';
    list += `<li>${pageButton(p, String(p), { current: p === cur, aria: `${tr('page')} ${p}` })}</li>`;
  });
  el.pagination.innerHTML = `
    ${pageButton(cur - 1, `<i class="fa-solid fa-chevron-left" aria-hidden="true"></i><span class="nav-text">${escapeHtml(tr('prev'))}</span>`, { disabled: cur <= 1, cls: 'page-nav', aria: tr('prev') })}
    <ul class="page-list">${list}</ul>
    ${pageButton(cur + 1, `<span class="nav-text">${escapeHtml(tr('next'))}</span><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>`, { disabled: cur >= last, cls: 'page-nav', aria: tr('next') })}`;
}

function renderStatus(type, message) {
  if (!type) { el.status.hidden = true; el.status.innerHTML = ''; return; }
  el.status.hidden = false;
  el.status.className = `status-box ${type === 'error' ? 'error' : ''}`;
  el.status.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-triangle-exclamation' : 'fa-compass'}" aria-hidden="true" style="color:var(--gold-ink);font-size:1.4rem"></i>
    <p>${escapeHtml(message)}</p>
    ${type === 'error' ? `<button class="btn btn-gold btn-sm" type="button" data-retry>${escapeHtml(tr('retry'))}</button>` : ''}`;
}

/* ==========================================================================
   7. CARGA DE NOTICIAS
   ========================================================================== */
async function load(page = 1, { scroll = false } = {}) {
  const token = ++state.loadToken;
  state.page = page;
  renderSectionTitle();
  renderStatus(null);
  renderSkeleton();
  el.cache.dataset.state = 'live';
  el.cache.textContent = tr('cacheLoading');

  const params = { category: state.category, q: state.q, country: state.country, language: state.language, image: state.image };
  try {
    const result = await cache.getPage(params, page, state.ui);
    if (token !== state.loadToken) return;
    state.lastResult = result;
    state.page = result.page;
    state.items = result.items;
    renderCards();
    renderTicker();
    renderPagination();
    renderResultsInfo();
    renderCacheStatus();
    renderDemoBanner();
    if (!result.items.length) renderStatus('empty', tr('noResults'));
    if (scroll) document.getElementById('main').scrollIntoView({ behavior: 'smooth', block: 'start' });
    translateCards(token);
  } catch (err) {
    if (token !== state.loadToken) return;
    state.lastResult = { error: true, items: [] };
    state.items = [];
    el.grid.innerHTML = '';
    el.grid.setAttribute('aria-busy', 'false');
    renderPagination();
    renderResultsInfo();
    renderCacheStatus();
    renderStatus('error', `${tr('errorGeneric')} ${err.message || ''}`.trim());
  }
}

/* ==========================================================================
   8. MOTOR DE NARRACIÓN TTS (Web Speech API · Estándar JPV Pro)
   ========================================================================== */
class AurumVoice {
  constructor(onChange) {
    this.supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    this.synth = this.supported ? window.speechSynthesis : null;
    this.voices = [];
    this.chunks = [];
    this.index = 0;
    this.state = 'idle';
    this.volume = 0.9;
    this.lang = 'es';
    this.session = 0;
    this.voice = null;
    this.onChange = onChange;
    if (this.supported) {
      this.loadVoices();
      this.synth.addEventListener?.('voiceschanged', () => this.loadVoices());
    }
  }

  loadVoices() { this.voices = this.synth.getVoices() || []; }

  pickVoice(lang) {
    const prefs = { es: ['es-es', 'es-mx', 'es-us', 'es'], en: ['en-us', 'en-gb', 'en'], fr: ['fr-fr', 'fr-ca', 'fr'] }[lang] || [lang];
    const norm = (v) => v.lang.replace('_', '-').toLowerCase();
    const score = (v) => (/natural|neural|online|premium|enhanced/i.test(v.name) ? 3 : 0) + (/google|microsoft/i.test(v.name) ? 1 : 0);
    for (const p of prefs) {
      const found = this.voices.filter((v) => (p.length === 2 ? norm(v).startsWith(p) : norm(v) === p));
      if (found.length) return found.sort((a, b) => score(b) - score(a))[0];
    }
    return null;
  }

  static chunk(text, max = 210) {
    const sentences = String(text).replace(/\s+/g, ' ').match(/[^.!?…;]+[.!?…;]*\s*/g) || [String(text)];
    const out = [];
    let buf = '';
    for (let s of sentences) {
      s = s.trim();
      if (!s) continue;
      if (s.length > max) {
        if (buf) { out.push(buf); buf = ''; }
        let part = '';
        for (const w of s.split(/(?<=,)\s+|\s+/)) {
          if ((`${part} ${w}`).length > max && part) { out.push(part); part = w; } else part = part ? `${part} ${w}` : w;
        }
        buf = part;
        continue;
      }
      if ((`${buf} ${s}`).length > max && buf) { out.push(buf); buf = s; } else buf = buf ? `${buf} ${s}` : s;
    }
    if (buf) out.push(buf);
    return out;
  }

  setState(s) { this.state = s; this.onChange(this); }

  play(text, lang) {
    if (!this.supported) { this.onChange(this); return; }
    this.stop();
    this.lang = lang;
    this.chunks = AurumVoice.chunk(text);
    this.index = 0;
    this.voice = this.pickVoice(lang);
    this.setState('playing');
    setTimeout(() => this.speakCurrent(this.session), 60);
  }

  speakCurrent(session) {
    if (session !== this.session) return;
    if (this.index >= this.chunks.length) { this.chunks = []; this.setState('idle'); return; }
    const u = new SpeechSynthesisUtterance(this.chunks[this.index]);
    if (this.voice) u.voice = this.voice;
    u.lang = this.voice ? this.voice.lang : LOCALES[this.lang];
    u.volume = this.volume;
    u.rate = 1;
    u.pitch = 1;
    u.onend = () => { if (session !== this.session) return; this.index += 1; this.speakCurrent(session); };
    u.onerror = (e) => {
      if (session !== this.session || e.error === 'interrupted' || e.error === 'canceled') return;
      this.index += 1;
      this.speakCurrent(session);
    };
    this.synth.speak(u);
    this.onChange(this);
  }

  pause() { if (this.state !== 'playing') return; this.synth.pause(); this.setState('paused'); }

  resume() {
    if (this.state !== 'paused') return;
    this.synth.resume();
    this.setState('playing');
  }

  stop() {
    this.session += 1;
    this.chunks = [];
    this.index = 0;
    if (this.supported) { this.synth.cancel(); if (this.synth.paused) this.synth.resume(); }
    if (this.state !== 'idle') this.setState('idle');
  }

  /** Cambia el volumen: si está sonando, reinicia el fragmento actual para aplicarlo al instante. */
  setVolume(v) {
    this.volume = Math.min(1, Math.max(0, v));
    if (this.state === 'playing' && this.chunks.length) {
      clearTimeout(this._volTimer);
      this._volTimer = setTimeout(() => {
        if (this.state !== 'playing') return;
        this.session += 1;
        const s = this.session;
        this.synth.cancel();
        setTimeout(() => this.speakCurrent(s), 60);
      }, 220);
    }
  }
}

const voice = new AurumVoice((v) => {
  updateTtsUi(v);
  document.dispatchEvent(new CustomEvent('soha:voice', { detail: v }));
});

function updateTtsUi(v = voice) {
  el.ttsConsole.dataset.state = v.state;
  if (!v.supported) {
    el.ttsStatus.textContent = tr('ttsUnsupported');
    [el.ttsPlay, el.ttsPause, el.ttsResume, el.ttsStop].forEach((b) => { b.disabled = true; });
    return;
  }
  el.ttsStatus.textContent = v.state === 'playing'
    ? `${tr('ttsPlaying')} ${v.chunks.length ? `${Math.min(v.index + 1, v.chunks.length)}/${v.chunks.length}` : ''}`
    : v.state === 'paused' ? tr('ttsPaused') : tr('ttsIdle');
  el.ttsPlay.disabled = false;
  el.ttsPause.disabled = v.state !== 'playing';
  el.ttsResume.disabled = v.state !== 'paused';
  el.ttsStop.disabled = v.state === 'idle';
  const readLang = currentReadingLang();
  const chosen = v.state !== 'idle' ? v.voice : v.pickVoice(readLang);
  el.ttsVoice.textContent = `${tr('ttsVoice')}: ${chosen ? `${chosen.name} (${chosen.lang})` : LOCALES[readLang] || readLang}`;
}

function updateVolumeUi(percent) {
  el.volRange.value = String(percent);
  el.volBadge.textContent = `${percent}%`;
  el.volRange.setAttribute('aria-valuetext', `${percent}%`);
  el.volIcon.className = `fa-solid ${percent === 0 ? 'fa-volume-xmark' : percent < 40 ? 'fa-volume-off' : percent < 75 ? 'fa-volume-low' : 'fa-volume-high'} volume-icon`;
}

function setVolume(percent) {
  const p = Math.round(Math.min(100, Math.max(0, percent)));
  updateVolumeUi(p);
  voice.setVolume(p / 100);
  storage.set('aurum_volume', String(p));
}

/* ==========================================================================
   9. MODAL: LECTURA COMPLETA + WEBVIEW
   ========================================================================== */
const modal = {
  article: null, token: 0, trigger: null, srcLang: 'auto',
  original: null, translated: null, view: 'translated', translateOk: true,
  extraction: null, frameable: null, webLoadedFor: null
};

const fullArticleCache = new Map();
async function fetchFullArticle(url, mode = 'full') {
  const key = `${mode}|${url}`;
  if (fullArticleCache.has(key)) return fullArticleCache.get(key);
  const job = fetch(`/api/article-full?url=${encodeURIComponent(url)}&ui=${state.ui}${mode === 'probe' ? '&mode=probe' : ''}`)
    .then((r) => r.json())
    .catch(() => ({ ok: false, paragraphs: [], frameable: null }));
  fullArticleCache.set(key, job);
  return job;
}

function currentReadingLang() {
  if (!modal.article) return state.ui;
  if (modal.view === 'original' || !modal.translated) return ['es', 'en', 'fr'].includes(modal.srcLang) ? modal.srcLang : state.ui;
  return state.ui;
}

function currentContent() {
  return modal.view === 'original' || !modal.translated ? modal.original : modal.translated;
}

function setImage(img, url) {
  img.dataset.failed = '';
  img.src = safeUrl(url) || FALLBACK_IMG;
}

function renderReaderSkeleton() {
  el.rBody.innerHTML = `<p class="loading-line"><span class="spinner" style="width:18px;height:18px;margin:0;border-width:2px"></span>${escapeHtml(tr('extracting'))}</p>
    ${Array.from({ length: 7 }, (_, i) => `<div class="sk sk-line" style="width:${[100, 96, 99, 88, 100, 93, 64][i]}%"></div>`).join('')}`;
  el.rTakeaways.innerHTML = '<li><span></span><div class="sk sk-line" style="width:90%"></div></li><li><span></span><div class="sk sk-line" style="width:75%"></div></li>';
}

function renderMeta(content) {
  const a = modal.article;
  const words = countWords([content.title, content.lead, ...content.paragraphs].join(' '));
  const author = (modal.extraction && modal.extraction.author) || (a.creator && a.creator[0]) || `${tr('unknownAuthor')} ${a.source_name || ''}`.trim();
  const rows = [
    ['metaSource', a.source_name || hostOf(a.link)],
    ['metaAuthor', author],
    ['metaDate', fullDate(a.pubDate)],
    ['metaCategory', categoryLabel(a)],
    ['metaWords', words.toLocaleString(LOCALES[state.ui])],
    ['metaReadTime', tr('readTime', { n: readingMinutes(words) })]
  ];
  el.rMeta.innerHTML = rows.map(([k, v]) => `<div><dt>${escapeHtml(tr(k))}</dt><dd>${escapeHtml(v || '—')}</dd></div>`).join('');
}

function renderTakeaways(content) {
  const a = modal.article;
  const p = content.paragraphs;
  const central = firstSentence(content.lead || p[0] || content.title);
  const contextSrc = p.length > 1 ? p[1] : p[0] || content.lead;
  let context = firstSentence(contextSrc);
  if (context === central) context = firstSentence((contextSrc || '').slice(central.length).trim()) || content.title;
  const host = hostOf(a.link);
  const extracted = modal.extraction && modal.extraction.ok;
  const sources = [
    `${a.source_name || host}${host ? ` (${host})` : ''}`,
    extracted ? `${tr('extractedFrom')} ${host}` : (a.source_id === 'aurum_demo' ? tr('aurumCheck') : tr('summaryOnly')),
    'NewsData.io API'
  ].join(' · ');
  const item = (icon, label, text) => `<li><i class="fa-solid ${icon}" aria-hidden="true"></i><div><strong>${escapeHtml(tr(label))}</strong>${escapeHtml(text)}</div></li>`;
  el.rTakeaways.innerHTML = item('fa-bullseye', 'centralFact', central) + item('fa-compass-drafting', 'context', context) + item('fa-shield-halved', 'verifiedSources', sources);
}

function renderLangIndicator(translating = false) {
  const src = modal.srcLang;
  const needs = src !== state.ui;
  if (!needs) { el.rLang.hidden = true; return; }
  el.rLang.hidden = false;
  const names = tr('langNames');
  const srcName = names[src] || src.toUpperCase();
  const readName = names[currentReadingLang()] || currentReadingLang().toUpperCase();
  let html = `<i class="fa-solid fa-language" aria-hidden="true"></i>
    <span>${escapeHtml(tr('originalLang'))}: <b>${escapeHtml(srcName)}</b></span>
    <span>→ ${escapeHtml(tr('readingLang'))}: <b>${escapeHtml(readName)}</b></span>`;
  if (translating) html += `<span><span class="spinner" style="width:14px;height:14px;margin:0 6px -2px;border-width:2px;display:inline-block"></span>${escapeHtml(tr('translating'))}</span>`;
  else if (!modal.translateOk) html += `<span style="color:var(--danger)">${escapeHtml(tr('translateFailed'))}</span>`;
  else if (modal.translated) html += `<button class="btn btn-outline btn-sm" type="button" id="toggleOriginal">${escapeHtml(modal.view === 'original' ? tr('showTranslation') : tr('showOriginal'))}</button>`;
  el.rLang.innerHTML = html;
}

function renderReader() {
  const content = currentContent();
  if (!content) return;
  el.rTitle.textContent = content.title;
  el.rLead.textContent = content.lead || '';
  el.rLead.hidden = !content.lead;
  const note = modal.extraction && !modal.extraction.ok && !Array.isArray(modal.article.content) ? `<p class="note"><i class="fa-solid fa-circle-info"></i> ${escapeHtml(tr('extractFailed'))}</p>` : '';
  el.rBody.innerHTML = content.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('') + note;
  el.rBody.lang = currentReadingLang();
  el.rTitle.lang = currentReadingLang();
  renderMeta(content);
  renderTakeaways(content);
  renderLangIndicator(false);
  updateTtsUi();
}

async function prepareTranslation(token) {
  modal.translated = null;
  modal.translateOk = true;
  modal.view = 'translated';
  if (modal.srcLang === state.ui) { renderReader(); return; }
  renderLangIndicator(true);
  const o = modal.original;
  const { texts, ok } = await translateTexts([o.title, o.lead || '', ...o.paragraphs], state.ui, ['es', 'en', 'fr', 'pt', 'it', 'de'].includes(modal.srcLang) ? modal.srcLang : 'auto');
  if (token !== modal.token) return;
  modal.translateOk = ok;
  if (ok) modal.translated = { title: texts[0], lead: texts[1], paragraphs: texts.slice(2) };
  renderReader();
}

async function openModal(article, trigger) {
  const token = ++modal.token;
  voice.stop();
  Object.assign(modal, { article, trigger, srcLang: langCodeOf(article), original: null, translated: null, view: 'translated', translateOk: true, extraction: null, frameable: null, webLoadedFor: null });

  // Cabecera inmediata
  setImage(el.rImage, article.image_url);
  el.rBadges.innerHTML = `<span class="chip"><i class="fa-solid fa-crown" aria-hidden="true"></i>${escapeHtml(categoryLabel(article))}</span>
    <span class="chip">${escapeHtml(article.source_name || hostOf(article.link))}</span>
    <span class="chip"><i class="fa-regular fa-clock" aria-hidden="true"></i>${escapeHtml(relativeTime(article.pubDate))}</span>`;
  const preTitle = article._tr && article._tr.lang === state.ui ? article._tr.title : article.title;
  const preLead = article._tr && article._tr.lang === state.ui ? article._tr.description : article.description;
  el.rTitle.textContent = preTitle;
  el.rLead.textContent = preLead || '';
  el.rLang.hidden = true;
  renderMeta({ title: preTitle, lead: preLead, paragraphs: [] });
  renderReaderSkeleton();
  setupShare(article);
  switchTab('read', false);
  el.progress.style.width = '0%';
  el.readScroll.scrollTop = 0;

  if (el.modal.hidden) {
    el.modal.hidden = false;
    document.body.classList.add('modal-open');
    el.modalClose.focus();
  }

  // Cuerpo completo
  let paragraphs = articleParagraphsFromContent(article);
  if (!paragraphs.length && safeUrl(article.link)) {
    const data = await fetchFullArticle(article.link);
    if (token !== modal.token) return;
    modal.extraction = data;
    if (typeof data.frameable === 'boolean') modal.frameable = data.frameable;
    if (data.ok && data.paragraphs.length) paragraphs = data.paragraphs;
    if (!article.image_url && data.image) setImage(el.rImage, data.image);
  }
  if (!paragraphs.length) {
    paragraphs = [article.description || article.title].filter(Boolean);
    modal.extraction = modal.extraction || { ok: false };
  }

  // Evita repetir el lead como primer párrafo
  if (paragraphs.length > 1 && article.description && paragraphs[0].startsWith(article.description.slice(0, 60))) paragraphs = paragraphs.slice(1);

  modal.original = { title: article.title, lead: article.description || '', paragraphs };
  await prepareTranslation(token);
}

function closeModal() {
  if (el.modal.hidden) return;
  voice.stop();
  modal.token += 1;
  el.modal.hidden = true;
  document.body.classList.remove('modal-open');
  el.webFrame.removeAttribute('src');
  modal.webLoadedFor = null;
  if (modal.trigger && document.contains(modal.trigger)) modal.trigger.focus();
}

function switchTab(which, stopVoice = true) {
  const read = which === 'read';
  if (stopVoice) voice.stop();
  el.tabRead.setAttribute('aria-selected', String(read));
  el.tabWeb.setAttribute('aria-selected', String(!read));
  el.tabRead.tabIndex = read ? 0 : -1;
  el.tabWeb.tabIndex = read ? -1 : 0;
  el.paneRead.hidden = !read;
  el.paneWeb.hidden = read;
  if (!read) openWebView();
}

async function openWebView(force = false) {
  const a = modal.article;
  if (!a) return;
  const url = safeUrl(a.link);
  el.webUrl.innerHTML = `<i class="fa-solid fa-lock" aria-hidden="true"></i>${escapeHtml(url || '—')}`;
  [el.webSource, el.webBlockedSource].forEach((x) => { x.href = url || '#'; });
  if (!url) { el.webBlocked.hidden = false; return; }
  if (modal.webLoadedFor === url && !force) return;

  const token = modal.token;
  el.webBlocked.hidden = true;
  el.webLoading.hidden = false;
  if (modal.frameable === null) {
    const probe = await fetchFullArticle(url, 'probe');
    if (token !== modal.token) return;
    if (typeof probe.frameable === 'boolean') modal.frameable = probe.frameable;
  }
  if (modal.frameable === false) {
    el.webLoading.hidden = true;
    el.webBlocked.hidden = false;
    el.webFrame.removeAttribute('src');
    modal.webLoadedFor = url;
    return;
  }
  const done = () => { if (token === modal.token) el.webLoading.hidden = true; };
  el.webFrame.onload = done;
  setTimeout(done, 9000);
  el.webFrame.src = force ? `${url}${url.includes('?') ? '&' : '?'}_aurum=${Date.now()}` : url;
  modal.webLoadedFor = url;
}

function setupShare(article) {
  const url = safeUrl(article.link) || location.href;
  const title = article._tr && article._tr.lang === state.ui ? article._tr.title : article.title;
  el.shareWa.href = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;
  el.shareX.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  el.sourceLink.href = url;
  el.shareNative.hidden = !navigator.share;
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}

function trapFocus(e) {
  if (e.key !== 'Tab' || el.modal.hidden) return;
  const focusables = $$('button:not([disabled]), a[href], input, [tabindex]:not([tabindex="-1"]), iframe', el.dialog)
    .filter((n) => n.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ==========================================================================
   10. EFECTOS ART DÉCO: POLVO DE ORO
   ========================================================================== */
function startGoldDust() {
  const canvas = $('#goldDust');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w = 0; let h = 0; let particles = []; let raf = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(70, (w * h) / 26000));
    particles = Array.from({ length: count }, () => spawn(true));
  };
  const spawn = (anywhere) => ({
    x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10,
    r: Math.random() * 1.8 + 0.4, vy: -(Math.random() * 0.35 + 0.08), vx: (Math.random() - 0.5) * 0.15,
    tw: Math.random() * Math.PI * 2, hue: Math.random() < 0.5 ? '245,197,24' : '255,242,163'
  });
  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.tw += 0.03;
      if (p.y < -10) Object.assign(p, spawn(false));
      const a = 0.25 + Math.sin(p.tw) * 0.25 + 0.25;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.hue},${a.toFixed(3)})`;
      ctx.shadowColor = `rgba(${p.hue},.8)`;
      ctx.shadowBlur = p.r * 4;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  };
  resize();
  tick();
  window.addEventListener('resize', debounce(resize, 200));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf); else { cancelAnimationFrame(raf); tick(); }
  });
}

/* ==========================================================================
   11. EVENTOS
   ========================================================================== */
function setCategory(cat) {
  if (!CATEGORIES.includes(cat)) return;
  state.category = cat;
  $$('.cat-btn', el.categories).forEach((b) => b.setAttribute('aria-current', String(b.dataset.category === cat)));
  const active = $(`.cat-btn[data-category="${cat}"]`, el.categories);
  active && active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  load(1);
}

function bindEvents() {
  // Categorías
  el.categories.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (btn) setCategory(btn.dataset.category);
  });
  el.footerCats.addEventListener('click', (e) => {
    const a = e.target.closest('[data-footer-cat]');
    if (a) setCategory(a.dataset.footerCat);
  });

  // Búsqueda con debounce de 400 ms
  const runSearch = debounce(() => {
    const value = el.search.value.replace(/\s+/g, ' ').trim();
    if (value === state.q) return;
    state.q = value;
    load(1);
  }, SEARCH_DEBOUNCE_MS);
  el.search.addEventListener('input', () => { el.clear.hidden = !el.search.value; runSearch(); });
  el.clear.addEventListener('click', () => {
    el.search.value = '';
    el.clear.hidden = true;
    el.search.focus();
    if (state.q) { state.q = ''; load(1); }
  });

  // Filtros
  el.country.addEventListener('change', () => { state.country = el.country.value; load(1); });
  el.language.addEventListener('change', () => { state.language = el.language.value; load(1); });
  el.image.addEventListener('change', () => { state.image = el.image.checked; load(1); });

  // Idioma de interfaz
  el.uiLang.addEventListener('change', () => {
    state.ui = el.uiLang.value;
    storage.set('aurum_lang', state.ui);
    voice.stop();
    applyI18n();
    document.dispatchEvent(new CustomEvent('soha:lang'));
    if (state.items.length) {
      renderCards();
      renderTicker();
      translateCards(state.loadToken);
    }
    if (!el.modal.hidden && modal.original) {
      const token = ++modal.token;
      setupShare(modal.article);
      prepareTranslation(token);
    }
  });

  // Tema
  el.theme.addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));

  // Menú hamburguesa
  el.menu.addEventListener('click', () => {
    const open = !el.controls.classList.contains('open');
    el.controls.classList.toggle('open', open);
    el.menu.setAttribute('aria-expanded', String(open));
    el.menu.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars-staggered'}" aria-hidden="true"></i>`;
  });

  // Banner demo
  el.demoClose.addEventListener('click', () => { state.bannerDismissed = true; el.demoBanner.hidden = true; });

  // Grid: abrir modal + reflejo del cursor
  el.grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (btn) { openModal(state.items[Number(btn.dataset.open)], btn); return; }
    const card = e.target.closest('.card:not(.skeleton)');
    if (card && !e.target.closest('a, button')) {
      const b = card.querySelector('[data-open]');
      openModal(state.items[Number(card.dataset.index)], b);
    }
  });
  el.grid.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  // Fallback de imágenes (los eventos error no burbujean: usamos captura)
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    if (img.hasAttribute('data-hide-on-error')) { img.remove(); return; }
    if ((img.hasAttribute('data-fallback') || img === el.rImage) && !img.dataset.failed) {
      img.dataset.failed = '1';
      img.src = FALLBACK_IMG;
    }
  }, true);

  // Paginación y reintento
  el.pagination.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]');
    if (btn && !btn.disabled) load(Number(btn.dataset.page), { scroll: true });
  });
  el.status.addEventListener('click', (e) => { if (e.target.closest('[data-retry]')) load(state.page); });

  // Modal: cierre
  el.modalClose.addEventListener('click', closeModal);
  el.webClose.addEventListener('click', closeModal);
  el.modal.addEventListener('click', (e) => { if (e.target.dataset.close) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (!el.modal.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      trapFocus(e);
      return;
    }
    const typing = /input|select|textarea/i.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); el.search.focus(); }
  });

  // Modal: pestañas (clic + flechas)
  el.tabRead.addEventListener('click', () => switchTab('read'));
  el.tabWeb.addEventListener('click', () => switchTab('web'));
  $('.tabs').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const toWeb = el.tabRead.getAttribute('aria-selected') === 'true';
    switchTab(toWeb ? 'web' : 'read');
    (toWeb ? el.tabWeb : el.tabRead).focus();
  });
  el.webReload.addEventListener('click', () => { modal.frameable = null; openWebView(true); });
  el.webBackToRead.addEventListener('click', () => { switchTab('read'); el.tabRead.focus(); });

  // Modal: original / traducción
  el.rLang.addEventListener('click', (e) => {
    if (!e.target.closest('#toggleOriginal')) return;
    voice.stop();
    modal.view = modal.view === 'original' ? 'translated' : 'original';
    renderReader();
  });

  // Barra de progreso de lectura
  el.readScroll.addEventListener('scroll', () => {
    const s = el.readScroll;
    const max = s.scrollHeight - s.clientHeight;
    el.progress.style.width = `${max > 0 ? (s.scrollTop / max) * 100 : 0}%`;
  }, { passive: true });

  // Compartir
  el.shareNative.addEventListener('click', async () => {
    const a = modal.article;
    if (!a) return;
    try { await navigator.share({ title: a.title, text: a.description || a.title, url: safeUrl(a.link) || location.href }); } catch { /* cancelado */ }
  });
  el.copyLink.addEventListener('click', async () => {
    const a = modal.article;
    if (!a) return;
    if (await copyToClipboard(safeUrl(a.link) || location.href)) {
      toast(tr('copied'));
      el.copyLink.classList.add('copied');
      if (navigator.vibrate) navigator.vibrate(30);
      setTimeout(() => el.copyLink.classList.remove('copied'), 1600);
    }
  });

  // TTS
  el.ttsPlay.addEventListener('click', () => {
    const c = currentContent();
    if (!c) return;
    voice.play([c.title, c.lead, ...c.paragraphs].filter(Boolean).join('. ').replace(/\.\.\s/g, '. '), currentReadingLang());
  });
  el.ttsPause.addEventListener('click', () => voice.pause());
  el.ttsResume.addEventListener('click', () => voice.resume());
  el.ttsStop.addEventListener('click', () => voice.stop());
  el.volRange.addEventListener('input', () => setVolume(Number(el.volRange.value)));
  el.volDown.addEventListener('click', () => setVolume(Number(el.volRange.value) - 10));
  el.volUp.addEventListener('click', () => setVolume(Number(el.volRange.value) + 10));
  document.addEventListener('visibilitychange', () => { if (document.hidden && voice.state === 'playing') voice.pause(); });
  window.addEventListener('pagehide', () => voice.stop());

  // Volver arriba
  window.addEventListener('scroll', () => el.backToTop.classList.toggle('show', window.scrollY > 700), { passive: true });
  el.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ==========================================================================
   12. ARRANQUE
   ========================================================================== */
/** Actualiza repos y seguidores en vivo desde la API pública de GitHub (si falla, quedan los valores fijos). */
async function loadGithubStats() {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return;
    const data = await res.json();
    if (Number.isFinite(data.public_repos)) document.getElementById('ghRepos').textContent = data.public_repos;
    if (Number.isFinite(data.followers)) document.getElementById('ghFollowers').textContent = data.followers;
  } catch { /* sin conexión: se mantienen los valores fijos */ }
}

async function checkHealth() {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    const data = await res.json();
    state.apiMode = data.apiKeyConfigured ? 'live' : 'demo';
  } catch {
    state.apiMode = 'offline';
  }
}

async function init() {
  applyTheme(state.theme);
  el.uiLang.value = state.ui;
  const savedVol = Number(storage.get('aurum_volume', '90'));
  setVolume(Number.isFinite(savedVol) ? savedVol : 90);
  renderSocials();
  applyI18n();
  bindEvents();
  updateTtsUi();
  startGoldDust();
  setInterval(renderClocks, 30 * 1000);
  setInterval(() => { // refresca las fechas relativas sin peticiones
    $$('.card time.time').forEach((t) => { t.lastChild.textContent = relativeTime(t.getAttribute('datetime')); });
  }, 60 * 1000);

  loadGithubStats();
  await checkHealth();
  renderDemoBanner();
  await load(1);

  console.log('%c✦ SOHA NEWS ✦%c The Gold Standard in Global Journalism — Sohany Galán García',
    'background:linear-gradient(135deg,#FFE9DC,#F5C97A,#E2A07E,#8E2F5C);color:#2A0A20;font:700 14px Cinzel,serif;padding:6px 12px;border-radius:6px',
    'color:#E2A07E;font:italic 12px Georgia,serif');
}

/** API interna para el módulo de funciones premium (premium.js). */
window.SOHA = {
  state, el, voice, LOCALES, FALLBACK_IMG, CATEGORIES,
  tr, escapeHtml, safeUrl, hostOf, relativeTime, categoryLabel, langCodeOf,
  openModal, setCategory, applyTheme, toast,
  getModalArticle: () => modal.article,
  setUiLang: (lang) => { el.uiLang.value = lang; el.uiLang.dispatchEvent(new Event('change')); },
  search: (text) => { el.search.value = text; el.search.dispatchEvent(new Event('input')); },
  titleOf: (a) => (a._tr && a._tr.lang === state.ui ? a._tr.title : a.title),
  descOf: (a) => (a._tr && a._tr.lang === state.ui ? a._tr.description : a.description)
};

init();
