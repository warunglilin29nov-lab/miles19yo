document.head.insertAdjacentHTML("beforeend","<link href=\"https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;1,9..144,300;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Caveat:wght@500;600&display=swap\" rel=\"stylesheet\"><style>:root{--bg:#0b0a14; --ink:#f6efe2; --muted:#a8a1b8; --gold:#f2c46d; --rose:#ff8fa3; --card:#15131f; --line:#2a2638;}*{box-sizing:border-box;margin:0;padding:0}html,body{background:var(--bg);color:var(--ink);font-family:\"Plus Jakarta Sans\",system-ui,sans-serif;min-height:100%}body{overflow-x:hidden}#sky{position:fixed;inset:0;z-index:0;pointer-events:none}#confetti{position:fixed;inset:0;z-index:50;pointer-events:none}.screen{position:relative;z-index:1;min-height:100vh;display:none;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center}.screen.on{display:flex}.eyebrow{letter-spacing:.3em;text-transform:uppercase;font-size:12px;color:var(--gold)}h1,h2,h3{font-family:\"Fraunces\",serif;font-weight:300}h1{font-size:clamp(40px,8vw,88px);line-height:1.02;margin:18px 0}h1 em{font-style:italic;color:var(--gold)}.sub{color:var(--muted);max-width:520px;line-height:1.7}.clock{display:flex;gap:clamp(10px,3vw,28px);margin:34px 0 10px}.unit{min-width:clamp(70px,18vw,130px)}.num{font-family:\"Fraunces\",serif;font-size:clamp(48px,12vw,110px);font-weight:300;font-variant-numeric:tabular-nums;line-height:1}.lab{font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:var(--muted);margin-top:8px}.sep{font-family:\"Fraunces\",serif;font-size:clamp(40px,10vw,90px);color:var(--line);line-height:1}.btn{margin-top:34px;background:var(--gold);color:#1a1205;border:0;border-radius:999px;padding:16px 34px;font:700 15px \"Plus Jakarta Sans\";cursor:pointer;box-shadow:0 0 0 0 rgba(242,196,109,.6);animation:pulse 2s infinite}.btn:hover{transform:translateY(-2px)}@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(242,196,109,.55)}70%{box-shadow:0 0 0 22px rgba(242,196,109,0)}100%{box-shadow:0 0 0 0 rgba(242,196,109,0)}}.cake{font-size:64px;animation:float 3s ease-in-out infinite}@keyframes float{50%{transform:translateY(-10px)}}#main{justify-content:flex-start;padding-top:90px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px;width:100%;max-width:1100px;margin-top:50px}.card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px 18px 24px;cursor:pointer;transition:.35s;opacity:0;transform:translateY(30px)}.card.show{opacity:1;transform:none}.card:hover{border-color:var(--gold);transform:translateY(-6px) rotate(-.6deg)}.avatar{width:110px;height:110px;border-radius:50%;margin:0 auto 16px;background:linear-gradient(135deg,var(--gold),var(--rose));display:grid;place-items:center;font:600 42px \"Fraunces\";color:#1a1205;overflow:hidden}.avatar img{width:100%;height:100%;object-fit:cover}.card h3{font-size:24px}.card p{color:var(--muted);font-size:13px;margin-top:6px}.card .open{display:inline-block;margin-top:14px;font-size:12px;color:var(--gold);letter-spacing:.15em;text-transform:uppercase}.mute{position:fixed;top:18px;right:18px;z-index:60;background:rgba(255,255,255,.06);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:9px 14px;cursor:pointer;font:500 13px \"Plus Jakarta Sans\";display:none}#story{position:fixed;inset:0;z-index:40;background:var(--bg);overflow-y:auto;display:none}#story.on{display:block}.story-in{max-width:720px;margin:0 auto;padding:80px 22px 120px}.back{position:fixed;top:18px;left:18px;z-index:45;background:rgba(255,255,255,.06);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:9px 16px;cursor:pointer;font:500 13px \"Plus Jakarta Sans\"}.hero{text-align:center;margin-bottom:60px}.hero .avatar{width:150px;height:150px;font-size:60px}.hero h2{font-size:clamp(40px,8vw,64px);margin-top:10px}.hero p{color:var(--muted);font-style:italic;font-family:\"Fraunces\";font-size:20px}.photos{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:30px 0}.photos img{width:min(200px,42vw);aspect-ratio:4/5;object-fit:cover;border-radius:14px;border:6px solid #fff;box-shadow:0 14px 40px rgba(0,0,0,.5)}.photos img:nth-child(odd){transform:rotate(-3deg)} .photos img:nth-child(even){transform:rotate(3deg)}.chap{position:relative;padding:0 0 46px 34px;border-left:1px solid var(--line);opacity:0;transform:translateY(24px);transition:.7s}.chap.show{opacity:1;transform:none}.chap::before{content:\"\";position:absolute;left:-6px;top:6px;width:11px;height:11px;border-radius:50%;background:var(--gold);box-shadow:0 0 14px var(--gold)}.chap .k{font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:var(--gold)}.chap h4{font-family:\"Fraunces\";font-weight:600;font-size:22px;margin:6px 0 10px}.chap p{color:#ddd5c6;line-height:1.8;font-size:16px}.finale{margin-top:30px;text-align:center;padding:44px 26px;border-radius:24px;background:linear-gradient(160deg,#241a2e,#1a1424);border:1px solid var(--line)}.finale .q{font-family:\"Fraunces\";font-style:italic;font-size:clamp(22px,4vw,30px);line-height:1.5}.finale .sig{margin-top:22px;color:var(--gold)}footer{margin-top:70px;color:var(--muted);font-size:13px}.env{position:relative;width:min(340px,80vw);aspect-ratio:3/2;margin:14px auto 34px;perspective:900px;cursor:pointer}.env .body{position:absolute;inset:0;background:#e9dcc3;border-radius:6px;box-shadow:0 30px 60px rgba(0,0,0,.55)}.env .body::before{content:\"\";position:absolute;inset:0;border-radius:6px;background:linear-gradient(to top right,transparent 49.5%,#dccdb0 50%) left/50% 100% no-repeat,linear-gradient(to top left,transparent 49.5%,#dccdb0 50%) right/50% 100% no-repeat}.env .flap{position:absolute;left:0;right:0;top:0;height:58%;transform-origin:top;transition:transform .9s ease;z-index:2}.env .flap::before{content:\"\";position:absolute;inset:0;background:#f1e6d0;clip-path:polygon(0 0,100% 0,50% 100%);filter:drop-shadow(0 4px 4px rgba(0,0,0,.15))}.env.open .flap{transform:rotateX(180deg);z-index:0}.seal{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#c23a4a,#7d1626);color:#f5d4a0;display:grid;place-items:center;font:600 24px \"Cormorant Garamond\",serif;z-index:3;box-shadow:0 4px 10px rgba(0,0,0,.4);transition:opacity .4s}.env.open .seal{opacity:0}#story{background:radial-gradient(ellipse at top,#1a1626,#0b0a14 70%)}.story-in{max-width:760px;padding:90px 16px 120px}.paper{position:relative;background:#f5eddc;color:#2b2118;border-radius:4px;padding:clamp(34px,7vw,80px) clamp(24px,7vw,76px);box-shadow:0 40px 90px rgba(0,0,0,.6),inset 0 0 120px rgba(160,120,60,.18);transform:translateY(40px);opacity:0;transition:transform 1.1s ease,opacity 1.1s ease}.paper.in{transform:none;opacity:1}.paper::before{content:\"\";position:absolute;inset:0;border-radius:4px;pointer-events:none;background:linear-gradient(90deg,transparent 0 46px,rgba(194,58,74,.18) 46px 47px,transparent 47px)}.paper .date{font:italic 16px \"Cormorant Garamond\",serif;color:#8a7558;text-align:right}.paper .dear{font:500 clamp(34px,6vw,46px) \"Caveat\",cursive;color:#5a2330;margin:26px 0 24px}.paper .pp{font:400 clamp(18px,2.4vw,20px)/1.85 \"Cormorant Garamond\",serif;margin:0 0 22px;opacity:0;transform:translateY(12px);transition:opacity .9s ease,transform .9s ease}.paper .pp.show{opacity:1;transform:none}.paper .pp i{display:block;font:italic 15px \"Cormorant Garamond\",serif;color:#9a7f5c;letter-spacing:.04em;margin-bottom:2px}.paper .wish{font:italic clamp(21px,3vw,25px)/1.7 \"Cormorant Garamond\",serif;color:#5a2330;border-top:1px solid rgba(90,35,48,.2);padding-top:26px;margin-top:34px}.paper .close{font:italic 19px \"Cormorant Garamond\",serif;margin-top:40px}.paper .sign{font:600 clamp(40px,7vw,54px) \"Caveat\",cursive;color:#2b2118;transform:rotate(-4deg);display:inline-block;margin-top:2px}.paper .photos img{border-color:#fffaf0}@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}</style>");
document.body.insertAdjacentHTML("afterbegin","<canvas id=\"sky\"></canvas><canvas id=\"confetti\"></canvas><button class=\"mute\" id=\"mute\">♪ Musik: nyala</button><section class=\"screen\" id=\"wait\"><div class=\"eyebrow\">Sebentar lagi</div><h1>Ada yang mau<br>aku <em>sampaikan</em></h1><div class=\"clock\"><div class=\"unit\"><div class=\"num\" id=\"h\">00</div><div class=\"lab\">Jam</div></div><div class=\"sep\">:</div><div class=\"unit\"><div class=\"num\" id=\"m\">00</div><div class=\"lab\">Menit</div></div><div class=\"sep\">:</div><div class=\"unit\"><div class=\"num\" id=\"s\">00</div><div class=\"lab\">Detik</div></div></div><p class=\"sub\">Halaman ini terbuka tepat jam 00:00.</p></section><section class=\"screen\" id=\"gate\"><h1>Hari ini aku<br><em>ulang tahun</em></h1><div class=\"env\" id=\"env\"><div class=\"body\"></div><div class=\"flap\"></div><div class=\"seal\">M</div></div><p class=\"sub\">Tapi kali ini, aku yang mau kasih sesuatu. Untuk lima orang yang bikin aku sampai di sini.</p><button class=\"btn\" id=\"openBtn\">Buka suratnya</button></section><section class=\"screen\" id=\"main\"><div class=\"eyebrow\" id=\"byline\">Dari aku, untuk kalian</div><h1>Terima <em>kasih</em></h1><p class=\"sub\">Aku nggak akan jadi aku yang sekarang tanpa kalian berlima. Pilih namamu, ada cerita kecil di dalamnya.</p><div class=\"grid\" id=\"grid\"></div><footer>Dibuat untuk ulang tahunku, 21 Desember 2026</footer></section><div id=\"story\"><button class=\"back\" id=\"back\">← Kembali</button><div class=\"story-in\" id=\"storyIn\"></div></div>");
const $ = id => document.getElementById(id);
const target = new Date(BIRTHDAY).getTime();
const preview = new URLSearchParams(location.search).has("preview");
const sky = $("sky"), sx = sky.getContext("2d");
let stars = [];
function sizeSky(){ sky.width = innerWidth*devicePixelRatio; sky.height = innerHeight*devicePixelRatio;
stars = Array.from({length:180},()=>({x:Math.random()*sky.width,y:Math.random()*sky.height,r:Math.random()*1.4*devicePixelRatio+.2,p:Math.random()*6}));}
function drawSky(t){ sx.clearRect(0,0,sky.width,sky.height);
for(const s of stars){ sx.globalAlpha=.35+.65*Math.abs(Math.sin(t/1400+s.p)); sx.fillStyle="#fff"; sx.beginPath(); sx.arc(s.x,s.y,s.r,0,7); sx.fill(); }
requestAnimationFrame(drawSky);}
addEventListener("resize",()=>{sizeSky();sizeConf();}); sizeSky(); requestAnimationFrame(drawSky);
function show(id){ document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id)); }
function tick(){
const left = target - Date.now();
if(left <= 0 || preview){ if(!$("gate").classList.contains("on") && !$("main").classList.contains("on")) show("gate"); return; }
const h=Math.floor(left/3.6e6), m=Math.floor(left%3.6e6/6e4), s=Math.floor(left%6e4/1e3);
$("h").textContent=String(h).padStart(2,"0"); $("m").textContent=String(m).padStart(2,"0"); $("s").textContent=String(s).padStart(2,"0");
show("wait"); setTimeout(tick, 250);
}
tick();
const cf = $("confetti"), cx = cf.getContext("2d"); let bits = [];
function sizeConf(){ cf.width=innerWidth*devicePixelRatio; cf.height=innerHeight*devicePixelRatio; }
sizeConf();
function burst(n=220){
const cols=["#f2c46d","#ff8fa3","#9be3ff","#c6a8ff","#ffffff"];
for(let i=0;i<n;i++) bits.push({x:cf.width/2,y:cf.height*.55,vx:(Math.random()-.5)*26*devicePixelRatio,vy:-(Math.random()*24+10)*devicePixelRatio,
w:(Math.random()*8+5)*devicePixelRatio,h:(Math.random()*5+3)*devicePixelRatio,a:Math.random()*6,va:(Math.random()-.5)*.3,c:cols[i%cols.length],life:0});
if(bits.length===n) requestAnimationFrame(stepConf);
}
function stepConf(){ cx.clearRect(0,0,cf.width,cf.height);
bits.forEach(b=>{ b.vy+=.55*devicePixelRatio; b.vx*=.985; b.x+=b.vx; b.y+=b.vy; b.a+=b.va; b.life++;
cx.save(); cx.translate(b.x,b.y); cx.rotate(b.a); cx.fillStyle=b.c; cx.fillRect(-b.w/2,-b.h/2,b.w,b.h*Math.abs(Math.cos(b.a*2))+1); cx.restore(); });
bits = bits.filter(b=>b.y < cf.height+40);
if(bits.length) requestAnimationFrame(stepConf); else cx.clearRect(0,0,cf.width,cf.height);
}
let ac, master, playing=false, loopTimer;
const notes = [ // [semitone from A4, beats]
[3,1],[7,1],[10,1],[15,2],[14,1],[10,1],[12,2],[7,2],
[8,1],[12,1],[15,1],[19,2],[17,1],[15,1],[14,3],[null,1],
[3,1],[7,1],[10,1],[15,2],[17,1],[19,1],[20,2],[15,2],
[17,1],[15,1],[14,1],[12,1],[10,1],[7,1],[8,1],[10,4],[null,1]
];
const chords=[[3,7,10],[8,12,15],[0,3,7],[10,14,17]];
function tone(freq,t,dur,vol,type){ const o=ac.createOscillator(),g=ac.createGain(); o.type=type; o.frequency.value=freq;
g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
o.connect(g).connect(master); o.start(t); o.stop(t+dur+.05); }
function playLoop(){
const beat=.34; let t=ac.currentTime+.1, total=0;
notes.forEach(([n,b])=>{ if(n!==null){ const f=440*Math.pow(2,n/12); tone(f,t,b*beat*1.6,.16,"triangle"); tone(f*2,t,b*beat,.03,"sine"); } t+=b*beat; total+=b; });
const bar=total*beat/chords.length*1; let ct=ac.currentTime+.1;
for(let r=0;r<1;r++) chords.forEach(ch=>{ ch.forEach(n=>tone(220*Math.pow(2,n/12),ct,bar*1.1,.035,"sine")); ct+=bar; });
loopTimer=setTimeout(()=>{ if(playing) playLoop(); }, total*beat*1000);
}
function startMusic(){ try{ ac=new (window.AudioContext||window.webkitAudioContext)(); master=ac.createGain(); master.gain.value=.8; master.connect(ac.destination);
playing=true; playLoop(); $("mute").style.display="block"; }catch(e){} }
$("mute").onclick=()=>{ if(!ac) return; if(playing){ playing=false; clearTimeout(loopTimer); master.gain.value=0; $("mute").textContent="♪ Musik: mati"; }
else { playing=true; master.gain.value=.8; playLoop(); $("mute").textContent="♪ Musik: nyala"; } };
const SOLO = typeof SOLO_MODE!=="undefined" && SOLO_MODE;
if(SOLO && PEOPLE[0].lang==="en"){
document.documentElement.lang="en";
document.querySelector("#wait .eyebrow").textContent="Almost time";
document.querySelector("#wait h1").innerHTML="There's something<br>I want to <em>tell you</em>";
document.querySelector("#wait .sub").textContent="This page opens at exactly 00:00.";
document.querySelectorAll(".lab").forEach((l,i)=>l.textContent=["Hours","Minutes","Seconds"][i]);
document.querySelector("#gate h1").innerHTML="Today is<br>my <em>birthday</em>";
document.querySelector("#gate .sub").textContent="But this time, I'm the one giving something. To you.";
$("openBtn").textContent="Open your letter";
}
if(SOLO && PEOPLE[0].lang!=="en"){
document.querySelector("#gate .sub").textContent="Tapi kali ini, aku yang mau kasih sesuatu. Untuk kamu.";
}
if(!SOLO && !PEOPLE.length){
document.querySelector("#main .sub").textContent="Untuk kalian yang bikin aku sampai di sini. Masing-masing dapat link khusus, buka link itu ya.";
}
function openGift(){ if($("env").classList.contains("open")) return;
startMusic(); $("env").classList.add("open");
setTimeout(()=>{ burst(); if(SOLO){ show("main"); $("back").style.display="none"; openStory(0); } else { show("main"); buildGrid(); } }, 1000); }
$("openBtn").onclick=openGift; $("env").onclick=openGift;
function initials(n){ return (n||"?").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase(); }
function avatar(p){ return p.foto && p.foto[0] ? `<div class="avatar"><img src="${p.foto[0]}" alt=""></div>` : `<div class="avatar">${initials(p.panggilan||p.nama)}</div>`; }
function esc(s){ return String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
$("byline").textContent = "Dari " + MY_NAME + ", untuk kalian";
function buildGrid(){
const g=$("grid"); g.innerHTML="";
PEOPLE.forEach((p,i)=>{ const c=document.createElement("div"); c.className="card";
c.innerHTML=`${avatar(p)}<h3>${esc(p.panggilan||p.nama)}</h3><p>${esc(p.panggilan!==p.nama?p.nama:"")}</p><span class="open">${p.lang==="en"?"Open your story →":"Buka ceritanya →"}</span>`;
c.onclick=()=>openStory(i); g.appendChild(c); setTimeout(()=>c.classList.add("show"),250+i*160); });
}
const CHAPTERS=[
["ketemu","Bab 1","Awal cerita kita"],
["kesan","Bab 2","Kesan pertama"],
["dekat","Bab 3","Waktu kita jadi dekat"],
["lucu","Bab 4","Yang masih bikin ketawa"],
["berat","Bab 5","Waktu aku lagi jatuh"],
["kagum","Bab 6","Yang aku kagumi darimu"],
["khas","Bab 7","Kamu banget"],
["makasih","Bab 8","Makasih, untuk ini"]
];
let io;
function openStory(i){
const p=PEOPLE[i], en=p.lang==="en";
const L=en?{dear:"Dear "+(p.panggilan||p.nama)+",",date:"Jakarta, 21 December 2026",close:"With all my love,",back:"← Back"}
:{dear:"Untuk "+(p.panggilan||p.nama)+",",date:"Jakarta, 21 Desember 2026",close:"Dengan sepenuh hati,",back:"← Kembali"};
$("back").textContent=L.back;
const photos=(p.foto||[]).map(f=>`<img src="${f}" alt="">`).join("");
const paras=(p.bab||[]).map(([t,x])=>`<p class="pp"><i>${esc(t)}</i>${esc(x)}</p>`).join("");
$("storyIn").innerHTML=`<div class="paper" id="paper">
<div class="date">${L.date}</div>
<div class="dear">${esc(L.dear)}</div>
${photos?`<div class="photos">${photos}</div>`:""}
${paras}
<p class="pp wish">${esc(p.harapan||"")}</p>
<div class="close pp">${L.close}<br><span class="sign">${esc(MY_NAME)}</span></div>
</div>`;
$("story").classList.add("on"); $("story").scrollTop=0;
requestAnimationFrame(()=>requestAnimationFrame(()=>$("paper").classList.add("in")));
io && io.disconnect();
io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) e.target.classList.add("show"); }),{root:$("story"),threshold:.2});
document.querySelectorAll(".pp").forEach(c=>io.observe(c));
}
$("back").onclick=()=>$("story").classList.remove("on");
