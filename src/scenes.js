// The playable aperture runs from (0, 0) to (1000, 440), under the fringe.
function orchard(t){
 const enter=smooth(t,0,4.5),answer=smooth(t,9,14),reach=smooth(t,6,9)-smooth(t,12,14);
 halo(725,88,230,'#fff8b399');
 // Loggia, balcony, climbing roses
 box(864,-100,210,560,grad(860,0,1020,0,'#503342','#241626','#0f101e'));
 for(let i=0;i<13;i++){line(864,34*i,1020,34*i,bronze,2);line(900+i%2*50,34*i,900+i%2*50,34*i+34,bronze,2)}
 path('M562 231 Q838 240 865 400 L951 400 L947 231','#211923',gold,3);
 path('M604 236 Q827 280 881 390 M679 236 Q818 269 880 360',null,bronze,3);
 ctx.save();ctx.beginPath();ctx.rect(317,-55,619,286);ctx.clip();
 puppet({kind:'juliet',x:mix(833,728,smooth(t,2,7)),y:275,dir:-1,t,scale:.81,head:.13+.3*answer+.08*sin(t*2),lean:.17*answer,a:-.82-answer*.38,b:-1.93+answer*1.42});
 ctx.restore();
 for(let i=0;i<11;i++){
  let x=595+i*29;
  group(x,213,0,1,1,()=>path('M-10 11 L-5 1 Q-13 -12 -4 -19 L-7 -32 L7 -32 L4 -19 Q13 -12 5 1 L10 11 Z',ink,bronze,2))
 }
 for(const [x,y,w,h] of [[570,175,340,10],[552,220,368,20]])box(x,y,w,h,grad(0,y,0,y+h,gold,'#502b2c',ink));
 for(let i=0;i<62;i++){
  let x=565+i*5.2,y=233+sin(i*.35)*13+sin(i*3)*6;
  ov(x,y,12,6,'#203329'); if(i%3===0)flower(x,y-4,8+i%5,i%2?'#b72d41':'#e57c79')
 }
 for(let j=0;j<5;j++){
  let x=634+j*42, y=243+(t*41+j*119)%210;
  group(x+27*sin(t*2+j),y,t+j,1,1,()=>ov(0,0,7,3,'#b8364c'))
 }
 const x=mix(35,397,enter)+30*answer;
 ov(x-10,419,146,10,'#1e102476');
 puppet({kind:'romeo',x,y:419,t,scale:1.23,head:-.51*enter+.06*sin(t*1.5),lean:-.08*enter,a:-.5-1.34*reach,b:-2.5+1.98*reach,walk:1-enter,rear:-.4-.75*enter,bend:-.91*enter})
}
function coven(t){
 const boil=smooth(t,4,13),omen=smooth(t,15,19);
 box(-50,-100,1100,570,'#180b2970');
 for(const n of [1,8.1,12.2,18.9])tint((still?.07:.31)*Math.exp(-Math.abs(t-n)*3),()=>box(-60,-100,1120,580,'#fffad6'));
 const stir=-1.25+.15*sin(t*1.6);
 puppet({kind:'witch',x:486+32*sin(t*.52),y:340,dir:1,t,scale:1.01,head:.2*sin(t*2),a:-2-.8*boil,b:-.44,lean:.13});
 for(const dir of [1,-1]){
  let x=500-dir*(284-50*smooth(t,0,5)+19*cos(t));
  puppet({kind:'witch',t,x,y:422,dir,scale:1.05,head:.15+.14*sin(t*3),lean:.21+.1*cos(t*1.5),
   a:dir===1?stir:-1.72-omen*1.33,b:dir===1?-.32:-.4-.51*sin(t*2),rear:-1.3,bend:-1.1,
   prop:dir===1?()=>{line(-76,148,76,4,ink,10);line(-76,145,76,1,bronze,2)}:null})
 }
 halo(498,322,230,'#96ffd891');
 for(let i=0;i<35;i++){
  const u=(t*.63+i*1.91)%1;
  ov(500+sin(i*12+u*2)*95,419-u*85,8*(1-u),31*(1-u),i%2?'#ffa135':'#fff3a4')
 }
 path('M397 307 Q366 399 448 402 L438 424 L455 424 L470 403 L530 403 L545 424 L562 424 L552 402 Q634 399 603 307 Z',ink,gold,2);
 ov(500,309,114,18,ink,bronze,5);ov(500,305,101,10,'#beffc5');
 for(let i=0;i<39;i++){
  const u=(i*.785+t*(.18+.04*(i%7)))%1,x=500+sin(i*6.9+u*4)*79,y=301-u*(87+boil*209);
  tint(1-u,()=>{halo(x,y,29,'#9dffcba6');ov(x,y,3+i%7,3+i%7,'#58ca9b79','#eeffd1',1.5)})
 }
}
function woodland(t){
 const wake=smooth(t,3,7),join=smooth(t,7,15),sing=1-smooth(t,3,5)+smooth(t,9,11)-smooth(t,13,15);
 for(let j=0;j<35;j++){
  let x=500+sin(j*21+t*.32)*469,y=185+sin(j*39+t*.83)*163;
  halo(x,y,20,'#ffe693ba');star(x,y,4+2*sin(j+t*4),4,cream)
 }
 puppet({kind:'queen',x:770-162*join,y:446+55*(1-wake),scale:1.22,dir:-1,t,lean:.7*(1-wake)+.1,head:.4*(1-wake)-.17+.09*sin(t*2),a:-1.05-.74*join,b:-1.93+join*1.3,rear:-1.12,bend:-.8});
 puppet({kind:'bottom',x:160+198*smooth(t,0,5),y:428,t,scale:1.07,walk:1-smooth(t,0,5),lean:.06*cos(t*2),head:-.46*sing+.08*sin(t*5),a:-1.3+.8*sing,b:-.94+.59*sin(t*2),rear:-1-sing,bend:-.35});
 for(let j=0;j<4;j++){
  const k=(t*.52+j/4)%1;
  tint(sing*(1-k),()=>group(427+90*k,222-166*k,.13*sin(t),1,1,()=>{
    ov(0,0,9,6,ink);line(8,0,8,-30,ink,3);path('M7 -31 Q26 -23 21 -12 Q17 -21 7 -21',ink)
  }))
 }
 for(let j=0;j<80;j++){
  const x=j*13,y=429-63*Math.pow(Math.abs(j-39)/40,5)-sin(j*2)*10;
  ov(x,y+14,23,11,'#1a3927');if(j%2===0)flower(x,y,6+j%7,j%3?'#bb536d':'#e2864f')
 }
}
function sea(t){
 const sink=smooth(t,16,22),lower=smooth(t,8.6,11.6);
 const storm=still?.45:1;
 function wave(k){
  for(let j=-2;j<12;j++){
   let x=j*114-((t*(31+11*k))%114), y=319+46*k+sin(t*2.2+j*1.8)*storm*21;
   group(x,y,0,1,1,()=>{
    path('M-12 11 Q21 19 58 -17 Q94 -52 129 -23 C103 -38 84 18 148 12 L148 102 L-12 102',k===0?'#286179':k===1?'#18435d':'#112e45');
    path('M-12 11 Q21 19 58 -17 Q94 -52 129 -23 C109 -35 82 1 135 9 M45 8 Q70 -25 87 -23 M52 16 L74 -5',null,'#bcdcd6',3)
   })
  }
 }
 wave(0);
 group(312+337*smooth(t,0,19),323+storm*26*sin(t*2.3)+196*sink,storm*(sin(t*1.7)*.17+.08*cos(t*3))+.87*sink,1,1,()=>{
  path('M-235 -48 L-166 -48 L-136 -21 L90 -21 L199 -43 L137 41 L-158 41 Z',ink,gold,3);
  line(-216,-30,159,-12,bronze,6);line(134,-18,261,-88,ink,8);
  for(let j=0;j<13;j++)ov(-160+22*j,3,6,5,gold);
  for(let j=0;j<3;j++){
   let x=-141+116*j,h=[152,241,180][j]-lower*(j===1?78:20);
   line(x,-20,x,-h,ink,8);line(x,-h,x+128,-22,ink,2);line(x,-h,x-89,-48,ink,2);
   for(let k=0;k<2;k++){
    const q=(h-61)/2;
    group(x,-h+24+k*q,0,k?.99:.77,q/99,()=>{
     path('M-60 0 L54 0 Q83 27 62 88 Q7 67 -54 85 Q-29 30 -60 0',j===1?'#eee3c3':'#bdad93',ink,3);
     path('M-20 0 Q9 31 -16 77 M15 0 Q48 32 20 81',null,'#786451',2);line(-71,0,69,0,ink,6)
    })
   }
   group(x,-h,0,1,1,()=>path('M0 0 L-62 -9 L-48 5 L-78 17 L0 12 Z','#9b2a2c',ink))
  }
 });
 wave(1);wave(2);
 for(let i=0;i<82;i++){
  const u=(i*.474+t*.79)%1;let x=i*32%1200-40-u*177,y=u*550-60;
  line(x,y,x-14,y+31,'#dfedff88',1.6)
 }
 if(!still)for(const n of [2.8,9.8,16.6]){
  tint(.35*Math.exp(-Math.abs(t-n)*3.1),()=>box(-50,-95,1100,570,'#ddf6ff'))
 }
}
function castle(t){
 const stop=smooth(t,.1,4.4),decide=smooth(t,7,13),arms=smooth(t,15,19)-smooth(t,21,25);
 box(-40,-95,1080,565,'#33215440');
 let x=210+240*stop+41*decide;
 ov(x,420,216,20,'#291627a1');
 for(let j=0;j<6;j++)tint(.11,()=>group(180+j*121,-90,.36,1,1,()=>box(0,0,42,635,'#fcdfa0')));
 puppet({kind:'hamlet',x,y:418,t,scale:1.34,walk:1-stop,lean:.05*stop-.11*arms,head:.31*stop-.46*arms+.1*sin(t*1.2),a:-.47-1.11*arms,b:-.56-1.71*stop+1.86*arms,rear:-.4-.75*decide,bend:-.21-.77*arms});
 for(let i=0;i<47;i++)ov(475+sin(t*.3+i*33)*456,(t*18+131*i)%428,1.7,1.7,'#fffada9f')
}
function glass(revealed,t){
 box(-62,-110,1124,580,grad(0,0,0,435,'#0c0c19','#322237','#0c0b10'));
 halo(500,221,435,'#ce873975');
 for(let dir of [-1,1])group(500,209,0,dir,1,()=>{
  path('M125 -8 Q221 -28 184 -71 C154 -95 158 -44 192 -49 M123 82 Q234 150 244 44 Q235 22 222 40 Q221 59 243 55 M134 71 Q175 118 159 166 L207 206 L122 205 L159 174',null,gold,6);
  for(let j=0;j<3;j++){
   const x=280+j*68,y=101+j%2*43;
   line(x,y,x,228,gold,7);ov(x,208,24,6,bronze,gold,2);box(x-8,y-76,16,91,cream);
   ov(x,y+12,25,7,bronze,gold,3);halo(x,y-90,87,'#e0963699');ov(x,y-90,6,13+sin(t*5+j)*2,'#fff6c7')
  }
 });
 for(const w of [174,166,157,151])ov(500,215,w,w+44,ink,w%2?bronze:gold,5);
 for(let i=0;i<54;i++)ov(500+161*cos(i*TAU/54),215+205*sin(i*TAU/54),3,3,cream);
 ctx.save();ctx.beginPath();ctx.ellipse(500,215,147,192,0,0,TAU);ctx.clip();
 if(revealed){
  // A fixed still portrait sits inside the glass.
  ctx.drawImage(pictures.scenes,630,838,620,413,211,23,578,385)
 }else{
  group(500,215,0,-1,1,()=>ctx.drawImage(pictures.aisle,-401,-222,802,452));
  box(334,0,340,420,'#6291a057');
  path('M381 427 Q393 320 450 317 L469 286 Q408 198 496 174 Q583 187 536 279 L550 316 Q603 317 624 427 Z','#171322dd');
  group(500,340,0,.47,.47,()=>crest(5));
  let offset=still?0:sin(t*1.4)*115;
  group(490+offset,200,.46,1,1,()=>box(-49,-300,66,610,'#d3eeee35'))
 }
 ctx.restore();group(500,19,0,.54,.54,()=>crest(4));
}
function onStage(index,t,revealed){
 ctx.save();ctx.translate(268,350);
 ctx.beginPath();ctx.rect(-49,-112,1098,565);ctx.clip();
 if(index<5){
  const col=index%2,row=Math.floor(index/2);
  group(0,index===0?-34:-82,0,1,-1,()=>ctx.drawImage(pictures.scenes,col*627+5,row*418+5,617,77,-50,-1,1100,95));
  ctx.drawImage(pictures.scenes,col*627+5,row*418+5,617,407,-50,index===0?-34:-82,1100,index===0?520:547);
  [orchard,coven,woodland,sea,castle][index](t);
  box(-54,-130,1108,600,grad(-45,0,1045,0,'#100918ae','#120c2200','#120c2200','#120c2200','#100915b0'))
 }else glass(revealed,glowTime);
 ctx.restore()
}
