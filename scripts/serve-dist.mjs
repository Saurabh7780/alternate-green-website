// Local production preview that mimics vercel.json routing:
//   /api/*, /uploads/*, /storage/*  -> proxied to API_TARGET (default http://localhost:8000)
//   /admin/*                        -> dist/admin/index.html (SPA fallback)
//   everything else                 -> dist/index.html (SPA fallback)
// Usage: npm run serve            (PORT and API_TARGET env vars optional)
import { createServer, request as httpRequest } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const DIST = resolve(import.meta.dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 4173);
const API_TARGET = new URL(process.env.API_TARGET || 'http://localhost:8000');

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.mp4': 'video/mp4',
};

function sendFile(res, file) {
  res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream' });
  createReadStream(file).pipe(res);
}

function proxy(req, res) {
  const upstream = httpRequest(
    {
      hostname: API_TARGET.hostname,
      port: API_TARGET.port || 80,
      path: req.url,
      method: req.method,
      // Like Vercel, forward the visitor's IP so the API can rate-limit per client.
      headers: {
        ...req.headers,
        host: API_TARGET.host,
        'x-forwarded-for': req.socket.remoteAddress?.replace(/^::ffff:/, '') || '',
      },
    },
    (up) => {
      res.writeHead(up.statusCode || 502, up.headers);
      up.pipe(res);
    },
  );
  upstream.on('error', () => {
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: false, error: { message: `API not reachable at ${API_TARGET.origin}` } }));
  });
  req.pipe(upstream);
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);

  if (/^\/(api|uploads|storage)(\/|$)/.test(path)) return proxy(req, res);

  const file = normalize(join(DIST, path));
  if (file.startsWith(DIST) && existsSync(file) && statSync(file).isFile()) return sendFile(res, file);

  if (/^\/admin(\/|$)/.test(path)) return sendFile(res, join(DIST, 'admin', 'index.html'));
  return sendFile(res, join(DIST, 'index.html'));
}).listen(PORT, () => {
  console.log(`Serving dist/ at http://localhost:${PORT}  (API -> ${API_TARGET.origin})`);
});
