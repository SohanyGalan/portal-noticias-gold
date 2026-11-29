/**
 * SOHA NEWS — Serverless Function / Handler Express: Extractor de artículo completo
 * GET /api/article-full?url=https://...            -> párrafos limpios, autor, imagen, si permite iframe
 * GET /api/article-full?url=https://...&mode=probe -> solo comprueba si la web permite WebView (iframe)
 */
'use strict';

const { pickLang, t, isSafePublicUrl, fetchWithTimeout, createMemoryCache, MODERN_UA } = require('./_utils');

const cache = createMemoryCache(15 * 60 * 1000, 200);
const MAX_HTML = 2_500_000;

const NAMED = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–',
  laquo: '«', raquo: '»', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', iexcl: '¡', iquest: '¿',
  copy: '©', reg: '®', deg: '°', middot: '·', euro: '€', bull: '•', ordm: 'º', ordf: 'ª'
};
const ACCENTS = { acute: '́', grave: '̀', circ: '̂', uml: '̈', tilde: '̃', cedil: '̧' };

function decodeEntities(str) {
  return String(str)
    .replace(/&#(\d+);/g, (_, n) => { try { return String.fromCodePoint(Number(n)); } catch { return ''; } })
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch { return ''; } })
    .replace(/&([a-zA-Z]+);/g, (m, name) => {
      if (NAMED[name] !== undefined) return NAMED[name];
      const acc = name.match(/^([a-zA-Z])(acute|grave|circ|uml|tilde|cedil)$/);
      if (acc) return (acc[1] + ACCENTS[acc[2]]).normalize('NFC');
      if (name === 'szlig') return 'ß';
      return m;
    });
}

const clean = (html) => decodeEntities(String(html).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

const JUNK = /(cookie|consentimiento|consent|suscr[ií]b|subscribe|newsletter|bolet[ií]n|publicidad|advertis|publicit|inicia sesi[oó]n|sign in|sign up|log in|connectez|abonnez|all rights reserved|todos los derechos|tous droits|javascript|your browser|tu navegador|votre navigateur|s[ií]guenos|follow us|comparte esta|share this|lee tambi[eé]n|read more:|lire aussi|haz clic|click here|cliquez)/i;

function metaContent(html, attr, name) {
  const re1 = new RegExp(`<meta[^>]+${attr}=["']${name}["'][^>]*content=["']([^"']+)["']`, 'i');
  const re2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*${attr}=["']${name}["']`, 'i');
  const m = html.match(re1) || html.match(re2);
  return m ? decodeEntities(m[1]).trim() : '';
}

function findAuthor(html) {
  const meta = metaContent(html, 'name', 'author') || metaContent(html, 'property', 'article:author') || metaContent(html, 'name', 'byl');
  if (meta && !/^https?:/i.test(meta)) return meta.replace(/^(por|by|par)\s+/i, '').slice(0, 120);
  const ld = html.match(/"author"\s*:\s*\[?\s*\{[^}]*?"name"\s*:\s*"([^"]{2,120})"/i) || html.match(/"author"\s*:\s*"([^"]{2,120})"/i);
  if (ld) return decodeEntities(ld[1]).trim();
  const rel = html.match(/<a[^>]+rel=["']author["'][^>]*>([\s\S]{2,200}?)<\/a>/i);
  return rel ? clean(rel[1]).slice(0, 120) : '';
}

function frameableFromHeaders(headers) {
  const xfo = (headers.get('x-frame-options') || '').toLowerCase();
  if (xfo.includes('deny') || xfo.includes('sameorigin')) return false;
  const csp = (headers.get('content-security-policy') || '').toLowerCase();
  const fa = csp.match(/frame-ancestors([^;]*)/);
  if (fa) {
    const v = fa[1].trim();
    if (!v.includes('*') || v.includes("'none'")) return false;
  }
  return true;
}

function extractParagraphs(rawHtml) {
  let html = rawHtml
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|iframe|form|nav|footer|aside|button|select|template|figcaption|header)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');

  // Prioriza el bloque <article> más largo; si no existe, usa <main> o <body>.
  const articles = html.match(/<article\b[\s\S]*?<\/article>/gi) || [];
  let scope = articles.sort((a, b) => b.length - a.length)[0];
  if (!scope || scope.length < 1500) {
    const main = html.match(/<main\b[\s\S]*?<\/main>/i);
    scope = main && main[0].length > 1500 ? main[0] : html;
  }

  const seen = new Set();
  const out = [];
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = re.exec(scope)) && out.length < 70) {
    const text = clean(m[1]);
    if (text.length < 60 || JUNK.test(text) || seen.has(text)) continue;
    if ((text.match(/[|•»]/g) || []).length > 3) continue;
    seen.add(text);
    out.push(text);
  }
  return out;
}

module.exports = async function articleFullHandler(req, res) {
  const ui = pickLang(req);
  const target = isSafePublicUrl((req.query || {}).url);
  const probeOnly = String((req.query || {}).mode || '') === 'probe';
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (!target) return res.status(400).json({ ok: false, message: t(ui, 'badUrl') });

  const cacheKey = `${probeOnly ? 'p' : 'f'}|${target.href}`;
  const hit = cache.get(cacheKey);
  if (hit) {
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return res.status(200).json({ ...hit, cached: true });
  }

  try {
    const upstream = await fetchWithTimeout(target.href, {
      redirect: 'follow',
      headers: {
        'User-Agent': MODERN_UA,
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8,fr;q=0.7'
      }
    }, 12000);

    const frameable = upstream.ok ? frameableFromHeaders(upstream.headers) : false;

    if (probeOnly) {
      const payload = { ok: true, frameable, status: upstream.status };
      cache.set(cacheKey, payload);
      res.setHeader('Cache-Control', 's-maxage=900');
      return res.status(200).json(payload);
    }

    const type = upstream.headers.get('content-type') || '';
    if (!upstream.ok || !/html|xml/i.test(type)) {
      return res.status(200).json({ ok: false, frameable, paragraphs: [], message: t(ui, upstream.ok ? 'notHtml' : 'extractFail') });
    }

    const html = (await upstream.text()).slice(0, MAX_HTML);
    const paragraphs = extractParagraphs(html);
    const payload = {
      ok: paragraphs.length > 0,
      url: upstream.url || target.href,
      frameable,
      title: metaContent(html, 'property', 'og:title') || clean((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || ''),
      siteName: metaContent(html, 'property', 'og:site_name'),
      image: metaContent(html, 'property', 'og:image') || null,
      author: findAuthor(html),
      paragraphs,
      wordCount: paragraphs.join(' ').split(/\s+/).filter(Boolean).length,
      message: paragraphs.length ? undefined : t(ui, 'extractFail')
    };
    if (payload.ok) cache.set(cacheKey, payload);
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return res.status(200).json(payload);
  } catch (err) {
    const timeout = err && err.name === 'AbortError';
    return res.status(timeout ? 504 : 502).json({ ok: false, frameable: false, paragraphs: [], message: t(ui, timeout ? 504 : 'extractFail') });
  }
};
