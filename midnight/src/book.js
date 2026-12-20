'use strict';
// Performance score. Each cue holds for the interval to the following cue.
const plays = [
 {
  name:['Romeo and Juliet','羅密歐與茱麗葉'], loc:['II · ii    Verona','第二幕第二景　維洛納'], symbol:'rose', duration:24,
  note:['Juliet thinks she is alone. She wishes Romeo could give up the family name that makes them enemies. He hears every word.','茱麗葉以為四下無人，盼望羅密歐能捨棄那個讓兩家為敵的姓氏。花園裡的他，一字不漏地聽著。'],
  lines:[
    [0.4,'Verona','維洛納','A light appears above the orchard.','果園上方，一扇窗亮了。'],
    [3.8,'Romeo','羅密歐','But soft, what light through yonder window breaks?','且慢，那窗裡透出的是什麼光？'],
    [8.4,'Romeo','羅密歐','It is the east, and Juliet is the sun.','那是東方，茱麗葉就是太陽。'],
    [13.1,'Juliet','茱麗葉','O Romeo, Romeo! Wherefore art thou Romeo?','啊，羅密歐，羅密歐！你為什麼偏偏是羅密歐？'],
    [18.1,'Juliet','茱麗葉','Deny thy father and refuse thy name.','別認你的父親，拋下你的姓氏吧。']
  ]
 },
 {
  name:['Macbeth','馬克白'],loc:['IV · i    A cavern','第四幕第一景　洞窟裡'],symbol:'flame',duration:23,
  note:['Three witches brew a prophecy. Macbeth is on his way to ask a question whose answer he thinks he wants.','三位女巫正熬煮著預言。馬克白就要來了，他自以為已經準備好聆聽答案。'],
  lines:[
    [0.4,'The cavern','洞窟','Thunder rolls. Three shadows circle the fire.','雷聲隆隆。三道黑影繞著火光打轉。'],
    [4.2,'First witch','第一位女巫','Round about the cauldron go.','繞著鍋子轉圈走。'],
    [8.1,'All three','三位女巫','Double, double toil and trouble,','加倍，加倍，苦勞災厄都加倍，'],
    [12.0,'All three','三位女巫','Fire burn, and cauldron bubble.','烈火熊熊燒，鍋裡咕嘟冒。'],
    [16.0,'Second witch','第二位女巫','By the pricking of my thumbs,','拇指刺痛，預感已生，'],
    [19.0,'Second witch','第二位女巫','Something wicked this way comes.','有個惡人正朝這裡走來。']
  ]
 },
 {
  name:['A Midsummer Night’s Dream','仲夏夜之夢'], loc:['III · i    A wood near Athens','第三幕第一景　雅典城外的森林'],symbol:'wings',duration:24,
  note:['Puck has given Bottom a donkey’s head. A spell makes the fairy queen fall in love with the first creature she sees when she wakes.','帕克給波頓換了一顆驢頭。仙后中了魔法，醒來看見的第一個生物，就會成為她的心上人。'],
  lines:[
    [0.3,'The wood','林間','Bottom sings to prove he is not afraid.','波頓放聲唱歌，證明自己一點也不怕。'],
    [4.0,'Titania','泰坦妮亞','What angel wakes me from my flowery bed?','是哪位天使，喚醒了睡在花床上的我？'],
    [8.8,'Titania','泰坦妮亞','I pray thee, gentle mortal, sing again.','溫柔的凡人啊，請你再唱一回。'],
    [13.3,'Titania','泰坦妮亞','Mine ear is much enamoured of thy note.','你的歌聲，已讓我的耳朵墜入愛河。'],
    [18.1,'Bottom','波頓','Methinks, mistress, you should have little reason for that.','夫人，我倒覺得，您實在沒什麼理由這樣。']
  ]
 },
 {
  name:['The Tempest','暴風雨'],loc:['I · i    A ship at sea','第一幕第一景　海上的船'],symbol:'star',duration:22,
  note:['A king is aboard the ship. In a storm, even a king must take orders from the boatswain. The magician on the island knows more than the sailors do.','船上有位國王，但風暴來時，連國王都得聽水手長的。島上的魔法師知道這場風暴的祕密。'],
  lines:[
    [0.5,'At sea','海上','A ship struggles off the coast of an island.','一艘船在島外的狂浪中掙扎。'],
    [3.8,'Boatswain','水手長','Heigh, my hearts! Cheerly, cheerly, my hearts!','嘿，弟兄們！打起精神來，打起精神來！'],
    [8.1,'Boatswain','水手長','Down with the topmast! Yare! Lower, lower!','放下頂桅！快！再低，再低！'],
    [12.4,'Mariners','水手們','All lost! To prayers, to prayers! All lost!','完了！快禱告，快禱告！全完了！'],
    [17.2,'Voices below','船艙裡的聲音','We split, we split!','船裂了，船裂了！']
  ]
 },
 {
  name:['Hamlet','哈姆雷特'],loc:['III · i    Elsinore','第三幕第一景　艾爾西諾城堡'],symbol:'crown',duration:27,
  note:['Hamlet believes himself alone. The king and Polonius have stepped out of sight, waiting to overhear him.','哈姆雷特以為自己獨處。國王與波隆尼爾斯早已藏起身來，等著偷聽。'],
  lines:[
    [0.4,'Elsinore','艾爾西諾','A prince walks into the quiet.','一位王子走進寂靜之中。'],
    [4.1,'Hamlet','哈姆雷特','To be, or not to be, that is the question.','生存，還是毀滅，這是個問題。'],
    [9.3,'Hamlet','哈姆雷特','Whether ’tis nobler in the mind to suffer','究竟哪一種選擇，才更顯高貴？'],
    [13.3,'Hamlet','哈姆雷特','The slings and arrows of outrageous fortune,','是默默忍受命運無情的飛石與利箭，'],
    [17.4,'Hamlet','哈姆雷特','Or to take arms against a sea of troubles,','還是拿起武器，迎戰苦難的汪洋，'],
    [21.7,'Hamlet','哈姆雷特','And by opposing end them?','以反抗終結這一切？']
  ]
 },
 {
  name:['The last curtain','最後一道幕'], loc:['Epilogue','尾聲'],symbol:'quill',duration:0,
  note:['One stage remains. Step close to the glass.','還有一座舞台。走近那面鏡子。'],lines:[]
 }
];
const number=['I','II','III','IV','V','VI'];
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const mix=(a,b,x)=>a+(b-a)*x;
function smooth(t,a=0,b=1){const f=clamp((t-a)/(b-a));return f*f*(3-2*f)}
const TAU=Math.PI*2;
const sin=Math.sin, cos=Math.cos;
const clock = {
 index:0, pos:0, mode:'aisle', age:0, selected:0, travel:0, from:0, auto:false,
 open:0, focus:0, time:0, paused:false, seen:0, back:0, complete:false,
 walk(to,watch=false) {
  if(this.mode!=='aisle' && this.mode!=='walk')return;
  const goal=clamp(to,0,5);
  this.selected=goal;this.from=this.pos;this.age=0;this.auto=watch;
  this.travel=Math.sqrt(Math.abs(this.from-goal))*1.9;
  this.mode='walk';
  if(this.travel<.02)this.arrive();
 },
 arrive(){
  this.pos=this.index=this.selected;this.age=0;
  this.mode=this.auto?'approach':'aisle';this.auto=false;
  this.time=this.focus=this.open=0;this.complete=false;
 },
 again(){
  this.open=this.focus=1;this.mode='show';this.time=this.age=0;this.paused=false;this.complete=false;
 },
 leave(next=this.index){
  this.wasPortrait=this.mode==='portrait';this.paused=false;this.mode='return';this.age=0;this.back=clamp(next,0,5);
  this.wasOpen=this.open;this.wasFocus=this.focus;
 },
 reveal(){
  if(this.mode!=='glass')return;
  this.mode='portrait';this.age=0;this.seen|=32;this.complete=true;
 },
 update(dt,calm){
  if(this.paused)return;
  this.age+=dt;
  const a=this.age, speed=calm?5:1;
  switch(this.mode){
   case 'walk':
    this.pos=mix(this.from,this.selected,smooth(a*speed/this.travel));
    if(a*speed>=this.travel)this.arrive();break;
   case 'approach':
    this.focus=smooth(a*speed,0,1.25);
    this.open=smooth(a*speed,1.05,2.85);
    if(this.open===1){this.age=0;this.mode=this.index===5?'glass':'show'}break;
   case 'show':
    this.time=a;
    if(a>=plays[this.index].duration){
      this.seen|=1<<this.index;this.complete=true;this.mode='bow';this.age=0;
    }break;
   case 'bow':if(a>1.25)this.leave(this.index+1);break;
   case 'glass':if(a>=7)this.reveal();break;
   case 'return':
    this.open=this.wasOpen*(1-smooth(a*speed,0,1.2));
    this.focus=this.wasFocus*(1-smooth(a*speed,.72,1.9));
    if(a*speed>=1.9){this.mode='aisle';this.age=this.time=0;this.complete=false;this.walk(this.back)}
  }
 }
};
