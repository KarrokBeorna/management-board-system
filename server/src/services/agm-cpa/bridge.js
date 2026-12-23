const { Worker } = require('node:worker_threads');
const crypto = require('node:crypto');
const path = require('node:path');
const http = require('node:http');
const fs = require('node:fs');

function roleSettings() {
  const keys = ['CPA_LEAD_PASSWORD', 'CPA_AUDITOR_PASSWORD', 'CPA_VIEWER_PASSWORD'];
  if (keys.some(key => process.env[key]?.trim())) return {};
  const dir = path.join(__dirname, '../../../data/agm-cpa');
  const file = path.join(dir, 'roles.json');
  fs.mkdirSync(dir, {recursive:true, mode:0o700});
  if (!fs.existsSync(file)) {
    const generated = Object.fromEntries(keys.map(key => [key,crypto.randomBytes(20).toString('base64url')]));
    const tmp = file + '.' + crypto.randomUUID();
    fs.writeFileSync(tmp, JSON.stringify(generated,null,2), {flag:'wx',mode:0o600});
    try { fs.linkSync(tmp,file); }
    catch (err) { if (err.code !== 'EEXIST') throw err; }
    finally { fs.unlinkSync(tmp); }
  }
  const settings = JSON.parse(fs.readFileSync(file,'utf8'));
  return Object.fromEntries(keys.map(key => [key,settings[key]]));
}

module.exports = function mountCpa(app) {
  let ready;
  let delay = 2000;
  function retry() {
    ready = null;
    setTimeout(launch, delay).unref();
    delay = Math.min(delay * 2, 60000);
  }
  function launch() {
    let worker;
    try {
      worker = new Worker(path.join(__dirname, 'api.mjs'), {
        env: { ...process.env, ...roleSettings() },
        execArgv: [],
      });
    } catch (error) {
      console.error('[MBS CPA]', error.message);
      retry();
      return;
    }
    ready = new Promise((resolve, reject) => {
      worker.once('message', ({ port }) => {
        delay = 2000;
        resolve(port);
      });
      worker.on('error', error => {
        console.error('[MBS CPA]', error.message);
        reject(error);
      });
      worker.once('exit', () => {
        reject(new Error('CPA offline'));
        retry();
      });
    });
    ready.catch(() => {});
  }
  launch();
  app.use('/api/agm-cpa', async (req,res) => {
    const unavailable = () => {
      if (!res.headersSent) res.status(503).json({error:'Сервис CPA недоступен. Проверьте подключение NOTES и журнал сервера.'});
      else res.destroy();
    };
    try {
      const port = await ready;
      if (!port) return unavailable();
      const peer = req.socket.remoteAddress || '';
      const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(peer);
      const forwarded = String(req.headers['x-forwarded-for'] || '').split(',').pop().trim();
      const headers = {
        ...req.headers,
        host: (local && req.headers['x-forwarded-host']) || req.headers.host,
        'x-forwarded-for': (local && forwarded) || peer,
        'x-forwarded-proto': (local && req.headers['x-forwarded-proto'] === 'https') || req.socket.encrypted ? 'https' : 'http',
      };
      const upstream = http.request({
        hostname:'127.0.0.1', port, method:req.method, path:'/api'+req.url,
        headers,
      }, response => {
        res.writeHead(response.statusCode,response.headers);
        response.on('error',unavailable);
        response.pipe(res);
      });
      upstream.on('error',unavailable);
      res.on('close',()=>upstream.destroy());
      req.pipe(upstream);
    } catch { unavailable(); }
  });
};
