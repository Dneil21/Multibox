<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>MULTIBOX – Arena de Bolitas [RELEASE]</title>
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);
--bg:#0d1117;--card:#161b22;--line:#30363d;--tx:#e6edf3;--mut:#9aa4b2;--a:#a78bfa;--b:#22d3ee;--g:#22c55e}
:root[data-theme="light"]{--bg:#f6f8fa;--card:#fff;--line:#d0d7de;--tx:#1f2328;--mut:#59636e}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]){--bg:#f6f8fa;--card:#fff;--line:#d0d7de;--tx:#1f2328;--mut:#59636e}}
*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--tx);font:15px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
canvas#bg{position:fixed;inset:0;width:100%;height:100%;z-index:0;opacity:.55;pointer-events:none}
.wrap{position:relative;z-index:1;max-width:820px;margin:0 auto;padding:16px}
.readme{background:color-mix(in srgb,var(--card) 92%,transparent);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.bar{display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:1px solid var(--line);font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--mut)}
.body{padding:8px 22px 28px}
h1{text-align:center;font-size:clamp(22px,6vw,32px);margin:18px 0 8px;padding-bottom:14px;border-bottom:1px solid var(--line)}
h1 span{background:linear-gradient(90deg,#8ab4ff,var(--a),#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
h2{font-size:19px;margin:28px 0 10px}
.shot{margin:18px auto;max-width:420px;border-radius:14px;padding:26px 18px;background:radial-gradient(circle at 20% 15%,#4c1d95,transparent 55%),radial-gradient(circle at 80% 90%,#0e7490,transparent 55%),#0b0b1a;border:1px solid var(--line)}
.menu{background:#12122a;border:1px solid #2c2c52;border-radius:14px;padding:16px;text-align:center;box-shadow:0 0 40px #7c3aed55}
.logo{font-size:30px;font-weight:900;letter-spacing:.08em;background:linear-gradient(90deg,#8ab4ff,#c084fc,#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{font-size:9px;letter-spacing:.3em;color:#a5a5c8;margin-bottom:10px}
.inp{background:#23233f;border-radius:8px;padding:9px;color:#6b6b90;font-size:13px;margin:8px 0}
.row{display:flex;gap:8px}.row div{flex:1;background:#1c1c38;border:1px solid #2c2c52;border-radius:10px;padding:10px 4px;font-size:11px;color:#fff;font-weight:700}
.row i{display:block;width:34px;height:34px;margin:0 auto 5px;border:1px dashed #6b6b90;border-radius:50%;line-height:32px;font-style:normal;font-size:18px;color:#cbd5e1}
.play{margin-top:12px;border-radius:9px;padding:10px;font-weight:800;color:#fff;background:linear-gradient(90deg,#22c55e,#06b6d4);cursor:pointer;transition:transform .15s}
.play:active{transform:scale(.97)}
.badges{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:18px 0}
.bd{display:inline-flex;font-size:11px;font-weight:800;letter-spacing:.05em;border-radius:3px;overflow:hidden}
.bd b,.bd em{padding:4px 8px;font-style:normal;color:#fff}.bd b{background:#4b5563}
.cta{display:block;text-align:center;margin:20px auto;padding:13px 18px;max-width:340px;border-radius:10px;font-weight:800;text-decoration:none;color:#fff;background:linear-gradient(90deg,#7c3aed,#06b6d4);box-shadow:0 6px 24px #7c3aed55;transition:transform .15s}
.cta:hover{transform:translateY(-2px)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
.f{border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:var(--bg);transition:border-color .2s,transform .2s}
.f:hover{border-color:var(--a);transform:translateY(-2px)}
.f span{font-size:20px}.f p{margin:4px 0 0;color:var(--mut);font-size:13.5px}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}
.tabs button{background:var(--bg);color:var(--mut);border:1px solid var(--line);border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer}
.tabs button.on{color:#fff;background:#7c3aed;border-color:#7c3aed}
.keys{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center;font-size:14px}
kbd{background:var(--bg);border:1px solid var(--line);border-bottom-width:2px;border-radius:6px;padding:1px 8px;font:700 12px ui-monospace,monospace;text-align:center}
.road{border-left:2px solid var(--a);padding-left:14px;color:var(--mut)}
footer{text-align:center;color:var(--mut);font-size:12px;margin-top:26px}
</style>
</head>
<body>
<canvas id="bg"></canvas>
<div class="wrap"><div class="readme">
<div class="bar">📖 README</div>
<div class="body">

<h1>🎮 <span>MULTIBOX – ARENA DE BOLITAS</span> [RELEASE]</h1>

<div class="shot"><div class="menu">
<div class="logo">MULTIBOX</div><div class="sub">ARENA DE BOLITAS</div>
<div class="inp">Nickname</div>
<div class="row"><div><i>+</i>Tu skin</div><div><i>+</i>Skin Multibox</div></div>
<div class="play" id="play">Jugar</div>
</div></div>

<div class="badges">
<span class="bd"><b>VERSIÓN</b><em style="background:#6d28d9">1.0.0</em></span>
<span class="bd"><b>TECNOLOGÍA</b><em style="background:#e34c26">HTML</em><em style="background:#2965f1">CSS</em><em style="background:#d4a017">JS</em></span>
<span class="bd"><b>HOSTING</b><em style="background:#16a34a">GITHUB PAGES</em></span>
<span class="bd"><b>PLATAFORMA</b><em style="background:#0891b2">PC + MÓVIL</em></span>
<span class="bd"><b>CREADOR</b><em style="background:#7c3aed">DNEIL21</em></span>
</div>

<p><strong>Multibox</strong> es un juego web inspirado en Sigmally, con funciones personalizadas para mejorar la experiencia de juego y entrenamiento. Controla células, desplázate por el mapa y ajusta cada detalle de la partida.</p>

<a class="cta" href="https://dneil21.github.io/Multibox/" target="_blank" rel="noopener">🚀 ENTRAR AL JUEGO</a>

<h2>⚙️ Características</h2>
<div class="grid">
<div class="f"><span>🧬</span><p><b>Movimiento y división</b><br>Splits dobles, triples y cuádruples.</p></div>
<div class="f"><span>⌨️</span><p><b>Controles personalizables</b><br>Asigna tus propias teclas.</p></div>
<div class="f"><span>🛠️</span><p><b>Configuración de partida</b><br>Panel Multibox a tu medida.</p></div>
<div class="f"><span>🌐</span><p><b>Interfaz web</b><br>Sin instalar nada.</p></div>
<div class="f"><span>📱</span><p><b>PC y móvil</b><br>Compatible con ambos.</p></div>
<div class="f"><span>🎨</span><p><b>Skins</b><br>Sube tu imagen y tu skin Multibox.</p></div>
</div>

<h2>🕹️ Controles</h2>
<div class="tabs"><button class="on" data-t="pc">💻 PC</button><button data-t="mov">📱 Móvil</button></div>
<div class="keys" id="keys"></div>

<h2>💻 Tecnología</h2>
<p>HTML · CSS · JavaScript · GitHub Pages</p>

<h2>🚀 Objetivo del proyecto</h2>
<p class="road">Seguir mejorando Multibox: optimizar su jugabilidad, rendimiento y funcionalidades, con la posibilidad de incorporar un <strong>servidor multijugador online</strong> en el futuro.</p>

<footer>Proyecto: Multibox · hecho con 💜</footer>
</div></div></div>

<script>
// Fondo de bolitas flotantes
const cv=document.getElementById('bg'),c=cv.getContext('2d');let W,H;
const cols=['#a78bfa','#22d3ee','#f0abfc','#4ade80','#fbbf24','#60a5fa'];
const dots=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:2+Math.random()*7,s:.0001+Math.random()*.0003,k:cols[Math.floor(Math.random()*cols.length)],p:Math.random()*6}));
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
(function f(t){c.clearRect(0,0,W,H);
for(const d of dots){d.y-=d.s*16;if(d.y<-.05)d.y=1.05;
c.globalAlpha=.35+.25*Math.sin(t/900+d.p);c.fillStyle=d.k;c.beginPath();c.arc(d.x*W+Math.sin(t/2000+d.p)*14,d.y*H,d.r,0,6.3);c.fill()}
requestAnimationFrame(f)})(0);

// Pestañas de controles
const data={
pc:[['Mouse','Mover'],['Espacio','Split'],['W','Lanzar masa'],['Rueda / + / −','Zoom'],['Esc','Menú'],['x2 / x3 / x4','Splits (teclas en ⚙ Multibox)']],
mov:[['Joystick','Mover'],['Botones','Split y masa'],['Pellizcar','Zoom'],['⚙ Multibox','Ajustes de partida']]};
const box=document.getElementById('keys');
function show(k){box.innerHTML=data[k].map(([a,b])=>`<kbd>${a}</kbd><span>${b}</span>`).join('')}
show('pc');
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');show(b.dataset.t)});
document.getElementById('play').onclick=()=>window.open('https://dneil21.github.io/Multibox/','_blank','noopener');
</script>
</body>
</html>
