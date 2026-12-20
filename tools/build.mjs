import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const webp=p=>'data:image/webp;base64,'+fs.readFileSync(p).toString('base64');
const plates=[0,1,2,3].map(k=>webp('sea/art/'+k+'.webp'));
const standalone=read('sea/index.html')
 .replace('<link rel="stylesheet" href="sea.css">',()=>'<style>'+read('sea/sea.css')+'</style>')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,src)=>'<script>'+read('sea/'+src)+'</script>')
 .replace('<script>',()=>'<script>window.skyArt='+JSON.stringify(plates)+'</script>\n<script>');
fs.writeFileSync('The-Unwritten-Sea.html',standalone);
const both=[read('midnight/Meeting-the-Works-II.html'),standalone];
const joined=read('index.html')
 .replace(/src="(covers\/.+?\.webp)"/g,(_,p)=>'src="'+webp(p)+'"')
 .replace('<script>',()=>'<script>window.editions='+JSON.stringify(both).replaceAll('<','\\u003c')+'</script>\n<script>');
fs.writeFileSync('Meeting-the-Works-II-Complete.html',joined);
console.log('Two independent modules. Combined size',Buffer.byteLength(joined));
