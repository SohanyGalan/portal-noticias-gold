/**
 * SOHA NEWS — NewsCacheManager
 * Paginador de 16 noticias sobre una API que entrega 10 por petición (cursor nextPage).
 *  · Algoritmo de acumulación continua (máx. 5 peticiones por página para evitar bucles).
 *  · Deduplicación por article_id / link / título normalizado.
 *  · Caché en RAM (Map) + sessionStorage con TTL de 15 minutos → 0 créditos al volver atrás.
 *  · Respaldo automático al catálogo curado (modo demo o cuota agotada HTTP 429).
 */

export const PAGE_SIZE = 16;
export const CACHE_TTL_MS = 15 * 60 * 1000;
const MAX_FETCH_ATTEMPTS = 5;
const STORAGE_PREFIX = 'soha_cache_v2:';

export class NewsCacheManager {
  constructor({ endpoint = '/api/news', pageSize = PAGE_SIZE, ttl = CACHE_TTL_MS, fallbackProvider = null } = {}) {
    this.endpoint = endpoint;
    this.pageSize = pageSize;
    this.ttl = ttl;
    this.fallbackProvider = fallbackProvider;
    this.memory = new Map();
    this.inflight = new Map();
    this.stats = { hits: 0, misses: 0, requests: 0, creditsSaved: 0 };
  }

  /** Recorta un texto a un máximo estricto de N palabras con elipsis. */
  static truncateToWords(text, maxWords = 20) {
    const words = String(text || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    if (words.length <= maxWords) return words.join(' ');
    return `${words.slice(0, maxWords).join(' ').replace(/[\s.,;:!?¿¡\-–—"'«»]+$/u, '')}...`;
  }

  static signature({ category = 'top', q = '', country = 'all', language = 'all', image = false } = {}) {
    return [category, q.trim().toLowerCase(), country, language, image ? 1 : 0].join('|');
  }

  static articleKey(a) {
    if (a.article_id) return `id:${a.article_id}`;
    if (a.link) return `ln:${a.link.split('?')[0].replace(/\/$/, '')}`;
    return `tt:${String(a.title || '').toLowerCase().replace(/\W+/g, '')}`;
  }

  /* ----------------------------- almacenamiento ----------------------------- */
  isFresh(bucket) {
    return bucket && Date.now() - bucket.ts < this.ttl;
  }

  readBucket(sig) {
    const mem = this.memory.get(sig);
    if (this.isFresh(mem)) return mem;
    try {
      const raw = sessionStorage.getItem(STORAGE_PREFIX + sig);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (this.isFresh(parsed)) { this.memory.set(sig, parsed); return parsed; }
        sessionStorage.removeItem(STORAGE_PREFIX + sig);
      }
    } catch { /* sessionStorage no disponible */ }
    this.memory.delete(sig);
    return null;
  }

  writeBucket(sig, bucket) {
    this.memory.set(sig, bucket);
    try {
      sessionStorage.setItem(STORAGE_PREFIX + sig, JSON.stringify(bucket));
    } catch {
      // Cuota llena: limpiamos entradas SOHA antiguas y reintentamos una vez.
      try {
        Object.keys(sessionStorage).filter((k) => k.startsWith(STORAGE_PREFIX)).forEach((k) => sessionStorage.removeItem(k));
        sessionStorage.setItem(STORAGE_PREFIX + sig, JSON.stringify(bucket));
      } catch { /* sin persistencia, seguimos con RAM */ }
    }
  }

  clear() {
    this.memory.clear();
    try { Object.keys(sessionStorage).filter((k) => k.startsWith(STORAGE_PREFIX)).forEach((k) => sessionStorage.removeItem(k)); } catch { /* noop */ }
  }

  /* ------------------------------- red ------------------------------------- */
  async fetchBatch(params, cursor, uiLang) {
    const qs = new URLSearchParams({
      category: params.category || 'top',
      country: params.country || 'all',
      language: params.language || 'all',
      ui: uiLang || 'es'
    });
    if (params.q) qs.set('q', params.q);
    if (params.image) qs.set('image', '1');
    if (cursor) qs.set('page', cursor);
    const url = `${this.endpoint}?${qs.toString()}`;

    if (this.inflight.has(url)) return this.inflight.get(url);
    const job = (async () => {
      this.stats.requests += 1;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      let data = null;
      try { data = await res.json(); } catch { data = null; }
      if (!res.ok || !data || data.status === 'error') {
        const err = new Error((data && data.message) || `HTTP ${res.status}`);
        err.status = (data && data.code) || res.status;
        throw err;
      }
      return data;
    })();
    this.inflight.set(url, job);
    try { return await job; } finally { this.inflight.delete(url); }
  }

  buildFallbackBucket(params, reason) {
    const list = this.fallbackProvider ? this.fallbackProvider(params) : [];
    return { articles: list, nextPage: null, exhausted: true, ts: Date.now(), demo: true, reason };
  }

  /* ---------------------------- API pública --------------------------------- */
  /**
   * Devuelve la página solicitada con exactamente `pageSize` noticias (si existen).
   * @returns {Promise<{items, page, totalKnownPages, hasMore, fromCache, requestsMade, demo, reason, total}>}
   */
  async getPage(params, pageNumber = 1, uiLang = 'es') {
    const sig = NewsCacheManager.signature(params);
    const need = pageNumber * this.pageSize;
    let bucket = this.readBucket(sig);
    let requestsMade = 0;
    let error = null;

    if (!bucket) {
      bucket = { articles: [], nextPage: null, exhausted: false, ts: Date.now(), demo: false, reason: null };
    }

    const seen = new Set(bucket.articles.map(NewsCacheManager.articleKey));
    let attempts = 0;

    while (!bucket.demo && bucket.articles.length < need && !bucket.exhausted && attempts < MAX_FETCH_ATTEMPTS) {
      attempts += 1;
      try {
        const data = await this.fetchBatch(params, bucket.nextPage, uiLang);
        requestsMade += 1;
        if (data.demo) {
          bucket = this.buildFallbackBucket(params, 'demo');
          break;
        }
        const fresh = (data.results || []).filter((a) => {
          const key = NewsCacheManager.articleKey(a);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        bucket.articles.push(...fresh);
        bucket.nextPage = data.nextPage || null;
        if (!bucket.nextPage || !(data.results || []).length) bucket.exhausted = true;
      } catch (err) {
        error = err;
        const quota = err.status === 429;
        const network = !err.status || err.status >= 500 || err.status === 404;
        if (!bucket.articles.length && (quota || network) && this.fallbackProvider) {
          bucket = this.buildFallbackBucket(params, quota ? 'quota' : 'offline');
          error = null;
        }
        break;
      }
    }

    if (error && !bucket.articles.length) throw error;

    // Solo se guarda en caché lo que vino de la API (o el modo demo sin clave). Un respaldo por
    // caída de red o cuota agotada NO se guarda: así se reintenta la API en la siguiente carga.
    const esRespaldoTemporal = bucket.demo && bucket.reason !== 'demo';
    if ((requestsMade > 0 || bucket.demo) && !esRespaldoTemporal) this.writeBucket(sig, bucket);
    if (requestsMade === 0) { this.stats.hits += 1; this.stats.creditsSaved += 1; } else { this.stats.misses += 1; }

    const totalKnownPages = Math.max(1, Math.ceil(bucket.articles.length / this.pageSize));
    const safePage = Math.min(pageNumber, totalKnownPages);
    const start = (safePage - 1) * this.pageSize;

    return {
      items: bucket.articles.slice(start, start + this.pageSize),
      page: safePage,
      totalKnownPages,
      hasMore: !bucket.exhausted && !bucket.demo,
      fromCache: requestsMade === 0,
      requestsMade,
      demo: Boolean(bucket.demo),
      reason: bucket.reason || null,
      partialError: error ? error.message : null,
      total: bucket.articles.length
    };
  }
}

export default NewsCacheManager;
