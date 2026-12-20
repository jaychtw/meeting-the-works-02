const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const html=fs.readFileSync('Meeting-the-Works-II-Complete.html','utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(a=>a[1]);
const memory={};
let frame=null;
const elements={};
const mocked=id=>elements[id]??=( {id,hidden:false,focus(){},remove(){frame=null},append(e){frame=e;e.onload()}});
const document={documentElement:{},getElementById:mocked,createElement(){
 const doc={documentElement:{lang:'en'},getElementById:id=>({hidden:true,click(){doc.documentElement.lang='zh-Hant'}}),addEventListener(){}};
 return {contentDocument:doc,remove(){frame=null},focus(){}}
}};
const page=vm.createContext({document,location:{hash:''},localStorage:{getItem:k=>memory[k],setItem:(k,v)=>memory[k]=v}});
vm.runInContext('window=globalThis',page);scripts.forEach(src=>vm.runInContext(src,page));
assert(!elements.lobby.hidden);assert.equal(frame,null);
elements.language.onclick();assert.equal(document.documentElement.lang,'zh-Hant');
for(let n=0;n<3;n++){
 elements.two.onclick();assert.equal(frame.srcdoc,page.editions[1]);assert.equal(frame.contentDocument.documentElement.lang,'zh-Hant');
 elements.other.onclick();assert.equal(frame.srcdoc,page.editions[0]);assert.equal(frame.contentDocument.documentElement.lang,'zh-Hant');
 elements.back.onclick();assert(!elements.lobby.hidden);assert(!frame);
}
elements.language.onclick();elements.one.onclick();assert.equal(frame.srcdoc,page.editions[0]);assert.equal(frame.contentDocument.documentElement.lang,'en');
assert(!frame.srcdoc.includes('mtw-unwritten-sea-1'));assert(!page.editions[1].includes('meeting-works-ii-night-v1'));
assert.equal(fs.readFileSync('midnight/Meeting-the-Works-II.html','utf8'),page.editions[0]);
console.log('Both entry points, preserved theatre, language handoff, isolated storage keys and return to lobby passed');
