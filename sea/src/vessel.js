'use strict';
const TAU=Math.PI*2,{sin,cos,abs,sqrt,exp,min,max}=Math;
const navy='#171629',gilt='#edb756',ivory='#fff3cb';
function rnd(i){let s=sin(i*127.17+32.88)*42724.6501;return s-Math.floor(s)}
function group(c,x,y,a,sx,sy,f){
 c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);f();c.restore()
}
function fade(c,a,fn){if(a<=0)return;const saved=c.globalAlpha;c.globalAlpha*=clamp(a);fn();c.globalAlpha=saved}
function poly(c,p,col,stroke=undefined,w=1){
 c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);
 if(col){c.closePath();c.fillStyle=col;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
}
function oval(c,x,y,w,h,col,rim,sw=1){
 c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
 if(col){c.fillStyle=col;c.fill()}if(rim){c.lineWidth=sw;c.strokeStyle=rim;c.stroke()}
}
function bar(c,a,b,col,w=1){poly(c,[a,b],null,col,w)}
function gradient(c,x,y,u,v,...cols){
 const g=c.createLinearGradient(x,y,u,v);cols.forEach((z,i)=>g.addColorStop(i/(cols.length-1),z));return g
}
function lamp(c,x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function star(c,x,y,size,n,color,tip=.24,a=0){
 let points=[];
 for(let k=0;k<2*n;k++)points.push([x+sin(a+Math.PI*k/n)*size*(k%2?tip:1),y+cos(a+Math.PI*k/n)*size*(k%2?tip:1)]);
 poly(c,points,color)
}
function type(c,word,x,y,font,color,w=5000){
 c.fillStyle=color;c.font=font;c.textAlign='center';c.textBaseline='middle';c.fillText(word,x,y,w)
}
// A folded manuscript hull with two masts. The same 3D coordinates locate
// spar ends, fabric, shrouds and flags, even while the ship heels.
function vessel(c,yaw,t,turn,seal,actNo){
 c.lineJoin='round';c.lineCap='round';
 const ct=cos(yaw),st=sin(yaw),list=.05*sin(2*t)-turn*.12,pitch=.031*cos(t*1.22);
 const near=st<0?-1:1;
 function q(x,y,z){
  const h=y-x*list+z*pitch;
  const d=(ct*z-st*x)*.945-.313*h,k=785/(785+d);
  return [(x*ct+z*st)*k,(-.952*h-(ct*z-st*x)*.304)*k]
 }
 const ray=(a,b,color=navy,w=1)=>bar(c,q(...a),q(...b),color,w);
 const panel=(pts,col,line=navy,w=.86)=>poly(c,pts.map(p=>q(...p)),col,line,w);
 const node=(p,r,col,edge,w)=>{let a=q(...p);oval(c,...a,r,r,col,edge,w)};
 const trim=['#a9262d','#842936','#133e4b','#44326a'][actNo];
 const tip=[0,46,126],mast=[0,171,-16],fore=[0,119,56],stern=[0,42,-81];
 // Interior, foredeck, and folded bow.
 panel([[0,42,-81],[-45,31,-12],[0,42,102],[45,31,-12]],'#a36a3d');
 for(const d of [-near,near]){
  panel([[0,0,-67],[d*32,2,-8],[0,6,74],[0,42,102],[d*45,31,-12],[0,42,-81]],'#d4a05b');
  panel([[0,42,102],[d*32,2,-8],[d*45,31,-12]],d>0?'#f3dc9f':'#b37a46');
  panel([[0,42,-81],[d*45,31,-12],[d*32,2,-8]],'#ffe4a0');
 }
 ray([0,24,32],tip,'#37222a',3);ray([0,26,32],tip,gilt,.86);
 for(const v of [mast,fore]){
  ray([0,10,v[2]],v,'#2c1720',4);ray([0,10,v[2]],v,gilt,1.55);node(v,2.4,gilt,navy)
 }
 ray(tip,fore);ray(stern,mast);ray(mast,fore);
 for(const d of [-near,near])for(let k=0;k<3;k++)ray([d*(25+k*5),32,-44+k*14],[0,148,-16],navy,.68);
 panel([[0,108,56],[1,43,72],[0,48,122]],ivory);
 panel([[0,108,56],[0,48,122],[4,63,99]],'#e0b676');
 for(let k=0;k<5;k++)ray([1,57+k*4,70],[1,59+k*4,103-k*4],bronzeInk,.74);
 function sail(z,y,w,h,slope,main=false){
  // The edges are fixed to the yard. Camber and a shallow travelling
  // ripple vary across the fibre of the paper.
  function surface(x,b){
   let billow=sin(b*Math.PI)*(.19*h+1.5*sin(2.4*t+x*2+b*5));
   return q(w*x*(1+b*.072),y-b*h+4*b*(1-x*x)+b*1.6*sin(4*x+2.6*t),
       z+billow+x*w*slope+2*(1-x*x))
  }
  const pointList=(b,l=-1,r=1)=>Array.from({length:13},(_,i)=>surface(mix(l,r,i/12),b));
  const outline=[...pointList(0),...pointList(1).reverse()];
  const [x1,y1]=surface(0,0),[x2,y2]=surface(0,1);
  poly(c,outline,gradient(c,x1,y1,x2,y2,'#9c663b','#f5d49b','#fff8d6','#fff6cc','#dcaa68'),navy,1.4);
  for(let j=0;j<20;j++){
   const b=j/20;
   poly(c,[surface(-1,b),surface(-1,b+.05),surface(-.92,b+.05),surface(-.92,b)],'#98643272');
   poly(c,[surface(.94,b),surface(.94,b+.05),surface(1,b+.05),surface(1,b)],'#fff5cb')
  }
  for(const b of [.072,.92])poly(c,pointList(b),null,'#79451f',.9);
  for(let j=-1;j<=1;j++)poly(c,Array.from({length:13},(_,k)=>surface(j*.91,k/12)),null,'#aa702f',.6);
  for(let j=0;j<(main?12:6);j++){
   let b=.125+j*(main?.065:.13);
   for(let k=0;k<17;k++){
    let x=-.83+k*.099;
    if(main&&abs(x)<.41&&abs(b-.51)<.29)continue;
    if(rnd(j*13+k)>.13)bar(c,surface(x,b),surface(x+.072,b+.017*rnd(j+k)),'#442133bc',.64+rnd(k*23+j)*.55);
   }
  }
  if(main){
   const [x,y]=surface(0,.52);
   group(c,x,y,0,max(.58,ct-st*slope),1,()=>{
    star(c,0,0,22,16,gilt,.51);oval(c,0,0,13,13,trim,navy,.8);
    star(c,0,0,11,seal===1?5:8,ivory,.34);oval(c,0,0,3,3,gilt)
   })
  }
  bar(c,surface(-1.10,0),surface(1.10,0),navy,3);bar(c,surface(-1.10,0),surface(1.10,0),gilt,1);
  for(const d of [-1,1]){
   const end=surface(d,1);bar(c,end,q(34*d,22,z-17),navy,.78);
   bar(c,surface(1.08*d,0),q(0,y+16,z),navy,.82)
  }
 }
 sail(56,97,32,49,.26*near);
 sail(-16,108,57,66,-.105*near,true);
 sail(-16,151,38,37,.075*near);
 // Aft folds, gilded piping and script marks.
 for(const d of [-near,near]){
  let from=[0,0,-67],to=[d*32,2,-8],e=[d*45,31,-12],rear=[0,42,-81];
  panel([from,to,e,rear],d===near?'#fbe4b0':'#d69a5d');
  panel([from,[d*7,30,-67],e],d===near?'#ce9350':'#9f6036');
  panel([from,to,[0,42,102],e],d===near?'#ffeabb':'#c68b51');
  panel([from,to,[d*33,9,-7],[0,6,-69]],trim);
  ray(rear,e,gilt,1.6);ray(from,to,'#2a1825',2.2);
  for(let k=0;k<6;k++)ray([d*(5+k),16+k*2.2,-57],[d*(17+k),17+k*2.2,-41],bronzeInk,.8)
 }
 panel([[-16,34,-57],[0,52,-88],[16,34,-57],[0,5,-68]],'#fff0bf');
 const lantern=q(0,26,-69);oval(c,...lantern,5,5,trim,gilt,1);star(c,...lantern,4,4,ivory);
 lamp(c,...lantern,22,'#ff9a2999');
 function pennant([x,y,z],w){
  const edge=f=>q(x-46*f*near,y+sin(t*3.4-7*f)*3-3*f,z-33*f);
  let first=Array.from({length:13},(_,j)=>edge(j/12));
  let tail=first.map(([a,b],j)=>[a,b+w*(1-j/23)]).reverse();tail.unshift(edge(.8));
  poly(c,first.concat(tail),trim,navy,.9);poly(c,first,null,gilt,.72)
 }
 pennant(mast,13);pennant(fore,8)
}
const bronzeInk='#80492c';
function ship(c,v,w,h,still,t){
 const s=min(h/830,w/536)*(v.mode==='port'?1.12:1);
 const bob=still?0:sin(t*2.7)*1.65,dx=w*v.x,dy=h*(.747-.045*v.lift)+bob;
 const yaw=.52*cos(t*.25)+v.turn*.69+(v.x-.5)*1.4;
 const roll=.012*sin(t*2.3)+v.turn*.09;
 for(let j=0;j<32;j++){
  const f=(j/32+v.run*.38)%1;
  const tx=dx+s*(sin(j*7)*3-f*v.turn*133);
  for(let k of [1,-1]){
   fade(c,.85*(1-f),()=>bar(c,[tx+s*k*(32+f*81),dy+s*f*100],[tx+s*k*(26+f*74),dy+s*(f*99-6)],j%4===0?ivory:'#a2d5cc',s*(.7+rnd(j)*1.4)))
  }
 }
 // Reflected silhouette, a pool of ink and the stern lantern.
 fade(c,.22,()=>group(c,dx,dy,-roll,s,-s*.58,()=>vessel(c,yaw,t,v.turn,v.path[0],v.current)));
 oval(c,dx,dy,69*s,9*s,'#12102599');lamp(c,dx,dy-74*s,145*s,'#140815a8');
 group(c,dx,dy,roll,s,s,()=>vessel(c,yaw,t,v.turn,v.path[0],v.current));
 for(let j=0;j<16;j++){
  const x=dx+s*(rnd(j*23)-.5)*142, y=dy+s*(rnd(j)*12-6+sin(t*4+j)*2.4);
  bar(c,[x,y],[x+s*11,y],j%4===2?ivory:'#fed694ad',s*1.2)
 }
}
