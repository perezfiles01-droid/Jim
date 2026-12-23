// Overview + one table PDF at several screen sizes: node size.js W H tag
const {chromium}=require('playwright');const [W,H,tag]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:+W,height:+H},acceptDownloads:true})).newPage();
p.on('console',m=>{if(/Export failed/.test(m.text()))console.log(tag,m.text().slice(0,200))});
await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(4000);
console.log(tag,await p.evaluate(()=>{const s=document.getElementById('bw-kpis').parentElement,d=document.querySelector('[data-sizing]');return JSON.stringify({rect:s.getBoundingClientRect().width,off:s.offsetWidth,tr:d&&getComputedStyle(d).transform,siz:d&&d.dataset.sizing})}));
const exp=async f=>{await p.getByRole('button',{name:/^Export/}).first().click();await p.waitForTimeout(500);const [d]=await Promise.all([p.waitForEvent('download',{timeout:50000}),p.getByText('PDF',{exact:true}).first().click()]);await d.saveAs(__dirname+'/'+f);await p.waitForTimeout(800)};
await exp('sz_'+tag+'_o.pdf');await p.locator('[aria-label="ADB Users"]').first().click();await p.waitForTimeout(1200);await exp('sz_'+tag+'_t.pdf');await b.close();})();
