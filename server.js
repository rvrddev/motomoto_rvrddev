const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { URL } = require('node:url');
const store = require('./lib/store');
const root = __dirname;
const routes = Object.fromEntries(['menu','config','clientes','favoritos','pedidos','eventos','ruta'].map(name => [`/api/${name}`, require(`./api/${name}.js`)]));
const mime = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.pdf':'application/pdf' };
function response(res) {
  return { setHeader:(k,v)=>res.setHeader(k,v), status(code){res.statusCode=code;return this}, json(value){res.setHeader('Content-Type','application/json; charset=utf-8');res.end(JSON.stringify(value));return this}, send(value){res.end(value);return this} };
}
http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (routes[url.pathname]) {
      let raw=''; for await (const chunk of req) { raw+=chunk; if(raw.length>2_000_000) throw Object.assign(new Error('Cuerpo demasiado grande'),{status:413}); }
      req.body=raw?JSON.parse(raw):{};
      await routes[url.pathname](req,response(res)); return;
    }
    const requestPath = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const file = path.resolve(root, `.${requestPath}`);
    if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end('Forbidden'); return; }
    if (requestPath.split('/').some(part => part.startsWith('.')) || /^\/(api|lib|migrations|data|node_modules)(\/|$)/i.test(requestPath)) { res.writeHead(403).end('Forbidden'); return; }
    const body=await fs.readFile(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'}).end(body);
  } catch (error) {
    const code=error.status|| (error.code==='ENOENT'?404:500);
    if(!res.headersSent)res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({error:code===404?'No encontrado':'Error local',detail:code===500?error.message:undefined}));
  }
}).listen(Number(process.env.PORT)||3000, '127.0.0.1', async () => {
  await store.setMenuIfMissing?.();
  await store.setDataIfMissing?.();
  console.log('MotoMoto local: http://localhost:3000');
});
