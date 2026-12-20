// A small articulated paper theatre. All figures are drawn in local joint coordinates.
let ctx, pictures={}, cutout, drops=[], miniatures=[], width=0,height=0,lang=0,still=false,glowTime=0,look=0;
const ink='#100e1a',gold='#edbc6a',bronze='#916033',cream='#fff0b8';
function group(x,y,r,sx,sy,fn){
 ctx.save();ctx.translate(x,y);if(r)ctx.rotate(r);ctx.scale(sx,sy);fn();ctx.restore();
}
function tint(a,fn){ctx.save();ctx.globalAlpha*=clamp(a);fn();ctx.restore()}
function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function ov(x,y,w,h,c,b,d=1){
 ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,TAU);paint(c,b,d);
}
function paint(c,b,d){
 if(c){ctx.fillStyle=c;ctx.fill()}
 if(b){ctx.lineWidth=d;ctx.strokeStyle=b;ctx.stroke()}
}
const paths=new Map();
function path(s,c,b,d=1.5){
 let tokens=paths.get(s);
 if(!tokens){tokens=s.match(/[MLCQZ]|-?(?:\d+\.)?\d+/g); if(paths.size<800)paths.set(s,tokens)}
 ctx.beginPath();
 for(let i=0;i<tokens.length;){
  const a=tokens[i++],n=()=>+tokens[i++];
  if(a==='M')ctx.moveTo(n(),n());
  else if(a==='L')ctx.lineTo(n(),n());
  else if(a==='Q')ctx.quadraticCurveTo(n(),n(),n(),n());
  else if(a==='C')ctx.bezierCurveTo(n(),n(),n(),n(),n(),n());
  else if(a==='Z')ctx.closePath();
  else throw Error('Path command '+a+' in '+s);
 }
 paint(c,b,d);
}
function line(x,y,a,b,c,d=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);paint(null,c,d)}
function grad(x,y,a,b,...colors){
 let g=ctx.createLinearGradient(x,y,a,b);
 colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
}
function halo(x,y,r,color){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
 box(x-r,y-r,r*2,r*2,g)
}
function type(s,x,y,size,color,max=999,style=''){
 ctx.font=style+' '+size+'px Georgia, "Times New Roman", "Songti TC", serif';
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(s,x,y,max);
}
function star(x,y,r,n,col,angle=0,ratio=.33){
 ctx.beginPath();for(let i=0;i<n*2;i++){
  let a=i*Math.PI/n+angle,rr=i%2?r*ratio:r;
  ctx[i?'lineTo':'moveTo'](x+rr*sin(a),y+rr*cos(a))
 }ctx.closePath();paint(col)
}
function flower(x,y,s,c){
 for(let i=0;i<5;i++)ov(x+cos(i*TAU/5)*s*.6,y+sin(i*TAU/5)*s*.6,s*.48,s*.48,c)
 ov(x,y,s*.31,s*.31,cream)
}
function crest(id){
 if(id===0){
  path('M0 49 Q-8 12 5 -9 M0 35 Q23 38 36 13 Q13 11 0 35 M-3 26 Q-22 26 -41 6 Q-10 6 -3 26',null,gold,4);
  for(let i=0;i<5;i++)group(0,-12,i*TAU/5,1,1,()=>{
    path('M0 0 Q-38 -9 -24 -29 Q-12 -42 8 -34 Q-20 -20 0 0',gold)
  });ov(0,-12,9,9,cream);
 }else if(id===1){
  path('M-6 48 C-67 20 -6 -16 -17 -52 Q15 -38 12 6 Q28 -6 24 -28 C61 19 29 43 9 48 Q31 20 0 1 Q-15 18 -6 48',gold)
 }else if(id===2){
  for(const d of [-1,1])group(0,0,0,d,1,()=>{
   path('M0 -3 C-36 -65 -70 -52 -51 -18 Q-50 2 -16 2 C-56 5 -48 35 -24 36 Q-10 36 0 3 Q-3 -19 -12 -30',null,gold,3);
   path('M-8 -6 Q-59 -18 -46 -34 Q-26 -34 -8 -6 M-8 6 Q-38 8 -25 24 Q-15 21 -8 6',gold)
  })
 }else if(id===3){
  star(0,0,52,8,gold,0,.24);ov(0,0,30,30,null,gold,2);ov(0,0,10,10,ink,gold,3);
 }else if(id===4){
  path('M-39 19 L-52 -19 L-23 2 L-22 -27 L-11 -7 L0 -39 L11 -7 L22 -27 L23 2 L52 -19 L39 19 Z M-38 26 L38 26 L36 32 L-36 32 Z',gold);
  for(let i=-2;i<=2;i++)ov(i*26,-44+Math.abs(i)*10,4,4,cream)
 }else{
  path('M-42 48 Q-25 19 22 -27 L-20 8 Q-7 -35 54 -52 L39 -16 L22 -11 L32 -10 Q22 6 -12 9 L-35 48 Z',gold);
  line(-18,45,40,45,gold,3)
 }
}
function face(kind,t){
 if(kind==='bottom'){
  path('M-16 6 Q-42 -21 -21 -39 Q-20 -53 5 -44 Q21 -44 27 -27 L57 -17 Q76 -16 70 3 Q68 19 47 13 L18 4 L12 18 Z',ink,gold,1.5);
  for(let i=0;i<2;i++)group(-10+i*15,-37,(i-.5)*.6+.15*sin(t*3+i),1,1,()=>{
   path('M0 3 Q-21 -22 -6 -59 Q13 -47 9 -21 L6 2',ink,gold);
   path('M0 -6 Q-6 -27 -5 -44 Q4 -22 0 -6',bronze)
  });
  path('M-14 -39 Q-39 -35 -53 -23 L-34 -25 L-50 -10 L-27 -12 L-43 5 L-12 3',ink);
  ov(12,-24,6,5,cream);ov(15,-24,2.8,3,ink);ov(60,-5,4,3,bronze);
  group(32,1,.12+.22*sin(t*8),1,1,()=>path('M0 0 L33 8 Q22 20 0 8',ink,gold));
  return;
 }
 const witch=kind==='witch',lady=kind==='juliet'||kind==='queen';
 path('M-15 12 L-14 -5 C-37 -24 -24 -59 3 -55 Q22 -55 22 -34 L20 -30 L29 -19 L22 -17 L24 -13 L21 -11 L23 -8 Q25 1 10 -2 L13 14 Z',ink,'#f4c785',1.2);
 path('M9 -32 Q14 -36 20 -33 L13 -31 Z M16 -30 L20 -30 L17 -28 Z',gold);
 if(witch){
  path('M14 -29 Q42 -26 31 -13 L16 -20 M-2 -7 Q28 15 32 -13 Q37 8 9 12 Z',ink);
  path('M-18 -41 Q-62 10 -44 66 Q-33 40 -19 8 L-10 -35',ink);
  path('M-67 -26 Q-44 -37 -29 -50 Q-34 -91 -56 -100 Q-16 -104 19 -46 L55 -40 Q21 -31 -67 -26',ink,'#977957');
  path('M-32 -51 Q-2 -42 18 -52',null,bronze,4);
 }else{
  path('M22 -44 Q9 -42 -4 -26 L-5 -10 L-15 2 L-35 0 C-25 -10 -45 -22 -29 -45 Q-22 -69 -2 -61 C9 -66 22 -58 22 -44',ink);
  for(let i=0;i<6;i++)ov(-21-9*sin(i/2),-50+i*10,9,10,ink);
  path('M-24 -45 Q-6 -59 12 -51 M-31 -31 Q-24 -45 -12 -46',null,bronze,1.5);
  if(lady){
   path('M-25 -32 C-68 -4 -10 4 -65 68 Q-32 66 -18 30 L-9 -9',ink);
   ov(-26,-55,18,18,ink,gold);
   for(let k=0;k<4;k++)flower(-29+k*11,-56-5*sin(k),5,'#c87a60');
   ov(-2,-8,3,5,gold)
  }
  if(kind==='queen')path('M-26 -61 L-37 -89 L-14 -74 L-11 -100 L2 -73 L20 -86 L13 -61 Z',gold,ink);
  if(kind==='romeo'){
   path('M-41 -48 Q-63 -69 -30 -71 L16 -65 L32 -52 Z',ink,gold);
   path('M-23 -62 Q-38 -98 -76 -80 Q-48 -80 -23 -62',gold)
  }
 }
}
function arm(a,b,cuff,cloth,prop){
 group(0,0,a,1,1,()=>{
  path('M-15 -6 Q-22 15 -12 34 L-10 52 L9 55 L16 19 Q22 -16 -6 -14 Z',cloth,'#a57745');
  path('M-6 -3 Q-16 11 -5 34 M2 -4 Q10 11 5 32',null,bronze,2);
  group(0,50,b,1,1,()=>{
   path('M-10 -6 L-7 46 L8 46 L11 0 Q7 -12 -10 -6 Z',ink,bronze);
   path('M-6 45 Q-16 56 -11 66 L-7 58 L-4 71 L-1 74 L4 71 L9 51 L6 45 Z',ink,gold,1);
   if(cuff)path('M-9 39 L-15 53 L-4 50 L1 54 L13 51 L9 39 Z',cream,ink);
   if(prop)prop()
  });ov(0,0,3,3,gold)
 })
}
function puppet(o){
 let {x,y,scale=1,dir=1,t,kind,head=0,lean=0,a=-.2,b=-.6,walk=0,prop}=o;
 const lady=['juliet','queen','witch'].includes(kind), witch=kind==='witch';
 const cloth=({queen:'#183131',juliet:'#55192c',romeo:'#182539',bottom:'#472022'})[kind]||ink;
 group(x,y,0,scale*dir,scale,()=>{
  let beat=sin(t*6)*walk;
  for(const side of [-1,1])group(8*side,-110,side*beat*.32,1,1,()=>{
   path('M-16 -12 L15 -12 Q21 3 11 36 L6 55 L8 95 Q23 103 32 102 L33 108 Q12 113 -10 108 L-10 99 L-8 91 Q-18 66 -9 51 L-19 13 Z',ink,bronze,1);
   path('M-16 58 L14 58 L11 66 L-17 68',gold)
  });
  if(lady){
   path('M-22 -129 Q-65 -34 -90 -6 Q-67 5 -37 -5 Q-5 4 30 -3 Q52 2 66 -4 Q56 -39 22 -128 Z',cloth,gold);
   for(let j=-3;j<=3;j++)line(5*j,-109,j*20-8,-16,'#825535',1.6);
   path('M-81 -12 Q-19 0 61 -11',null,gold,3)
  }
  group(0,-114+Math.abs(beat)*3,lean,1,1,()=>{
   if(kind==='queen')for(let j=0;j<2;j++)group(-11,-57,-.3+j*.9+.09*sin(t*5),1,1,()=>{
    path('M0 0 Q-30 -104 -136 -93 Q-124 -2 0 0','#173b3699',gold,2);
    path('M0 0 Q-73 -28 -124 -83 M-45 -25 Q-89 -24 -112 -53 M-42 -27 Q-45 -73 -98 -76',null,cream,1.6)
   });
   if(!lady&&kind!=='bottom')path('M-15 -69 Q-56 -55 -57 15 Q-72 68 -107 89 Q-37 109 -6 87 L8 -69 Z',ink,bronze,2);
   group(13,-58,0,1,1,()=>arm(o.rear??-.76+beat*.3,o.bend??-.5,false,ink));
   path('M-20 -71 Q2 -81 22 -69 Q31 -51 18 -24 L17 -12 L33 13 L-32 18 L-21 -10 L-29 -40 Z',cloth,gold);
   if(!lady)path('M-30 7 Q-46 26 -20 37 Q-7 34 2 39 Q31 42 34 18 L27 3 Z',cloth,bronze);
   for(let j=0;j<5;j++)ov(13,-59+j*10,2.2,2.2,gold);
   line(-20,-12,19,-12,gold,4);ov(11,-12,5,5,ink,gold,2);
   group(1,-82,head,1,1,()=>face(kind,t));
   if(!witch)path('M-26 -80 L19 -78 L27 -68 L18 -71 L14 -66 L10 -70 L3 -65 L-4 -69 L-9 -65 L-15 -70 L-21 -67 Z',cream,gold);
   group(-12,-59,0,1,1,()=>arm(a-beat*.35,b,!witch,cloth,prop));
  })
 })
}
