'use strict';
const el=id=>document.getElementById(id),deck=el('deck'),folio=el('folio'),storeKey='mtw-unwritten-sea-1';
let pref={};
try{pref=JSON.parse(localStorage.getItem(storeKey))||{}}catch{}
const v=new Crossing(Array.isArray(pref.route)&&pref.route.length<=14&&pref.route.every(i=>i===1||i===0)?pref.route:[]);
let z=pref.lang===1?1:0,still=pref.calm??matchMedia('(prefers-reduced-motion: reduce)').matches;
music.muted=!!pref.mute;music.reading=!!pref.speech;
let w=0,h=0,paintSea,plates,pen,started=false,last=0,action=null,visibleAt=0,resumeAfter=false;
const tr=(a,b)=>z?b:a;
const title=()=>tr('The Unwritten Sea','未寫之海');
function set(id,t){el(id).textContent=t}
function off(id,b){el(id).hidden=!!b}
function mark(id,t,sym){
 const e=el(id);e.setAttribute('aria-label',t);e.title=t;
 if(sym)e.querySelector('use').setAttribute('href','#'+sym)
}
function record(){
 try{localStorage.setItem(storeKey,JSON.stringify({lang:z,route:v.path,calm:still,mute:music.muted,speech:music.reading}))}catch{}
}
function display(){
 const mode=v.mode,n=v.n,scene=works[v.current],gate=mode==='gate',ink=mode==='ink',sail=mode==='sail',end=mode==='end';
 document.documentElement.lang=z?'zh-Hant':'en';document.title=title()+' · II';
 document.querySelector('main').dataset.mode=mode;
 set('where',v.marine?tr('Meeting the Works  ·  II','與作品相遇  ·  II'):tr('Passage ','航程 ')+roman[v.current]+'  ·  '+scene[2]);
 set('work',v.marine?tr('William Shakespeare','威廉・莎士比亞'):scene[z]);
 set('lang',z?'EN':'繁');mark('lang',z?'English':'繁體中文');
 mark('sound',music.muted?tr('Enable sound','開啟聲音'):tr('Mute','靜音'),music.muted?'mute':'speaker');
 mark('pause',tr('Pause','暫停'));mark('undo',tr('Undo last line','撤回上句'));mark('pass',tr('Continue','繼續'));
 mark('journal',tr('Read your folio','翻閱詩頁'));set('journalName',tr('Folio','詩頁'));
 mark('deck',scene[z]+' · '+tr('A manuscript sails on a sea of ink.','一艘由手稿摺成的小船航行於墨海上。'));
 off('choice',!sail);off('start',!v.marine);off('verse',v.marine);
 off('thread',!sail&&!ink);off('undo',!n||v.marine);off('pass',!(gate||ink));off('cover',!v.frozen);
 set('name',title());set('begin',end?tr('Read your sonnet','讀你的十四行詩'):n?tr('Resume voyage','繼續航行'):tr('Set sail','啟航'));
 set('resume',tr('Resume','繼續'));
 set('lineHead',gate?scene[5+z]:tr('Line ','詩行 ')+(ink?n:n+1)+' / 14');
 set('lineText',gate?'“'+scene[3+z]+'”':ink?lines[n-1][v.path[n-1]][2+z]:
 tr('Steer toward a word, or tap it to write a line.','駛向一個詞，或輕觸它，寫下一行詩。'));
 if(sail){mark('west',lines[n][0][z]);mark('east',lines[n][1][z])}
 el('thread').innerHTML=Array.from({length:14},(_,i)=>'<b class="'+(i<n?'lit':(i===n?'next':''))+'"></b>').join('');
 el('thread').setAttribute('aria-label',n+' / 14');
 draw()
}
function inkOnPaper(c,path,imgs,lang){
 // A flat print, independent of the browser viewport. The top plate records the opening word.
 const f=lang?'未寫之海':'The Unwritten Sea',size=1440;
 c.fillStyle=gradient(c,0,0,size,2240,'#f4d596','#fff1c8','#ffeec4','#e6c58a');c.fillRect(0,0,1440,2190);
 c.lineJoin='round';c.lineCap='round';
 const plate=path[0]?2:0;
 c.drawImage(imgs[plate],0,0,2060,plate===2?706:685,0,0,1440,493);
 c.fillStyle=gradient(c,0,493,0,699,'#0e3549','#102234','#152335');c.fillRect(0,493,1440,204);
 for(let i=0;i<102;i++){
  const y=i*2;
  fade(c,.81*(1-y/220),()=>c.drawImage(imgs[plate],0,clamp((plate===2?706:685)-y*3+sin(y*5)*11,0,726),2059,3,-15+sin(i*31)*11,493+y,1470,2.3))
 }
 group(c,720,598,.03,1.22,1.22,()=>vessel(c,.64,1,0,path[0],plate));
 for(let margin of [28,38]){
  poly(c,[[margin,margin],[1440-margin,margin],[1440-margin,2190-margin],[margin,2190-margin],[margin,margin]],null,'#bf9247',margin===28?4:2)
 }
 type(c,'M E E T I N G   T H E   W O R K S    ·    I I',720,770,'24px Georgia','#804332');
 type(c,f,720,866,'italic 89px Georgia, "Songti TC", serif',navy);
 for(let d of [-1,1])bar(c,[720+33*d,954],[720+418*d,954],'#965e2c',2);
 star(c,720,954,20,8,'#9b5532');
 const story=poem(path,lang);
 story.forEach((l,i)=>{
  let y=1030+i*60+32*Math.floor(i/4);
  type(c,l,720,y,(lang?'41px "Songti TC", serif':'44px Georgia, serif'),i>=12?'#873428':navy,1196)
 });
 type(c,(lang?'循莎士比亞四齣戲而作':'An original voyage through four plays by William Shakespeare'),720,2020,'italic 30px Georgia, "Songti TC", serif','#663d33');
 type(c,'J O L L Y C H U B B Y    S T U D I O      ✦      '+String(code(path)).padStart(5,'0'),720,2093,'24px Georgia','#61392d')
}
function printPoem(){
 const p=document.createElement('canvas');p.width=1440;p.height=2190;inkOnPaper(p.getContext('2d'),v.path,plates,z);
 const a=document.createElement('a');a.href=p.toDataURL('image/png');a.download='The-Unwritten-Sea-'+String(code(v.path)).padStart(5,'0')+(z?'-zh':'')+'.png';document.body.append(a);a.click();a.remove()
}
function speechLabel(){
 const available=music.voices().length>0;
 el('recite').disabled=!available;el('recite').checked=available&&music.reading;
 set('voices',available?tr('Read the English verse aloud','朗讀英文詩句'):tr('No offline English voice found','找不到離線英語語音'))
}
function openBook(){
 if(!started||folio.open)return;
 music.silence();resumeAfter=!v.frozen;v.frozen=true;
 const done=v.n===14;
 set('plate',done?tr('Sonnet · ','十四行詩 · ')+String(code(v.path)).padStart(5,'0'):tr('Your manuscript','你的手稿')+'   '+v.n+' / 14');
 set('folioTitle',title());
 const story=poem(v.path,z);
 el('script').replaceChildren();
 for(let l of story){const div=document.createElement('div');div.textContent=l;el('script').append(div)}
 set('motto',done?tr('“So long lives this, and this gives life to thee.”\nWilliam Shakespeare · Sonnet 18','「只要此詩長存，你便活在詩裡。」\n威廉・莎士比亞　十四行詩第十八首'):tr('Four plays. Fourteen lines. A sonnet in your wake.','四齣戲，十四行。航跡寫成一首詩。'));
 set('colophon',done?tr('Shakespeare wrote the plays. You chose the course. These fourteen lines are original to this voyage.','莎士比亞寫下劇作，你決定航向。這十四行詩是為這段旅程所寫的原創作品。'):tr('Tap either word or steer toward it with the arrow keys. Your ship sails when you choose.','輕觸一個詞，或按左右方向鍵駛向它。你的選擇將為船引路。'));
 set('help',tr('Each shore begins with Shakespeare’s words. Choose with a tap, a drag or ← and →. Space skips the current reading. Press U to undo a line, F to open this page, P to pause or M to mute. The English sonnet follows ABAB CDCD EFEF GG. Its Chinese version is a translation.','靠岸時先讀莎士比亞的原作，再以點選、拖曳或方向鍵選詞。空白鍵略過當前詩句，U 撤回一句，F 翻閱詩頁，P 暫停，M 靜音。英文原詩採 ABAB CDCD EFEF GG 韻式，中文為譯文。'));
 el('sources').replaceChildren();
 for(let i=0;i<=v.current;i++){
  const p=document.createElement('p'),b=document.createElement('b');
  b.textContent=works[i][z]+'   ·   '+works[i][2];p.append(b,'“'+works[i][3+z]+'”');el('sources').append(p)
 }
 set('options',tr('Play excerpts & settings','劇作摘句與設定'));set('calmText',tr('Reduce motion and lightning','減少動態與閃電'));el('calm').checked=still;speechLabel();
 set('print',tr('Save illustrated poem','儲存詩畫'));off('print',!done);set('amend',tr('Undo a line','撤回一句'));off('amend',!v.n);
 set('again',tr('Sail again','重新啟航'));off('again',!done);
 set('continue',tr('Return','返回'));mark('close',tr('Close','關閉'));el('instructions').open=!v.n;
 folio.showModal();folio.scrollTop=0
}
function shut(){
 if(folio.open)folio.close();
 v.frozen=!resumeAfter;last=0;display()
}
function undo(){if(!v.n)return;music.silence();v.undo()}
function begin(){
 if(!started)return;
 if(v.n===14){openBook();return}
 v.begin()
}
function pause(){
 if(!started||folio.open)return;
 v.frozen=!v.frozen;music.silence();last=0;display()
}
function choose(side){
 if(v.frozen)return;
 if(v.mode==='gate')v.pass();
 if(v.mode==='sail')v.sail(target(side))
}
function adjust(){
 w=deck.clientWidth;h=deck.clientHeight;
 const d=min(devicePixelRatio||1,2,sqrt(2700000/max(1,w*h)));
 const low=min(d,sqrt(1680000/max(1,w*h)));
 deck.width=Math.round(w*d);deck.height=Math.round(h*d);
 const sea=el('sea');sea.width=Math.round(w*low);sea.height=Math.round(h*low);
 pen=deck.getContext('2d');pen.scale(d,d);if(started)draw()
}
function draw(){
 if(!started||!w||!h)return;
 paintSea(waterUniforms(v,still));pen.clearRect(0,0,w,h);
 drawDeck(pen,v,w,h,z,still)
}
function tick(stamp){
 if(!document.hidden&&!v.frozen){
  const dt=last?(stamp-last)/1000:0;
  if(!last||dt>=.015){
   v.go(dt,still);music.pulse(v);
   if(!still||v.mode==='ink'||v.mode==='gate'||v.pick!==-1||abs(v.x-v.goal)>.0001||v.tick<1.6||!last)draw();
   last=stamp
  }
 }else last=0;
 requestAnimationFrame(tick)
}
v.event=mode=>{
 record();music.cue(v);display();
 if(mode==='end')openBook()
};
el('begin').onclick=begin;el('pause').onclick=el('resume').onclick=pause;
el('west').onclick=()=>choose(0);el('east').onclick=()=>choose(1);el('undo').onclick=undo;
el('pass').onclick=()=>v.pass();el('print').onclick=printPoem;el('journal').onclick=openBook;
el('close').onclick=el('continue').onclick=shut;
folio.addEventListener('cancel',e=>{e.preventDefault();shut()});
folio.addEventListener('click',e=>{if(e.target===folio)shut()});
el('amend').onclick=()=>{shut();undo()};el('again').onclick=()=>{shut();v.reset();v.begin()};
el('calm').onchange=()=>{still=el('calm').checked;record()};
el('recite').onchange=()=>{
 music.silence();music.reading=el('recite').checked;
 if(music.reading){music.muted=false;music.volume()}record()
};
window.speechSynthesis?.addEventListener?.('voiceschanged',speechLabel);
el('lang').onclick=()=>{z=1-z;record();display()};
el('sound').onclick=()=>{music.muted=!music.muted;music.volume();record();display()};
function unlock(){if(started)music.start()}
document.addEventListener('pointerdown',unlock);
deck.addEventListener('pointerdown',e=>{
 if(!started||v.frozen||e.button!==0||!e.isPrimary)return;
 action={id:e.pointerId,x:e.clientX,mode:v.mode};deck.setPointerCapture(e.pointerId)
});
deck.addEventListener('pointermove',e=>{
 if(action&&action.id===e.pointerId&&action.mode==='sail'&&abs(e.clientX-action.x)>6)v.sail(e.clientX/w)
});
deck.addEventListener('pointercancel',()=>{action=null;v.sail(.5)});
deck.addEventListener('pointerup',e=>{
 if(!action||action.id!==e.pointerId)return;
 const mode=action.mode;action=null;
 if(mode!==v.mode||v.frozen)return;
 if(mode==='sail'){
  if(e.clientX/w<.4||e.clientX/w>.6)choose(+(e.clientX>w/2));
  else v.sail(.5)
 }else if(v.marine)begin();else v.pass()
});
document.addEventListener('keydown',e=>{
 if(!started||e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 const k=e.key.toLowerCase();unlock();
 if(folio.open){if(k==='f')shut();return}
 if(k==='p'||k==='escape')pause();
 else if(k==='m')el('sound').click();
 else if(k==='f')openBook();
 else if(k==='u'&&!v.frozen)undo();
 else if(k==='arrowleft'||k==='a')choose(0);
 else if(k==='arrowright'||k==='d')choose(1);
 else if(k===' '||k==='enter'){
  if(e.target.tagName==='BUTTON'&&document.body.classList.contains('tabs'))return;
  if(v.frozen)pause();else if(v.marine)begin();else v.pass()
 }else return;
 e.preventDefault()
});
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.body.classList.add('tabs')});
document.addEventListener('pointerdown',()=>document.body.classList.remove('tabs'));
document.addEventListener('visibilitychange',()=>{
 last=0;if(document.hidden){music.silence();music.context?.suspend().catch(()=>{})}
 else if(!v.frozen)music.context?.resume().catch(()=>{})
});
async function initSea(){
 try{
  plates=await Promise.all([0,1,2,3].map(async n=>{
   let img=new Image();img.src=window.skyArt?.[n]||'art/'+n+'.webp';await img.decode();return img
  }));
  adjust();
  const surface=el('sea');
  const fallback=()=>{
   const old=el('sea'),next=old.cloneNode();old.replaceWith(next);paintSea=flatSea(next,plates);draw()
  };
  try{paintSea=waves(surface,plates)}catch{paintSea=null}
  if(!paintSea)fallback();else surface.addEventListener('webglcontextlost',fallback,{once:true});
  started=true;off('loading',true);document.querySelector('footer').hidden=false;display();
  window.addEventListener('resize',adjust);requestAnimationFrame(tick)
 }catch(e){console.error(e);set('loading',tr('Reopen the complete offline edition.','請重新開啟完整離線版。'))}
}
initSea()
