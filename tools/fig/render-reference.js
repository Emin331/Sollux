// Renders the Figma frame (node 1:505) to design/reference/figma-frame-1920.png — the overlay test reference
const fs=require('fs'),x=require('./svgx.js'),puppeteer=require('puppeteer-core');
const path=require('path');const out=path.join(__dirname,'../../design/reference/');fs.mkdirSync(out,{recursive:true});
const svg=x('1:505',{imgBase:require('url').pathToFileURL(path.join(__dirname,'../../design/img/')).href});
fs.writeFileSync(path.join(__dirname,'../../design/fig/frame.svg'),svg);
(async()=>{const b=await puppeteer.launch({executablePath:require('../chrome.js')(),headless:true,args:['--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1920,height:4048,deviceScaleFactor:1});
await p.goto(require('url').pathToFileURL(path.join(__dirname,'../../design/fig/frame.svg')).href,{waitUntil:'load'});await new Promise(r=>setTimeout(r,1500));
await p.screenshot({path:out+'figma-frame-1920.png'});await b.close();console.log('ok',svg.length);})();
