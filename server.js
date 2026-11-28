'use strict';
// Multibox online: servidor estático + WebSocket (/ws). Sin cuentas ni registro.
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const PORT=+process.env.PORT||3000,HOST=process.env.HOST||'0.0.0.0',MAP=+process.env.MAP_SIZE||44720,MAX=+process.env.MAX_PLAYERS||100;
const ORIGINS=(process.env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
const PUB=path.join(__dirname,'public');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
const clients=new Map(),dirty=new Set();let nextId=1;

const srv=http.createServer((q,r)=>{
  let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch(e){return r.writeHead(400).end()}
  if(u==='/health')return r.end('ok '+clients.size);
  if(u.endsWith('/'))u+='index.html';
  const f=path.join(PUB,path.normalize(u));
  if(!f.startsWith(PUB+path.sep))return r.writeHead(403).end();
  fs.readFile(f,(e,d)=>{if(e)return r.writeHead(404).end('404');
    r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});r.end(d)});
});
const wss=new WebSocketServer({server:srv,path:'/ws',maxPayload:65536,
  verifyClient:i=>!ORIGINS.length||!i.origin||ORIGINS.includes(i.origin)});

const num=(v,a,b)=>Math.max(a,Math.min(b,+v||0))|0,rm=m=>Math.sqrt(m)*10;
const SKIN=/^(https:\/\/[^\s"'<>]{1,300}|data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]{1,14000})$/;
const EMPTY=()=>({n:'',c:'#4dabf7',cells:[]});
function clean(p){
  if(!p||!Array.isArray(p.cells))return EMPTY();
  return{n:String(p.n||'').replace(/[<>&"'\\]/g,'').slice(0,15),
    c:/^#[0-9a-f]{6}$/i.test(p.c)?p.c:'#4dabf7',
    cells:p.cells.slice(0,64).filter(Array.isArray).map(a=>[num(a[0],0,1e9),num(a[1],0,MAP),num(a[2],0,MAP),num(a[3],0,500000)])};
}
const pack=(k,s)=>[k,s.n,s.c,s.cells];
const send=(ws,o)=>{if(ws.readyState===1)ws.send(JSON.stringify(o))};
const bcast=(o,except)=>{const s=JSON.stringify(o);for(const c of clients.values())if(c!==except&&c.ws.readyState===1)c.ws.send(s)};

wss.on('connection',ws=>{
  if(clients.size>=MAX)return ws.close(1013,'full');
  const c={id:nextId++,ws,st:{m:EMPTY(),b:EMPTY()},sk:{m:null,b:null},last:Date.now(),cnt:0,alive:true},all=[],sk={};
  for(const o of clients.values())for(const w of 'mb'){const k=o.id+':'+w;if(o.st[w].cells.length)all.push(pack(k,o.st[w]));if(o.sk[w])sk[k]=o.sk[w]}
  clients.set(c.id,c);
  send(ws,{t:'h',id:c.id,w:MAP,n:clients.size,all,sk});bcast({t:'n',n:clients.size},c);
  ws.on('pong',()=>{c.alive=true});
  ws.on('message',(d,bin)=>{
    if(bin)return;if(++c.cnt>120)return ws.close(1008,'rate');
    try{handle(c,JSON.parse(d))}catch(e){}});
  ws.on('close',()=>{clients.delete(c.id);bcast({t:'x',k:[c.id+':m',c.id+':b']});bcast({t:'n',n:clients.size})});
  ws.on('error',()=>{});
});

function handle(c,m){
  if(m.t==='s'){for(const w of 'mb'){c.st[w]=clean(m[w]);dirty.add(c.id+':'+w)}c.last=Date.now()}
  else if(m.t==='k'&&(m.w==='m'||m.w==='b')){
    const u=m.u===null?null:(typeof m.u==='string'&&SKIN.test(m.u)?m.u:undefined);if(u===undefined)return;
    c.sk[m.w]=u;bcast({t:'k',k:c.id+':'+m.w,u},c)}
  else if(m.t==='e'&&typeof m.k==='string'){      // "me comí la célula i de m.k": el servidor lo valida contra los últimos estados
    const[vi,vw]=m.k.split(':'),v=clients.get(+vi);
    if(!v||v===c||(vw!=='m'&&vw!=='b'))return;
    const cb=v.st[vw].cells.find(a=>a[0]===m.i);if(!cb)return;
    const ok=[c.st.m,c.st.b].some(s=>s.cells.some(a=>a[3]>cb[3]*1.25&&Math.hypot(a[1]-cb[1],a[2]-cb[2])<(rm(a[3])-rm(cb[3])*.4)*1.5+80));
    if(ok){v.st[vw].cells=v.st[vw].cells.filter(a=>a!==cb);send(v.ws,{t:'d',i:m.i});dirty.add(m.k)}}
}
setInterval(()=>{for(const c of clients.values())c.cnt=0},1000);
setInterval(()=>{for(const c of clients.values()){if(!c.alive){c.ws.terminate();continue}c.alive=false;c.ws.ping()}},30000);
setInterval(()=>{                                  // 20 envíos/s
  const now=Date.now();
  for(const c of clients.values())if(now-c.last>8000)for(const w of 'mb')if(c.st[w].cells.length){c.st[w].cells=[];dirty.add(c.id+':'+w)}
  if(!dirty.size)return;
  const it=[];for(const k of dirty){const[i,w]=k.split(':'),o=clients.get(+i);if(o)it.push([+i,pack(k,o.st[w])])}
  dirty.clear();
  for(const c of clients.values()){const d=it.filter(x=>x[0]!==c.id).map(x=>x[1]);if(d.length)send(c.ws,{t:'w',d})}
},50);
srv.listen(PORT,HOST,()=>console.log('Multibox online en http://'+HOST+':'+PORT+'  (mapa '+MAP+', máx '+MAX+')'));
process.on('SIGTERM',()=>{wss.close();srv.close(()=>process.exit(0))});
