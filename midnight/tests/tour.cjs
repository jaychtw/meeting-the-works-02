// Run the packed release through the gesture/controller paths without a browser.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),file=read('Meeting-the-Works-II.html');
const scripts=[...file.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(a=>a[1]);
assert(!/<script src|stylesheet|https?:\/\/(?!www.w3.org)/.test(file));
assert(file.includes(read('style.css')));
const sources=[...read('index.html').matchAll(/<script src="(.*?)"/g)].map(v=>read(v[1]));
assert.deepEqual(scripts.slice(1),sources);
const ids=[...file.matchAll(/id="([a-zA-Z]+)"/g)].map(m=>m[1]);
function sandbox(w,h,rate,zh){
 let cb,ms=0,stored={},log=[],depth=0,views=0,sounds=0;
 const noop=()=>{};
 const ctx=new Proxy({globalAlpha:1,save(){depth++},restore(){assert(--depth>=0)},
  getImageData(){return {data:new Uint8ClampedArray(0)}},
  createLinearGradient(){return {addColorStop:noop}},createRadialGradient(){return {addColorStop:noop}},
  drawImage(img,...args){assert(img);assert(args.every(Number.isFinite));views++},
  fillText(s,...args){assert(s);assert(args.every(Number.isFinite))}}, {get:(t,k)=>t[k]??noop});
 function element(id){
  const handlers={};
  return {id,style:{},textContent:'',classList:{contains:()=>false,add:noop,remove:noop},
   addEventListener(k,f){(handlers[k]??=[]).push(f)},click(){this.onclick?.()},
   event(k,obj){for(const f of handlers[k]||[])f({target:this,preventDefault:noop,...obj})},
   children:[],append(el){this.children.push(el)},replaceChildren(){this.children=[]},
   setAttribute(n,v){this[n]=v},setPointerCapture:noop,querySelector(){return this},
   getContext(){return ctx},showModal(){this.open=true},close(){this.open=false;this.event('close')},
   clientWidth:w,clientHeight:h,firstElementChild:{style:{}}}
 }
 const els=Object.fromEntries(ids.map(i=>[i,element(i)])),doc=element('document');
 Object.assign(doc,{documentElement:element('html'),body:element('body'),getElementById(i){assert(els[i],i);return els[i]},createElement:element});
 const param=()=>({setValueAtTime:noop,exponentialRampToValueAtTime:noop,linearRampToValueAtTime:noop,setTargetAtTime:noop});
 const node=()=>({connect:noop,start(){sounds++},stop:noop,frequency:param(),gain:param(),delayTime:param()});
 class AudioContext{get currentTime(){return ms/1000}sampleRate=400;createGain=node;createDelay=node;createOscillator=node;createBufferSource=node;createBiquadFilter=node;createBuffer(){return {getChannelData:()=>new Float32Array(400)}}}
 const page=vm.createContext({document:doc,Image:class{async decode(){assert(this.src.startsWith('data:image/webp;base64,'))}},
  matchMedia:()=>({matches:false}),console:{error:e=>{throw e}},requestAnimationFrame:f=>cb=f,
  AudioContext,addEventListener:noop,localStorage:{getItem:()=>null,setItem:(k,s)=>stored=JSON.parse(s)}});
 const run=s=>vm.runInContext(s,page);run('window=globalThis');
 scripts.forEach(run);
 for(const [key,url] of Object.entries(page.artFiles))assert.deepEqual(Buffer.from(url.split(',')[1],'base64'),fs.readFileSync('art/'+key+'.webp'));
 const state=run('clock');
 function advance(secs){for(let j=0;j<Math.ceil(secs*rate);j++){cb(ms+=1000/rate);if(!els.words.hidden&&els.words.textContent)log.push(els.words.textContent);assert.equal(depth,0)}}
 const key=k=>doc.event('keydown',{key:k});
 function tap(x,y,offset=0){
  let data={isPrimary:true,button:0,pointerId:1,clientX:x,clientY:y};
  els.view.event('pointerdown',data);data.clientY-=offset;
  els.view.event('pointermove',data);els.view.event('pointerup',data)
 }
 return async()=>{
  await new Promise(r=>setImmediate(r));assert(run('loaded'));advance(.16);
  if(zh)els.language.click();
  assert.equal(run('lang'),+zh);
  assert.equal(state.mode,'aisle');assert(els.epilogue.hidden);
  for(let i=0;i<5;i++){
   let p=run('plays['+i+']');assert.equal(state.index,i);
   assert.equal(state.open,0);assert.equal(state.mode,'aisle');
   if(i===0){
    let s=run('position(0)');tap(s.x,s.y+s.w*.26)
   }else if(i===1)tap(w/2,h*.7,100);
   else if(i===2)els.watch.click();else key(' ');
   advance(3.5);assert.equal(state.mode,'show');
   if(i===0){
    advance(2);tap(w/2,h/2);const t=state.time;advance(.8);assert.equal(state.time,t);
    key('p');advance(.6);assert(state.time>t);els.again.click();assert.equal(state.time,0);
    key('g');advance(.6);assert.equal(state.time,0);assert.equal(els.list.children.length,6);key('g')
   }
   advance(p.duration+6);
   for(const line of p.lines)assert(log.includes(line[zh?4:3]),line[3]);
   assert(state.seen&(1<<i));assert.equal(state.index,i+1);
  }
  key('Enter');advance(3.1);assert.equal(state.mode,'glass');assert.equal(els.writer.textContent,'');
  if(zh)advance(7.3);else tap(w/2,h*.4);
  advance(.1);assert.equal(state.mode,'portrait');assert.equal(state.seen,63);
  assert.equal(els.writer.textContent,zh?'威廉・莎士比亞':'William Shakespeare');assert.equal(stored.seen,63);
  els.credits.click();assert(els.closing.textContent.includes(zh?'存在':'To be'));els.beginAgain.click();advance(7);assert.equal(state.index,0);
  key('ArrowRight');advance(2);assert.equal(state.index,1);key('ArrowLeft');advance(2);assert.equal(state.index,0);
  els.programme.click();els.calm.checked=true;els.calm.onchange();els.list.children[5].click();advance(1.2);assert.equal(state.index,5);
  key(' ');advance(1);els.reflect.click();assert.equal(state.mode,'portrait');
  assert(views>500);assert(sounds>10);console.log(w,h,rate,zh?'zh-Hant':'en','all scenes, controls, mirror and programme passed')
 }
}
(async()=>{
 for(const args of [[1280,720,15,false],[390,844,30,true],[844,390,60,false],[1440,900,120,true]])await sandbox(...args)();
})()
