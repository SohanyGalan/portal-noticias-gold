/**
 * ✦ SOHA NEWS — Funciones premium del catálogo
 * Portada destacada · 3 vistas · Favoritos · Tendencias · Boletín por voz
 * Paleta de comandos (Ctrl+K) · Crear historia (PNG 1080×1920) · Tilt 3D · Sello "AHORA"
 * Autoría: Sohany Galán García
 */
const S = window.SOHA;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ==========================================================================
   I18N propio del módulo
   ========================================================================== */
const T = {
  es: {
    viewLabel: 'Vista del catálogo', grid: 'Cuadrícula', list: 'Lista', magazine: 'Revista',
    newscast: 'Escuchar portada', saved: 'Guardados', commands: 'Comandos',
    cover: 'EN PORTADA', readNow: 'Leer ahora', listen: 'Escuchar', save: 'Guardar', savedBtn: 'Guardada',
    savedOk: 'Guardada en tus favoritos ♡', removed: 'Quitada de tus guardados',
    drawerTitle: 'Mis guardados', emptySaved: 'Aún no has guardado noticias. Pulsa ♡ en cualquier tarjeta para tenerla aquí.',
    open: 'Abrir', remove: 'Quitar', trends: 'Tendencias', now: 'NUEVO',
    onAir: 'AL AIRE', castTitle: 'Boletín SOHA NEWS', stop: 'Detener',
    castIntro: 'Boletín de SOHA NEWS. {date}. Estos son los titulares de {cat}.',
    castItem: 'Titular {n}. {title}.', castOutro: 'Esto ha sido el boletín de SOHA NEWS. Gracias por escuchar.',
    cmdPlaceholder: 'Escribe un comando o busca noticias…', cmdHint: '↑↓ navegar · Enter ejecutar · Esc cerrar',
    cmdSearch: 'Buscar «{q}»', cmdTheme: 'Cambiar tema claro / oscuro', cmdLang: 'Idioma de la interfaz: {name}',
    cmdView: 'Vista del catálogo: {name}', cmdCast: 'Escuchar portada (boletín por voz)', cmdSaved: 'Abrir mis guardados',
    cmdTop: 'Ir al inicio', cmdCat: 'Sección: {name}', cmdEmpty: 'Sin resultados',
    story: 'Crear historia', storyTitle: 'Tu historia está lista ✨', download: 'Descargar PNG', shareImg: 'Compartir',
    storyRead: 'Lee la noticia completa en', storyFail: 'No se pudo crear la historia.', creating: 'Creando tu historia…',
    noVoice: 'Tu navegador no soporta la narración por voz.', close: 'Cerrar'
  },
  en: {
    viewLabel: 'Catalogue view', grid: 'Grid', list: 'List', magazine: 'Magazine',
    newscast: 'Listen to front page', saved: 'Saved', commands: 'Commands',
    cover: 'TOP STORY', readNow: 'Read now', listen: 'Listen', save: 'Save', savedBtn: 'Saved',
    savedOk: 'Saved to your favourites ♡', removed: 'Removed from saved',
    drawerTitle: 'My saved stories', emptySaved: 'You have not saved any stories yet. Tap ♡ on any card to keep it here.',
    open: 'Open', remove: 'Remove', trends: 'Trending', now: 'NEW',
    onAir: 'ON AIR', castTitle: 'SOHA NEWS bulletin', stop: 'Stop',
    castIntro: 'SOHA NEWS bulletin. {date}. These are the {cat} headlines.',
    castItem: 'Headline {n}. {title}.', castOutro: 'That was the SOHA NEWS bulletin. Thank you for listening.',
    cmdPlaceholder: 'Type a command or search the news…', cmdHint: '↑↓ navigate · Enter run · Esc close',
    cmdSearch: 'Search “{q}”', cmdTheme: 'Toggle light / dark theme', cmdLang: 'Interface language: {name}',
    cmdView: 'Catalogue view: {name}', cmdCast: 'Listen to front page (voice bulletin)', cmdSaved: 'Open my saved stories',
    cmdTop: 'Go to top', cmdCat: 'Section: {name}', cmdEmpty: 'No results',
    story: 'Create story', storyTitle: 'Your story is ready ✨', download: 'Download PNG', shareImg: 'Share',
    storyRead: 'Read the full story at', storyFail: 'The story could not be created.', creating: 'Creating your story…',
    noVoice: 'Your browser does not support voice narration.', close: 'Close'
  },
  fr: {
    viewLabel: 'Vue du catalogue', grid: 'Grille', list: 'Liste', magazine: 'Magazine',
    newscast: 'Écouter la une', saved: 'Enregistrés', commands: 'Commandes',
    cover: 'À LA UNE', readNow: 'Lire', listen: 'Écouter', save: 'Enregistrer', savedBtn: 'Enregistré',
    savedOk: 'Ajouté à vos favoris ♡', removed: 'Retiré de vos favoris',
    drawerTitle: 'Mes articles enregistrés', emptySaved: 'Aucun article enregistré. Touchez ♡ sur une carte pour le garder ici.',
    open: 'Ouvrir', remove: 'Retirer', trends: 'Tendances', now: 'NOUVEAU',
    onAir: 'À L’ANTENNE', castTitle: 'Flash SOHA NEWS', stop: 'Arrêter',
    castIntro: 'Flash info de SOHA NEWS. {date}. Voici les titres de la rubrique {cat}.',
    castItem: 'Titre {n}. {title}.', castOutro: 'C’était le flash de SOHA NEWS. Merci de votre écoute.',
    cmdPlaceholder: 'Tapez une commande ou cherchez une actu…', cmdHint: '↑↓ naviguer · Entrée exécuter · Échap fermer',
    cmdSearch: 'Rechercher « {q} »', cmdTheme: 'Basculer thème clair / sombre', cmdLang: 'Langue de l’interface : {name}',
    cmdView: 'Vue du catalogue : {name}', cmdCast: 'Écouter la une (flash vocal)', cmdSaved: 'Ouvrir mes enregistrés',
    cmdTop: 'Revenir en haut', cmdCat: 'Rubrique : {name}', cmdEmpty: 'Aucun résultat',
    story: 'Créer une story', storyTitle: 'Votre story est prête ✨', download: 'Télécharger PNG', shareImg: 'Partager',
    storyRead: 'Lisez l’article complet sur', storyFail: 'Impossible de créer la story.', creating: 'Création de votre story…',
    noVoice: 'Votre navigateur ne prend pas en charge la narration vocale.', close: 'Fermer'
  }
};
const t = (key, vars = {}) => {
  const raw = (T[S.state.ui] || T.es)[key] ?? T.es[key] ?? key;
  return raw.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
};

const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento */ } }
};
const esc = S.escapeHtml;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   Estructura añadida al DOM
   ========================================================================== */
const grid = S.el.grid;
const main = $('#main');

const hero = Object.assign(document.createElement('section'), { className: 'hero-story', id: 'heroStory', hidden: true });
const toolbar = Object.assign(document.createElement('div'), { className: 'catalog-toolbar', id: 'catalogToolbar' });
const trends = Object.assign(document.createElement('div'), { className: 'trends', id: 'trends', hidden: true });
[hero, toolbar, trends].forEach((node) => main.insertBefore(node, S.el.status));

const drawer = Object.assign(document.createElement('div'), { className: 'saved-drawer', hidden: true });
const palette = Object.assign(document.createElement('div'), { className: 'cmdk', hidden: true });
const onAir = Object.assign(document.createElement('div'), { className: 'onair-bar', hidden: true });
const storyBox = Object.assign(document.createElement('div'), { className: 'story-preview', hidden: true });
[drawer, palette, onAir, storyBox].forEach((node) => document.body.appendChild(node));

/* ==========================================================================
   1. Vistas del catálogo
   ========================================================================== */
const VIEWS = [
  { id: 'grid', icon: 'fa-grip' },
  { id: 'list', icon: 'fa-list' },
  { id: 'magazine', icon: 'fa-newspaper' }
];
let view = store.get('soha_view', 'grid');
if (!VIEWS.some((v) => v.id === view)) view = 'grid';

function setView(next) {
  view = next;
  store.set('soha_view', view);
  grid.dataset.view = view;
  $$('[data-view]', toolbar).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
}

function renderToolbar() {
  toolbar.innerHTML = `
    <div class="view-switch" role="group" aria-label="${esc(t('viewLabel'))}">
      ${VIEWS.map((v) => `<button type="button" class="view-btn" data-view="${v.id}" aria-pressed="${v.id === view}">
        <i class="fa-solid ${v.icon}" aria-hidden="true"></i><span>${esc(t(v.id))}</span></button>`).join('')}
    </div>
    <div class="toolbar-actions">
      <button type="button" class="btn btn-gold btn-sm" data-action="cast"><i class="fa-solid fa-tower-broadcast" aria-hidden="true"></i><span>${esc(t('newscast'))}</span></button>
      <button type="button" class="btn btn-outline btn-sm" data-action="saved"><i class="fa-solid fa-heart" aria-hidden="true"></i><span>${esc(t('saved'))}</span><span class="count-badge" data-saved-count>${saved.length}</span></button>
      <button type="button" class="btn btn-ghost btn-sm" data-action="cmdk" aria-label="${esc(t('commands'))}"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i><kbd>Ctrl K</kbd></button>
    </div>`;
}

toolbar.addEventListener('click', (e) => {
  const v = e.target.closest('[data-view]');
  if (v) { setView(v.dataset.view); return; }
  const action = e.target.closest('[data-action]');
  if (!action) return;
  if (action.dataset.action === 'cast') toggleCast();
  if (action.dataset.action === 'saved') openDrawer();
  if (action.dataset.action === 'cmdk') openPalette();
});

/* ==========================================================================
   2. Favoritos (localStorage)
   ========================================================================== */
let saved = store.get('soha_saved', []);
const keyOf = (a) => a.link || a.article_id || a.title;
const isSaved = (a) => saved.some((s) => keyOf(s) === keyOf(a));

function toggleSaved(article) {
  if (!article) return false;
  if (isSaved(article)) {
    saved = saved.filter((s) => keyOf(s) !== keyOf(article));
    S.toast(t('removed'));
  } else {
    const { _tr, ...clean } = article; // eslint-disable-line no-unused-vars
    saved.unshift({ ...clean, savedAt: Date.now() });
    saved = saved.slice(0, 60);
    S.toast(t('savedOk'));
  }
  store.set('soha_saved', saved);
  syncSavedUi();
  return isSaved(article);
}

function syncSavedUi() {
  $$('[data-saved-count]').forEach((n) => { n.textContent = saved.length; n.hidden = !saved.length; });
  $$('.card[data-index]', grid).forEach((card) => {
    const a = S.state.items[Number(card.dataset.index)];
    const btn = $('.fav-btn', card);
    if (a && btn) btn.setAttribute('aria-pressed', String(isSaved(a)));
  });
  const heroFav = $('[data-hero-fav]', hero);
  if (heroFav && S.state.items[0]) heroFav.setAttribute('aria-pressed', String(isSaved(S.state.items[0])));
  const modalBtn = $('#modalSave');
  const current = S.getModalArticle();
  if (modalBtn && current) {
    const on = isSaved(current);
    modalBtn.setAttribute('aria-pressed', String(on));
    $('span', modalBtn).textContent = on ? t('savedBtn') : t('save');
  }
  if (!drawer.hidden) renderDrawer();
}

function renderDrawer() {
  drawer.innerHTML = `
    <div class="drawer-overlay" data-close-drawer></div>
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">
      <header class="drawer-head">
        <h2 id="drawerTitle"><i class="fa-solid fa-heart" aria-hidden="true"></i> ${esc(t('drawerTitle'))} <span class="count-badge">${saved.length}</span></h2>
        <button type="button" class="icon-btn" data-close-drawer aria-label="${esc(t('close'))}"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      </header>
      ${saved.length ? `<ul class="saved-list">${saved.map((a, i) => `
        <li class="saved-item">
          <img src="${esc(S.safeUrl(a.image_url) || S.FALLBACK_IMG)}" alt="" loading="lazy" referrerpolicy="no-referrer" data-fallback>
          <div class="saved-info">
            <p class="saved-title">${esc(a.title)}</p>
            <p class="saved-meta">${esc(a.source_name || S.hostOf(a.link))} · ${esc(S.relativeTime(a.pubDate))}</p>
            <div class="saved-actions">
              <button type="button" class="btn btn-gold btn-sm" data-saved-open="${i}"><i class="fa-solid fa-book-open" aria-hidden="true"></i>${esc(t('open'))}</button>
              <button type="button" class="btn btn-ghost btn-sm" data-saved-remove="${i}"><i class="fa-solid fa-trash-can" aria-hidden="true"></i>${esc(t('remove'))}</button>
            </div>
          </div>
        </li>`).join('')}</ul>`
        : `<div class="saved-empty"><span class="saved-empty-icon">♡</span><p>${esc(t('emptySaved'))}</p></div>`}
    </aside>`;
}

function openDrawer() {
  renderDrawer();
  drawer.hidden = false;
  document.body.classList.add('drawer-open');
  requestAnimationFrame(() => drawer.classList.add('open'));
  $('[data-close-drawer].icon-btn', drawer)?.focus();
}
function closeDrawer() {
  drawer.classList.remove('open');
  document.body.classList.remove('drawer-open');
  setTimeout(() => { drawer.hidden = true; }, reduceMotion ? 0 : 280);
}

drawer.addEventListener('click', (e) => {
  if (e.target.closest('[data-close-drawer]')) { closeDrawer(); return; }
  const open = e.target.closest('[data-saved-open]');
  if (open) { const a = saved[Number(open.dataset.savedOpen)]; closeDrawer(); S.openModal(a, null); return; }
  const remove = e.target.closest('[data-saved-remove]');
  if (remove) toggleSaved(saved[Number(remove.dataset.savedRemove)]);
});

/* ==========================================================================
   3. Decoración de tarjetas: ♡, sello AHORA, tilt 3D
   ========================================================================== */
function decorateCards() {
  // Sello "NUEVO" para las 3 noticias más recientes de la página
  const newest = new Set([...S.state.items].filter((a) => !Number.isNaN(Date.parse(a.pubDate)))
    .sort((x, y) => Date.parse(y.pubDate) - Date.parse(x.pubDate)).slice(0, 3));
  $$('.card[data-index]', grid).forEach((card) => {
    const a = S.state.items[Number(card.dataset.index)];
    const media = $('.card-media', card);
    if (!a || !media || $('.fav-btn', media)) return;
    media.insertAdjacentHTML('beforeend', `
      <button type="button" class="fav-btn" aria-pressed="${isSaved(a)}" aria-label="${esc(t('save'))}">
        <i class="fa-regular fa-heart off" aria-hidden="true"></i><i class="fa-solid fa-heart on" aria-hidden="true"></i>
      </button>`);
    if (newest.has(a)) {
      media.insertAdjacentHTML('beforeend', `<span class="live-badge"><span class="live-dot"></span>${esc(t('now'))}</span>`);
    }
  });
}

grid.addEventListener('click', (e) => {
  const fav = e.target.closest('.fav-btn');
  if (!fav) return;
  e.stopPropagation();
  const card = fav.closest('.card');
  const a = S.state.items[Number(card.dataset.index)];
  fav.setAttribute('aria-pressed', String(toggleSaved(a)));
  fav.classList.remove('pop'); void fav.offsetWidth; fav.classList.add('pop');
}, true);

const canTilt = !reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches;
if (canTilt) {
  grid.classList.add('tilt-on');
  grid.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card:not(.skeleton)');
    if (!card || view === 'list') return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
  });
  grid.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.card');
    if (card && !card.contains(e.relatedTarget)) { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); }
  });
}

/* ==========================================================================
   4. Noticia de portada (hero)
   ========================================================================== */
function renderHero() {
  const a = S.state.items[0];
  if (!a || S.state.page !== 1) { hero.hidden = true; hero.innerHTML = ''; return; }
  const desc = S.descOf(a) || '';
  const words = desc.split(/\s+/).filter(Boolean);
  const lead = words.length > 42 ? `${words.slice(0, 42).join(' ')}…` : desc;
  hero.hidden = false;
  hero.innerHTML = `
    <article class="hero-card">
      <img class="hero-img" src="${esc(S.safeUrl(a.image_url) || S.FALLBACK_IMG)}" alt="" referrerpolicy="no-referrer" data-fallback>
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="hero-content">
        <span class="hero-kicker"><span class="live-dot"></span>${esc(t('cover'))} · ${esc(S.categoryLabel(a))}</span>
        <h2 class="hero-title">${esc(S.titleOf(a))}</h2>
        ${lead ? `<p class="hero-lead">${esc(lead)}</p>` : ''}
        <p class="hero-meta"><i class="fa-solid fa-feather-pointed" aria-hidden="true"></i> ${esc(a.source_name || S.hostOf(a.link))} · <i class="fa-regular fa-clock" aria-hidden="true"></i> ${esc(S.relativeTime(a.pubDate))}</p>
        <div class="hero-actions">
          <button type="button" class="btn btn-gold" data-hero-open><i class="fa-solid fa-book-open" aria-hidden="true"></i>${esc(t('readNow'))}</button>
          <button type="button" class="btn btn-glass" data-hero-listen><i class="fa-solid fa-headphones" aria-hidden="true"></i>${esc(t('listen'))}</button>
          <button type="button" class="btn btn-glass fav-hero" data-hero-fav aria-pressed="${isSaved(a)}" aria-label="${esc(t('save'))}"><i class="fa-regular fa-heart off" aria-hidden="true"></i><i class="fa-solid fa-heart on" aria-hidden="true"></i></button>
        </div>
      </div>
    </article>`;
}

hero.addEventListener('click', (e) => {
  const a = S.state.items[0];
  if (!a) return;
  if (e.target.closest('[data-hero-open]') || (e.target.closest('.hero-card') && !e.target.closest('button'))) {
    S.openModal(a, $('[data-hero-open]', hero));
  } else if (e.target.closest('[data-hero-listen]')) {
    stopCast();
    if (!S.voice.supported) { S.toast(t('noVoice')); return; }
    S.voice.play(`${S.titleOf(a)}. ${S.descOf(a) || ''}`, S.state.ui);
  } else if (e.target.closest('[data-hero-fav]')) {
    toggleSaved(a);
  }
});

/* ==========================================================================
   5. Tendencias (palabras clave de los titulares)
   ========================================================================== */
const STOP = new Set(`
  a al algo ante antes como con contra cual cuando de del desde donde durante el ella ellos en entre era es esta este esto estos fue han hasta hay la las le les lo los mas más muy no nos o otra otro para pero por porque que qué se sea ser si sí sin sobre su sus tambien también tras un una uno unos y ya años año dice tras según hace nuevo nueva nuevos nuevas después antes podría podrían puede pueden primer primera primeros mientras ahora todos todas otros otras hacia había tiene tienen estar estado cómo dónde quién cuál siendo sido hasta luego donde aunque tanto menos mucho mismo misma
  the and for with from that this have has had are was were will would about after into over under than then they their there what when where which while who why your more most new news says said could should first before being other these those years still against between
  les des une pour avec dans sur par plus est sont aux ces cette leur leurs mais nous vous ils elle elles comme selon après avant être avoir fait faire entre contre depuis encore
`.split(/\s+/).filter(Boolean));

function renderTrends() {
  const counts = new Map();
  S.state.items.forEach((a) => {
    const words = new Set(S.titleOf(a).toLowerCase()
      .normalize('NFC')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 5 && !STOP.has(w) && !/^\d+$/.test(w)));
    words.forEach((w) => counts.set(w, (counts.get(w) || 0) + 1));
  });
  const top = [...counts.entries()].sort((x, y) => y[1] - x[1] || y[0].length - x[0].length).slice(0, 8);
  if (!top.length) { trends.hidden = true; return; }
  trends.hidden = false;
  trends.innerHTML = `
    <span class="trends-label"><i class="fa-solid fa-fire-flame-curved" aria-hidden="true"></i>${esc(t('trends'))}</span>
    <div class="trends-list">${top.map(([w, n]) => `<button type="button" class="trend-chip" data-trend="${esc(w)}">#${esc(w)}${n > 1 ? `<small>${n}</small>` : ''}</button>`).join('')}</div>`;
}

trends.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-trend]');
  if (chip) { S.search(chip.dataset.trend); window.scrollTo({ top: main.offsetTop - 140, behavior: 'smooth' }); }
});

/* ==========================================================================
   6. Boletín por voz ("Escuchar portada")
   ========================================================================== */
const cast = { active: false, step: -1, list: [] };

function chime() {
  return new Promise((resolve) => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      [784, 988, 1175, 1568].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.14;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.55);
      });
      setTimeout(() => { ctx.close(); resolve(); }, 1100);
    } catch {
      resolve();
    }
  });
}

function highlight(index) {
  $$('.card.is-on-air', grid).forEach((c) => c.classList.remove('is-on-air'));
  if (index < 0) return;
  const card = $(`.card[data-index="${index}"]`, grid);
  if (card) {
    card.classList.add('is-on-air');
    card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }
}

function renderOnAir(text) {
  onAir.innerHTML = `
    <span class="onair-dot" aria-hidden="true"></span>
    <strong>${esc(t('onAir'))}</strong>
    <span class="onair-text">${esc(text)}</span>
    <button type="button" class="btn btn-sm onair-stop" data-cast-stop><i class="fa-solid fa-stop" aria-hidden="true"></i>${esc(t('stop'))}</button>`;
}

function nextCast() {
  if (!cast.active) return;
  cast.step += 1;
  const n = cast.list.length;
  let text;
  if (cast.step === 0) {
    const date = new Intl.DateTimeFormat(S.LOCALES[S.state.ui], { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    text = t('castIntro', { date, cat: S.tr(`cat_${S.state.category}`) });
    renderOnAir(t('castTitle'));
    highlight(-1);
  } else if (cast.step <= n) {
    const a = cast.list[cast.step - 1];
    text = t('castItem', { n: cast.step, title: S.titleOf(a) });
    renderOnAir(`${cast.step}/${n} · ${S.titleOf(a)}`);
    highlight(cast.step - 1);
  } else if (cast.step === n + 1) {
    text = t('castOutro');
    renderOnAir(t('castTitle'));
    highlight(-1);
  } else {
    stopCast();
    return;
  }
  S.voice.play(text, S.state.ui);
}

async function startCast() {
  if (!S.voice.supported) { S.toast(t('noVoice')); return; }
  if (!S.state.items.length) return;
  S.voice.stop();
  Object.assign(cast, { active: true, step: -1, list: S.state.items.slice(0, 8) });
  onAir.hidden = false;
  renderOnAir(t('castTitle'));
  document.body.classList.add('casting');
  await chime();
  nextCast();
}

function stopCast() {
  if (!cast.active) return;
  cast.active = false;
  onAir.hidden = true;
  document.body.classList.remove('casting');
  highlight(-1);
  S.voice.stop();
}

function toggleCast() { if (cast.active) stopCast(); else startCast(); }

onAir.addEventListener('click', (e) => { if (e.target.closest('[data-cast-stop]')) stopCast(); });

document.addEventListener('soha:voice', (e) => {
  if (!cast.active) return;
  const v = e.detail;
  if (v.state !== 'idle') return;
  // index > 0 → terminó de leer solo; index === 0 → alguien lo detuvo (cerrar modal, otra noticia…)
  if (v.index > 0) setTimeout(nextCast, 450);
  else stopCast();
});

/* ==========================================================================
   7. Paleta de comandos (Ctrl + K)
   ========================================================================== */
let cmdIndex = 0;
let cmdItems = [];
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const CAT_ICONS = { top: 'fa-crown', business: 'fa-chart-line', technology: 'fa-microchip', science: 'fa-atom', health: 'fa-heart-pulse', sports: 'fa-trophy', entertainment: 'fa-masks-theater', world: 'fa-earth-americas' };
const LANGS = { es: 'Español', en: 'English', fr: 'Français' };

function buildCommands(query) {
  const list = [
    ...S.CATEGORIES.map((c) => ({ icon: CAT_ICONS[c], label: t('cmdCat', { name: S.tr(`cat_${c}`) }), run: () => S.setCategory(c) })),
    { icon: 'fa-tower-broadcast', label: t('cmdCast'), run: () => startCast() },
    { icon: 'fa-heart', label: t('cmdSaved'), run: () => openDrawer() },
    ...VIEWS.map((v) => ({ icon: v.icon, label: t('cmdView', { name: t(v.id) }), run: () => setView(v.id) })),
    { icon: 'fa-circle-half-stroke', label: t('cmdTheme'), run: () => S.applyTheme(S.state.theme === 'dark' ? 'light' : 'dark') },
    ...Object.entries(LANGS).map(([code, name]) => ({ icon: 'fa-language', label: t('cmdLang', { name }), run: () => S.setUiLang(code) })),
    { icon: 'fa-arrow-up', label: t('cmdTop'), run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) }
  ];
  const q = norm(query.trim());
  const filtered = q ? list.filter((c) => norm(c.label).includes(q)) : list;
  if (query.trim()) filtered.unshift({ icon: 'fa-magnifying-glass', label: t('cmdSearch', { q: query.trim() }), run: () => S.search(query.trim()) });
  return filtered;
}

function renderPaletteList(query) {
  cmdItems = buildCommands(query);
  cmdIndex = Math.min(cmdIndex, Math.max(0, cmdItems.length - 1));
  $('.cmdk-list', palette).innerHTML = cmdItems.length
    ? cmdItems.map((c, i) => `<li role="option" id="cmd-${i}" class="cmdk-item" data-cmd="${i}" aria-selected="${i === cmdIndex}">
        <i class="fa-solid ${c.icon}" aria-hidden="true"></i><span>${esc(c.label)}</span><kbd>↵</kbd></li>`).join('')
    : `<li class="cmdk-empty">${esc(t('cmdEmpty'))}</li>`;
  const input = $('.cmdk-input', palette);
  if (cmdItems.length) input.setAttribute('aria-activedescendant', `cmd-${cmdIndex}`);
  $(`#cmd-${cmdIndex}`, palette)?.scrollIntoView({ block: 'nearest' });
}

function openPalette() {
  cmdIndex = 0;
  palette.innerHTML = `
    <div class="cmdk-overlay" data-close-cmdk></div>
    <div class="cmdk-panel" role="dialog" aria-modal="true" aria-label="${esc(t('commands'))}">
      <div class="cmdk-search"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
        <input class="cmdk-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmdkList" placeholder="${esc(t('cmdPlaceholder'))}" autocomplete="off">
        <kbd>Esc</kbd></div>
      <ul class="cmdk-list" id="cmdkList" role="listbox"></ul>
      <p class="cmdk-hint">${esc(t('cmdHint'))}</p>
    </div>`;
  palette.hidden = false;
  renderPaletteList('');
  $('.cmdk-input', palette).focus();
}
function closePalette() { palette.hidden = true; palette.innerHTML = ''; }
function runCommand(i) { const c = cmdItems[i]; closePalette(); if (c) c.run(); }

palette.addEventListener('input', (e) => { if (e.target.matches('.cmdk-input')) { cmdIndex = 0; renderPaletteList(e.target.value); } });
palette.addEventListener('click', (e) => {
  if (e.target.closest('[data-close-cmdk]')) { closePalette(); return; }
  const item = e.target.closest('[data-cmd]');
  if (item) runCommand(Number(item.dataset.cmd));
});
palette.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!cmdItems.length) return;
    cmdIndex = (cmdIndex + (e.key === 'ArrowDown' ? 1 : -1) + cmdItems.length) % cmdItems.length;
    renderPaletteList($('.cmdk-input', palette).value);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    runCommand(cmdIndex);
  }
});

/* ==========================================================================
   8. Crear historia (PNG vertical 1080×1920)
   ========================================================================== */
function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) break;
    } else {
      line = test;
    }
  }
  if (lines.length < maxLines && line) lines.push(line);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    let last = lines[maxLines - 1];
    while (ctx.measureText(`${last}…`).width > maxWidth && last.includes(' ')) last = last.slice(0, last.lastIndexOf(' '));
    lines[maxLines - 1] = `${last}…`;
  }
  return lines;
}

function drawCover(ctx, img, x, y, w, h) {
  const ratio = Math.max(w / img.width, h / img.height);
  const sw = w / ratio;
  const sh = h / ratio;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

async function createStory(a) {
  if (!a) return;
  S.toast(t('creating'));
  try {
    await Promise.all(['800 80px "Playfair Display"', '700 40px "Cinzel"', '600 36px "Montserrat"', '700 30px "JetBrains Mono"']
      .map((f) => document.fonts.load(f).catch(() => null)));
    const W = 1080;
    const H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Fondo de cadena
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#3A0F2E');
    bg.addColorStop(1, '#1A0816');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Foto
    const photoUrl = S.safeUrl(a.image_url);
    const photo = (photoUrl && await loadImage(`/api/image?url=${encodeURIComponent(photoUrl)}`)) || await loadImage(S.FALLBACK_IMG);
    const photoH = 1120;
    if (photo) drawCover(ctx, photo, 0, 0, W, photoH);
    const fade = ctx.createLinearGradient(0, photoH * 0.45, 0, photoH);
    fade.addColorStop(0, 'rgba(58, 15, 46,0)');
    fade.addColorStop(1, '#3A0F2E');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, W, photoH);
    const topShade = ctx.createLinearGradient(0, 0, 0, 260);
    topShade.addColorStop(0, 'rgba(58, 15, 46,.85)');
    topShade.addColorStop(1, 'rgba(58, 15, 46,0)');
    ctx.fillStyle = topShade;
    ctx.fillRect(0, 0, W, 260);

    // Marca
    const logo = await loadImage('/assets/logo.svg');
    if (logo) ctx.drawImage(logo, 70, 70, 120, 120);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 50px "Cinzel", Georgia, serif';
    ctx.fillText('SOHA NEWS', 210, 135);
    ctx.fillStyle = '#F5C97A';
    ctx.font = 'italic 600 28px "Playfair Display", Georgia, serif';
    ctx.fillText('The Gold Standard in Global Journalism', 212, 178);

    // Sello EN DIRECTO
    ctx.fillStyle = '#9D174D';
    ctx.beginPath();
    ctx.roundRect(W - 300, 92, 230, 64, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 30px "JetBrains Mono", monospace';
    ctx.fillText('● SOHA', W - 262, 136);

    // Categoría
    let y = photoH + 10;
    const cat = S.categoryLabel(a).toUpperCase();
    ctx.font = '700 30px "JetBrains Mono", monospace';
    const catW = ctx.measureText(cat).width + 56;
    ctx.fillStyle = '#9D174D';
    ctx.fillRect(70, y, catW, 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(cat, 98, y + 42);
    y += 130;

    // Titular
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 74px "Playfair Display", Georgia, serif';
    const titleLines = wrapLines(ctx, S.titleOf(a), W - 140, 5);
    titleLines.forEach((line) => { ctx.fillText(line, 70, y); y += 88; });

    // Entradilla
    const desc = S.descOf(a);
    if (desc) {
      y += 14;
      ctx.fillStyle = '#F3DCE8';
      ctx.font = '500 36px "Montserrat", sans-serif';
      wrapLines(ctx, desc, W - 140, titleLines.length > 3 ? 2 : 3).forEach((line) => { ctx.fillText(line, 70, y); y += 52; });
    }

    // Pie
    ctx.fillStyle = 'rgba(255,255,255,.18)';
    ctx.fillRect(70, H - 250, W - 140, 2);
    ctx.fillStyle = '#F5C97A';
    ctx.font = '700 30px "JetBrains Mono", monospace';
    ctx.fillText(`${(a.source_name || S.hostOf(a.link) || 'SOHA').toUpperCase()} · ${S.relativeTime(a.pubDate)}`, 70, H - 190);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 34px "Montserrat", sans-serif';
    ctx.fillText(`${t('storyRead')} ${location.host}`, 70, H - 130);
    const bar = ctx.createLinearGradient(0, 0, W, 0);
    bar.addColorStop(0, '#9D174D');
    bar.addColorStop(0.3, '#9D174D');
    bar.addColorStop(0.3, '#E2A07E');
    bar.addColorStop(0.33, '#E2A07E');
    bar.addColorStop(0.33, '#EC4899');
    bar.addColorStop(1, '#EC4899');
    ctx.fillStyle = bar;
    ctx.fillRect(0, H - 26, W, 26);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('canvas');
    showStory(blob, a);
  } catch {
    S.toast(t('storyFail'));
  }
}

let storyUrl = null;
function showStory(blob, a) {
  if (storyUrl) URL.revokeObjectURL(storyUrl);
  storyUrl = URL.createObjectURL(blob);
  const file = new File([blob], 'soha-news-historia.png', { type: 'image/png' });
  const canShare = Boolean(navigator.canShare && navigator.canShare({ files: [file] }));
  storyBox.innerHTML = `
    <div class="story-overlay" data-close-story></div>
    <div class="story-panel" role="dialog" aria-modal="true" aria-labelledby="storyTitle">
      <h2 id="storyTitle">${esc(t('storyTitle'))}</h2>
      <img src="${storyUrl}" alt="${esc(S.titleOf(a))}">
      <div class="story-actions">
        <a class="btn btn-gold" href="${storyUrl}" download="soha-news-historia.png"><i class="fa-solid fa-download" aria-hidden="true"></i>${esc(t('download'))}</a>
        ${canShare ? `<button type="button" class="btn btn-outline" data-story-share><i class="fa-solid fa-share-nodes" aria-hidden="true"></i>${esc(t('shareImg'))}</button>` : ''}
        <button type="button" class="btn btn-ghost" data-close-story><i class="fa-solid fa-xmark" aria-hidden="true"></i>${esc(t('close'))}</button>
      </div>
    </div>`;
  storyBox.hidden = false;
  $('.story-actions .btn', storyBox).focus();
  storyBox.onclick = async (e) => {
    if (e.target.closest('[data-close-story]')) { storyBox.hidden = true; return; }
    if (e.target.closest('[data-story-share]')) {
      try { await navigator.share({ files: [file], title: S.titleOf(a), text: S.titleOf(a) }); } catch { /* cancelado */ }
    }
  };
}

/* ==========================================================================
   Botones extra en el modal de lectura
   ========================================================================== */
const shareGroup = $('.share-group');
if (shareGroup) {
  shareGroup.insertAdjacentHTML('afterbegin', `
    <button class="btn btn-ghost" id="modalSave" type="button" aria-pressed="false"><i class="fa-solid fa-heart" aria-hidden="true"></i><span>${esc(t('save'))}</span></button>
    <button class="btn btn-ghost" id="storyBtn" type="button"><i class="fa-solid fa-mobile-screen" aria-hidden="true"></i><span>${esc(t('story'))}</span></button>`);
  $('#modalSave').addEventListener('click', () => toggleSaved(S.getModalArticle()));
  $('#storyBtn').addEventListener('click', () => createStory(S.getModalArticle()));
}
new MutationObserver(() => { if (!S.el.modal.hidden) syncSavedUi(); })
  .observe(S.el.modal, { attributes: true, attributeFilter: ['hidden'] });

/* ==========================================================================
   Eventos globales y arranque
   ========================================================================== */
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (palette.hidden) openPalette(); else closePalette();
    return;
  }
  if (e.key !== 'Escape') return;
  if (!palette.hidden) { closePalette(); e.stopPropagation(); }
  else if (!storyBox.hidden) { storyBox.hidden = true; e.stopPropagation(); }
  else if (!drawer.hidden) { closeDrawer(); e.stopPropagation(); }
}, true);

document.addEventListener('soha:render', () => {
  stopCast();
  decorateCards();
  renderHero();
  renderTrends();
  syncSavedUi();
});
document.addEventListener('soha:translated', () => { renderHero(); renderTrends(); });
document.addEventListener('soha:lang', () => {
  stopCast();
  renderToolbar();
  setView(view);
  syncSavedUi();
  const btnSave = $('#storyBtn span');
  if (btnSave) btnSave.textContent = t('story');
});

renderToolbar();
setView(view);
syncSavedUi();
if (S.state.items.length) { decorateCards(); renderHero(); renderTrends(); }
