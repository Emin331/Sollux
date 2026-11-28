// Minimal Figma-node -> SVG renderer (vectors, glyph outlines, images, gradients, masks, clips)
const fs=require('fs');
const m=JSON.parse(fs.readFileSync(require('path').join(__dirname,'../../design/fig/full.json')));
const id=g=>g.sessionID+':'+g.localID;const N={},K={};
for(const n of m.nodeChanges){const i=id(n.guid);N[i]=n;if(n.parentIndex){const p=id(n.parentIndex.guid);(K[p]=K[p]||[]).push(i);}}
for(const k in K)K[k].sort((a,b)=>N[a].parentIndex.position<N[b].parentIndex.position?-1:1);
const blob=i=>Buffer.from(m.blobs[i],'base64');
function path(i){const b=blob(i);let o=0,d=[];const f=()=>{const v=b.readFloatLE(o);o+=4;return +v.toFixed(3)};
 while(o<b.length){const c=b[o++];if(c==0)d.push('Z');else if(c==1)d.push('M'+f()+' '+f());else if(c==2)d.push('L'+f()+' '+f());else if(c==3)d.push('Q'+[f(),f(),f(),f()].join(' '));else if(c==4)d.push('C'+[f(),f(),f(),f(),f(),f()].join(' '));else throw 'cmd'+c;}while(d[0]=='Z')d.shift();return d.join('');}
const imgExt={};for(const f of fs.readdirSync(require('path').join(__dirname,'../../design/img')))imgExt[f.split('.')[0]]=f;
const hx=h=>Buffer.from(h,'base64').toString('hex');
const col=c=>'#'+[c.r,c.g,c.b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
let defs=[],uid=0;const opt={imgBase:'img/',currentColor:null};
function inv(t){const det=t.m00*t.m11-t.m01*t.m10;return{a:t.m11/det,b:-t.m10/det,c:-t.m01/det,d:t.m00/det,e:(t.m01*t.m12-t.m11*t.m02)/det,f:(t.m10*t.m02-t.m00*t.m12)/det};}
const ap=(M,x,y)=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f];
function paintAttr(p,n){const w=n.size.x,h=n.size.y;const op=p.opacity==null?1:p.opacity;
 if(p.type=='SOLID'){let c=col(p.color);if(opt.currentColor&&opt.currentColor.includes(c))c='currentColor';return{fill:c,op:op*p.color.a};}
 if(p.type.startsWith('GRADIENT')){const I=inv(p.transform);const gid='g'+(uid++);const stops=p.stops.map(s=>`<stop offset="${s.position}" stop-color="${col(s.color)}" stop-opacity="${+s.color.a.toFixed(3)}"/>`).join('');
  if(p.type=='GRADIENT_LINEAR'){const s=ap(I,0,0.5),e=ap(I,1,0.5);defs.push(`<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${s[0]*w}" y1="${s[1]*h}" x2="${e[0]*w}" y2="${e[1]*h}">${stops}</linearGradient>`);}
  else{const c=ap(I,0.5,0.5),r1=ap(I,1,0.5),r2=ap(I,0.5,1);const rx=Math.hypot((r1[0]-c[0])*w,(r1[1]-c[1])*h),ry=Math.hypot((r2[0]-c[0])*w,(r2[1]-c[1])*h);
   defs.push(`<radialGradient id="${gid}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${c[0]*w} ${c[1]*h}) scale(${rx} ${ry})">${stops}</radialGradient>`);}
  return{fill:`url(#${gid})`,op};}
 if(p.type=='IMAGE'){const h=hx(p.image.hash);const pid='p'+(uid++);const iw=p.originalImageWidth,ih=p.originalImageHeight;let x=0,y=0,W=w,H=h_=h;let el;
  if(p.imageScaleMode=='STRETCH'&&p.transform){const t=p.transform;W=w/t.m00;H=n.size.y/t.m11;x=-t.m02*W;y=-t.m12*H;el=`<image href="${opt.imgBase}${imgExt[h]}" x="${x}" y="${y}" width="${W}" height="${H}" preserveAspectRatio="none"/>`;}
  else{const par=p.imageScaleMode=='FIT'?'xMidYMid meet':'xMidYMid slice';el=`<image href="${opt.imgBase}${imgExt[h]}" width="${w}" height="${n.size.y}" preserveAspectRatio="${par}"/>`;}
  const flt=p.imageFilters||p.paintFilter;if(flt&&flt.vibrance){const fid='f'+(uid++);defs.push('<filter id="'+fid+'"><feColorMatrix type="saturate" values="'+Math.max(0,1+flt.vibrance)+'"/></filter>');el='<g filter="url(#'+fid+')">'+el+'</g>';}
 defs.push(`<pattern id="${pid}" patternUnits="userSpaceOnUse" width="${w}" height="${n.size.y}">${el}</pattern>`);return{fill:`url(#${pid})`,op};}
 return null;}
function rectPath(n){const w=n.size.x,h=n.size.y;let r=[n.cornerRadius||0,n.cornerRadius||0,n.cornerRadius||0,n.cornerRadius||0];
 if(n.rectangleCornerRadiiIndependent)r=[n.rectangleTopLeftCornerRadius||0,n.rectangleTopRightCornerRadius||0,n.rectangleBottomRightCornerRadius||0,n.rectangleBottomLeftCornerRadius||0];
 r=r.map(x=>Math.min(x,w/2,h/2));return `M${r[0]} 0H${w-r[1]}A${r[1]} ${r[1]} 0 0 1 ${w} ${r[1]}V${h-r[2]}A${r[2]} ${r[2]} 0 0 1 ${w-r[2]} ${h}H${r[3]}A${r[3]} ${r[3]} 0 0 1 0 ${h-r[3]}V${r[0]}A${r[0]} ${r[0]} 0 0 1 ${r[0]} 0Z`;}
function shapes(n){if(n.type=='TEXT'&&n.derivedTextData&&n.derivedTextData.glyphs){return n.derivedTextData.glyphs.filter(g=>g.commandsBlob!=null).map(g=>{const d=path(g.commandsBlob);return {d,t:`matrix(${g.fontSize} 0 0 ${-g.fontSize} ${g.position.x} ${g.position.y})`};});}if(n.type=='ELLIPSE'&&!(n.fillGeometry&&n.fillGeometry.length)){const w=n.size.x,h=n.size.y;return[`M0 ${h/2}A${w/2} ${h/2} 0 1 0 ${w} ${h/2}A${w/2} ${h/2} 0 1 0 0 ${h/2}Z`];}
 if(['FRAME','ROUNDED_RECTANGLE','RECTANGLE','INSTANCE','SYMBOL'].includes(n.type))return[rectPath(n)];
 return(n.fillGeometry||[]).map(g=>path(g.commandsBlob));}
function node(i,root,asMask){const n=N[i];if(n.visible===false)return'';if(opt.skip&&opt.skip.includes(i))return'';let out='';
 const t=n.transform;const tr=root?'':`transform="matrix(${t.m00} ${t.m10} ${t.m01} ${t.m11} ${t.m02} ${t.m12})"`;
 const ops=n.opacity!=null&&n.opacity<1?` opacity="${n.opacity}"`:'';
 let body='';const geo=shapes(n);const rule=(n.fillGeometry&&n.fillGeometry[0]&&n.fillGeometry[0].windingRule=='EVENODD')?' fill-rule="evenodd"':'';
 for(const p of (root&&opt.noRootFill?[]:(n.fillPaints||[]))){if(p.visible===false)continue;const a=paintAttr(p,n);if(!a)continue;for(const d of geo)body+=(typeof d=='string')?`<path d="${d}" fill="${a.fill}"${a.op<1?` fill-opacity="${+a.op.toFixed(3)}"`:''}${rule}/>`:`<path transform="${d.t}" d="${d.d}" fill="${a.fill}"${a.op<1?` fill-opacity="${+a.op.toFixed(3)}"`:''}/>`;}
 if(n.strokeGeometry&&n.strokeWeight)for(const p of (n.strokePaints||[])){if(p.visible===false)continue;const a=paintAttr(p,n);if(!a)continue;for(const g of n.strokeGeometry)body+=`<path d="${path(g.commandsBlob)}" fill="${a.fill}"${a.op<1?` fill-opacity="${a.op}"`:''}/>`;}
 if(n.type!='BOOLEAN_OPERATION'){let kids=K[i]||[];let mask=null;let acc='';
  for(const c of kids){const cn=N[c];if(cn.mask){const mid='m'+(uid++);let inner=node(c,false,true);if(cn.maskType!='ALPHA'&&cn.maskType!='LUMINANCE')inner=inner.replace(/fill="[^"]*"/g,'fill="#fff"');defs.push('<mask id="'+mid+'" maskUnits="userSpaceOnUse" x="-10000" y="-10000" width="20000" height="20000">'+inner+'</mask>');acc+='<g mask="url(#'+mid+')">';mask=1;continue;}acc+=node(c,false);}
  if(mask)acc+='</g>';
  if(n.type=='FRAME'&&!n.frameMaskDisabled&&!root&&acc){const cid='c'+(uid++);defs.push(`<clipPath id="${cid}"><path d="${rectPath(n)}"/></clipPath>`);acc=`<g clip-path="url(#${cid})">${acc}</g>`;}
  body+=acc;}
 return `<g ${tr}${ops}>${body}</g>`;}
module.exports=function(i,o={}){Object.assign(opt,{imgBase:'img/',currentColor:null},o);defs=[];uid=0;const n=N[i];const b=node(i,true);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${+n.size.x.toFixed(2)}" height="${+n.size.y.toFixed(2)}" viewBox="0 0 ${+n.size.x.toFixed(2)} ${+n.size.y.toFixed(2)}" fill="none">${defs.length?'<defs>'+defs.join('')+'</defs>':''}${b}</svg>`;};
module.exports.N=N;module.exports.K=K;
