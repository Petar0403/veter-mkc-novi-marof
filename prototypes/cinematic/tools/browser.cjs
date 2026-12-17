// Provjera izoliranog lokalnog ogleda. Potrebni su Playwright i Chrome.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM ? {executablePath:process.env.CHROMIUM} : {channel:'chrome'}),headless:true});
 try {
 for (const width of [390,1440,320]){
 const mobile=width<720;
 const page=await browser.newPage({viewport:{width,height:mobile?844:900},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route(/^https?:/,route=>{errors.push(route.request().url());return route.abort()});
 page.setDefaultTimeout(3500);
 const el=s=>page.locator(s),click=s=>el(s).click(),msg=async(s,word)=>assert.ok((await el(s).innerText()).includes(word),s+' '+word);
 const close=async()=>{await page.keyboard.press('Escape');await el('dialog').waitFor({state:'hidden'})};
 const fits=async s=>assert.ok(await el(s).evaluate(e=>e.scrollWidth<=e.clientWidth+1),s+' izvan prikaza');
 await page.goto(pathToFileURL(path.resolve(width===1440?'prototypes/cinematic/index.html':'artifacts/MKCZM_Cinematic_0.5.6.html')).href);
 await page.locator('.space-photo').scrollIntoViewIfNeeded(); await page.evaluate(async()=>{for(const i of document.images)await i.decode()}); await page.evaluate(()=>window.scrollTo(0,0));
 await fits('html');assert.ok(await page.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)));
 await click('.hero-reserve');await fits('dialog');assert.equal(await el('#booking-form').isVisible(),true);await close();
 await click('[data-book-space=meeting]');assert.equal(await el('#booking-space').inputValue(),'meeting');await close();
 await click('[data-book-space=workshop]');assert.equal(await el('#booking-space').inputValue(),'workshop');await close();
 await click('[data-slide="film"]');await msg('.featured','kratkog filma');await click('.featured');await fits('dialog');
 await click('#join-form [type=submit]');await msg('#join-result','zabilježena');
 await click('#join-form [type=submit]');await msg('#join-result','otkazana');
 const [file]=await Promise.all([page.waitForEvent('download'),click('[data-save-event]')]);assert.equal(file.suggestedFilename(),'mkczm-ogled-film.ics');await close();
 if(mobile){await click('.menu-toggle');await page.keyboard.press('Escape');assert.equal(await el('.menu-toggle').getAttribute('aria-expanded'),'false');await click('.menu-toggle')}
 await click('.reserve');await fits('dialog');await click('[data-hour="17"]');
 const submit='#booking-form [type=submit]';
 await click(submit);await msg('#booking-result','zauzet');
 await click('[data-hour="18"]');await click(submit);await msg('#booking-result','potvrđen');
 await click(submit);await msg('#booking-result','zauzet');await close();
 await click('.beacon');await msg('#dialog-content','18:00 – 19:00 · Radionički');await fits('dialog');
 await click('[data-calendar-day="2027-02-15"]');await msg('.calendar-events','Od ideje do plakata');
 assert.equal(await el('.calendar-events li').count(),1);
 assert.equal(await el('.calendar-room').first().locator('.is-busy').count(),2);
 await click('[data-book-day="2027-02-15"][data-book-space="workshop"][data-book-hour="18"]');
 assert.equal(await el('#booking-day').inputValue(),'2027-02-15');assert.equal(await el('#booking-space').inputValue(),'workshop');
 assert.equal(await el('[data-hour="18"]').getAttribute('aria-pressed'),'true');
 await click(submit);await msg('#booking-result','potvrđen');
 await click('[data-booking-calendar]');await msg('#dialog-content','18:00 – 19:00 · Radionički');await fits('dialog');
 await click('[data-calendar-day="2027-02-21"]');await msg('#dialog-content','Za ovaj dan nisu ponuđeni');await close();
 await click('.beacon');await msg('.calendar-upcoming','Večer mladih glazbenika');
 await click('[data-calendar-mode="month"]');assert.equal(await el('[data-calendar-day="2027-02-28"]').count(),1);
 await click('[data-calendar-move="1"]');await msg('.calendar-events','Večer mladih glazbenika');
 await click('[data-calendar-today]');assert.equal(await el('[data-calendar-day="2027-02-15"]').count(),1);await close();
 await click('.hero-reserve');await el('#booking-day').fill('2027-03-16');await el('#booking-duration').selectOption('2');assert.equal(await el('[data-hour="19"]').isDisabled(),true);await click('[data-hour="18"]');await msg('#booking-summary','18:00 – 20:00');
 await el('#booking-visibility').selectOption('public');
 await el('[name=name]').fill('<b>Ogledna radionica</b>');await el('[name=description]').fill('Ovo je opis ogledne radionice za lokalni pregled.');
 const png=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.fillStyle='#ffda44';x.fillRect(0,0,128,64);return c.toDataURL('image/png').split(',')[1]});
 await el('#announcement-image').setInputFiles({name:'ogled.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
 await page.waitForFunction(()=>document.querySelector('#image-status').textContent.includes('Optimizirano'));
 assert.ok(await el('#announcement-preview img').isVisible());
 await click('[data-remove-visual]');assert.equal(await el('#announcement-preview img').count(),0);
 await el('#announcement-image').setInputFiles({name:'ogled.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
 await page.waitForFunction(()=>document.querySelector('#image-status').textContent.includes('Optimizirano'));
 await msg('#announcement-preview','<b>Ogledna radionica</b>');assert.equal(await el('#announcement-preview b').count(),0);
 await click('#booking-submit');await msg('#booking-result','čeka zasebno');
 await click('[data-approve-announcement]');await msg('.calendar-events','<b>Ogledna radionica</b>');
 assert.equal(await el('.calendar-events b').count(),0);assert.ok(await el('.calendar-events img').isVisible());
 await click('.calendar-events [data-event="ogled-1"]');await msg('#dialog-content','18:00 – 20:00');
 await click('[data-edit-announcement="ogled-1"]');await el('[name=name]').fill('Izmijenjena najava');await click('#edit-submit');
 await click('[data-approve-announcement="ogled-1"]');await msg('.calendar-events','Izmijenjena najava');await close();
 await click('.idea-btn');await el('input[name=title]').fill('<b>Filmski klub</b>');await el('textarea').fill('Nakon škole pogledali bismo kratki film.');await click('#idea-form [type=submit]');await msg('#idea-result','<b>Filmski');assert.equal(await el('#idea-result b').count(),0);await close();
 await click('[data-filter=znanje]');assert.equal(await el('.event-row:visible').count(),1);
 await click('[data-filter=ideje]');assert.equal(await el('.event-row:visible').count(),1);
 await click('[data-filter=all]');assert.equal(await el('.event-row:visible').count(),4);
 await click('[data-open=music]');await msg('#dialog-content','Soba nije prikazana kao spremna');await close();
 await click('.beacon');await click('.upcoming-events [data-event="ogled-1"]');await click('[data-show-day="2027-03-16"]');
 await click('.expiry-demo summary');await click('[data-expire-day="2027-03-16"]');
 assert.equal(await el('#dialog-content').innerText().then(x=>x.includes('Izmijenjena najava')),false);await close();
 assert.equal(await el('#upcoming-program').innerText().then(x=>x.includes('Izmijenjena najava')),false);
 await page.reload();await click('.beacon');assert.ok(!(await el('#dialog-content').innerText()).includes('18:00 – 19:00 · Radionički'));await close();
 assert.deepEqual(errors,[]);console.log(width+' px · provjere prolaze, nema vanjskih zahtjeva.');await page.close();
 }
 } finally {await browser.close()}
})().catch(err=>{console.error(err.message.slice(0,800));process.exitCode=1});
