/**
 * SOHA NEWS — Serverless Function / Handler Express: Traducción automática (ES / EN / FR)
 * POST /api/translate  { "texts": ["..."], "target": "en", "source": "auto" }
 * Traduce títulos, resúmenes y cuerpos para que lectura y narración (TTS) coincidan con el idioma activo.
 */
'use strict';

const { pickLang, t, fetchWithTimeout, createMemoryCache, SUPPORTED_UI } = require('./_utils');

const cache = createMemoryCache(60 * 60 * 1000, 2000);
const MAX_TEXTS = 80;
const CHUNK = 1800;

function splitChunks(text) {
  if (text.length <= CHUNK) return [text];
  const parts = text.split(/(?<=[.!?…])\s+/);
  const chunks = [];
  let buf = '';
  for (const p of parts) {
    if ((buf + ' ' + p).length > CHUNK && buf) { chunks.push(buf); buf = p; } else { buf = buf ? `${buf} ${p}` : p; }
    while (buf.length > CHUNK) { chunks.push(buf.slice(0, CHUNK)); buf = buf.slice(CHUNK); }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

async function translateChunk(text, target, source) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=${encodeURIComponent(source)}&tl=${target}&q=${encodeURIComponent(text)}`;
  const r = await fetchWithTimeout(url, { headers: { Accept: 'application/json' } }, 9000);
  if (!r.ok) throw new Error(`translate ${r.status}`);
  const data = await r.json();
  return { text: (data[0] || []).map((s) => s[0]).join(''), detected: data[2] || source };
}

async function translateOne(text, target, source) {
  const clean = String(text || '').trim();
  if (!clean) return { text: '', detected: source };
  const key = `${target}|${source}|${clean}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const pieces = splitChunks(clean);
  const results = [];
  for (const piece of pieces) results.push(await translateChunk(piece, target, source));
  const out = { text: results.map((r) => r.text).join(' '), detected: results[0].detected };
  cache.set(key, out);
  return out;
}

module.exports = async function translateHandler(req, res) {
  const ui = pickLang(req);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') return res.status(405).json({ ok: false, message: 'Method Not Allowed' });

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }

  const target = String(body.target || '').toLowerCase();
  const source = /^[a-z]{2}$/.test(String(body.source || '')) ? body.source : 'auto';
  const texts = Array.isArray(body.texts) ? body.texts.slice(0, MAX_TEXTS).map((x) => String(x || '').slice(0, 20000)) : [];

  if (!SUPPORTED_UI.includes(target) || !texts.length) {
    return res.status(400).json({ ok: false, message: t(ui, 422) });
  }

  const translations = new Array(texts.length);
  let detected = source;
  let failures = 0;
  const queue = texts.map((text, i) => ({ text, i }));

  async function worker() {
    while (queue.length) {
      const { text, i } = queue.shift();
      try {
        const r = await translateOne(text, target, source);
        translations[i] = r.text || text;
        if (r.detected && detected === 'auto') detected = r.detected;
      } catch {
        failures += 1;
        translations[i] = text;
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(6, queue.length) }, worker));

  const ok = failures < texts.length;
  return res.status(200).json({
    ok,
    target,
    detected,
    partial: failures > 0 && ok,
    translations,
    message: ok ? undefined : t(ui, 'translateFail')
  });
};
