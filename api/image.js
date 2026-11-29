/**
 * SOHA NEWS — Serverless Function / Handler Express: proxy de imágenes
 * GET /api/image?url=https://...
 * Sirve la foto de una noticia desde el propio dominio para poder dibujarla en <canvas>
 * (función "Crear historia"). Solo acepta imágenes públicas de hasta 6 MB.
 */
'use strict';

const { isSafePublicUrl, fetchWithTimeout, MODERN_UA } = require('./_utils');

const MAX_BYTES = 6 * 1024 * 1024;

module.exports = async function imageHandler(req, res) {
  const target = isSafePublicUrl((req.query || {}).url);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!target) return res.status(400).json({ ok: false, message: 'URL de imagen no válida' });

  try {
    const upstream = await fetchWithTimeout(target.href, {
      redirect: 'follow',
      headers: { 'User-Agent': MODERN_UA, Accept: 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8' }
    }, 10000);

    const type = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!upstream.ok || !/^image\/(png|jpe?g|webp|gif|avif)$/.test(type)) {
      return res.status(415).json({ ok: false, message: 'El recurso no es una imagen compatible' });
    }
    const declared = Number(upstream.headers.get('content-length') || 0);
    if (declared > MAX_BYTES) return res.status(413).json({ ok: false, message: 'Imagen demasiado grande' });

    const buffer = Buffer.from(await upstream.arrayBuffer());
    if (buffer.length > MAX_BYTES) return res.status(413).json({ ok: false, message: 'Imagen demasiado grande' });

    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, s-maxage=86400, max-age=3600');
    return res.status(200).send(buffer);
  } catch (err) {
    const timeout = err && err.name === 'AbortError';
    return res.status(timeout ? 504 : 502).json({ ok: false, message: 'No se pudo obtener la imagen' });
  }
};
