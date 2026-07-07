#!/usr/bin/env node
/**
 * fall-raas-api · HTTP proxy for fall-raas
 * fall-raas · Research-as-a-Service · 5-angle fan-out · 3-vote adversarial · cited synthesis · prime 397
 *
 * Zero-dependency Node HTTP server exposing fall-raas functionality over REST.
 */
import { createServer } from 'node:http';

const PORT = process.env.PORT || 4200;

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'GET' && req.url === '/') {
    res.end(JSON.stringify({ name: 'fall-raas-api', version: '1.0.0', endpoints: ['/health', '/'] }));
  } else if (req.method === 'GET' && req.url === '/health') {
    res.end(JSON.stringify({ status: 'ok', tool: 'fall-raas' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'not found' }));
  }
});

server.listen(PORT, () => console.log('fall-raas-api listening on', PORT));
