/**
 * SOHA NEWS — GET /api/health
 * Informa del estado del servidor y de si la NEWSDATA_API_KEY está presente (nunca la expone).
 */
'use strict';

const startedAt = Date.now();

module.exports = function healthHandler(req, res) {
  const hasKey = Boolean((process.env.NEWSDATA_API_KEY || '').trim());
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    status: 'ok',
    service: 'SOHA NEWS — The Gold Standard in Global Journalism',
    apiKeyConfigured: hasKey,
    mode: hasKey ? 'live' : 'demo',
    runtime: process.env.VERCEL ? 'vercel-serverless' : 'express-local',
    node: process.version,
    uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString()
  });
};
