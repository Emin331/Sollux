// Decodes design/fig/canvas.fig (kiwi binary inside the .fig zip) into design/fig/full.json
// usage: node tools/fig/decode.js
const fs=require('fs'),zlib=require('zlib'),kiwi=require('kiwi-schema'),fz=require('fzstd');
const b=fs.readFileSync(require('path').join(__dirname,'../../design/fig/canvas.fig'));let o=12;const ch=[];while(o<b.length){const n=b.readUInt32LE(o);ch.push(b.slice(o+4,o+4+n));o+=4+n;}
const un=c=>c[0]==0x28&&c[1]==0xb5?Buffer.from(fz.decompress(c)):zlib.inflateRawSync(c);
const schema=kiwi.compileSchema(kiwi.decodeBinarySchema(un(ch[0])));
const msg=schema.decodeMessage(un(ch[1]));
msg.blobs=msg.blobs.map(x=>Buffer.from(x.bytes).toString('base64'));
fs.writeFileSync(require('path').join(__dirname,'../../design/fig/full.json'),JSON.stringify(msg,(k,v)=>v instanceof Uint8Array?Buffer.from(v).toString('base64'):v));
