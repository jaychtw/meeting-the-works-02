// The theatre is built from moving perspective planes, like a Victorian peep show.
const velvet=[
 ['#230416','#6e0827','#ce3041'],['#0b0917','#29153e','#894267'],
 ['#031517','#064043','#289177'],['#051423','#112f56','#357e9f'],
 ['#16081b','#511936','#a04451'],['#100d19','#3c2e3d','#a57e55']
];
function sheet(w,h,paint){
 let target=document.createElement('canvas');target.width=w;target.height=h;
 const prev=ctx;ctx=target.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';paint();ctx=prev;return target
}
function prepare(){
 // Remove the two connected black voids. The dark illustrated velvet, carving
 // and painted engraving lines are deliberately outside the flood regions.
 cutout=sheet(1536,1024,()=>{
  ctx.drawImage(pictures.house,0,0);
  const data=ctx.getImageData(0,0,1536,1024),v=data.data,stack=new Int32Array(1536*1024);
  let size=0;
  function visit(k){
   const n=k*4;if(!v[n+3]||v[n]>30||v[n+1]>24||v[n+2]>23)return;
   v[n+3]=0;stack[size++]=k
  }
  visit(0);visit(510*1536+768);
  while(size){
   const k=stack[--size];visit(k-1);visit(k+1);visit(k-1536);visit(k+1536)
  }
  ctx.putImageData(data,0,0)
 });
 drops=plays.map((p,i)=>sheet(1110,606,()=>{
  const [shade,mid,light]=velvet[i];box(0,0,1110,606,mid);
  for(let j=0;j<18;j++){
   let x=555+(j-9)*62;
   box(x,0,63,608,grad(x,0,x+63,0,shade,mid,light,mid,mid,shade))
  }
  box(0,0,1110,606,grad(0,85,0,595,'#04030cd4','#0c021627','#05010a00','#16031468'));
  box(0,0,1110,606,grad(0,0,1110,0,'#090108b8','#09010800','#09010800','#090108bc'));
  for(let x=21;x<1110;x+=46){
   for(let y=0;y<535;y+=48)star(x+(y%96?23:0),y,3,4,'#efbf6744');
   pathBand(x)
  }
  function pathBand(x){
   group(x,550,0,1,1,()=>{
    path('M0 0 Q23 33 46 0 Q23 14 0 0',gold);
    star(23,23,6,4,gold)
   })
  }
  for(let j of [530,536,581,588])box(0,j,1110,3,gold);
  for(let j=0;j<1110;j+=6)box(j,591,3,12-(j%3),j%5?bronze:gold);
  halo(555,336,207,'#ffd57f20');
  group(555,339,0,1.12,1.12,()=>{
   for(let r of [68,73])ov(0,0,r,r,null,gold,r===73?3:1.5);
   for(let j=0;j<32;j++)star(87*cos(j*TAU/32),87*sin(j*TAU/32),j%4?2.5:9,4,gold);
   for(const d of [-1,1])group(0,0,0,d,1,()=>{
    path('M90 0 C143 -47 154 27 119 4 C106 -8 148 -9 160 -7 L248 0 L138 1 Q102 11 90 0',gold);
    star(269,0,11,4,gold)
   });
   crest(i)
  });
  type(number[i],555,197,31,cream);
 }));
 cacheStages()
}
function plaque(index,done){
 const title=plays[index].name[lang];
 if(index===2&&!lang){
  type('A Midsummer',768,890,48,cream,550);type('Night’s Dream',768,938,48,cream,550)
 }else type(title,768,918,index===0?66:76,cream,553);
 if(done){
  for(const d of [-1,1]){halo(768+d*346,913,49,'#ffd5648c');star(768+d*346,913,25,4,cream)}
 }
}
function drawModel(id,lift,time,revealed,done,playing=false){
 if(lift>0)onStage(id,time,revealed);
 if(lift<1){
  ctx.save();ctx.beginPath();ctx.rect(217,222,1104,580);ctx.clip();
  // The unrolled portion translates behind the valance. Its weighted edge stays straight.
  let y=197-lift*596;
  box(216,y+604,1106,29,grad(0,y+604,0,y+633,'#070511bb','#08031400'));
  ctx.drawImage(drops[id],213,y);ctx.restore()
 }
 ctx.drawImage(cutout,0,0);if(!playing)plaque(id,done)
}
function cacheStages(){
 miniatures=plays.map((p,i)=>sheet(924,616,()=>{
  ctx.scale(924/1536,924/1536);
  drawModel(i,0,0,false,!!(clock.seen&(1<<i)))
 }))
}
let hits=[],hover=-1;
function position(i){
 const depth=i-clock.pos,phone=width/height<.96;
 const main=Math.min(width*(phone?.9:.426),height*(phone?.845:.795));
 const s=1/Math.max(.21,1+depth*(phone?1.12:.54));
 const dir=i===5?0:i%2?1:-1;
 const offset=phone?.04+.58*smooth(depth,0,1):.627;
 let w=main*s;
 let x=width/2+w*dir*offset;
 let bottom=height*(phone?.338:.699)+s*height*(phone?.371:.063);
 if(!phone&&depth<0){ x+=dir*width*.55*smooth(-depth,.02,.96); }
 if(phone&&depth<0){
  x+=dir*width*smooth(-depth,0,.89);bottom+=height*.42*smooth(-depth,0,.92)
 }
 if(phone&&i===5&&depth>0)bottom+=height*.085*smooth(depth,0,1);
 if(!still&&clock.mode==='walk'){
  x+=width*.004*sin(clock.pos*Math.PI*5);
  bottom+=height*.003*(1-cos(clock.pos*Math.PI*10));
 }
 return {i,w,x,y:bottom-w/3,light:clamp(1-.35*Math.abs(depth),.23,1),depth}
}
function hall(){
 const a=clock.pos,sway=still?0:Math.sin(a*Math.PI*5)*width*.004, y=height;
 let w=Math.max(width,y*1.22)*(1+a*.032),h=Math.max(y,w*.51);
 ctx.drawImage(pictures.aisle,(width-w)*.5+sway,(y-h)*.6+(still?0:height*.002*(1-cos(a*Math.PI*10))),w,h);
 box(0,0,width,y,grad(0,0,0,y,'#0404127d','#06030d21','#12061144','#07040ad6'));
 const pathX=width*.5+sway,origin=y*.68;
 // Passing seams and woven lozenges lead the eye to the next stage.
 for(let j=0;j<24;j++){
  const d=(j+24-a*3)%24,r=1/(.55+d*.39),z=r*y*.255;
  const x=Math.min(w*.128,width*.28)*r;
  if(origin+z>y)continue;
  tint(.19*r,()=>{
   line(pathX-x*.81,origin+z,pathX+x*.81,origin+z,'#ca8548',.7);
   for(let side of [-1,1])star(pathX+side*x*.73,origin+z,x*.035,4,'#efad47')
  })
 }
 if(!still){
  for(let j=0;j<98;j++){
   let x=width*(sin(j*230.6)*.49+.5+.015*sin(glowTime*.39+j)),b=height*((j*.647+glowTime*.017)%1);
   tint(.54+.35*sin(j+glowTime),()=>ov(x,b,.7+j%3*.37,.7+j%3*.37,'#ffe7afae'))
  }
 }
}
function pedestal(w,x,y){
 const left=x-w*.439,base=y+w*.315;
 ctx.save();
 ctx.translate(x,base);ctx.scale(w/1000,w/1000);
 box(-440,0,880,145,grad(-440,0,440,0,'#170c12','#512329','#180e17','#582724','#140912'));
 for(const d of [-1,1]){
  box(382*d-17,0,34,143,grad(382*d-17,0,382*d+17,0,'#442219','#96602a','#190e13'));
  line(344*d,16,344*d,99,bronze,2)
 }
 box(-440,0,880,150,grad(0,0,0,145,'#070211b3','#03020a55','#080511b0'));
 for(let off of [18,103,121])line(-437,off,437,off,'#95632f',3);
 box(-458,127,916,19,'#160c11');line(-455,128,455,128,'#be8032',4);
 ctx.restore();
}
function phoneStand(item){return width/height<.96&&item.depth>0}
function miniature(item){
 let {w,x,y,i,light,depth}=item;
 const bottom=y+w/3;
 if(i===clock.index&&clock.mode==='aisle')y+=look*height*.035;
 if(x+w*.5<0||x-w*.5>width||depth< -1.68)return;
 const a=1-smooth(-depth,.89,.99);
 if(a<.01)return;
 tint(a,()=>{
  ctx.save();ctx.translate(x,bottom+w*.302);ctx.scale(1,-.42);
  tint(.12*light,()=>ctx.drawImage(miniatures[i],-w/2,0,w,w*2/3));ctx.restore();
  if(phoneStand(item)){
   const edge=y+w*.454;
   box(x-w*.39,edge,w*.78,Math.max(0,height*.71-edge),grad(x-w*.39,0,x+w*.39,0,"#110d12","#3f2523","#120b12"))
  }
  pedestal(w,x,y);
  if(i===hover||depth===0)halo(x,y+w*.217,w*.42,i===hover?'#ffad455a':'#ffc27725');
  ctx.drawImage(miniatures[i],x-w/2,y-w/3,w,w*2/3);
  let b=1-light;
  if(b>.01)box(x-w*.5,y-w*.335,w,w*.825,grad(0,y-w*.34,0,y+w*.49,'#08070c00',dim(b),dim(b),'#08070c00'));
  if(i===hover||depth===0){
   for(let j=0;j<11;j++)halo(x+w*(j-5)*.0584,y+w*.179,w*.036,'#ffd26457');
   if(i===hover)halo(x,y+w*.255,w*.15,'#fff1b74d')
  }
 });
 if(depth>=-.3&&a>.8)hits.push({i,x,y,w})
}
function dim(a){return '#080812'+Math.round(255*clamp(a)).toString(16).padStart(2,'0')}
function paintHouse(){
 const active=clock.mode!=='aisle'&&clock.mode!=='walk',f=clock.focus;
 const i=clock.index;
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 box(0,0,width,height,'#09060d');hits=[];
 if(f<1){
  hall();
  for(let j=5;j>=0;j--)if(!(j===i&&active))miniature(position(j))
 }else{
  const cover=Math.max(width,height*1.68);ctx.drawImage(pictures.aisle,(width-cover)/2,0,cover,height);
 }
 if(active){
  tint(f*.91,()=>box(0,0,width,height,'#07030e'));
  const o=position(i),wide=width/height>1.97,phone=width/height<.96;
  const scale=Math.min(width*(phone?1.32:1.13),height*(wide?1.96:1.81));
  const w=mix(o.w,scale,f),x=mix(o.x,width*.5,f);
  const y=mix(o.y,height*(phone?.438:.442)-.034*scale,f);
  if(f<.97)tint(1-f,()=>pedestal(w,x,y));
  group(x-w/2,y-w/3,0,w/1536,w/1536,()=>{
   drawModel(i,clock.open,clock.time,clock.mode==='portrait'||(clock.mode==='return'&&clock.wasPortrait),!!(clock.seen&(1<<i)),!phone&&f>.6)
  });
  if(f>0)tint(f,()=>{
   box(0,0,width,height*.16,grad(0,0,0,height*.16,'#04030adc','#06040900'));
   if(!phone)box(0,height*.715,width,height*.285,grad(0,height*.715,0,height*.95,'#04020b00','#06030ad6','#06040a'))
  })
 }
 ctx.restore()
}
