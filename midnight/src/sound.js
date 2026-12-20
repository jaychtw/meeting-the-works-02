// Live score. A small plucked ensemble, wind, fire and rigging from Web Audio.
const music={
 context:null,bus:null,muted:false,reading:false,next:0,beat:0,foot:-1,pass:null,localVoice:null,
 start(){
  if(!this.context){
   try{
    let ctx=this.context=new (window.AudioContext||window.webkitAudioContext)();
    this.bus=ctx.createGain();this.bus.gain.value=this.muted?0:.62;
    const echo=ctx.createDelay(),wet=ctx.createGain(),fb=ctx.createGain();
    echo.delayTime.value=.229;wet.gain.value=.185;fb.gain.value=.32;
    this.bus.connect(ctx.destination);this.bus.connect(echo);echo.connect(wet);wet.connect(ctx.destination);echo.connect(fb);fb.connect(echo);
    let sample=this.sample=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),p=sample.getChannelData(0);
    for(let i=0;i<p.length;i++)p[i]=2*Math.random()-1
   }catch{this.context=null;return}
  }
  if(this.context.state==='suspended')this.context.resume().catch(()=>{});
 },
 note(n,d=1.3,p=.06,delay=0,swell=.011,end=1){
  if(!this.context||this.muted)return;
  const c=this.context,a=c.currentTime+delay,f=440*Math.pow(2,(n-69)/12);
  for(const partial of [1,2,3]){
   let g=c.createGain(),o=c.createOscillator();
   o.frequency.setValueAtTime(f*partial,a);o.frequency.exponentialRampToValueAtTime(f*partial*end,a+d);
   o.type=partial===1?'triangle':'sine';
   g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(p/partial**1.85,a+swell);g.gain.exponentialRampToValueAtTime(.0001,a+d/Math.sqrt(partial));
   o.connect(g);g.connect(this.bus);o.start(a);o.stop(a+d+.06)
  }
 },
 rustle(freq,length,level,attack=.014,to=freq){
  if(!this.context||this.muted)return;
  const c=this.context,a=c.currentTime,n=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
  n.buffer=this.sample;f.type='lowpass';f.frequency.setValueAtTime(freq,a);f.frequency.exponentialRampToValueAtTime(to,a+length);
  g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(level,a+attack);g.gain.exponentialRampToValueAtTime(.0001,a+length);
  n.connect(f);f.connect(g);g.connect(this.bus);n.start(a);n.stop(a+length)
 },
 volume(){
  if(this.context)this.bus.gain.setTargetAtTime(this.muted?0:.62,this.context.currentTime,.02);
  if(this.muted)this.silence()
 },
 voices(){
  let all=window.speechSynthesis?.getVoices().filter(v=>v.localService&&/^en(-|_)/i.test(v.lang))||[];
  return all.sort((a,b)=>+(/^en.GB/i.test(b.lang))-+(/^en.GB/i.test(a.lang)))
 },
 read(cue){
  if(!this.reading||this.muted||!cue||cue[0]<1||clock.paused)return;
  const v=this.voices();
  if(!v.length)return;
  this.silence();
  const u=new SpeechSynthesisUtterance(cue[3]);
  u.voice=v[/Juliet|Titania|Second|Mariners/.test(cue[1])?1%v.length:0];u.lang=u.voice.lang;
  u.rate=1.02;u.pitch=clock.index===4?.88:1;u.volume=.93;
  try{window.speechSynthesis.speak(u)}catch{}
 },
 silence(){if(this.reading)window.speechSynthesis?.cancel()},
 update(){
  if(!this.context||clock.paused||this.muted)return;
  const a=this.context.currentTime,m=clock.mode,i=clock.index;
  if(m!==this.pass){
   this.pass=m;this.beat=0;this.next=a;
   if(m==='approach'){this.note(79,2,.082);this.note(74,2,.1,.22)}
   if(m==='return'||m==='approach')this.rustle(1300,2,.055,.64,430);
   if(m==='portrait')for(let j=0;j<5;j++)this.note([48,55,62,64,72][j],3,.1,.24*j);
   if(m==='bow')this.note([60,50,67,45,57][i],2.7,.11);
  }
  let foot=Math.floor(clock.pos*5);
  if(m==='walk'&&foot!==this.foot&&!still){
   this.foot=foot;this.rustle(790,.29,.14,.018,115);this.note(38+foot%3,.24,.09,0,.015,.59);
  }
  if(a<this.next)return;
  const piece=m==='show'?i:5,n=this.beat++;
  const notes=[
   [50,57,65,69,64,57,62,65,48,55,64,67,62,60,57,55],
   [38,50,45,51,38,45,54,45],
   [67,74,79,83,74,86,83,79,62,69,78,81,74,78,69,66],
   [38,45,50,53,36,43,51,55],
   [45,52,60,59,53,48,52,47],
   [48,55,62,67,63,60,55,50]
  ][piece];
  this.next=a+[.68,.88,.47,.72,1.38,1.78][piece];
  this.note(notes[n%notes.length],piece===2?1.67:2.65,piece===5?.039:.062,0,piece===4?.34:.023);
  if(piece<5&&n%4===0)this.note(notes[n%notes.length]-12,2.94,.064,0,.14);
  if(piece===1){
   this.note(51+(n*7)%19,.36,.035,.21,.06,2.17);this.rustle(2260,.52,.039)
  }
  if(piece===2&&n%7===0)this.note(92,.4,.029,.19,.06,1.28);
  if(piece===3){
   if(n%2===0)this.rustle(950,2.89,.18,.7,2690);
   if([4,14,23].includes(n))this.rustle(122,2.91,.7,.062,48)
  }
 }
};
