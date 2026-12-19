import {readFileSync,writeFileSync} from 'node:fs';
const read=path=>readFileSync(path,'utf8');
const images={};
for(const id of ['aisle','house','scenes'])images[id]='data:image/webp;base64,'+readFileSync('art/'+id+'.webp').toString('base64');
const html=read('index.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,src)=>'<script>'+read(src)+'</script>')
 .replace('<script>',()=>'<script>window.artFiles='+JSON.stringify(images)+'</script>\n<script>');
writeFileSync('Meeting-the-Works-II.html',html);
console.log('Embedded all art, styles and scripts in',Buffer.byteLength(html),'bytes.');
