// Rendered text of the site, as a visitor sees it (home, Meet, ending).
const {chromium}=require('playwright');
const [,,src,out]=process.argv;
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:900}});const p=await c.newPage();
await p.goto('file://'+require('path').resolve(src));await p.waitForTimeout(7000);
const lines=[];const add=t=>t.split('\n').map(x=>x.trim()).filter(Boolean).forEach(x=>{if(!lines.includes(x))lines.push(x)});
const H=await p.evaluate(()=>document.body.scrollHeight);
lines.push('## Home');lines.push('Curious ideas. Audacious ideas. Hopeful ideas. Your ideas.');for(let y=0;y<H;y+=400){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(160);add(await p.evaluate(()=>{const m=document.querySelector('main')||document.body;return m.innerText}))}
await p.evaluate(()=>window.scrollTo(0,0));await p.evaluate(()=>document.querySelector('[data-meet]').click());await p.waitForTimeout(1200);
lines.push('## Meet Carley Simone');for(let i=0;i<30;i++){add(await p.evaluate(()=>document.getElementById('meetp').innerText));await p.evaluate(()=>{const m=document.getElementById('meetp');m.scrollTop+=m.clientHeight*.6});await p.waitForTimeout(120)}
await p.evaluate(()=>document.querySelector('#meetp .mx2, #meetp [data-close], #meetp .mx')&&document.querySelector('#meetp .mx2, #meetp [data-close], #meetp .mx').click());
await p.evaluate(()=>window.csWrap&&window.csWrap());await p.waitForTimeout(1200);lines.push('## Friends of the Studio');add(await p.evaluate(()=>document.getElementById('wrp').innerText));
const drop=/^(\d+\+|That’s the job\. Personally and professionally\.|×|→|←|\+|Open|IDEAS\.?|YOUR|CURIOUS|AUDACIOUS|HOPEFUL|← Keep browsing)$/;
const L=lines.filter(x=>!drop.test(x)).map(x=>x==='I’VE SAID YES TO'?'I’ve said yes to 30+':x);
require('fs').writeFileSync(out,JSON.stringify(L));console.log(L.length);await b.close()})();
