'use strict';
const treeSeeds=Array.from({length:14},(_,i)=>[rnd(i*41.5),rnd(i*4.18),rnd(153*i+4)]);
function tree(c,s){
 const charcoal='#100e19';
 function branch(x,y,a,len,thick,deep,seed){
  let top=[x+sin(a)*len,y-cos(a)*len];
  let middle=[x+len*sin(a)*.46+(rnd(seed)-.5)*len*.49,y-cos(a)*len*.54];
  const dark=deep>1?charcoal:'#201223';
  poly(c,[[x,y],middle,top],null,dark,thick);
  if(deep>=2)bar(c,[x-thick*.32,y], [middle[0]-.36*thick,middle[1]],'#e9af6a7c',thick*.13);
  if(deep===0){
   const r=4+4*rnd(seed);
   let canopy=[];
   for(let i=0;i<18;i++)canopy.push([top[0]+r*cos(i*TAU/18)*(1+rnd(i+seed)*.59),top[1]+r*.84*sin(i*TAU/18)*(1+rnd(i-seed)*.72)]);
   poly(c,canopy,dark,'#39232a',.42);
   for(let i=0;i<4;i++)bar(c,[top[0]-r+i,top[1]+i*1.3],[top[0]-r*.6+i,top[1]-2+i*1.3],'#efd29a5c',.6);
   return
  }
  for(let j of [-1,1]){
   let k=seed*21+j*27;
   branch(...top,a+j*(.18+.65*rnd(k+58)),len*(.6+.27*rnd(k)),thick*.6,deep-1,k)
  }
  if(deep===4)branch(...middle,a-.98+1.96*rnd(seed+6),len*.77,thick*.52,deep-1,seed+233)
 }
 branch(0,1,(s-.5)*.27,32,6.5,4,129*s);
 poly(c,[[-14,1],[-5,-2],[-1,-12],[5,-3],[19,1]],charcoal);
}
function envelopePaper(c){
 const leaf=[[-13,-8],[13,-8],[13,8],[-13,8]];
 poly(c,leaf,'#fff6d1',navy,.8);poly(c,[[-13,-8],[0,2],[13,-8]],'#eacd97',navy,.65);oval(c,0,2,2,2,'#b0382c')
}
function avian(c,x,y,s,f,light){
 const a=cos(f)*6;
 group(c,x,y,.17*sin(f*.2),s,s,()=>{
  for(let side of [-1,1]){
   poly(c,[[0,1],[side*3,a-.9],[side*12,a*1.75-1],[side*7,a*1.43+1],[side*4,a+.9],[0,3]],light)
  }
  oval(c,0,1.6,1.5,2.2,light)
 })
}
function butterfly(c,x,y,s,t,color){
 group(c,x,y,.37*sin(t),s,s,()=>{
  for(let d of [-1,1])group(c,0,0,0,d*(.2+abs(cos(t))),1,()=>{
   poly(c,[[0,0],[3,-5],[11,-8],[9,-2],[4,0],[7,4],[4,6],[1,4]],color,navy,.45);
   bar(c,[1,0],[8,-5],gilt,.65)
  });
  bar(c,[0,-3],[0,5],navy,1.2)
 })
}
function nightBloom(c,x,y,s,t){
 group(c,x,y,t,s,s,()=>{
  for(let j=0;j<8;j++)group(c,0,0,TAU*j/8,1,1,()=>{
   oval(c,0,7,3.6,9,j%3?'#faebe2':'#ffb49f','#bc7470',.4)
  });
  oval(c,0,0,4,4,gilt,navy,.5)
 })
}
function prop(c,spell,x,y,s,t){
 group(c,x,y,sin(t*1.2)*.11,s,s,()=>{
  lamp(c,0,0,129,'#fdc67466');
  if(spell==='crown'){
   poly(c,[[-48,19],[-55,-27],[-27,-7],[-22,-39],[-9,-11],[0,-48],[13,-11],[24,-39],[30,-9],[56,-26],[46,19]],gilt,navy,2);
   for(let j=-2;j<=2;j++){star(c,j*21,4,6,4,'#822023');bar(c,[j*22-12,14],[j*22+2,-4],navy,1)}
   bar(c,[-46,21],[46,21],ivory,3);
  }else if(spell==='blade'){
   group(c,0,0,t*2.37,1,1,()=>{
    poly(c,[[0,-82],[7,-57],[5,20],[-5,20],[-7,-57]],ivory,navy,1.7);
    poly(c,[[0,-82],[7,-57],[5,20],[0,20]],'#8e988c');
    bar(c,[-27,19],[27,19],gilt,6);bar(c,[0,23],[0,53],navy,7);oval(c,0,57,6,6,gilt)
   })
  }else if(spell==='flame'){
   poly(c,[[-8,0],[8,0],[7,52],[-7,52]],ivory);oval(c,0,52,25,5,gilt,navy,1);
   lamp(c,0,-20,72,'#fff198ef');oval(c,0,-16,6,15,ivory)
  }else if(spell==='quill'){
   poly(c,[[-34,47],[0,-27],[27,-60],[52,-70],[46,-41],[23,-16],[32,-16],[14,0],[1,2],[7,4]],ivory,navy);
   bar(c,[-47,69],[37,-54],gilt,3);
   for(let j=0;j<10;j++)bar(c,[-22+j*5,30-j*7],[j*5-14,30-j*8],navy,.72)
  }else if(spell==='break'){
   for(let i of [-1,1])group(c,2*i,0,-i*t*.38,1,1,()=>{
    bar(c,[0,0],[0,i*69],navy,9);bar(c,[1,0],[1,i*69],gilt,2);
    if(i<0)star(c,0,-77,15,6,ivory)
   })
  }else if(spell==='blood'){
   poly(c,[[-13,46],[-16,21],[-37,-12],[-34,-17],[-18,-5],[-28,-44],[-22,-48],[-8,-20],[-10,-58],[-4,-61],[1,-21],[7,-57],[13,-54],[9,-16],[21,-42],[25,-37],[18,1],[11,22],[14,46]],'#751326',gilt,1.3);
   for(let i=-1;i<=1;i++)oval(c,i*10,50+32*((t+i*2.23)%1),2,5,'#b51721')
  }
 })
}
function enchant(c,v,w,h,still,t){
 const sea=v.current,sp=v.echo,k=min(h/720,w/590),age=v.tick,u=clamp(age/4.78),phase=still?.48:u;
 const hot=sp?ease(u,0,.13)*(1-ease(u,.68,1)):0;
 const left=v.ink<.5,dir=left?1:-1,origin=v.ink*w;
 const t2=still?2.1:age;
 // Omen of Birnam when the messenger's words appear.
 const arch=v.mode==='gate'&&sea===1;
 if(arch||sp==='forest'){
  const f=arch?ease(age,1.36,2.8)*(1-ease(age,5.9,7.04)):hot;
  fade(c,f,()=>{
   for(let i=0;i<treeSeeds.length;i++){
    let [a,b,d]=treeSeeds[i],y=h*(.508+b*.081),x=((a+t2*.052)%1.2-.1)*w;
    let scale=(.6+b*.94)*k;
    fade(c,.48,()=>{for(let j=0;j<16;j++){
      let shift=sin(j+t2*6)*5,sz=(7+j*.88)*scale;
      bar(c,[x-sz+shift,y+j*1.85*scale],[x+sz+shift,y+j*1.85*scale],'#1b1525',1.68*scale)
    }});
    group(c,x,y,.032*sin(t2*3+i),scale,scale,()=>tree(c,d));
    bar(c,[x-scale*32,y+4],[x+scale*17,y+4],'#f4b77b9f',1.3)
   }
  })
 }
 if((sp==='thunder'||sp==='break')&&!still){
  fade(c,hot*(.3+.43*cos(t2*2.5)),()=>{
   for(let j=0;j<3;j++){
    const points=Array.from({length:18},(_,i)=>[(j===0?.5:j===1?.1:.88)*w+(rnd(50*j+i)-.5)*w*.082,(.02+.027*i)*h]);
    poly(c,points,null,'#fcea8270',8);poly(c,points,null,ivory,2)
   }
  })
 }
 for(let i=0;i<(sea===2?42:12);i++){
  const tx=(rnd(i*34)+.05*sin(t*.7+i))*w,ty=(.15+.5*rnd(128*i)+sin(t*.77+i)*.04)*h;
  if(sea===1)avian(c,tx,ty*.72,k*(.33+rnd(i)),t*4+i,navy);
  if(sea===0&&i<7)avian(c,tx,ty*.46+.08*h,k*(.29+rnd(i)*.42),t*3+i,'#1c1c36');
  if(sea===2){lamp(c,tx,ty,14*k,'#b5ffa65f');star(c,tx,ty,(2+sin(t*2+i))*k,4,ivory)}
  if(sea===3&&!still)for(let j=0;j<6;j++){
   let x=w*rnd(15*j+i)-22*sin(t),y=h*((t*1.2+rnd(73*j+i))%1);
   bar(c,[x,y],[x-6*k,y+21*k],'#ffeede75',1)
  }
 }
 if(!sp||hot<=0)return;
 fade(c,hot,()=>{
  const tx=mix(origin,w*.5,ease(phase,0,.5)),ty=mix(h*.615,h*.31,ease(phase,0,.47));
  if(['flame','blood','quill','blade','break','crown'].includes(sp))prop(c,sp,tx,ty,k*1.13,t2);
  const sentence=lines[v.n-1][v.path[v.n-1]][2];
  for(let i=0;i<40;i++){
   let a=rnd(i*4+1.3),b=rnd(i+6.22),r=rnd(3.917*i+18);
   let f=clamp(phase*1.64-b*.67),x=mix(origin,w*(1.28*a-.14),ease(f))+.042*w*sin(TAU*f+i);
   let y=mix(h*.69,h*(b*.48+.05),ease(f))-.11*h*sin(f*3.14)+8*k*cos(t2+i);
   let z=k*(.54+r*1.24);let p=t2*1.43+i;
   fade(c,.4+.6*r,()=>star(c,x,y,z*3,4,ivory));
   if(!f)continue;
   if(sp==='crows')avian(c,x,y,z*1.9,4*p,navy);
   if(sp==='wings')avian(c,x,y,z*1.65,3*p,ivory);
   if(sp==='moths')butterfly(c,x,y,z*1.24,p*3,ivory);
   if(sp==='flowers'&&i%2===0)nightBloom(c,x,y,z*.82,p*.53);
   if(sp==='petals')group(c,x,y,p*2,z,z,()=>{oval(c,0,0,7,3.7,i%2?'#de415d':'#ffa4aa','#ffdcac',.67)});
   if(sp==='lamps'&&i%3===0){
    lamp(c,x,y,39*z,'#ffcf42bc');oval(c,x,y,6*z,9*z,ivory,gilt,1.5);bar(c,[x-4*z,y+9*z],[x+4*z,y+9*z],navy,2)
   }
   if(sp==='eyes'&&i%2===0){
    group(c,x,y,.15*sin(i),z,z,()=>{poly(c,[[-14,0],[-4,-6],[4,-6],[14,0],[4,6],[-4,6]],ivory,gilt);oval(c,0,0,4,5,navy)})
   }
   if(sp==='music'||sp==='letters'||sp==='echo'){
    type(c,sp==='music'?'♪':sentence[i%sentence.length],x,y,'italic '+(z*20)+'px Georgia',ivory)
   }
   if((sp==='pages'||sp==='paper')&&i%3===0)group(c,x,y,p,z,z,()=>envelopePaper(c));
   if(sp==='ashes')bar(c,[x,y],[x+2*k,y+3*k],navy,3);
   if(sp==='stars'&&i%2===0){
    lamp(c,x,y,z*18,'#ffcf6dbb');star(c,x,y,z*10,4,ivory,.11,p*.23)
   }
   if((sp==='ripples'||sp==='echo')&&i%5===0)oval(c,tx,h*.66,w*f*.52,h*f*.12,null,'#fff4bead',1.2);
   if((sp==='wind'||sp==='thread')&&i%4===0){
    const pts=Array.from({length:70},(_,j)=>[w*j/69,h*(.52-(sp==='thread'?.33*f:.05)+.075*sin(j*.14+t2+i))]);
    poly(c,pts,null,'#fef4c48a',z)
   }
  }
 })
}
function marks(c,v,w,h,z,t){
 if(v.mode!=='sail')return;
 const small=w<610;
 for(let j=0;j<2;j++){
  let x=w*target(j),y=h*.667+sin(t*1.3+j)*2;
  const sz=clamp(min(w*.057,h*.052),19,42);
  const text=lines[v.n][j][z],d=clamp(1-abs(v.x-target(j))/.21);
  const l=min(w*.216,max(60,sz*(z?1.7:text.length*.29+.9)));
  fade(c,v.light*(1-.83*d),()=>{
   for(let i=0;i<3;i++){
    const wave=(t*.43+i*.33)%1;
    fade(c,.69*(1-wave),()=>oval(c,x,y+h*.08,l*(.4+.6*wave),wave*h*.026,null,'#ffeab1',1.36))
   }
   group(c,x,y,0,l/109,sz/34,()=>{
    lamp(c,0,1,137,'#07101af7');lamp(c,0,1,96,'#150f21fb');
   });
   fade(c,.35,()=>group(c,x,y+sz*.86,0,1,-.47,()=>{
    type(c,text,0,0,'italic '+sz+'px Georgia, serif',gilt,l*1.92)
   }));
   c.shadowColor='#000417';c.shadowBlur=7;
   type(c,text,x,y,'italic '+sz+'px Georgia, "Songti TC", serif',ivory,l*1.92);
   c.shadowBlur=0;
   const k=sz*.41;
   star(c,x,y-1.22*sz,k,4,gilt,.20);star(c,x,y-1.22*sz,k*.63,4,'#ffffff');
   oval(c,x,y-1.22*sz,k*.7,k*.7,null,gilt,1);
   for(let dir of [-1,1])bar(c,[x+dir*k*1.4,y-sz*1.22],[x+dir*l*.80,y-sz*1.22],'#ffdaa2b9')
  })
 }
}
function drawDeck(c,v,w,h,z=0,still=false){
 let t=still?1:v.t;c.lineCap='round';c.lineJoin='round';
 const fill=gradient(c,0,0,0,h*.18,'#020a20bd','#01081900');c.fillStyle=fill;c.fillRect(0,0,w,h*.18);
 enchant(c,v,w,h,still,t);
 ship(c,v,w,h,still,t);
 // Wake carries type back from the stern.
 for(let j=0;j<24;j++){
  const a=(j/24+v.run*.168)%1,d=j%2?1:-1;
  let x=w*v.x+(min(h,w)*(.017+.213*a)*d)-a*h*v.turn*.18;
  let y=h*(.77+.26*a)-v.lift*.04*h;
  const words=v.n?poem(v.path,z).at(-1):works[v.current][3+z];
  fade(c,(1-a)*.78,()=>group(c,x,y,-d*.34,1,1,()=>{
   type(c,words[j%words.length],0,0,'italic '+clamp((.017+a*.022)*h,10,26)+'px Georgia',ivory)
  }))
 }
 marks(c,v,w,h,z,t);
 c.fillStyle=gradient(c,0,h*.736,0,h,'#030c1a00','#050b20aa','#030917ee');c.fillRect(0,h*.736,w,h*.264)
}
