/**
 * ✨ SOHA NEWS — The Gold Standard in Global Journalism
 * Servidor local Express: sirve /public y reutiliza EXACTAMENTE los mismos handlers
 * que se despliegan como Serverless Functions en Vercel (carpeta /api).
 * Autoría: Sohany Galán García (github.com/SohanyGalan)
 */
'use strict';

const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });
const express = require('express');

const healthHandler = require('./api/health');
const newsHandler = require('./api/news');
const articleFullHandler = require('./api/article-full');
const translateHandler = require('./api/translate');
const imageHandler = require('./api/image');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.disable('x-powered-by');
app.use(express.json({ limit: '300kb' }));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// --- API ---------------------------------------------------------------
const wrap = (handler) => async (req, res, next) => {
  try { await handler(req, res); } catch (err) { next(err); }
};

app.get('/api/health', wrap(healthHandler));
app.get('/api/news', wrap(newsHandler));
app.get('/api/article-full', wrap(articleFullHandler));
app.post('/api/translate', wrap(translateHandler));
app.get('/api/image', wrap(imageHandler));

app.use('/api', (req, res) => res.status(404).json({ status: 'error', code: 404, message: 'Endpoint no encontrado' }));

// --- Frontend estático ---------------------------------------------------
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'], maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0 }));
app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

// --- Errores -------------------------------------------------------------
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('[SOHA] Error no controlado:', err && err.message);
  res.status(500).json({ status: 'error', code: 500, message: 'Error interno del servidor SOHA' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    const hasKey = Boolean((process.env.NEWSDATA_API_KEY || '').trim());
    const gold = (s) => `\x1b[38;2;245;197;24m${s}\x1b[0m`;
    console.log(gold('\n  ╔══════════════════════════════════════════════════════╗'));
    console.log(gold('  ║   ✦    S O H A   N E W S   ✦  The Gold Standard        ║'));
    console.log(gold('  ╚══════════════════════════════════════════════════════╝'));
    console.log(`   Portal     → http://localhost:${PORT}`);
    console.log(`   Health     → http://localhost:${PORT}/api/health`);
    console.log(`   Noticias   → http://localhost:${PORT}/api/news?category=top`);
    console.log(`   Modo       → ${hasKey ? 'EN VIVO (NewsData.io)' : 'DEMOSTRACIÓN (sin NEWSDATA_API_KEY en .env)'}\n`);
  });
}

module.exports = app;
