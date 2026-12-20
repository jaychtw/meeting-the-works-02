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
const joined=read('lobby.html')
 .replace(/src="(covers\/.+?\.webp)"/g,(_,p)=>'src="'+webp(p)+'"')
 .replace('<script>',()=>'<script>window.editions='+JSON.stringify(both).replaceAll('<','\\u003c')+'</script>\n<script>');
fs.writeFileSync('Meeting-the-Works-II-Complete.html',joined);
console.log('Two independent modules. Combined size',Buffer.byteLength(joined));

const share="<meta name=\"description\" content=\"Raise the curtain on five miniature plays, or steer a paper ship through Shakespeare’s worlds. Fourteen words you choose become a sonnet to keep.\">\n<meta property=\"og:type\" content=\"website\">\n<meta property=\"og:site_name\" content=\"Jolly Chubby Studio\">\n<meta property=\"og:title\" content=\"Meeting the Works II · William Shakespeare\">\n<meta property=\"og:description\" content=\"Raise the curtain on five miniature plays, or steer a paper ship through Shakespeare’s worlds. Fourteen words you choose become a sonnet to keep.\">\n<meta property=\"og:url\" content=\"https://jollychubbystudio.com/meeting-the-works-02/\">\n<meta property=\"og:image\" content=\"https://jollychubbystudio.com/assets/covers/games/meeting-the-works-02.960.abb5e49c77b7.webp\">\n<meta property=\"og:image:width\" content=\"960\">\n<meta property=\"og:image:height\" content=\"540\">\n<meta property=\"og:image:alt\" content=\"An ivory paper ship sails out of a miniature theatre, trailing golden letters across a moonlit sea.\">\n<meta name=\"twitter:card\" content=\"summary_large_image\">\n<meta name=\"twitter:title\" content=\"Meeting the Works II · William Shakespeare\">\n<meta name=\"twitter:description\" content=\"Raise the curtain on five miniature plays, or steer a paper ship through Shakespeare’s worlds. Fourteen words you choose become a sonnet to keep.\">\n<meta name=\"twitter:image\" content=\"https://jollychubbystudio.com/assets/covers/games/meeting-the-works-02.960.abb5e49c77b7.webp\">\n<meta name=\"twitter:image:alt\" content=\"An ivory paper ship sails out of a miniature theatre, trailing golden letters across a moonlit sea.\">";
fs.writeFileSync('index.html',joined.replace('</head>',()=>share+'\n</head>'));
