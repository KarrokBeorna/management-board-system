const path = require('node:path');
const fs = require('node:fs');

const root = path.join(__dirname, 'public', 'cpa');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.gif': 'image/gif',
};

// The guest dashboard must work on a direct visit as well as a reload.
module.exports = function serveCpa(req, res) {
  const pathname = (req.url || '').split('?')[0];
  if (!/^\/cpa(?:\/|$)/.test(pathname)) return false;

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return true;
  }
  let name;
  try {
    name = decodeURIComponent(pathname.slice(4));
  } catch {
    res.writeHead(400).end();
    return true;
  }
  const page = name === '' || name === '/' || /^\/share\/[^/]+\/?$/.test(name);
  const shared = name === '/mbs-assets/logo.png' || name === '/mbs-assets/home.png';
  const base = shared ? path.join(__dirname, 'src', 'assets') : root;
  const file = shared ? path.join(base, path.basename(name)) : path.resolve(base, '.' + (page ? '/index.html' : name));
  if (name.includes('\0') || !file.startsWith(base + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
    res.writeHead(404).end();
    return true;
  }
  res.setHeader('Content-Type', mimeTypes[path.extname(file)] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-cache');
  if (req.method === 'HEAD') res.end();
  else fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  return true;
};
