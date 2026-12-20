'use strict';
// Screen-space inverse perspective. Sample four wavelengths at a travelling
// world point, then sample the horizon in the reflected direction.
const oceanSource=`
varying vec2 st;
uniform sampler2D beforeSky,afterSky,grain;
uniform vec2 size;
uniform float time,travel,oldAct,newAct,turn,boat,horizon,morph,burst,where,calm,rise;
const vec3 gold=vec3(1.,.78,.38);
vec3 deep(float a){
 if(a<.5)return vec3(.008,.075,.135);
 if(a<1.5)return vec3(.063,.026,.058);
 if(a<2.5)return vec3(.004,.081,.108);
 return vec3(.039,.049,.137);
}
float coast(float a){return a<1.5?.898:(a<2.5?.925:.934);}
float column(vec2 uv){
 return texture2D(grain,uv).r;
}
float field(vec2 p){
 vec2 u=p*vec2(.0027,.016);
 float b=time*.0021;
 float a=column(u*.31+vec2(b*.9,-b*.47))-.5;
 float m=column(u+vec2(b,b*.31)+a*.0032)-.5;
 float c=column(u*vec2(3.41,2.48)+vec2(-b*2.,b*2.1)+m*.0042)-.5;
 return a*.57+m*.51+c*.32;
}
float envelope(vec2 q){
 // A wash of fresh ink descends through the reflection after reaching the shore.
 float h=morph*1.63-.14-q.y*.37-.13*sin(q.x*4.+.3)+.08*column(q*1.7);
 return smoothstep(.01,.94,h);
}
vec3 scenery(vec2 uv,float f){
 vec2 p=clamp(uv,.0001,.9999);
 return mix(texture2D(beforeSky,p*vec2(1.,coast(oldAct))).rgb,
 texture2D(afterSky,p*vec2(1.,coast(newAct))).rgb,f);
}
void main(){
 vec2 q=vec2(st.x,1.-st.y);
 float ar=size.x/size.y;
 float ch=envelope(q);
 float chapter=mix(oldAct,newAct,ch);
 float wind=(1.-calm)*(.5+.5*smoothstep(2.1,3.,chapter));
 float span=min(.998,ar/(2.93*horizon));
 float x=.5+(q.x-.5)*span*(.965-.045*rise)+(.5-boat)*(.04+.18*(1.-span))+.006*turn;
 float y=(q.y-horizon)/(1.-horizon);
 vec3 col;
 if(y<=0.){
  float vertical=clamp(ar/(2.93*horizon),1.,1.27);
  col=scenery(vec2(x,1.+(q.y/horizon-1.)/vertical),ch);
 }else{
  float depth=1./(.065+y);
  float side=(q.x-.5)*ar;
  vec2 world=vec2(side*depth*1.51,depth+travel*.16);
  float flow=field(world+vec2(.14*sin(world.y*3.1),.08*sin(world.x*5.3)));
  float fine=column(world*vec2(.011,.121)+vec2(flow*.008,time*.003));
  float wave=flow*(.5+.9*wind)+.105*(fine-.5);
  float width=1.-exp(-y*11.);
  float trail=(q.y-.745);
  float along=abs((q.x-boat)*ar+turn*trail*.34);
  float wake=exp(-abs(along-max(0.,trail)*.56)*105.)*smoothstep(-.025,.05,trail)*(1.-smoothstep(.11,.32,trail));
  float r=length(vec2((q.x-where)*ar,(q.y-.723)*1.84));
  float swell=sin(r*95.-burst*11.)*exp(-abs(r-burst*.34)*22.)*(1.-smoothstep(.1,2.8,burst))*step(0.,burst);
  float refY=abs(y*(.88+.18*y)+width*(wave*.48+fine*.016+swell*.04+wake*.029));
  vec3 sky=scenery(vec2(x+width*(wave*.093+sin(flow*56.)*.002)*span,1.-min(.998,refY)),ch);
  vec3 sea=mix(deep(oldAct),deep(newAct),ch);
  float sun=exp(-abs((x-.5)+wave*.21*width)*mix(75.,11.,width));
  float weight=mix(.94,.34,pow(y,.54));
  col=mix(sea,sky,weight);
  float gleam=smoothstep(.51,.89,fine+flow*.5)*smoothstep(.0,.2,y);
  col+=sun*gold*(.40+gleam*.72)*(.44+.56*sky.r)*mix(.73,.25,smoothstep(1.,2.,chapter));
  col+=mix(vec3(.21,.66,.76),vec3(.93,.35,.19),max(0.,1.-abs(chapter-1.)))*(.06+gleam*.29)*max(0.,.77+flow)*width;
  float edge=abs(sin((world.y+flow*.049)*118.));
  col+=gold*gleam*width*(.14+.41*sun)*smoothstep(.90,.98,edge);
  col+=gold*(.65+wake)*max(swell,0.)*.48+gold*wake*(.15+fine*.45);
  col*=1.-smoothstep(.50,1.11,y)*.72;
 }
 float fibre=column(q*size/255.);
 col+=.046*(fibre-.5);
 col*=1.-.20*dot((q-.5)*1.45,(q-.5)*1.45);
 gl_FragColor=vec4(col,1.);
}`;
function noiseBytes(){
 let seed=909;
 const pixels=new Uint8Array(256*256*4);
 for(let n=0;n<pixels.length;n+=4){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  pixels[n]=pixels[n+1]=pixels[n+2]=seed>>>24;pixels[n+3]=255
 }
 return pixels
}
function waterUniforms(v,reduced){
 return {time:reduced?0:v.t,travel:reduced?0:v.run,oldAct:v.last,newAct:v.current,
  turn:reduced?0:v.turn,boat:v.x,horizon:.49,morph:v.phase,burst:v.mode==='ink'&&!reduced?v.tick:-1,
  where:v.ink,calm:+reduced,rise:reduced?0:(v.n%4+(v.mode==='sail'?v.tick/(3+v.tick):0))/4}
}
function waves(canvas,plates){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:false});
 if(!gl)return null;
 function shader(k,src){
  let s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s
 }
 let p=gl.createProgram();
 gl.attachShader(p,shader(gl.VERTEX_SHADER,'attribute vec2 pos;varying vec2 st;void main(){gl_Position=vec4(pos,0.,1.);st=.5+.5*pos;}'));
 gl.attachShader(p,shader(gl.FRAGMENT_SHADER,'precision highp float;\n'+oceanSource));gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 gl.useProgram(p);const ids={};
 function id(n){return ids[n]||(ids[n]=gl.getUniformLocation(p,n))}
 const pos=gl.getAttribLocation(p,'pos');gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const tex=(source)=>{
  const a=gl.TEXTURE_2D,o=gl.createTexture();gl.bindTexture(a,o);
  for(const v of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(a,v,source?gl.CLAMP_TO_EDGE:gl.REPEAT);
  for(const v of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(a,v,gl.LINEAR);
  if(source)gl.texImage2D(a,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  else gl.texImage2D(a,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,noiseBytes());
  return o
 };
 const maps=plates.map(tex),noise=tex(null);
 for(const [i,k] of ['beforeSky','afterSky','grain'].entries())gl.uniform1i(id(k),i);
 return u=>{
  gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(id('size'),canvas.width,canvas.height);
  for(let k in u)gl.uniform1f(id(k),u[k]);
  [maps[u.oldAct],maps[u.newAct],noise].forEach((t,n)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t)});
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
function flatSea(canvas,plates){
 const c=canvas.getContext('2d'),edge=[685,685,706,712];
 return u=>{
  const w=canvas.width,h=canvas.height,cut=h*.49;
  for(const i of [u.oldAct,u.newAct]){
   const p=plates[i],sw=Math.min(p.width,w*edge[i]/cut),left=(p.width-sw)*(.5+(.5-u.boat)*.16);
   c.globalAlpha=i===u.oldAct?1:u.morph;
   c.drawImage(p,left,0,sw,edge[i],0,0,w,cut+1);
   for(let y=0;y<h-cut;y+=3){
    let d=y/(h-cut),flow=Math.sin(101*d+u.time)*Math.cos(87*d-u.time*.73)+.42*Math.sin(510*d);
    let k=clamp(1-d-.1*flow*d,0,.99);
    c.drawImage(p,left,k*edge[i],sw,3,-w*.045+flow*w*.024*d,cut+y,w*1.09,3.2)
   }
   if(u.newAct===u.oldAct)break
  }
  c.globalAlpha=1;const grd=c.createLinearGradient(0,cut,0,h);grd.addColorStop(0,'#02102230');grd.addColorStop(1,'#051326f9');
  c.fillStyle=grd;c.fillRect(0,cut,w,h-cut)
 }
}
