from pathlib import Path
import json, shutil
from content import pages
root=Path('patch42/integration-0.8.0.2r')
art=root/'player-guide-art'
fp=Path('/usr/share/fonts/truetype/artifacts')
for font,file in [('cormorant-garamond','CormorantGaramond_700Bold.ttf'),('lora','Lora_400Regular.ttf')]:
 shutil.copy(fp/font/file,art/file)
 shutil.copy(fp/font/'OFL.txt',art/f'{font}-OFL.txt')
data=json.dumps(pages,ensure_ascii=False).replace('</','<\\/')
html='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#1d1522"><title>Echoes of the Deep — Player handbook</title>
<style>
@font-face{font-family:Head;src:url(player-guide-art/CormorantGaramond_700Bold.ttf)}@font-face{font-family:Book;src:url(player-guide-art/Lora_400Regular.ttf)}*{box-sizing:border-box}
:root{color-scheme:dark;--gold:#d7af68;--paper:#ebd8ae;--dark:#201821;--ink:#f5e4bf}
html,body{height:100%;margin:0;background:#120e15;color:var(--ink);font-family:Book,Georgia,serif}
body{background:linear-gradient(90deg,#201522e8,#1b1421cf),url(player-guide-art/guild-splash.jpg) center/cover fixed;display:flex;flex-direction:column;padding:max(7px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(7px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}
button{color:var(--ink);background:linear-gradient(#4d3827,#241b22 52%,#392a21);border:1px solid #d1a55d;border-radius:5px;box-shadow:inset 0 0 0 2px #735331,0 2px 7px #09070c;font:700 clamp(14px,2.1vw,20px) Head,Georgia,serif;padding:7px 14px;cursor:pointer;min-height:35px;touch-action:manipulation}
button:hover,button:focus-visible{background:#6a4930;outline:2px solid #f4d795;outline-offset:2px}button:disabled{opacity:.35;cursor:default}
header,footer{display:flex;gap:8px;align-items:center;justify-content:space-between;flex:none}header{border-bottom:1px solid #8b683b;padding:0 0 6px}footer{border-top:1px solid #8b683b;padding-top:6px}.wordmark{font:700 clamp(16px,3vw,27px) Head;color:#f5d99d;line-height:1}.wordmark small{display:block;color:#cda873;font:9px Book;letter-spacing:.14em;text-transform:uppercase;margin-top:4px}
main{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#987443 #201821;max-width:1250px;width:100%;margin:7px auto;padding:clamp(10px,2vw,24px);border:1px solid #b88f4f;box-shadow:inset 0 0 0 3px #352a27,inset 0 0 0 4px #77603c;background:radial-gradient(ellipse at top,#39272cc9,#17131be8);position:relative}
main h1{font:700 clamp(27px,5vw,52px)/.95 Head,Georgia,serif;margin:0 0 6px;color:#ffe9b7}
.sub{color:#d9ac6b;text-transform:uppercase;letter-spacing:.12em;font-size:clamp(10px,1.35vw,13px);margin-bottom:5px}
.intro{margin:6px 0 12px;font-size:clamp(12px,1.6vw,16px);color:#ebdcbf;line-height:1.38}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 17px}
article{padding:8px 12px;border-top:1px solid #9c7c4e;background:linear-gradient(115deg,#57403250,#19151b55);min-width:0}
article h2{font:700 clamp(19px,2.6vw,28px)/1 Head,Georgia,serif;color:#f5d795;margin:0 0 5px}
article p{font-size:clamp(12px,1.5vw,15px);line-height:1.4;margin:0}
.note{border:1px solid #a9854c;background:#3f2d25;padding:8px 12px;margin:12px 0 0;font-size:clamp(12px,1.5vw,15px);line-height:1.35;color:#f2dfb4}
.toc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.toc button{display:flex;align-items:center;justify-content:space-between;gap:6px;text-align:left;line-height:1.05;padding:7px 9px}.toc span{font:11px Book;color:#dfbc7a}
.hero{display:grid;grid-template-columns:minmax(75px,27%) 1fr;gap:12px;align-items:start;border:1px solid #8f6b3f}.hero img,.enemy img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block;border:1px solid #b58c4f}.hero .role{color:#e1af67;font-size:13px;margin-bottom:5px}.hero .ability{margin-top:6px;color:#e6ca92;font-style:italic}
.bestiary{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.enemy{display:grid;grid-template-columns:minmax(48px,35%) 1fr;gap:8px;padding:6px}.enemy h2{font-size:clamp(17px,2.2vw,25px)}.enemy p{font-size:clamp(11px,1.3vw,14px)}.guild{display:grid;grid-template-columns:30% 1fr;gap:12px}.guild>img{width:100%;height:100%;max-height:300px;object-fit:cover;border:1px solid var(--gold)}.guild .cards{display:flex;flex-direction:column;gap:4px}
.cover{min-height:100%;display:flex;align-items:end;background:linear-gradient(transparent,#19111ce5),url(player-guide-art/guild-splash.jpg) center/cover;margin:-8px;padding:20px;justify-content:center;text-align:center}
.counter{font-size:12px;color:#d2b67e;white-space:nowrap} .navgroup{display:flex;gap:6px}
@media(max-width:630px) and (orientation:portrait){.cards,.toc,.bestiary{grid-template-columns:1fr 1fr}.hero{grid-template-columns:1fr}.hero img{aspect-ratio:4/3}.guild{grid-template-columns:1fr}.guild>img{max-height:130px}.wordmark small{display:none}header button{padding:6px 8px}.wordmark{font-size:17px}}
@media(max-height:430px) and (orientation:landscape){body{padding-top:4px;padding-bottom:4px}main{padding:10px 13px;margin:4px auto}header,footer{padding:3px 0}button{padding:4px 10px;min-height:30px}main h1{font-size:28px}.intro{margin:3px 0 6px;font-size:12px}article{padding:5px 8px}article h2{font-size:19px}article p{font-size:12px}.cards{gap:6px 12px}.note{margin-top:6px;padding:5px 8px;font-size:12px}.toc button{min-height:28px;font-size:16px}.hero img{max-height:165px}.enemy img{max-height:87px}.enemy p{font-size:11px}.enemy h2{font-size:17px}}
</style></head><body><header><div class="wordmark">Echoes of the Deep<small>The Hollow Crown · Player handbook</small></div><div class="navgroup"><button id="contents">Contents</button><button id="menu">Main menu</button></div></header><main id="page" tabindex="-1" aria-live="polite"></main><footer><button id="prev">‹ Previous</button><span class="counter" id="counter"></span><button id="next">Next ›</button></footer>
<script type="application/json" id="guide-data">__DATA__</script>
<script>
'use strict';const pages=JSON.parse(document.getElementById('guide-data').textContent),main=document.getElementById('page');let current=1;
const $=id=>document.getElementById(id);const node=(tag,cls,text,parent)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n};
function section(parent,h,b){const a=node('article','',undefined,parent);node('h2','',h,a);node('p','',b,a)}
function picture(parent,name,alt){const im=node('img','',undefined,parent);im.src='player-guide-art/'+name;im.alt=alt;return im}
function go(index){current=Math.max(0,Math.min(index,pages.length-1));const p=pages[current];main.replaceChildren();
if(p.id==='cover'||p.id==='back'){const a=node('div','cover',undefined,main),d=node('div','',undefined,a);node('div','sub',p.kicker||p.sub,d);node('h1','',p.title,d);node('p','intro',p.intro,d);}
else{node('div','sub',p.sub,main);node('h1','',p.title,main);node('p','intro',p.intro,main);
if(p.id==='contents'){const d=node('div','toc',undefined,main);pages.slice(2,-1).forEach((q,i)=>{const b=node('button','',q.title,d);node('span','',String(i+3).padStart(2,'0'),b);b.onclick=()=>go(i+2)})}
else if(p.heroes){const d=node('div','cards',undefined,main);for(const [im,name,role,desc,ability] of p.heroes){const a=node('article','hero',undefined,d);picture(a,im,name);const t=node('div','',undefined,a);node('h2','',name,t);node('p','role',role,t);node('p','',desc,t);node('p','ability',ability,t)}}
else if(p.enemy){const d=node('div','cards bestiary',undefined,main);p.enemy.forEach(([name,desc],i)=>{const a=node('article','enemy',undefined,d);picture(a,'enemy'+(i+(p.id==='enemies2'?6:0))+'.jpg',name+' — concept illustration');const t=node('div','',undefined,a);node('h2','',name,t);node('p','',desc,t)})}
else{let target=main;if(p.art){target=node('div','guild',undefined,main);picture(target,p.art,'Raven’s Hollow guild hall')}const d=node('div','cards',undefined,target);for(const [h,b] of p.sections)section(d,h,b)}
if(p.note)node('p','note','◆ '+p.note,main)}
$('counter').textContent=(current+1)+' / '+pages.length;$('prev').disabled=current===0;$('next').disabled=current===pages.length-1;main.scrollTop=0;main.focus({preventScroll:true});}
$('contents').onclick=()=>go(1);$('prev').onclick=()=>go(current-1);$('next').onclick=()=>go(current+1);
function closeGuide(){if(window.parent!==window){window.parent.postMessage({type:'echoes:guide-menu'},location.origin==='null'?'*':location.origin)}else location.href='index.html?v=63.42'}
$('menu').onclick=closeGuide;document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeGuide()}else if(e.key==='ArrowRight'&&e.target.tagName!=='BUTTON'){e.preventDefault();go(current+1)}else if(e.key==='ArrowLeft'&&e.target.tagName!=='BUTTON'){e.preventDefault();go(current-1)}});
go(1);
</script></body></html>'''
(root/'player-guide.html').write_text(html.replace('__DATA__',data),encoding='utf8')
