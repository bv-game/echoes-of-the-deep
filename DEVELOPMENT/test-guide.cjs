const fs=require('fs'),vm=require('vm'),assert=require('assert');let raw=fs.readFileSync(require('path').resolve(__dirname,'../integration-0.8.0.2r/player-guide.html'),'utf8');
class E { constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.textContent='';this.className='';this.disabled=false;this.style={}} append(n){this.children.push(n)} replaceChildren(){this.children=[]} focus(){} }
const refs={};for (let id of ['guide-data','page','contents','menu','prev','next','counter'])refs[id]=new E();
refs['guide-data'].textContent=raw.match(/<script type="application\/json" id="guide-data">([\s\S]*?)<\/script>/)[1];
let msg;let context={document:{getElementById:i=>refs[i],createElement:t=>new E(t),addEventListener:()=>{}},window:{parent:{postMessage:m=>{msg=m}}},location:{origin:'https://example.com'}};
vm.runInNewContext(raw.match(/<script>([\s\S]*?)<\/script>/)[1],context);
assert.equal(refs.counter.textContent,'2 / 28');
let all=(e,p)=>[...(p(e)?[e]:[]),...e.children.flatMap(x=>all(x,p))];
let buttons=all(refs.page,x=>x.tagName==='BUTTON');assert.equal(buttons.length,25);
for(let i=0;i<buttons.length;i++){refs.contents.onclick();all(refs.page,x=>x.tagName==='BUTTON')[i].onclick();assert.equal(refs.counter.textContent,(i+3)+' / 28');assert(all(refs.page,x=>x.tagName==='H1').length===1)}
refs.contents.onclick();all(refs.page,x=>x.tagName==='BUTTON').find(x=>x.textContent==='Creatures of the dark').onclick();assert.equal(all(refs.page,x=>x.tagName==='IMG').length,6);refs.next.onclick();assert.equal(all(refs.page,x=>x.tagName==='IMG').length,6);refs.menu.onclick();assert.equal(msg.type,'echoes:guide-menu');console.log('PASS: all 25 contents links, page counters, six illustrations per bestiary, next and menu return.')
