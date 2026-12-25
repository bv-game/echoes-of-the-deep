const fs=require('fs'),vm=require('vm'),assert=require('assert');
const root=require('path').resolve(__dirname,'../integration-0.8.0.2r')+'/';
class E{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.style={};this.dataset={};this.hidden=false;this.attributes={};this.classList={add:()=>{},remove:()=>{}};this.events={};this.contentWindow={};this.textContent=''}
 append(...items){for(const x of items){x.parent=this;this.children.push(x)}}
 replaceChildren(){this.children=[]}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)}
 setAttribute(k,v){this.attributes[k]=v}
 addEventListener(k,f){this.events[k]=f}
 querySelector(){return null}
 focus(){}
}
const document={body:new E('body'),createElement:t=>new E(t),activeElement:null};
let handlers={},opens=0,closes=0;const context={document,console,localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},location:{origin:'https://bv-game.github.io'},addEventListener:(k,f)=>handlers[k]=f};context.EchoesTest={active:true,start(){throw Error('Legacy selector exposed')}};context.window=context;context.globalThis=context;
vm.runInNewContext(fs.readFileSync(root+'campaign-menu.js','utf8'),context);
let api=context.EchoesCampaignMenu;api.install({canOpen:()=>true,progress:()=>({quest:4,completed:3,heroes:[]}),settings:()=>({quality:'High'}),set:()=>{},onOpen:()=>opens++,onClose:()=>closes++});api.open();
function find(e,p){if(p(e))return e;for(let c of e.children){let x=find(c,p);if(x)return x}}
let get=t=>find(document.body,e=>e.textContent===t&&e.tagName==='BUTTON');
assert(!get('Quest selector · test'));assert(!get('Return to campaign'));get('Settings').onclick();get('Player guide').onclick();let iframe=find(document.body,e=>e.tagName==='IFRAME');assert(iframe);assert(iframe.src==='player-guide.html?v=63.44');assert.equal(opens,1);assert.equal(closes,0);
handlers.message({source:{},origin:context.location.origin,data:{type:'echoes:guide-menu'}});assert(find(document.body,e=>e.tagName==='IFRAME'));
handlers.message({source:iframe.contentWindow,origin:'https://wrong.example',data:{type:'echoes:guide-menu'}});assert(find(document.body,e=>e.tagName==='IFRAME'));
handlers.message({source:iframe.contentWindow,origin:context.location.origin,data:{type:'echoes:guide-menu'}});assert(!find(document.body,e=>e.tagName==='IFRAME'));assert(api.isOpen());assert.equal(closes,0);get('Continue').onclick();assert.equal(closes,1);assert(!api.isOpen());
console.log('PASS: Settings opens guide; hostile message ignored; main menu restores without unpausing; resume closes once.');
