// Capture the real projected polygons in the order Canvas paints them.
// Compare the deck rim to the whole lower contour of the mainsail, including
// the corners. The projection already includes pitch, heel and cloth motion.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync('sea/src/'+name+'.js','utf8');
const shapes=[];
const ctx={
 globalAlpha:1,beginPath(){},moveTo(){},lineTo(){},closePath(){},ellipse(){},
 fill(){},stroke(){},fillRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},
 createLinearGradient(){return {cloth:true,addColorStop(){}}},
 createRadialGradient(){return {addColorStop(){}}}
};
const draw=vm.runInNewContext(read('folio')+'\n'+read('vessel')+`
 const original=poly;
 poly=(c,points,fill,...rest)=>{
  if(fill)shapes.push({points,fill});
  original(c,points,fill,...rest)
 };
 vessel`,{shapes});

// The vertical gap between two linear segments has its minimum at one of
// the endpoints of their common horizontal extent.
function clearance(deck,sail){
 let gap=Infinity;
 function scan(points,edges,sign){
  for(const [x,y] of points){
   for(let j=0;j<edges.length;j++){
    const [a,b]=edges[j],[u,v]=edges[(j+1)%edges.length];
    if(x<Math.min(a,u)||x>Math.max(a,u)||a===u)continue;
    gap=Math.min(gap,sign*(y-(b+(v-b)*(x-a)/(u-a))));
   }
  }
 }
 scan(deck,sail,1);scan(sail,deck,-1);
 return gap;
}
let count=0,minGap=Infinity;
function verify(yaw,t,turn){
 shapes.length=0;
 draw(ctx,yaw,t,turn,count%2,count%4);
 const sails=shapes.filter(p=>p.fill.cloth);
 const rim=shapes.filter(p=>p.fill==='#a46435');
 const transom=shapes.filter(p=>p.fill==='#cb8746');
 assert.equal(sails.length,3);
 assert.equal(rim.length,1,'Expected a single hull');
 assert.equal(transom.length,1,'Expected a single stern');
 for(const p of [rim[0],transom[0]])assert(shapes.indexOf(p)<shapes.indexOf(sails[0]),'Hull over the rig');
 // Only small hem strips, the emblem and the topsail belong after the mainsail.
 const after=shapes.slice(shapes.indexOf(sails[1])+1);
 for(const p of after){
  if(p.fill.cloth||p.points.length>4)continue;
  const ys=p.points.map(pt=>pt[1]);
  assert(Math.max(...ys)-Math.min(...ys)<12,'Large paper panel painted over the mainsail');
 }
 const gap=clearance(rim[0].points,sails[1].points);
 assert(Number.isFinite(gap)&&gap>2,'Hull clearance '+gap+' at yaw '+yaw+' time '+t+' turn '+turn);
 minGap=Math.min(gap,minGap);count++;
}
for(let i=-36;i<=36;i++)for(const turn of [-1,0,1])
 for(const t of [0,.78,1.62,2.41,3.95,5.27])verify(1.06*i/36,t,turn);
verify(.64,1,0); // Printed sonnet
console.log(count,'ship poses passed, minimum deck-to-mainsail clearance',minGap.toFixed(2),'model units');
