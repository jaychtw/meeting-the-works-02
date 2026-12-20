// A variation on the Midnight Theatre instrument bank.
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
 read(sentence){
  const voice=this.voices()[0];
  if(!voice||!this.reading||this.muted||!sentence)return;
  this.silence();
  const line=new SpeechSynthesisUtterance(sentence);line.voice=voice;line.rate=.98;line.lang=voice.lang;
  window.speechSynthesis.speak(line)
 },
 silence(){if(this.reading)window.speechSynthesis?.cancel()},
 cue(v){
  this.silence();
  if(v.mode==='gate'){
   this.beat=0;this.next=0;
   this.note([62,50,67,57][v.current],3,.115,.02,.12);
   this.rustle(1900,2.9,.11,.41,730);
   this.read(works[v.current][3])
  }
  if(v.mode==='ink'){
   const b=v.path.at(-1),n=[62,57,65,59][v.current]+(b?7:0);
   for(let j=0;j<4;j++)this.note(n+[0,7,12,14][j],2.5,.073,j*.135);
   this.rustle(2500,1.33,.08,.14,320);
   if(['thunder','break'].includes(v.echo))this.rustle(182,2.84,.68,.14,45);
   this.read(lines[v.n-1][b][2])
  }
  if(v.mode==='end')for(const [j,n] of [38,50,57,62,66,69,74].entries())this.note(n,4,.075,.19*j,.13)
 },
 pulse(v){
  if(!this.context||this.muted||v.frozen||this.context.currentTime<this.next)return;
  const t=this.context.currentTime,beat=this.beat++,i=v.current;
  this.next=t+[.82,.98,.72,1.08][i];
  const chord=[[50,57,62,66,69,64,61,57],[38,45,53,50,46,45,41,40],[55,62,71,78,69,66,74,62],[45,52,60,64,62,57,53,52]][i];
  this.note(chord[beat%8],3.54,.054,0,beat%2?.047:.26);
  if(beat%4===0)this.note(chord[0]-12,4,.07,0,.49);
  if(beat%3===0)this.rustle(470,2.94,[.07,.096,.053,.18][i],1.16,1740);
  if(v.path.length&&beat%2)this.note(chord[beat%8]+(v.path.at(-1)?12:7),2.2,.032,.32)
 }
};
