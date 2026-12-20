'use strict';
// Each crossing gives one original line. Parallel alternatives share a rhyme family.
const works=[
 ['Romeo and Juliet','羅密歐與茱麗葉','II.ii','It is the east, and Juliet is the sun.','那是東方，而茱麗葉就是太陽。','Romeo','羅密歐'],
 ['Macbeth','馬克白','V.v','I look’d toward Birnam, and anon, methought,\nThe wood began to move.','我望向伯南，恍惚間，\n整座森林竟移動起來。','Messenger','信使'],
 ['A Midsummer Night’s Dream','仲夏夜之夢','IV.i','Are you sure that we are awake?\nIt seems to me that yet we sleep, we dream.','你確定我們醒著嗎？\n我總覺得，我們還在沉睡，還在做夢。','Demetrius','狄米特律斯'],
 ['The Tempest','暴風雨','V.i','I’ll break my staff …\nI’ll drown my book.','我要折斷法杖……\n我要讓我的書沉入海底。','Prospero','普洛斯彼羅']
];
const lines=[
 [['Roses','玫瑰','I sewed a sail of roses in the night.','我在夜裡把玫瑰縫成船帆。','petals'],
  ['Stars','星辰','I stitched the stars into a sail of white.','我把星辰一針一針繡上白帆。','stars']],
 [['Window','窗燈','Your window was the only lamp at sea.','茫茫海上，唯有你的窗亮著。','lamps'],
  ['Voice','聲音','Your voice came down the river, calling me.','你的聲音沿河而下，喚著我。','music']],
 [['Name','名字','I wrote your name in ink that turned to light,','我寫下你的名字，墨跡化成了光，','letters'],
  ['Letter','書信','I kissed a folded letter into flight,','我輕吻摺起的信，讓它乘風飛翔，','paper']],
 [['Wind','風','And let the wind decide what we might be.','讓風來決定你我會成為什麼模樣。','wind'],
  ['Tide','潮','And turned the lock. The tide became the key.','轉動鎖芯，潮汐成了開鎖的鑰匙。','ripples']],
 [['Forest','森林','A forest crossed the lake without a sound.','一座森林悄無聲息地渡過湖面。','forest'],
  ['Crows','群鴉','The crows flew up as if the sun had drowned.','群鴉驚起，彷彿太陽已溺斃。','crows']],
 [['Crown','王冠','A crown of thorns came floating past the mast.','一頂荊棘王冠漂過桅杆。','crown'],
  ['Hand','手掌','A bloody hand rose slowly from the past.','一隻染血的手從往昔緩緩升起。','blood']],
 [['Sword','劍','I dropped my sword and watched it turning round.','我鬆手，看著劍在水中迴旋。','blade'],
  ['Thunder','雷','I heard the buried thunder all around.','我聽見埋藏的雷聲從四面響起。','thunder']],
 [['Candle','燭火','One candle held against the bitter blast.','一點燭火抵住了凜冽的狂風。','flame'],
  ['Rest','安息','I let the dead lie down to sleep at last.','我終於讓逝者躺下安眠。','ashes']],
 [['Moon','月光','Beyond the wood, the moon unspooled her thread.','林子那頭，月亮放出一縷絲線。','thread'],
  ['Moths','飛蛾','A thousand moths made lace above my head.','千隻飛蛾在我的頭頂織成花邊。','moths']],
 [['Flowers','繁花','The flowers spoke, and every voice was new.','花朵開了口，每個聲音都清新如初。','flowers'],
  ['Eyes','眼睛','A hundred eyes were opening in the blue.','上百雙眼睛在幽藍中睜開。','eyes']],
 [['Wings','翅膀','You came to me in borrowed wings and said,','你借來一雙翅膀，飛到我身邊說，','wings'],
  ['Echo','回聲','An echo leaned across my bed and said,','一道回聲俯身在我床邊說，','echo']],
 [['Wonder','疑問','“What if the dream itself is dreaming you?”','「如果做夢的，其實是夢，而你在它的夢裡呢？」','stars'],
  ['Love','愛','“I dreamed a world, and all the world was you.”','「我夢見一個世界，整個世界都是你。」','petals']],
 [['Book','書','I drowned my book. The waves began to wake.','我讓書沉入海底，海浪開始甦醒。','pages'],
  ['Staff','法杖','I broke my staff and felt the island shake.','我折斷法杖，島嶼在腳下震動。','break']],
 [['Wake','航跡','The words I lost are written in my wake.','我失落的字句，都寫在身後的航跡裡。','letters'],
  ['Pen','筆','Take up my pen. What world will you now make?','接過我的筆。如今，你要寫出怎樣的世界？','quill']]
];
const roman=['I','II','III','IV'],scheme='ABABCDCDEFEFGG';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,f)=>a+(b-a)*f;
function ease(x,a=0,b=1){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const act=n=>Math.min(3,Math.floor(n/4));
const target=side=>side?.76:.24;
const code=path=>path.reduce((n,x)=>n*2+x,0)+1;
const poem=(p,z)=>p.map((side,i)=>lines[i][side][2+z]);
class Crossing{
 constructor(path=[]){
  this.path=[...path];this.mode=path.length===14?'end':'port';
  this.x=this.goal=.5;this.v=0;this.tick=this.t=this.run=0;this.water=0;
  this.current=this.last=act(path.length);this.pick=-1;
  this.frozen=false;this.ink=0;this.unlock=-1;this.turn=0;this.lift=0;this.event=()=>{}
 }
 get n(){return this.path.length}
 get phase(){return this.last!==this.current?ease(this.tick,.2,3.35):1}
 get echo(){return this.n&&this.mode==='ink'?lines[this.n-1][this.path[this.n-1]][4]:''}
 get marine(){return this.mode==='port'||this.mode==='end'}
 shift(mode){
  this.mode=mode;this.tick=0;this.goal=.5;this.pick=-1;
  if(mode==='gate'){this.last=this.current;this.current=act(this.n)}
  if(mode==='sail')this.last=this.current;
  this.event(mode)
 }
 begin(){this.shift(this.n%4===0?'gate':'sail')}
 sail(x){
  if(this.frozen||this.mode!=='sail')return;
  this.goal=clamp(x,.10,.90);this.pick=Math.abs(x-.5)>.133?+(x>.5):-1
 }
 get light(){return this.mode==='sail'?ease(this.tick,0,.86):0}
 pass(){
  if(this.frozen)return;
  if(this.mode==='port')this.begin();
  else if(this.mode==='gate'){this.last=this.current;this.shift('sail')}
  else if(this.mode==='ink')this.advance()
 }
 advance(){
  this.shift(this.n===14?'end':this.n%4===0?'gate':'sail')
 }
 go(dt,reduced=false){
  if(this.frozen)return;
  // Small steps keep acceleration and arrival consistent across refresh rates.
  for(let left=Math.min(.16,dt);left>1e-7;left-=1/120){
   const d=Math.min(left,1/120),sailing=this.mode==='sail',age=this.tick+=d;
   this.t+=d;this.run+=d*(this.marine?.32:1);
   const wind=sailing&&this.pick!==-1;
   if(!sailing&&this.mode==='ink'&&age<1.25)this.goal=this.ink;
   else if(!sailing)this.goal=.5;
   const k=reduced?11:4.9;
   this.v+=(k*k*(this.goal-this.x)-2*k*this.v)*d;
   this.x=clamp(this.x+this.v*d,.08,.92);
   this.lift=mix(this.lift,wind?ease(1-Math.abs(this.x-this.goal)/.34):0,1-Math.exp(-d*4));
   this.turn=mix(this.turn,clamp(this.v*2.1,-1,1),1-Math.exp(-d*6));
   if(sailing&&age>.28&&this.pick>=0&&Math.abs(this.x-target(this.pick))<.045){
    this.ink=this.x;this.path.push(this.pick);this.shift('ink')
   }else if(this.mode==='gate'&&age>(this.current===this.last?5.4:7.1))this.shift('sail');
   else if(this.mode==='ink'&&age>(this.n===14?6.1:4.75))this.advance()
  }
 }
 undo(){
  if(!this.n)return;
  this.path.pop();this.current=this.last=act(this.n);this.frozen=false;
  this.x=.5;this.v=this.lift=this.turn=0;this.shift('sail')
 }
 reset(){const event=this.event;Object.assign(this,new Crossing());this.event=event;this.shift('port')}
}
