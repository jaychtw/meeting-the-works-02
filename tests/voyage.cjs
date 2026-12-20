const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
const joined=read('Meeting-the-Works-II-Complete.html');
const scripts=str=>Array.from(str.matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1]);
const parts=vm.runInNewContext(scripts(joined)[0],{window:{}});
assert.equal(parts[0],read('midnight/Meeting-the-Works-II.html'));
assert.equal(parts[1],read('The-Unwritten-Sea.html'));
assert.equal(scripts(joined).length,2);
const sea=scripts(parts[1]);
const maps=vm.runInNewContext(sea[0],{window:{}});
for(let j=0;j<4;j++) assert.deepEqual(Buffer.from(maps[j].split(',')[1],'base64'),fs.readFileSync('sea/art/'+j+'.webp'));
assert(parts[1].includes(read('sea/sea.css')));
assert.deepEqual(sea.slice(1),['folio','water','vessel','spells','score','play'].map(f=>read('sea/src/'+f+'.js')));
for(let html of [joined,...parts])assert(!/<(?:link|img|script) [^>]*(?:src|href)="https?:/i.test(html));
const src=vm.createContext({console,assert});
vm.runInContext(sea[1]+`
 const endings={A:'night white light flight',B:'sea me be key',C:'sound drowned round around',D:'mast past blast last',E:'thread head said',F:'new blue you',G:'wake shake make'};
 let distinct=new Set();
 for(let n=0;n<16384;n++){
  const path=Array.from({length:14},(_,i)=>(n>>i)&1);
  const p=poem(path,0),cn=poem(path,1);
  assert.equal(new Set(p).size,14);assert.equal(new Set(cn).size,14);
  p.forEach((line,i)=>{
   const last=line.replace(/[^A-Za-z ]/g,'').split(' ').pop();
   assert(endings[scheme[i]].split(' ').includes(last),line);
   assert(cn[i].length>=6)
  });
  distinct.add(p.join('|'))
 }
 assert.equal(distinct.size,16384);
 console.log('Verified bundle contents, 16,384 unique sonnets, rhyme families and translations');
`,src);
const nil=()=>{};
function site(w,h,db={},gl=false){
 let cb,ms=0,inFrame=0,soundCount=0,download='',exports=0;
 const fakeContext=new Proxy({globalAlpha:1,save(){inFrame++},restore(){assert(--inFrame>=0)},
 createLinearGradient(){return {addColorStop:nil}},createRadialGradient(){return {addColorStop:nil}},
 fillText(s,...rest){assert.ok(s);assert(rest.every(Number.isFinite))},
 drawImage(o,...xs){assert(o);assert(xs.every(Number.isFinite))},
 moveTo(x,y){assert(Number.isFinite(x+y))},lineTo(x,y){assert(Number.isFinite(x+y))}
 },{get:(t,k)=>t[k]??nil});
 const gpu=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true,createTexture:()=>({}),getUniformLocation:()=>1},{get:(t,k)=>t[k]??nil});
 const element=id=>{
  let l={};
  return {id,style:{},dataset:{},classList:{add:nil,remove:nil,contains:()=>false},children:[],clientWidth:w,clientHeight:h,
    setAttribute(k,v){this[k]=v},addEventListener(k,f){(l[k]??=[]).push(f)},dispatch(k,props){for(const fun of l[k]||[])fun({target:this,preventDefault:nil,isPrimary:true,button:0,pointerId:1,...props})},
    click(){if(this.download)download=this.download;this.onclick?.()},focus:nil,append(...v){this.children.push(...v)},replaceChildren(){this.children=[]},close(){this.open=false},showModal(){this.open=true},querySelector(){return this},
    getContext(id){return id==='webgl'?(gl?gpu:null):fakeContext},cloneNode(){return this},replaceWith:nil,setPointerCapture:nil,remove:nil,
    toDataURL(){assert.equal(this.width,1440);assert.equal(this.height,2190);exports++;return 'data:image/png;base64,AA=='}
   }
 };
 const names=[...parts[1].matchAll(/id="([^"]+)"/g)].map(m=>m[1]),nodes=Object.fromEntries(names.map(id=>[id,element(id)]));
 const document=element('document');Object.assign(document,{body:element('body'),documentElement:element('html'),createElement:element,getElementById(id){assert(nodes[id],id);return nodes[id]}});
 const parameter=()=>({setValueAtTime:nil,exponentialRampToValueAtTime:nil,linearRampToValueAtTime:nil,setTargetAtTime:nil});
 const note=()=>({connect:nil,start(){soundCount++},stop:nil,frequency:parameter(),gain:parameter(),delayTime:parameter()});
 class AudioContext{get currentTime(){return ms/1000}sampleRate=200;createGain=note;createBiquadFilter=note;createDelay=note;createOscillator=note;createBufferSource=note;createBuffer(){return {getChannelData:()=>new Float32Array(600)}}}
 const page=vm.createContext({document,console:{error:e=>{throw e}},AudioContext,
  localStorage:{getItem:k=>db[k],setItem:(k,s)=>db[k]=s},devicePixelRatio:1,addEventListener:nil,matchMedia:()=>({matches:false}),
  Image:class {width=2060;async decode(){assert(this.src.startsWith('data:image/webp;'))}},
  requestAnimationFrame:f=>cb=f});
 const run=js=>vm.runInContext(js,page);
 run('window=globalThis');sea.forEach(run);
 const state=run('v');
 const advance=(secs,hz=15)=>{for(let j=0;j<Math.ceil(secs*hz);j++){cb(ms+=1000/hz);assert.equal(inFrame,0)}};
 const key=k=>document.dispatch('keydown',{key:k});
 const touch=end=>{
  const d=nodes.deck;
  d.dispatch('pointerdown',{clientX:w/2});d.dispatch('pointermove',{clientX:w*end});d.dispatch('pointerup',{clientX:w*end})
 };
 return async (kind,choice)=>{
  await new Promise(r=>setImmediate(r));assert(run('started'));advance(.15);
  if(kind==='fresh'){
   assert.equal(state.mode,'port');nodes.begin.click();advance(6);
   touch(.25);advance(1.8);assert.equal(state.n,1);assert.equal(state.path[0],0);
   key('p');let t=state.tick;advance(1.6);assert.equal(state.tick,t);key('p');
   key('u');assert.equal(state.n,0);nodes.east.click();advance(1.4);assert.equal(state.path[0],1);
   key('f');assert(nodes.folio.open);nodes.lang.click();nodes.continue.click();key(' ');advance(.5);
   assert.equal(state.n,1);assert.equal(state.mode,'sail');
  }else if(kind==='full'){
   assert.equal(state.n,1);assert.equal(run('z'),1);
   key('Enter');
   for(let i=1;i<14;i++){
    const side=choice;
    if(state.mode==='gate'){advance(7.4);assert.equal(state.mode,'sail')}
    if(i%3===0)touch(side?.76:.24);else if(i%3===1)key(side?'ArrowRight':'ArrowLeft');else nodes[side?'east':'west'].click();
    advance(1.7);assert.equal(state.n,i+1);assert.equal(state.path[i],side);
    assert.equal(state.mode,'ink');assert(nodes.lineText.textContent.length>5);
    advance(5.6)
   }
   assert.equal(state.mode,'end');assert(nodes.folio.open);assert.equal(nodes.script.children.length,14);
   nodes.print.click();assert.equal(exports,1);assert(download.endsWith('-zh.png'));
   nodes.amend.click();assert.equal(state.mode,'sail');assert.equal(state.n,13);
   key('ArrowRight');advance(7.6);assert(nodes.folio.open);nodes.again.click();assert.equal(state.n,0);
   assert(soundCount>60);
  }
  console.log(w,h,gl?'WebGL mock':'canvas mock',kind,'passed')
 }
}
(async()=>{
 for(const [w,h,webgl,side] of [[1280,768,true,0],[390,844,false,1]]){
  const db={};await site(w,h,db,webgl)('fresh');await site(w,h,db,webgl)('full',side)
 }
})()
