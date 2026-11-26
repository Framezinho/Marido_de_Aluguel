'use strict';
const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs');
const path = require('node:path');
const port = Number(process.env.FRONT_PORT || 5500);
const backend = new URL(process.env.API_URL || 'http://127.0.0.1:3000');
const prefix = backend.pathname.replace(/\/$/, '');
const resources = new Set(['prestadores','clientes','categorias','agendamentos','avaliacoes']);
const files = {'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js'};
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
function fail(res, code, msg){if(!res.headersSent){res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify({mensagem:msg}));}else res.destroy();}
http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(url.pathname.startsWith('/api/')){
    const route=url.pathname.slice(5),parts=route.split('/');
    if(!resources.has(parts[0])||parts.length>2||(parts.length===2&&!/^\d+$/.test(parts[1]))||!['GET','POST','PUT','PATCH'].includes(req.method))return fail(res,404,'Rota não permitida pelo proxy.');
    const target=new URL(backend.origin);target.pathname=prefix+'/'+route;target.search=url.search;
    const headers={accept:'application/json'};for(const k of ['content-type','content-length'])if(req.headers[k])headers[k]=req.headers[k];
    const client=(target.protocol==='https:'?https:http).request(target,{method:req.method,headers,timeout:7000},up=>{
      res.writeHead(up.statusCode||502,{'Content-Type':up.headers['content-type']||'application/json; charset=utf-8','Cache-Control':'no-store'});up.pipe(res);
    });
    client.on('timeout',()=>client.destroy(new Error('timeout')));client.on('error',()=>fail(res,502,'API indisponível. Inicie o back-end e confira API_URL.'));req.on('aborted',()=>client.destroy());req.pipe(client);return;
  }
  if(!['GET','HEAD'].includes(req.method)||!files[url.pathname])return fail(res,404,'Arquivo não encontrado.');
  const file=path.join(__dirname,files[url.pathname]);fs.readFile(file,(err,data)=>{if(err)return fail(res,500,'Não foi possível carregar o arquivo.');res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:data)});
}).listen(port,'127.0.0.1',()=>console.log(`Front-end: http://localhost:${port}\nAPI: ${backend.href}\nCtrl+C para encerrar.`));
