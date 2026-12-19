'use strict';
const $=id=>document.getElementById(id), view=$('view'),guide=$('guide');
const text=(en,zh)=>lang?zh:en;
const key='meeting-works-ii-night-v1';
let saved={};
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
lang=saved.lang===1?1:0;still=saved.calm??matchMedia('(prefers-reduced-motion: reduce)').matches;
clock.seen=(saved.seen|0)&63;
clock.index=clock.pos=clock.selected=clamp(saved.position|0,0,5);
music.muted=!!saved.mute;music.reading=!!saved.reading;
function save(){
 try{localStorage.setItem(key,JSON.stringify({position:clock.index,seen:clock.seen,lang,calm:still,mute:music.muted,reading:music.reading}))}catch{}
}
let loaded=false,dirty=true,prev=0,lastScreen='',previousCue=null,previousSeen=clock.seen,ratio=1,drag=null,lastWheel=0;
const active=()=>['show','bow','glass','portrait'].includes(clock.mode);
function label(id,words,symbol){
 const el=$(id);el.setAttribute('aria-label',words);el.title=words;
 if(symbol)el.querySelector('use').setAttribute('href','#'+symbol)
}
function put(id,content){if($(id).textContent!==content)$(id).textContent=content}
function hide(id,v){$(id).hidden=!!v}
function speakStatus(s){put('announce',s)}
function cueNow(){
 return plays[clock.index].lines.filter(c=>c[0]<=clock.time).at(-1)
}
function options(){
 const voices=music.voices();
 $('voice').disabled=!voices.length;
 $('voice').checked=music.reading&&voices.length>0;
 $('calm').checked=still;
 put('voiceLabel',voices.length?text('Read lines aloud · English device voices','朗讀台詞・裝置內建英語語音'):text('No offline English voice found. Captions are on.','找不到離線英語語音，字幕已開啟。'));
 put('calmLabel',text('Reduce camera motion and lightning','減少鏡頭移動及閃電'))
}
function programme(){
 const list=$('list');list.replaceChildren();$('notes').replaceChildren();
 for(const [i,p] of plays.entries()){
  const el=document.createElement('button'),done=(clock.seen>>i)&1;
  el.className='entry';el.innerHTML='<span>'+number[i]+'</span><span>'+p.name[lang]+'<small>'+p.loc[lang]+'</small></span><span aria-hidden="true">'+(done?'✦':'›')+'</span>';
  if(i===clock.index)el.setAttribute('aria-current','step');
  el.setAttribute('aria-label',p.name[lang]+' · '+p.loc[lang]+(done?text(' · Seen','・已看過'):''));
  el.onclick=()=>{guide.close();music.silence();clock.paused=false;
   if(active()||clock.mode==='approach'||clock.mode==='return')clock.leave(i);
   else clock.walk(i)
  };
  list.append(el);
  if(i<5){
   const paragraph=document.createElement('p');
   paragraph.innerHTML='<strong>'+p.name[lang]+'</strong> · '+p.note[lang];$('notes').append(paragraph)
  }
 }
 put('guideTitle',text('Programme','節目單'));
 put('guideText',text('Choose a stop below. In the aisle, tap a plaque or swipe up to raise a curtain. Use the arrows to walk, Space to watch or pause, and Esc to return.','在下方選一站。點舞台銘牌或向上滑動即可揭幕。用方向鍵行走，空白鍵開演或暫停，Esc 返回。'));
 put('infoTitle',text('Notes on the five scenes','五齣戲的故事背景'));
 put('beginAgain',text('Walk from the entrance','從入口重新走起'));
 const epilogue=clock.seen&32;
 hide('folio',!epilogue);
 if(epilogue){
  put('folioTitle',text('The actors who kept the plays alive','讓劇作留存下來的演員'));
  put('folioText',text('Seven years after William Shakespeare died, two fellow actors, John Heminge and Henry Condell, gathered 36 of his plays into the First Folio. When it appeared in 1623, Macbeth and The Tempest were in print for the first time. Without that book, two stages in this theatre might stand empty.','莎士比亞離世七年後，兩位同台演出的夥伴約翰・海明與亨利・康德爾將他的三十六齣戲集結成《第一對開本》。一六二三年，這部劇集問世，《馬克白》和《暴風雨》也首度付梓。少了這本書，今晚的劇院裡，或許就有兩座空舞台。'));
  const count=plays.slice(0,5).filter((_,i)=>clock.seen&(1<<i)).length;
  put('closing',text('“To be is the only option.”','「存在，是唯一的選擇。」')+'\n'+text('JollyChubby Studio · '+count+' of 5 scenes seen','JollyChubby Studio・已看過 '+count+' / 5 齣戲'))
 }else put('closing','JollyChubby Studio');
 options()
}
function toggleBook(){
 if(!loaded)return;
 if(guide.open){guide.close();return}
 music.silence();programme();guide.showModal();guide.scrollTop=0
}
function syncUi(force=false){
 const m=clock.mode,i=clock.index,p=plays[i],show=m==='show'||m==='bow',end=m==='glass'||m==='portrait',portrait=m==='portrait';
 const state=[i,clock.selected,m,lang,clock.paused,music.muted,clock.seen].join('-');
 if(force||state!==lastScreen){
  lastScreen=state;dirty=true;
  const focused=active()||m==='approach',at=m==='walk'?clock.selected:i;
  document.documentElement.lang=lang?'zh-Hant':'en';
  document.title=text('Meeting the Works II · The Midnight Theatre','與作品相遇 II・午夜劇場');
  put('brand',focused?p.name[lang]:text('Meeting the Works II','與作品相遇 II'));
  put('subtitle',focused?p.loc[lang]:text('The Midnight Theatre','午夜劇場'));
  put('progName',text('Programme','節目單'));
  label('programme',text('Programme (G)','節目單 (G)'));
  label('shut',text('Close','關閉'));label('fullscreen',text('Full screen','全螢幕'));
  label('music',music.muted?text('Enable sound (M)','開啟聲音 (M)'):text('Mute (M)','靜音 (M)'),music.muted?'quiet':'sound');
  put('language',lang?'EN':'繁');label('language',lang?'English':'繁體中文');
  hide('navigation',m!=='aisle'&&m!=='walk');hide('performance',!show);hide('epilogue',!end);
  hide('introduction',!portrait);hide('reflect',portrait);hide('return',!portrait);hide('credits',!portrait);
  if(!focused){
   const target=plays[at].name[lang];
   put('help',m==='walk'?target:text('Tap a stage or swipe up to look','點選舞台，或向上滑動抬頭看'));
   put('action',text('Raise curtain','揭幕'));put('ordinal',number[at]);
   label('watch',target+' · '+text('Raise curtain (Space)','揭幕（空白鍵）'));
   label('before',text('Walk back','往回走'));label('next',text('Walk forward','往前走'));
   $('before').disabled=at===0;$('next').disabled=at===5;
   if(m==='aisle')speakStatus(number[i]+' · '+p.name[lang]);
  }
  view.setAttribute('aria-label',focused?p.name[lang]+' · '+p.loc[lang]:text('Six curtained miniature theatres along an aisle.','劇院走道旁有六座垂著幕布的迷你舞台。'));
  if(show){
   put('aisleText',text('Aisle','走道'));put('skipText',text('Next','下一站'));
   label('exit',text('Return to aisle','返回走道'));
   label('advance',text('Walk to the next stage','走到下一座舞台'));
   label('hold',clock.paused?text('Resume','繼續'):text('Pause','暫停'),clock.paused?'play':'pause');
   label('again',text('Replay scene','重播本場'));$('hold').disabled=m==='bow'
  }else{previousCue=null;put('speaker','');put('words','')}
  if(end){
   put('reflect',text('Touch the glass','輕觸鏡面'));
   put('byline',text('Your reflection   ·   1564 – 1616','鏡中的你   ·   1564 – 1616'));
   put('writer',portrait?text('William Shakespeare','威廉・莎士比亞'):'');
   put('bio',portrait?text('You’ve been walking through your own plays. From Stratford-upon-Avon, you went to London and made your name as a playwright, poet and actor.','一路走來，你走進了自己寫的戲。你出生於雅芳河畔史特拉福，後來在倫敦成為劇作家、詩人與演員。'):'');
   put('credits',text('Afterword','後記'));put('return',text('Walk again','再走一次'));
   speakStatus(portrait?$('writer').textContent+' · '+$('bio').textContent:$('reflect').textContent)
  }
  if(clock.seen!==previousSeen){previousSeen=clock.seen;cacheStages()}
  save()
 }
 if(show){
  const cue=cueNow();
  if(cue!==previousCue||force){
   put('speaker',cue?cue[lang+1]:'');put('words',cue?cue[lang+3]:'');
   if(cue!==previousCue)music.read(cue);previousCue=cue
  }
  $('track').firstElementChild.style.transform='scaleX('+clamp(clock.time/p.duration)+')'
 }
}
function unlock(){if(loaded)music.start()}
function step(d){unlock();clock.walk(clock.selected+d);syncUi()}
function watch(i=clock.selected){unlock();clock.walk(i,true);hover=-1;look=0;syncUi()}
function pause(){
 if(clock.mode!=='show')return;
 clock.paused=!clock.paused;if(clock.paused)music.silence();else{unlock();music.read(cueNow())}
 syncUi()
}
function retreat(n=clock.index){music.silence();clock.leave(n);syncUi()}
function startOver(){
 previousCue=null;
 if(guide.open)guide.close();music.silence();
 if(clock.mode==='aisle'||clock.mode==='walk')clock.walk(0);else clock.leave(0)
}
function select(){
 if(clock.mode==='glass'){clock.reveal();syncUi()}
 else if(clock.mode==='portrait')toggleBook();
 else if(clock.mode==='show')pause();else if(!active())watch()
}
$('before').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('watch').onclick=()=>watch();
$('hold').onclick=pause;$('reflect').onclick=select;$('credits').onclick=()=>{toggleBook();guide.scrollTop=0};
$('again').onclick=()=>{music.silence();previousCue=null;clock.again();music.pass='';syncUi()};
$('exit').onclick=()=>retreat();$('advance').onclick=()=>retreat(clock.index+1);
$('programme').onclick=toggleBook;$('shut').onclick=toggleBook;
$('beginAgain').onclick=$('return').onclick=startOver;
$('language').onclick=()=>{if(!loaded)return;lang=1-lang;cacheStages();syncUi(true)};
$('music').onclick=()=>{unlock();music.muted=!music.muted;music.volume();syncUi()};
$('calm').onchange=()=>{still=$('calm').checked;save()};
$('voice').onchange=()=>{music.silence();music.reading=$('voice').checked;
 if(music.reading){music.muted=false;music.volume();syncUi()}save()};
if(window.speechSynthesis)window.speechSynthesis.addEventListener?.('voiceschanged',options);
if(document.fullscreenEnabled){
 hide('fullscreen',false);
 $('fullscreen').onclick=()=>{const promise=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();promise.catch(()=>{})}
}
guide.addEventListener('close',()=>{prev=0;if(clock.mode==='show')music.read(cueNow())});
guide.addEventListener('click',e=>{if(e.target===guide)guide.close()});
function hit(x,y){
 return hits.slice().reverse().find(s=>Math.abs(x-s.x)<s.w*.5&&y>s.y-s.w*.33&&y<s.y+s.w*.42)?.i??-1
}
view.addEventListener('pointerdown',e=>{
 if(!loaded||!e.isPrimary||e.button!==0)return;
 unlock();view.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,id:e.pointerId}
});
view.addEventListener('pointermove',e=>{
 dirty=true;hover=hit(e.clientX,e.clientY);
 view.style.cursor=hover>=0||clock.mode==='glass'||clock.mode==='show'?'pointer':'default';
 if(drag&&drag.id===e.pointerId&&clock.mode==='aisle'&&!still)look=clamp((drag.y-e.clientY)/90)
});
view.addEventListener('pointerleave',()=>{hover=-1;dirty=true});
view.addEventListener('pointercancel',()=>{drag=null;look=0});
view.addEventListener('pointerup',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 const near=hit(drag.x,drag.y);drag=null;look=0;
 if(clock.mode==='glass'||clock.mode==='show'){select();return}
 if(clock.mode!=='aisle'&&clock.mode!=='walk')return;
 if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);
 else if(dy< -38)watch();
 else if(dy>42)step(-1);
 else if(near>=0)watch(near);
 else if(e.clientY>height*.4)step(1)
});
view.addEventListener('wheel',e=>{
 e.preventDefault();
 if(!loaded||clock.mode!=='aisle'||Math.abs(e.deltaY)<4||e.timeStamp-lastWheel<520)return;
 lastWheel=e.timeStamp;step(Math.sign(e.deltaY))
},{passive:false});
document.addEventListener('pointerdown',unlock,{once:true});
document.addEventListener('keydown',e=>{
 if(!loaded||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 const k=e.key.toLowerCase();
 if(guide.open){if(k==='g')guide.close();return}
 if(k==='tab')return;
 unlock();
 if((k===' '||k==='enter')&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&document.body.classList.contains('tabs'))return;
 if(k===' '||k==='enter')select();
 else if(k==='p')pause();
 else if(k==='m')$('music').click();
 else if(k==='g')toggleBook();
 else if(k==='escape'&&clock.mode!=='aisle'&&clock.mode!=='walk'&&clock.mode!=='return')retreat();
 else if(k==='r'&&clock.mode==='show')$('again').click();
 else if(['w','s','arrowup','arrowdown','arrowleft','arrowright','a','d'].includes(k)){
  let d=['w','arrowup','arrowright','d'].includes(k)?1:-1;
  if(clock.mode==='aisle'||clock.mode==='walk')step(d);
  else if(active())retreat(clock.index+d)
 }else return;
 e.preventDefault()
});
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.body.classList.add('tabs')});
document.addEventListener('pointerdown',()=>document.body.classList.remove('tabs'));
document.addEventListener('visibilitychange',()=>{
 prev=0;music.silence();
 if(document.hidden){if(clock.mode==='show'&&!clock.paused)pause();music.context?.suspend().catch(()=>{})}
 else if(!clock.paused)music.context?.resume().catch(()=>{})
});
function size(){
 width=view.clientWidth;height=view.clientHeight;ratio=Math.min(2,window.devicePixelRatio||1,Math.sqrt(3400000/Math.max(1,width*height)));
 view.width=Math.round(width*ratio);view.height=Math.round(height*ratio);ctx=view.getContext('2d');
 ctx.scale(ratio,ratio);if(loaded)paintHouse()
}
function frame(now){
 if(!guide.open&&!document.hidden){
  const dt=prev?clamp((now-prev)*.001,0,.12):0;
  if(clock.paused&&dirty){paintHouse();dirty=false}
  if(!clock.paused){
   glowTime+=dt;clock.update(dt,still);syncUi();music.update();
   if(dirty||!still||clock.mode!=='aisle'||!prev){paintHouse();dirty=false}
  }
 }
 prev=now;requestAnimationFrame(frame)
}
async function init(){
 try{
  await Promise.all(['aisle','house','scenes'].map(async key=>{
   const img=new Image();img.src=window.artFiles?.[key]||'art/'+key+'.webp';await img.decode();pictures[key]=img
  }));
  size();prepare();loaded=true;hide('ready',true);syncUi(true);paintHouse();
  window.addEventListener('resize',size);requestAnimationFrame(frame)
 }catch(e){put('ready',text('The set could not load. Reopen the complete offline file.','佈景未能載入。請重新開啟完整離線版。'));console.error(e)}
}
init()
