// Exports icons/visuals (SVG) and optimized images (webp) from the decoded .fig into assets/
const fs=require('fs'),sharp=require('sharp'),x=require('./svgx.js');
const R=require('path').join(__dirname,'../../').split(String.fromCharCode(92)).join('/'),D=R+'design/img/',I=R+'assets/img/',S=R+'assets/icons/',V=R+'assets/visuals/';
[I,S,V].forEach(d=>fs.mkdirSync(d,{recursive:true}));
const W=['#ffffff','#101011','#1e1e1e','#e7e7e7'];
const icons={logo:'1:536','logo-footer':'1:712','angle-down':'1:548',search:'1:572',cube:'1:576',user:'1:580',basket:'1:586','arrow-left':'1:518','arrow-right':'1:515',
 return:'1:597',bookmark:'1:603',truck:'1:609','pl-product':'1:615',trophy:'1:626',facebook:'1:722',instagram:'1:725',tiktok:'1:728',youtube:'1:735'};
for(const [k,v] of Object.entries(icons))fs.writeFileSync(S+k+'.svg',x(v,{currentColor:W}));
fs.writeFileSync(S+'trustmate.svg',x('1:527'));
const flags=['1:882','1:887','1:893','1:901','1:907','1:913','1:933','1:939'];
flags.forEach((f,i)=>fs.writeFileSync(S+'flag-'+(i+1)+'.svg',x(f)));
fs.writeFileSync(S+'footer-logos.svg',x('1:951'));
// tile visuals (inline later); image refs to assets/img
const map={'16cebae36321a7ff3c99a7af415ed6c8474734b0':'macbook.webp','eaff2296bd0a4982c6905556d3602c5c639516dd':'ipad.webp','887212d562ef4be855cdfc3833a070e4c04a5107':'iphone-frame.webp','c0ad437e1db8f69607a16142b16e4038d6783298':'phone-screen-1.webp','0f56159c4f85e6d6735763670dbe40f7c98f8be5':'phone-screen-2.webp'};
const fix=s=>s.replace(/href="X\/([0-9a-f]+)\.\w+"/g,(m,h)=>'href="assets/img/'+map[h]+'"');
for(const [k,v,sk] of [['konfigurator','1:640','1:663'],['katalog','1:670','1:674'],['smart','1:680','1:701']])fs.writeFileSync(V+k+'.svg',fix(x(v,{imgBase:'X/',skip:[sk],noRootFill:true})));
(async()=>{
const w=async(src,out,o={})=>{let p=sharp(D+src);if(o.w)p=p.resize({width:o.w});await p.webp({quality:o.q||82,alphaQuality:90}).toFile(I+out);};
await w('eb4e2d8a450ba56237dc5eaa9407d738c5796767.jpg','hero-1.webp',{w:2752});
await w('3767a08859f81dec9c763bbdd797eaef699a3030.jpg','hero-2.webp');
await w('bcb4c19edf1048c5677699bf8adfa6138e84e564.png','thoro.webp');
await w('16cebae36321a7ff3c99a7af415ed6c8474734b0.png','macbook.webp',{w:1402});
await w('eaff2296bd0a4982c6905556d3602c5c639516dd.png','ipad.webp',{w:1456});
await w('887212d562ef4be855cdfc3833a070e4c04a5107.png','iphone-frame.webp',{w:744});
await w('c0ad437e1db8f69607a16142b16e4038d6783298.png','phone-screen-1.webp',{w:722});
await w('0f56159c4f85e6d6735763670dbe40f7c98f8be5.png','phone-screen-2.webp',{w:722});
// payments + awards
const pay=['2a61b623417f4dcfc78ef5452e7416bcd9c683e7','1b9a0e54cb80d29bf8d7f710d2f5ada5cd5e77be','9dafb95f58fc724f94e19eadb093a5aff09fa865','dffcd089b076e9e849309bda3c96d4e2a4e515d7','1c599adc9dda5e9c9436f50d853739e2f123ddcd','ff29512c03c31d89b610b8d5847e9ab35069f88b','0da1021ccd840789a10b6115d0a9553db194c0c2','80e9f30976d4f800642367d725f108e1228dd230','f76b826595206c6dd04c595fe19a62fb68890554','19039d9288fcf40c88daa99cf7860913ed8d835b'];
for(let i=0;i<pay.length;i++)fs.copyFileSync(D+pay[i]+'.png',I+'pay-'+(i+1)+'.png');
const aw=['f6bc5a3a9d04705c24e38c32218ce11e44ff3749','684d8d783f512c21e2b4e9047e71f67a62652787','506ee65e652cfaa5e44b5530c1ef9b073283ebc8','3c49cd22be1cdf4d225aff7ab3164f61ce3f34d6','841ba6c735a17f6d821463c172c0b47e9c67e3f3','6c3d09e26c8056557fb24bff085fef6607da1fe8'];
for(let i=0;i<aw.length;i++)fs.copyFileSync(D+aw[i]+'.jpg',I+'award-'+(i+1)+'.jpg');
// lamps: crop rects (1920x1080 space) from transparent layer
const rects={1:[760,85,372,419],2:[1076,332,470,428],3:[418,434,423,393]};
const lampSrc=D+'2b5ac2498da33821a1288cabb0fcbffdc2f09c4c.png';
for(const [k,[l,t,ww,hh]] of Object.entries(rects))await sharp(lampSrc).extract({left:l,top:t,width:ww,height:hh}).webp({quality:88,alphaQuality:95}).toFile(I+'lamp-'+k+'.webp');
// clean plate: inpaint lamp pixels in bf03 inside rects
const {data:B}=await sharp(D+'bf03930b41561b2a8daa3d6793f01c8b0b1da43d.jpg').removeAlpha().raw().toBuffer({resolveWithObject:true});
const {data:L}=await sharp(lampSrc).ensureAlpha().raw().toBuffer({resolveWithObject:true});
const Wd=1920,H=1080,mask=new Uint8Array(Wd*H);
for(const [l,t,ww,hh] of Object.values(rects))for(let y=t;y<t+hh;y++)for(let xx=l;xx<l+ww;xx++)if(L[(y*Wd+xx)*4+3]>2)mask[y*Wd+xx]=1;
const dil=new Uint8Array(mask);const r=8;for(let y=0;y<H;y++)for(let xx=0;xx<Wd;xx++)if(mask[y*Wd+xx])for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx+=r){const Y=y+dy,X=xx+dx;if(Y>=0&&Y<H&&X>=0&&X<Wd)dil[Y*Wd+X]=1;}
for(let y=0;y<H;y++){let xx=0;while(xx<Wd){if(!dil[y*Wd+xx]){xx++;continue;}let s=xx;while(xx<Wd&&dil[y*Wd+xx])xx++;const e=xx;const a=Math.max(0,s-1),b=Math.min(Wd-1,e);
 for(let k=s;k<e;k++){const f=(k-a)/(b-a);for(let c=0;c<3;c++)B[(y*Wd+k)*3+c]=Math.round(B[(y*Wd+a)*3+c]*(1-f)+B[(y*Wd+b)*3+c]*f);}}}
await sharp(B,{raw:{width:Wd,height:H,channels:3}}).blur(0.6).webp({quality:85}).toFile(I+'hero-1-clean.webp');
console.log('done');
})();
