/**
 * SOHA NEWS — Serverless Function / Handler Express: Proxy seguro hacia NewsData.io
 * GET /api/news?category=top&q=&country=all&language=all&image=1&page=<cursor>&ui=es
 * La API Key vive SOLO en process.env.NEWSDATA_API_KEY y jamás llega al navegador.
 */
'use strict';

const { pickLang, t, fetchWithTimeout, createMemoryCache } = require('./_utils');

const ENDPOINT = 'https://newsdata.io/api/1/latest';
const CACHE_TTL_MS = 15 * 60 * 1000;
const cache = createMemoryCache(CACHE_TTL_MS, 300);

const ALLOWED = {
  category: ['top', 'business', 'technology', 'science', 'health', 'sports', 'entertainment', 'world'],
  country: ['es', 'mx', 'us', 'co', 'ar', 'all'],
  language: ['es', 'en', 'fr', 'all']
};

function pick(value, list, fallback) {
  const v = String(value || '').toLowerCase();
  return list.includes(v) ? v : fallback;
}

function normalizeArticle(a) {
  const paidOnly = (s) => typeof s === 'string' && /ONLY AVAILABLE IN/i.test(s);
  return {
    article_id: a.article_id || null,
    title: a.title || '',
    link: a.link || '',
    description: paidOnly(a.description) ? '' : (a.description || ''),
    content: paidOnly(a.content) ? '' : (a.content || ''),
    pubDate: a.pubDate ? `${String(a.pubDate).replace(' ', 'T')}${/Z|[+-]\d\d:?\d\d$/.test(a.pubDate) ? '' : 'Z'}` : null,
    image_url: a.image_url || null,
    source_id: a.source_id || '',
    source_name: a.source_name || a.source_id || '',
    source_url: a.source_url || '',
    source_icon: a.source_icon || null,
    creator: Array.isArray(a.creator) ? a.creator.filter(Boolean) : (a.creator ? [a.creator] : []),
    language: a.language || '',
    country: Array.isArray(a.country) ? a.country : [],
    category: Array.isArray(a.category) ? a.category : [],
    keywords: Array.isArray(a.keywords) ? a.keywords.slice(0, 8) : []
  };
}

module.exports = async function newsHandler(req, res) {
  const ui = pickLang(req);
  const query = req.query || {};

  const category = pick(query.category, ALLOWED.category, 'top');
  const country = pick(query.country, ALLOWED.country, 'all');
  const language = pick(query.language, ALLOWED.language, 'all');
  const image = String(query.image || '') === '1';
  const q = String(query.q || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  const page = String(query.page || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80);

  res.setHeader('X-Content-Type-Options', 'nosniff');

  const apiKey = (process.env.NEWSDATA_API_KEY || '').trim();
  if (!apiKey) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ status: 'demo', demo: true, message: t(ui, 'noKey'), results: [], nextPage: null });
  }

  const params = new URLSearchParams();
  params.set('category', category);
  if (country !== 'all') params.set('country', country);
  if (language !== 'all') params.set('language', language);
  if (image) params.set('image', '1');
  if (q) params.set('q', q);
  if (page) params.set('page', page);

  const cacheKey = params.toString();
  const cached = cache.get(cacheKey);
  if (cached) {
    res.setHeader('X-Aurum-Cache', 'HIT');
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json({ ...cached, cached: true });
  }

  params.set('apikey', apiKey);

  try {
    const upstream = await fetchWithTimeout(`${ENDPOINT}?${params.toString()}`, { headers: { Accept: 'application/json' } }, 10000);
    let data = null;
    try { data = await upstream.json(); } catch { data = null; }

    if (!upstream.ok || !data || data.status === 'error') {
      const code = [401, 403, 422, 429].includes(upstream.status) ? upstream.status : (upstream.ok ? 422 : 500);
      res.setHeader('Cache-Control', 'no-store');
      return res.status(code).json({
        status: 'error',
        code,
        message: t(ui, code),
        upstream: data && data.results && data.results.message ? String(data.results.message).slice(0, 200) : undefined
      });
    }

    const payload = {
      status: 'success',
      demo: false,
      totalResults: data.totalResults || 0,
      results: (data.results || []).map(normalizeArticle).filter((a) => a.title && a.link),
      nextPage: data.nextPage || null,
      fetchedAt: new Date().toISOString()
    };
    cache.set(cacheKey, payload);

    res.setHeader('X-Aurum-Cache', 'MISS');
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json({ ...payload, cached: false });
  } catch (err) {
    const timeout = err && err.name === 'AbortError';
    const code = timeout ? 504 : 500;
    res.setHeader('Cache-Control', 'no-store');
    return res.status(code).json({ status: 'error', code, message: t(ui, code) });
  }
};
