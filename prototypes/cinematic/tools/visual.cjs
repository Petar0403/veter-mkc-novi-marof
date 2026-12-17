// Iz korijena repozitorija: node prototypes/cinematic/tools/visual.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{channel:'chrome'}),headless:true});
 const dir='artifacts/cinematic-qa';fs.mkdirSync(dir,{recursive:true});
 try {
  for(const [width,height] of [[320,844],[360,844],[390,844],[768,900],[960,1280],[1024,1366],[1024,900],[1440,900],[1920,1080],[2560,1440]]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort()});
   await page.goto(pathToFileURL(path.resolve('prototypes/cinematic/index.html')).href);
   await page.locator('.space-photo').scrollIntoViewIfNeeded();
   await page.evaluate(async()=>{for(const image of document.images)await image.decode()});
   await page.evaluate(()=>window.scrollTo(0,0));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' px: vodoravno prelijevanje');
   assert.equal(await page.locator('h1').innerText(),'Stara škola.\nNovi ritam.');
   assert.equal(await page.locator('#info-title').textContent(),'Česta pitanja.');
   assert.equal(await page.locator('.site-header .cinema-wordmark').innerText(),'MKCZM');
   assert.equal(await page.locator('.site-footer .cinema-wordmark').innerText(),'MKCZM');
   assert.ok(await page.locator('.site-header').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
   assert.equal(await page.locator('.motion').isVisible(),false);
   assert.equal(await page.locator('.film-frame').evaluate(e=>getComputedStyle(e).animationName),'none');
   assert.equal(await page.locator('.film-light').evaluate(e=>getComputedStyle(e).opacity),'0');
   assert.equal(await page.locator('.outline-draw').evaluate(e=>getComputedStyle(e).animationName),'none');
   assert.equal(await page.locator('.outline-spark').evaluate(e=>getComputedStyle(e).animationName),'none');
   assert.equal(await page.locator('.window-glow').count(),6);
   assert.ok(await page.locator('.window-glow').evaluateAll(groups=>groups.every(e=>getComputedStyle(e).animationName==='none'&&Math.abs(Number(getComputedStyle(e).opacity)-Number(getComputedStyle(e).getPropertyValue('--light-level')))<.02)));
   assert.ok(await page.locator('.film-photo img').evaluate((e,w)=>e.currentSrc.endsWith(w<=720?'centar-mobile.webp':'centar.webp'),width));
   assert.equal(await page.locator('.studio-wave i').first().evaluate(e=>getComputedStyle(e).animationName),'none');
   for(const selector of ['.program','.spaces','.studio','.youth','.about','.info']){
    assert.ok(await page.locator(selector).evaluate(e=>e.scrollWidth<=e.clientWidth+1),width+' px: '+selector+' prelijeva');
   }
   assert.equal(await page.locator('.studio-wave').evaluate(e=>e.children.length),41);
   const controls=await page.evaluate(()=>{
    const filters=[...document.querySelectorAll('.program-tools .filter')].map(button=>{
     const range=document.createRange();range.selectNodeContents(button);
     const type=range.getBoundingClientRect(),box=button.getBoundingClientRect();
     return type.left>=box.left-1&&type.right<=box.right+1&&type.top>=box.top-1&&type.bottom<=box.bottom+1&&button.scrollWidth<=button.clientWidth+1;
    });
    const arrows=[...document.querySelectorAll('.event-row:not([hidden]) .event-button>span:last-child')].map(arrow=>{
     const box=arrow.getBoundingClientRect(),button=arrow.parentElement.getBoundingClientRect();
     return Math.abs(box.width-44)<1&&Math.abs(box.height-44)<1&&box.right<=button.right+1&&box.left>=button.left-1;
    });
    return {filters,arrows};
   });
   assert.ok(controls.filters.every(Boolean),width+' × '+height+': odrezan tekst filtera');
   assert.ok(controls.arrows.every(Boolean),width+' × '+height+': stisnuta strelica');
   const geometry=await page.evaluate(()=>{
    const a=document.querySelector('.film-photo img').getBoundingClientRect();
    return Math.max(...['.film-outline','.film-windows'].map(sel=>{const b=document.querySelector(sel).getBoundingClientRect();return Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y),Math.abs(a.width-b.width),Math.abs(a.height-b.height));}));
   });
   assert.ok(geometry<1,width+' px: obris nije poravnat s fotografijom');
   assert.deepEqual(errors,[]);
   if([390,960,1440].includes(width)) {
    await page.screenshot({path:dir+'/hero-'+width+'.png'});
    await page.screenshot({path:dir+'/full-'+width+'.png',fullPage:true});
   }
   console.log(width+' px: slike, sadržaj, širina i smanjeno kretanje provjereni.');
   await page.close();
  }
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  await page.goto(pathToFileURL(path.resolve('prototypes/cinematic/index.html')).href);
  for (const [selector, name] of [['.film-frame','cinema-camera'],['.film-light','cinema-light'],['.outline-draw','cinema-outline'],['.outline-spark','cinema-spark']]){
   const motion=page.locator(selector);
   assert.equal(await motion.evaluate(e=>getComputedStyle(e).animationName),name);
   assert.equal(await motion.evaluate(e=>getComputedStyle(e).animationPlayState),'running');
  }
  const windows=page.locator('.window-glow');
  assert.equal(await windows.count(),6);
  assert.ok(await windows.evaluateAll(groups=>groups.every((e,i)=>getComputedStyle(e).animationName==='window-awake'&&getComputedStyle(e).animationIterationCount==='1'&&(i===0||parseFloat(getComputedStyle(e).animationDelay)>parseFloat(getComputedStyle(groups[i-1]).animationDelay)))));
  await windows.evaluateAll(groups=>groups.forEach(e=>{e.getAnimations()[0].currentTime=0;}));
  assert.ok(await windows.evaluateAll(groups=>groups.every(e=>Number(getComputedStyle(e).opacity)<.01)));
  const clip=page.locator('.film');
  const fixed=await clip.boundingBox();
  assert.equal(await clip.evaluate(e=>getComputedStyle(e).overflow),'hidden');
  assert.equal(await clip.evaluate(e=>getComputedStyle(e).scale),'1');
  for(const time of [0,4500,9000,13500]){
   await page.locator('.film-frame').evaluate((e,t)=>{const a=e.getAnimations().find(a=>a.animationName==='cinema-camera');a.currentTime=t;},time);
   const box=await clip.boundingBox();
   for(const axis of ['x','y','width','height'])assert.ok(Math.abs(box[axis]-fixed[axis])<1,'Foto okvir se pomaknuo');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Animacija uzrokuje prelijevanje');
   const scale=await page.locator('.film-frame').evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).a);
   assert.ok(scale>=1&&scale<=1.046,'Preveliko povećanje');
  }
  await page.mouse.move(350,350);
  assert.notEqual(await page.locator('.film-frame').evaluate(e=>e.style.translate),'');
  assert.deepEqual(await clip.boundingBox(),fixed);
  await page.locator('.motion').click();
  assert.equal(await page.locator('.motion').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('.film-frame').evaluate(e=>e.style.translate),'');
  for(const selector of ['.film-frame','.film-light','.outline-draw','.outline-spark','.window-glow:nth-of-type(1)'])assert.equal(await page.locator(selector).evaluate(e=>getComputedStyle(e).animationPlayState),'paused');
  await page.locator('.motion').click();
  assert.equal(await page.locator('.motion').getAttribute('aria-pressed'),'false');
  for(const selector of ['.film-frame','.film-light','.outline-draw','.outline-spark','.window-glow:nth-of-type(1)'])assert.equal(await page.locator(selector).evaluate(e=>getComputedStyle(e).animationPlayState),'running');
  await windows.evaluateAll(groups=>groups.forEach(e=>{const a=e.getAnimations()[0];if(a)a.finish();}));
  assert.ok(await windows.evaluateAll(groups=>groups.every(e=>Math.abs(Number(getComputedStyle(e).opacity)-Number(getComputedStyle(e).getPropertyValue('--light-level')))<.02)));
  const bar=page.locator('.studio-wave i').first();
  const studio=page.locator('.studio-visual');
  assert.equal(await bar.evaluate(e=>getComputedStyle(e).animationPlayState),'paused');
  await studio.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector('.studio-visual').classList.contains('is-playing'));
  assert.equal(await bar.evaluate(e=>getComputedStyle(e).animationIterationCount),'infinite');
  assert.equal(await bar.evaluate(e=>getComputedStyle(e).animationPlayState),'running');
  const moved=await bar.evaluate(e=>{const a=e.getAnimations()[0];a.currentTime=0;const start=getComputedStyle(e).transform;a.currentTime=500;return start!==getComputedStyle(e).transform;});
  assert.ok(moved,'Zvučni val ne mijenja amplitudu');
  await studio.hover();
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('.studio-wave i')).scale!=='none');
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await page.waitForFunction(()=>!document.querySelector('.studio-visual').classList.contains('is-playing'));
  assert.equal(await bar.evaluate(e=>getComputedStyle(e).animationPlayState),'paused');
  await page.locator('.sun-btn').focus();await page.keyboard.press('Enter');
  assert.ok(page.url().endsWith('#program'));await page.close();
  console.log('Pokret, zaustavljanje i tipkovnička aktivacija programa: provjereni.');
 } finally {await browser.close()}
})().catch(err=>{console.error(err.message);process.exitCode=1});
