// Compares what a plain reader gets (raw HTML, no JS, no CSS) with what a visitor sees.
const {chromium}=require('playwright');
const src=require('path').resolve(process.argv[2]);const U='file://'+src;
(async()=>{const b=await chromium.launch();
const c0=await b.newContext({javaScriptEnabled:false});const p0=await c0.newPage();await p0.goto(U);
const raw=await p0.evaluate(()=>{const cl=document.body.cloneNode(true);cl.querySelectorAll('script,style,noscript,template,svg').forEach(e=>e.remove());return cl.textContent});await c0.close();
const c=await b.newContext({viewport:{width:1440,height:900}});const p=await c.newPage();await p.goto(U);await p.waitForTimeout(2500);
let seen='';const grab=async()=>{seen+=' '+await p.evaluate(()=>document.body.innerText)};
for(let y=0;y<30;y++){await p.evaluate(()=>window.scrollBy(0,innerHeight*.7));await p.waitForTimeout(40);if(y%3==0)await grab()}
const st=[()=>document.getElementById('mb').click(),()=>document.querySelector('[data-meet]').click(),()=>document.getElementById('seeall').click(),()=>window.csWrap(),()=>document.querySelector('[data-f2col="Products"]').click(),()=>document.querySelector('[data-f2col="Experiences"]').click(),()=>document.querySelector('[data-f2col="Media"]').click()];
for(let i=0;i<6;i++)st.push(new Function('const o=document.querySelectorAll("#orig .opo")['+i+'];o&&o.click()'));
for(const f of st){await p.goto(U);await p.waitForTimeout(1000);try{await p.evaluate(f)}catch(e){}await p.waitForTimeout(800);await p.evaluate(()=>{document.querySelectorAll('details').forEach(d=>d.open=true)});await grab();await p.evaluate(()=>{const m=document.getElementById('meetp');if(m)m.scrollTop=1e6});await grab()}
const norm=s=>s.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').toLowerCase();
const S=norm(seen);
const chunks=raw.split(/\n|(?<=[.!?])\s+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(x=>x.length>=14);
const stale=[...new Set(chunks.filter(x=>!S.includes(norm(x))))];
require('fs').writeFileSync('reader_stale.txt',stale.join('\n'));
console.log('raw lines',chunks.length,'stale',stale.length);await b.close()})();
