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
// View from the stern. +Z is forward. The lower camera angle leaves clear
// air between the distant prow and the foot of the mainsail.
function vessel(c,yaw,t,turn,seal,actNo){
 c.lineJoin='round';c.lineCap='round';
 const ct=cos(yaw),st=sin(yaw),heel=.035*sin(2*t)-turn*.069,pitch=.019*cos(t*1.22);
 const slope=sin(yaw*1.37),elevation=.166,ce=cos(elevation),se=sin(elevation);
 function q(x,y,z){
  const h=y-x*heel+z*pitch,depth=ct*z-st*x;
  const k=880/(880+ce*depth-se*h);
  return [(x*ct+z*st)*k,(-ce*h-se*depth)*k]
 }
 const ray=(a,b,color=navy,w=1)=>bar(c,q(...a),q(...b),color,w);
 const panel=(pts,col,line=navy,w=.86)=>poly(c,pts.map(p=>q(...p)),col,line,w);
 const node=(p,r,col,edge,w)=>{let a=q(...p);oval(c,...a,r,r,col,edge,w)};
 const trim=['#a9262d','#842936','#133e4b','#44326a'][actNo];
 const mast=[0,184,-14],fore=[0,111,54],tip=[0,41,120];
 // Rail and waterline at each station, aft to forward. All folds share
 // edges. Cull the far side from its projected winding as the ship turns.
 const stations=[
  [-79,27,36,-69,19],[-43,39,28,-38,31],[10,43,24,10,34],
  [57,30,25,53,21],[96,0,31,79,0]
 ];
 const rows=[-1,1].map(d=>stations.map(([z,w,h,f,b])=>[[d*w,h,z],[d*b,0,f]]));
 const between=(a,b,r)=>a.map((x,i)=>mix(x,b[i],r));
 const along=([top,foot],r)=>between(top,foot,r);
 const visible=(a,b,d,side)=>{
  const [u,v]=q(...a),[x,y]=q(...b),[s,r]=q(...d);
  return side*((x-u)*(r-v)-(y-v)*(s-u))>0
 };
 function hull(){
  // A continuous deck bounded by two gunwales, with an inset crease.
  const rails=rows.map(row=>row.map(p=>p[0]));
  const rim=rails[0].concat(rails[1].slice(0,-1).reverse());
  panel(rim,'#a46435');
  panel(rim.map(([x,y,z])=>[x*.87,y-.55,z*.89]),'#67372a',gilt,1.1);
  for(const d of [-1,1]){
   const row=rows[(1+d)/2];
   for(let i=row.length-2;i>=0;i--){
    const a=row[i],b=row[i+1],top=a[0],end=b[0],low=a[1],base=b[1];
    // The diagonal fold is a real edge. No single face spans stern and bow.
    const first=visible(top,end,low,d),second=visible(low,end,base,d);
    const hi=d===1?'#ffedbc':'#efd09a',lo=d===1?'#e4ad62':'#cd8b44';
    if(first)panel([top,end,low],i%2?hi:'#f9d994','#875432',.62);
    if(second)panel([low,end,base],i%2?lo:'#de9e50','#875432',.62);
    if(!first&&!second)continue;
    if(first){
     ray(top,end,navy,2);
     ray(along(a,.08),along(b,.08),gilt,1.6);
     ray(along(a,.15),along(b,.15),bronzeInk,.85);
     for(let j=0;j<4;j++){
      const u=.24+j*.091;
      ray(between(along(a,u),along(b,u),.11),between(along(a,u),along(b,u),.55-.064*j),bronzeInk,.7)
     }
    }
    if(second){
     panel([along(a,.74),along(b,.74),base,low],trim,navy,.7);
     ray(along(a,.82),along(b,.82),gilt,1);
     ray(low,base,navy,1.65);
    }
   }
  }
  // Faceted stern, with the wax seal and lantern on the transom.
  const a=rows[0][0],b=rows[1][0],mid=[0,7,-73];
  panel([a[0],b[0],b[1],a[1]],'#cb8746',navy,1.4);
  panel([a[0],b[0],mid],'#fff2c5',bronzeInk,.9);
  panel([along(a,.78),along(b,.78),b[1],a[1]],trim,navy,.85);
  ray(a[0],b[0],navy,2.4);ray(along(a,.08),along(b,.08),gilt,1.6);
  for(const d of [-1,1])ray([0,7,-74],[d*24,33,-79],gilt,1.5);
  const light=q(0,21,-78);
  oval(c,...light,6.4,6.4,trim,bronzeInk,.92);star(c,...light,5.1,4,ivory);
  lamp(c,...light,14,'#ffb13677')
 }
 function pennant([x,y,z],w){
  // One continuous wind direction. No sign flip as the camera crosses the keel.
  const reach=w===12?43:28;
  const edge=f=>q(x-ct*reach*f,y+sin(t*3.4-7*f)*2.5*f-1.8*f,z-(st*reach+11)*f);
  const upper=Array.from({length:13},(_,j)=>edge(j/12));
  const lower=upper.map(([a,b],j)=>[a,b+w*(1-j/28)]).reverse();
  const notch=edge(.72);notch[1]+=w*.37;
  poly(c,[...upper,notch,...lower],trim,navy,.86);poly(c,upper,null,gilt,.62)
 }
 function pole(at,base){
  ray([0,base,at[2]],at,navy,4.3);ray([0,base,at[2]],at,gilt,1.64);
  oval(c,...q(0,base,at[2]),4.3,1.3,gilt,navy,.9);
  pennant(at,at===mast?12:8);node(at,2.15,gilt,navy,.8)
 }
 function sail(z,y,w,h,slope,main=false){
  // The edges are fixed to the yard. Camber and a shallow travelling
  // ripple vary across the fibre of the paper.
  function surface(x,b){
   let billow=sin(b*Math.PI)*(.19*h+1.5*sin(2.4*t+x*2+b*5));
   return q(w*x*(1+b*.072),y-b*h+4*b*(1-x*x)+b*1.6*sin(4*x+2.6*t),
       z+billow+x*w*slope+2*(1-x*x))
  }
  const pointList=(b,l=-1,r=1)=>Array.from({length:13},(_,i)=>surface(mix(l,r,i/12),b));
  const side=d=>Array.from({length:15},(_,i)=>surface(d,(i+1)/16));
  const outline=[...pointList(0),...side(1),...pointList(1).reverse(),...side(-1).reverse()];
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
   group(c,x,y,0,max(.33,ct+st*slope),1,()=>{
    star(c,0,0,22,16,gilt,.51);oval(c,0,0,13,13,trim,navy,.8);
    star(c,0,0,11,seal===1?5:8,ivory,.34);oval(c,0,0,3,3,gilt)
   })
  }
  bar(c,surface(-1.10,0),surface(1.10,0),navy,3);bar(c,surface(-1.10,0),surface(1.10,0),gilt,1);
  for(const d of [-1,1]){
   const end=surface(d,1);bar(c,end,q((main?38:32)*d,main?28:25,z-17),navy,.78);
   bar(c,surface(1.08*d,0),q(0,y+16,z),navy,.82)
  }
 }
 // Render the opaque hull exactly once, then the forward rig, then the
 // main rig. The bow, foresail and foremast pennant stay behind the mainsail.
 hull();
 ray([0,29,87],tip,navy,2.7);ray([0,29,87],tip,gilt,1.12);
 ray(tip,fore);ray(mast,fore);
 panel([[0,99,58],[0,45,65],[0,47,114]],'#fff1c3');
 panel([[0,99,58],[0,47,114],[3,55,101]],'#e1af68',bronzeInk,.63);
 for(let j=0;j<5;j++)ray([0,53+j*5,68],[0,55+j*5,97-j*5],bronzeInk,.66);
 pole(fore,25);
 sail(54,94,32,43,.18*slope);
 for(const d of [-1,1]){
  ray([d*26,36,-79],mast,navy,.8);
  const rail=rows[(1+d)/2];
  for(let j=0;j<3;j++)ray(between(rail[1][0],rail[2][0],j*.24),[0,151,-14],navy,.68)
 }
 pole(mast,28);
 sail(-14,119,57,60,-.10*slope,true);
 sail(-14,164,38,39,.048*slope);
}
const bronzeInk='#80492c';
function ship(c,v,w,h,still,t){
 const s=min(h/830,w/536)*(v.mode==='port'?1.12:1);
 const bob=still?0:sin(t*2.7)*1.65,dx=w*v.x,dy=h*(.747-.045*v.lift)+bob;
 const yaw=clamp(.47*cos(t*.25)+v.turn*.61+(v.x-.5)*1.26,-1.06,1.06);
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
 oval(c,dx,dy+4*s,68*s,11*s,'#12102599');lamp(c,dx,dy-74*s,145*s,'#140815a8');
 group(c,dx,dy,roll,s,s,()=>vessel(c,yaw,t,v.turn,v.path[0],v.current));
 for(let j=0;j<16;j++){
  const x=dx+s*(rnd(j*23)-.5)*142, y=dy+s*(rnd(j)*12+2+sin(t*4+j)*2.4);
  bar(c,[x,y],[x+s*11,y],j%4===2?ivory:'#fed694ad',s*1.2)
 }
}
