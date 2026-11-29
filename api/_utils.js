/**
 * SOHA NEWS — Utilidades compartidas por las Serverless Functions y el servidor Express.
 * Los archivos que empiezan por "_" dentro de /api NO se publican como endpoints en Vercel.
 */
'use strict';

const SUPPORTED_UI = ['es', 'en', 'fr'];

const MESSAGES = {
  es: {
    noKey: 'Modo Demostración activo: no hay NEWSDATA_API_KEY configurada. Mostrando el catálogo curado de SOHA.',
    401: 'La API Key de NewsData.io no es válida. Revisa NEWSDATA_API_KEY en tu .env o en Vercel.',
    403: 'Acceso denegado por NewsData.io para esta consulta (plan o permisos insuficientes).',
    422: 'Algún filtro no es válido para NewsData.io. Prueba con otra combinación de país, idioma o búsqueda.',
    429: 'Se agotó la cuota de créditos de NewsData.io. Activamos el catálogo curado mientras tanto.',
    500: 'NewsData.io tuvo un problema interno. Inténtalo de nuevo en unos instantes.',
    504: 'NewsData.io tardó demasiado en responder. Comprueba tu conexión e inténtalo de nuevo.',
    badUrl: 'La URL del artículo no es válida o no está permitida.',
    notHtml: 'La fuente no devolvió una página HTML legible.',
    extractFail: 'No se pudo extraer el cuerpo del reportaje desde la fuente original.',
    translateFail: 'El servicio de traducción no está disponible en este momento.'
  },
  en: {
    noKey: 'Demo Mode active: no NEWSDATA_API_KEY configured. Showing the SOHA curated catalogue.',
    401: 'The NewsData.io API key is invalid. Check NEWSDATA_API_KEY in your .env file or on Vercel.',
    403: 'NewsData.io denied access for this query (insufficient plan or permissions).',
    422: 'One of the filters is not valid for NewsData.io. Try another country, language or search.',
    429: 'NewsData.io credit quota exhausted. The curated catalogue is active in the meantime.',
    500: 'NewsData.io had an internal problem. Please try again in a moment.',
    504: 'NewsData.io took too long to respond. Check your connection and try again.',
    badUrl: 'The article URL is invalid or not allowed.',
    notHtml: 'The source did not return a readable HTML page.',
    extractFail: 'The article body could not be extracted from the original source.',
    translateFail: 'The translation service is not available right now.'
  },
  fr: {
    noKey: 'Mode Démonstration actif : aucune NEWSDATA_API_KEY configurée. Affichage du catalogue SOHA.',
    401: 'La clé API NewsData.io n’est pas valide. Vérifiez NEWSDATA_API_KEY dans votre .env ou sur Vercel.',
    403: 'NewsData.io a refusé l’accès pour cette requête (forfait ou droits insuffisants).',
    422: 'Un des filtres n’est pas valide pour NewsData.io. Essayez un autre pays, langue ou recherche.',
    429: 'Quota de crédits NewsData.io épuisé. Le catalogue sélectionné prend le relais.',
    500: 'NewsData.io a rencontré un problème interne. Réessayez dans un instant.',
    504: 'NewsData.io a mis trop de temps à répondre. Vérifiez votre connexion et réessayez.',
    badUrl: 'L’URL de l’article n’est pas valide ou n’est pas autorisée.',
    notHtml: 'La source n’a pas renvoyé de page HTML lisible.',
    extractFail: 'Impossible d’extraire le corps de l’article depuis la source originale.',
    translateFail: 'Le service de traduction n’est pas disponible pour le moment.'
  }
};

function pickLang(req) {
  const raw = String((req && req.query && req.query.ui) || (req && req.body && req.body.ui) || 'es').toLowerCase();
  return SUPPORTED_UI.includes(raw) ? raw : 'es';
}

function t(lang, key) {
  const dict = MESSAGES[lang] || MESSAGES.es;
  return dict[key] || MESSAGES.es[key] || MESSAGES.es[500];
}

/** Bloquea destinos internos para evitar SSRF desde el extractor. */
function isSafePublicUrl(value) {
  let url;
  try { url = new URL(String(value)); } catch { return null; }
  if (!['http:', 'https:'].includes(url.protocol)) return null;
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  const blocked =
    host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal') ||
    host === '0.0.0.0' || host === '::1' || host === '::' ||
    /^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) || /^169\.254\./.test(host) ||
    /^(fc|fd|fe80)/.test(host) || /^\d+$/.test(host);
  return blocked ? null : url;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/** Caché simple en memoria con TTL (vive mientras el proceso / lambda esté caliente). */
function createMemoryCache(ttlMs, maxEntries = 250) {
  const store = new Map();
  return {
    get(key) {
      const hit = store.get(key);
      if (!hit) return null;
      if (Date.now() - hit.ts > ttlMs) { store.delete(key); return null; }
      return hit.value;
    },
    set(key, value) {
      if (store.size >= maxEntries) store.delete(store.keys().next().value);
      store.set(key, { ts: Date.now(), value });
    },
    size() { return store.size; }
  };
}

const MODERN_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

module.exports = { pickLang, t, isSafePublicUrl, fetchWithTimeout, createMemoryCache, MODERN_UA, SUPPORTED_UI };
