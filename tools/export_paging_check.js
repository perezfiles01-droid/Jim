// Guard: export with 300 departments (600 sites). Fails if a page or slide
// overflows, pages differ in scale, page numbers skip, or totals do not add up.
const {chromium}=require('playwright');const XLSX=require('../src/v54/UtilizationReport/node_modules/xlsx');const {execSync}=require('child_process');const fs=require('fs');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:+(process.env.VW||1864),height:+(process.env.VH||983)},acceptDownloads:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/Assertion failed/.test(m.text()))errs.push('assert: '+m.text())});
let fails=0;const ok=(n,x)=>{if(!x)fails++;console.log((x?'PASS ':'FAIL ')+n)};const PART=process.argv[2]||'all';const on=x=>PART==='all'||PART===x;const D=__dirname+'/g_'+PART+'/';fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(3000);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(3500);
const N=150;const rows=[['URL','Site Name','Department','Division','Production']];let sites=0;
for(let i=1;i<=N;i++){const d='Z'+String(i).padStart(3,'0');for(let k=0;k<=i%3;k++){rows.push(['https://x.sharepoint.com/sites/'+d+'_'+k,d+' site '+k,d,d,'Yes']);sites++;}}
const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet(rows),'Sites');XLSX.writeFile(w,D+'big.xlsx');
if(!/^real/.test(PART)){await p.locator('text=Import files').first().click();await p.waitForTimeout(800);await p.getByText('Select a file type').last().click();await p.getByRole('option',{name:'Site list',exact:true}).click();await p.waitForTimeout(400);
await p.locator('input[type=file]').setInputFiles(D+'big.xlsx');await p.waitForTimeout(1500);await p.getByRole('button',{name:'Upload',exact:true}).last().click();await p.waitForTimeout(2500);
const body=()=>p.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));
ok('card shows '+sites+' sites',new RegExp('EDRMS Sites '+sites.toLocaleString('en-US')).test(await body()));}
const exp=async(kind,f)=>{await p.getByRole('button',{name:/^Export/}).first().click();await p.waitForTimeout(500);const [d]=await Promise.all([p.waitForEvent('download',{timeout:240000}),p.getByText(kind,{exact:true}).first().click()]);await d.saveAs(D+f);await p.waitForTimeout(1000);};
const pdfCheck=(f,label)=>{const pages=+execSync('pdfinfo '+D+f).toString().match(/Pages:\s+(\d+)/)[1];
  const imgs=execSync('pdfimages -list '+D+f).toString().trim().split('\n').slice(2).map(l=>l.trim().split(/\s+/)).map(x=>({page:+x[0],w:+x[3],h:+x[4]}));
  const perPage=new Set(imgs.map(i=>i.page)).size;const widths=new Set(imgs.map(i=>i.w));
  console.log(label,'pages',pages,'image widths',[...widths],'heights',imgs.map(i=>i.h).join(','));
  ok(label+': one picture on every page',perPage===pages&&imgs.length===pages);
  ok(label+': same scale on every page',widths.size===1);
  execSync('rm -f '+D+'ink-*.pgm; pdftoppm -r 20 -gray '+D+f+' '+D+'ink');const blank=fs.readdirSync(D).filter(x=>/^ink-.*\.pgm$/.test(x)).filter(x=>{const buf=fs.readFileSync(D+x);const px=buf.slice(20);let dark=0;for(const v of px)if(v<200)dark++;return dark<px.length*0.01;});
  console.log(label,'blank pages',blank);ok(label+': no blank pages',blank.length===0);return {pages,imgs};};
if(on('overview')){
// 1. Overview chart, Sites: same axis on every page, 12 departments a page.
await p.locator('button:has-text("Sites")').last().click();await p.waitForTimeout(1200);
await exp('PDF','big_overview.pdf');const o=pdfCheck('big_overview.pdf','overview PDF');ok('overview PDF '+Math.ceil(N/12)+' pages',o.pages===Math.ceil(N/12));
}
if(on('table')){
// 2. Sites breakdown: totals add up, table pages.
await p.locator('[aria-label="EDRMS Sites"]').first().click();await p.waitForTimeout(1500);
const tot=await p.evaluate(()=>{const top=[...document.querySelectorAll('#bw-drill tbody tr[data-level="0"]')];const num=t=>+(t||'0').replace(/[^\d.]/g,'');const sum=top.reduce((a,r)=>a+num(r.cells[1]?.innerText),0);const f=document.querySelector('#bw-drill tfoot tr');return {n:top.length,sum,foot:num(f?.cells[1]?.innerText)}});
console.log('breakdown',tot);ok('breakdown lists every department',tot.n>=N);ok('department rows add up to the total',tot.sum===tot.foot&&tot.foot>=sites);
await exp('PDF','big_table.pdf');const t=pdfCheck('big_table.pdf','table PDF');ok('table PDF runs over several pages',t.pages>=Math.ceil(N/40));
const fullH=Math.max(...t.imgs.map(i=>i.h));ok('table pages full except the last (within one department)',t.imgs.slice(0,-1).every(i=>i.h>fullH*0.85));
}
if(on('ppt')||PART==='realppt'){
// 3. PowerPoint: every picture inside its slide, page numbers run 1..n per view.
await exp('PowerPoint','big.pptx');execSync('rm -rf '+D+'pp && mkdir '+D+'pp && cd '+D+'pp && unzip -q ../big.pptx');
const sl=fs.readdirSync(D+'pp/ppt/slides').filter(x=>/^slide\d+\.xml$/.test(x)).sort((a,b)=>parseInt(a.slice(5))-parseInt(b.slice(5)));
let inside=true;const titles=[];
sl.forEach(s=>{const x=fs.readFileSync(D+'pp/ppt/slides/'+s,'utf8');titles.push((x.match(/<a:t>([^<]*)<\/a:t>/)||[])[1]||'');
  for(const m of x.matchAll(/<p:pic>[\s\S]*?<a:off x="(\d+)" y="(\d+)"\/><a:ext cx="(\d+)" cy="(\d+)"\/>/g)){if(+m[1]+ +m[3]>12192000+10||+m[2]+ +m[4]>6858000+10)inside=false;}});
console.log('slides',sl.length);console.log(titles.filter(x=>/Page/.test(x)).slice(0,4),'...');
ok('every picture inside its slide',inside);
// Side-by-side slides: both tables stay the same height below their headers, give or take the header.
let paired=true,pairs=0;sl.forEach(s=>{const n=parseInt(s.slice(5));const h=[2,3].map(k=>{const f=D+'pp/ppt/media/image-'+n+'-'+k+'.png';return fs.existsSync(f)?fs.readFileSync(f).readUInt32BE(20):0});if(!h[0]||!h[1])return;pairs++;if(titles[sl.indexOf(s)].includes('Page 1 of'))return;if(h[1]-h[0]<0||h[1]-h[0]>70)paired=false;});
console.log('side-by-side slides',pairs);ok('both months break at the same rows',paired&&pairs>0);
const runs={};let seq=true;titles.forEach(x=>{const m=x.match(/^(.*?)(?: \(continued\))?\s+\u00b7\s+Page (\d+) of (\d+)$/);if(!m)return;const k=m[1];runs[k]=runs[k]||[];runs[k].push([+m[2],+m[3]]);});
Object.keys(runs).forEach(k=>{const r=runs[k];if(!r.every(([i,n],j)=>i===j+1&&n===r.length))seq=false;});
console.log('paged views',Object.keys(runs).map(k=>k+': '+runs[k].length));ok('slide page numbers run 1..n with no gaps',seq&&Object.keys(runs).length>0);
}
if(on('open')){
// 4. Every department opened to show its sites.
await p.locator('[aria-label="EDRMS Sites"]').first().click();await p.waitForTimeout(1500);
const opened=await p.evaluate(async()=>{let n=0;for(let k=0;k<4;k++){const b=[...document.querySelectorAll('#bw-drill tbody button[aria-expanded="false"]')];if(!b.length)break;b.forEach(x=>{x.click();n++});await new Promise(r=>setTimeout(r,800));}return {n,rows:document.querySelectorAll('#bw-drill tbody tr').length}});console.log('opened',opened);
await exp('PDF','open.pdf');const q=pdfCheck('open.pdf','expanded PDF');
}
if(on('real')){
// 5. Today's data: every card.
await exp('PDF','Overview.pdf');pdfCheck('Overview.pdf','Overview');
for(const card of ['EDRMS Sites','ADB Users','Documents in EDRMS','Records Declared in EDRMS','Physical Records Identified in EDRMS']){const l=p.locator('[aria-label="'+card+'"]').first();if(!await l.count()){console.log('no card',card);continue;}await l.click();await p.waitForTimeout(1200);const f=card.replace(/ /g,'_')+'.pdf';await exp('PDF',f);pdfCheck(f,card);}
}
ok('no script errors',errs.length===0);if(errs.length)console.log(errs.slice(0,3));
console.log(fails?'GUARD FAILED: '+fails:'GUARD PASSED');await b.close();process.exit(fails?1:0);})();
