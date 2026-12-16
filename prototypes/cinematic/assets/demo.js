(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const menu=$('.menu-toggle'),nav=$('#glavni-izbornik');
menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)});
nav.querySelectorAll('a,button').forEach(el=>el.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('is-open'))menu.focus();menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}});
let filter='all';
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 filter=button.dataset.filter;$$('[data-filter]').forEach(b=>{b.classList.toggle('is-active',b===button);b.setAttribute('aria-pressed',String(b===button))});
 let count=0;$$('.event-row').forEach(row=>{row.hidden=filter!=='all'&&row.dataset.category!==filter;if(!row.hidden)count++});
 $('.filter-result').textContent='Prikazano aktivnosti '+count+'.';
}));
const schedule=window.MkcSchedule, {events,days,spaces,hours}=schedule;
// Statičke kartice ostaju čitljive bez JS-a; aktivni prikaz koristi zajedničke podatke.
$$('.event-row').forEach(row=>{
 const button=row.querySelector('[data-event]'),event=events[button.dataset.event];if(!event)return;
 const day=days.find(d=>d.key===schedule.iso(event));
 row.dataset.category=event.categoryKey;
 row.querySelector('.event-main h3').textContent=event.name;
 row.querySelector('.tag').textContent=event.category;
 row.querySelector('.event-meta strong').textContent=event.time;
 row.querySelector('.event-meta span').textContent=event.location+' · ogledno';
 row.querySelector('.event-date strong').textContent=day.number;
 row.querySelector('.event-date span').textContent=day.short.toUpperCase();
 button.setAttribute('aria-label','Pogledaj aktivnost '+event.name);
});


// Istaknuti događaji dijele podatke s kalendarom i prijavama.
const reel=$('.feature-reel');
if(reel){
 const featured=$('.featured'), controls=$('.reel-controls'), keys=Object.keys(events);
 function choose(id){
  const ev=events[id];
  featured.dataset.event=id;
  $('.date-block strong').textContent=ev.date.slice(-2);
  $('.feature-text small').textContent='Ogledni program  /  '+ev.time.split(' ')[0];
  $('.feature-text strong').textContent=ev.name;
  [...controls.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.slide===id)));
 }
 keys.forEach(id=>{
  const b=document.createElement('button');
  b.type='button'; b.dataset.slide=id;
  b.setAttribute('aria-label','Prikaži najavu za '+events[id].name);
  b.addEventListener('click',()=>choose(id)); controls.append(b);
 });
 choose(keys[0]);
 const motion=$('.motion'),sky=$('.night-sky'),frame=$('.film-frame');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const frozen=()=>reduced.matches||document.body.classList.contains('still');
 function still(on){
  document.body.classList.toggle('still',on);
  motion.title=on?'Pokreni animacije':'Zaustavi animacije';
  motion.setAttribute('aria-label',motion.title);
  motion.setAttribute('aria-pressed',String(on));
  motion.querySelector('.motion-symbol').textContent=on?'▶':'Ⅱ';
  if(on)frame.style.translate='';
 }
 motion.addEventListener('click',()=>still(!document.body.classList.contains('still')));
 reduced.addEventListener?.('change',()=>still(reduced.matches));
 if(reduced.matches)still(true);
 // Diskretan pomak cijelog prizora čuva vezu obrisa i zgrade.
 const night=$('.night');
 night.addEventListener('pointermove',ev=>{
   if(frozen()||ev.pointerType!=='mouse'||window.innerWidth<901||window.matchMedia('(max-aspect-ratio:9/10)').matches)return;
   const box=sky.getBoundingClientRect();
   const left=(ev.clientX-box.left)/box.width-.5, up=(ev.clientY-box.top)/box.height-.5;
   frame.style.translate=(-left*12)+'px '+(-up*8)+'px';
 });
 night.addEventListener('pointerleave',()=>{frame.style.translate=''});
}

// Sadržaj ostaje vidljiv i bez JS-a; animacija je jednokratni dodatak pri ulasku u prikaz.
if('IntersectionObserver' in window){
 const sections=$$('.reveal-on-scroll');
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target)}
  })
 },{threshold:.12});
 sections.forEach(section=>observer.observe(section));
 // Val je dekorativan; kontinuirano radi samo kad je njegov okvir vidljiv.
 const studioVisual=$('.studio-visual');
 if(studioVisual){
  const studioObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>entry.target.classList.toggle('is-playing',entry.isIntersecting));
  },{threshold:0});
  studioObserver.observe(studioVisual);
 }
}
const joined=new Set(),bookings=schedule.initialBookings();
let calendarDay='all';
let selectedHour=null,currentEvent=null,lastOpener=null;
const dialog=$('#main-dialog'),content=$('#dialog-content');
const top=(k,t)=>'<p class="eyebrow">'+k+'</p><h2 id="dialog-title" tabindex="-1">'+t+'</h2>';
const demo='<p class="dialog-note">Ogledni postupak za prezentaciju. Ne šalje se prijava niti poruka Gradu, Veteru ili domaru. Nakon osvježavanja stranice sve se vraća na početak.</p>';
const sourceUrl='https://varazdinska-zupanija.hr/vijesti/stara-skola-postala-novi-dom-mladih-novi-marof-otvorio-multifunkcionalni-centar-vrijedan-1-5-milijuna-eura.html';
const timeLabel=h=>h+':00 – '+(h+1)+':00';
const slotLabel={free:'Slobodno',busy:'Zauzeto',program:'Program',unavailable:'Nije dostupno'};
const dayName=day=>days.find(d=>d.key===day)?.name||'';
function reservedTimes(){
 const list=bookings.filter(b=>calendarDay==='all'||b.day===calendarDay).slice().sort((a,b)=>a.day.localeCompare(b.day)||a.start-b.start);
 return '<h3>Rezervirani prostori u ogledu</h3>'+(list.length?'<ul class="reserved-list">'+list.map(b=>'<li>'+Number(b.day.slice(-2))+'. veljače · '+b.start+':00 – '+b.end+':00 · '+spaces[b.space]+'</li>').join('')+'</ul>':'<p class="calendar-empty">Nema oglednih rezervacija za taj dan.</p>');
}
function calendarView(){
 const active=days.find(d=>d.key===calendarDay);
 const visible=Object.entries(events).filter(([,e])=>!active||schedule.iso(e)===active.key);
 const chips='<button type="button" class="calendar-day calendar-all" data-calendar-day="all" aria-pressed="'+(!active)+'">Cijeli tjedan</button>'+days.map(d=>'<button type="button" class="calendar-day" data-calendar-day="'+d.key+'" aria-label="'+d.name+', '+d.number+'. veljače" aria-pressed="'+(d.key===calendarDay)+'"><span>'+d.short+'</span><strong>'+d.number+'</strong></button>').join('');
 const list=visible.length?'<ul class="calendar-list calendar-events">'+visible.map(([id,e])=>'<li><span class="calendar-event-time">'+e.time+' · '+e.location+'</span><strong>'+e.name+'</strong><span>'+e.day+' · '+e.category+'</span><button class="text-link" type="button" data-event="'+id+'">Pogledaj aktivnost ↗</button></li>').join('')+'</ul>':'<p class="calendar-empty">Nema najavljenih oglednih aktivnosti.</p>';
 const roomGrid=active&&active.bookable?'<h3>Dostupnost prostora</h3><div class="calendar-rooms">'+['workshop','meeting'].map(space=>'<div class="calendar-room"><strong>'+spaces[space]+'</strong><div class="calendar-slots">'+hours.map(hour=>{
 const state=schedule.availability(active.key,space,hour,bookings);
 const label=slotLabel[state]; const caption='<strong>'+timeLabel(hour)+'</strong><span>'+label+'</span>';
 return state==='free'?'<button type="button" class="calendar-slot is-free" data-open="booking" data-book-space="'+space+'" data-book-day="'+active.key+'" data-book-hour="'+hour+'" aria-label="Rezerviraj '+spaces[space]+', '+timeLabel(hour)+'">'+caption+'</button>':'<div class="calendar-slot is-busy">'+caption+'</div>';
 }).join('')+'</div></div>').join('')+'</div><p class="calendar-empty">Zauzeti termini uključuju rezervacije i javni program. Soba za probe još nije dostupna.</p>':active?'<p class="calendar-empty">Za vikend nisu ponuđeni termini u ovom ogledu.</p>':'<p class="calendar-empty">Odaberi dan za prikaz dostupnosti prostora i izravnu rezervaciju.</p>';
 return top('OGLEDNI KALENDAR','Tjedan u centru.')+'<p class="calendar-period">15. – 21. veljače 2027. · svi termini su primjeri.</p><div class="calendar-days" role="group" aria-label="Odaberi dan">'+chips+'</div><h3>'+(active?active.name+', '+active.number+'. veljače':'Program cijelog tjedna')+'</h3>'+list+roomGrid+reservedTimes();
}
const views={
 'about-demo':()=>top('PRIJEDLOG VETERA','Ovako bi centar mogao živjeti na webu.')+'<p>Ovo je ogledna početna stranica za razgovor s Gradom Novim Marofom. Izgled, fotografije, program i opis mogućnosti prikazuju smjer razvoja.</p><ul><li>Filtriraj ogledni program i otvori pojedinu aktivnost.</li><li>Isprobaj prijavu i spremi primjer termina u kalendar.</li><li>U prikazu „Rezerviraj prostor” promijeni model rezervacije i provjeri slobodan ili zauzet termin.</li><li>Opiši ideju bez unošenja osobnih podataka.</li></ul>'+demo+'<p>Ovo je zasebni statički prototip novog vizualnog smjera. Produkcijski sustav rezervacija, korisničkih računa, obavijesti i upravljanja sadržajem razvija se u sljedećoj fazi.</p>',
 calendar:calendarView,
 music:()=>top('ZASEBAN RAZVOJNI PROJEKT','Soba za probe i snimanje.')+'<p>Plan je urediti kvalitetan prostor za probe bendova, snimanje izvedbi i podcast. Veter može preuzeti tehničku pripremu, obuku korisnika i stručno vođenje prema dogovorenom opsegu.</p><ul><li>Pregled prostorije, potreba i postojećeg inventara.</li><li>Provjera akustike, buke, instalacija i ventilacije.</li><li>Specifikacija i nabava opreme nakon odobrenog financiranja.</li><li>Postavljanje, funkcionalni pokus, obuka i primopredaja.</li><li>Posebna pravila, evidencija korištenja i tehnička podrška.</li></ul><p class="dialog-note">Soba nije prikazana kao spremna za rezervaciju. Konačan tlocrt, oprema i raspored još se potvrđuju.</p>',
 documents:()=>top('PRAVILA I ODGOVORNOSTI','Sve na jednom mjestu.')+'<p>U konačnoj verziji ovdje se objavljuju dokumenti koje Grad potvrdi za korištenje centra.</p><ul><li>Uvjeti korištenja prostora i prioriteti korisnika.</li><li>Pravila rezerviranja, promjene i otkazivanja termina.</li><li>Poseban pravilnik sobe za probe i snimanje.</li><li>Upute za domara, zamjenu i primopredaju ključeva.</li><li>Privatnost, uvjeti prijave i izjava o pristupačnosti.</li></ul><p class="dialog-note">Postojeći radni pravilnik i prijedlog upravljanja podloga su za dogovor. Ovaj prikaz ih ne predstavlja kao usvojene gradske akte.</p>',
 privacy:()=>top('O OVOM OGLEDNOM PRIKAZU','Isprobaj bez osobnih podataka.')+'<p>Obrasci služe prezentaciji. Unosi ostaju samo u radnoj memoriji ove stranice, ne šalju se poslužitelju i nestaju osvježavanjem stranice. Nema korisničkih računa, kolačića aplikacije ni ugrađene analitike.</p><p>Za oglednu prijavu koristi se izmišljena oznaka sudionika. U opis ideje ne upisuj ime, broj telefona, adresu ili druge osobne podatke.</p><p>Fotografije su ugrađene u prikaz. Poveznica na kartu otvara Google Maps tek nakon klika. Infrastruktura pružatelja smještaja može voditi vlastite tehničke zapise.</p><p class="dialog-note">Pravila obrade podataka, odgovorne osobe, rokovi čuvanja i prava korisnika dogovaraju se za konačni WordPress sustav prije početka stvarnih prijava.</p>',
 sources:()=>top('FOTOGRAFIJE I IZVORI','Stvarni centar. Ogledni program.')+'<p>Obje noćne fotografije snimio je direktor Vetera, koji je potvrdio prava korištenja 16. prosinca 2026.</p><p><a href="'+sourceUrl+'" target="_blank" rel="noopener noreferrer">Otvori izvornu objavu Varaždinske županije o centru</a></p><p>Prikaz je prijedlog Vetera. Događanja, datumi, slobodna mjesta i rezervacije su ogledni. Fotografije su privremeni razvojni kadrovi; planirana je zamjena kvalitetnijim autorskim fotografijama.</p><p>MKCZ je radna oznaka centra. Tipografska oznaka i boje predstavljaju radni prijedlog vizualnog smjera.</p>',
 idea:()=>top('TVOJA IDEJA JE DOBAR POČETAK','Što želiš pokrenuti?')+'<p>Ne trebaš gotov projekt. Opiši što bi želio organizirati i kakva ti podrška treba.</p>'+demo+'<form id="idea-form"><label class="field">Naziv ideje<input name="title" minlength="3" maxlength="80" placeholder="Npr. filmski klub poslije škole" required autocomplete="off"></label><label class="field">Opiši ideju<textarea name="idea" minlength="20" maxlength="800" placeholder="Što bismo radili, za koga i što nam je potrebno?" required></textarea></label><p class="dialog-note">Za prezentaciju koristi izmišljenu ideju i izostavi osobne podatke.</p><button class="button button-dark" type="submit">Isprobaj slanje ideje</button><div class="form-result" id="idea-result" role="status" hidden></div></form>',
 booking:()=>top('MOJ PROSTOR · OGLEDNI PROFIL','Mjesto za tvoju aktivnost.')+'<p>Prikazan je profil prethodno odobrene skupine. Isprobaj kako bi izgledala rezervacija prostora po modelu 3.</p>'+demo+'<div class="booking-context"><span>Profil <strong>Ogledna skupina</strong></span><span>Početni scenarij <strong>odobren korisnik</strong></span></div><form id="booking-form"><div class="form-grid"><label class="field">Prostor<select name="space" id="booking-space"><option value="workshop">Radionički prostor · ogledno</option><option value="meeting">Prostor za sastanke · ogledno</option><option value="music">Soba za probe · u pripremi</option></select></label><label class="field">Datum<select name="day" id="booking-day">'+days.filter(d=>d.bookable).map(d=>'<option value="'+d.key+'"'+(d.number===16?' selected':'')+'>'+d.name+', '+d.number+'. veljače 2027.</option>').join('')+'</select></label></div><p><strong>Odaberi termin</strong> · trajanje jednog sata</p><p class="availability-note" id="availability-note" role="status"></p><div class="slot-grid" id="booking-slots"></div><details><summary>Promijeni ogledni scenarij</summary><label class="field">Model rezervacije<select name="model"><option value="3">3 · Samostalna rezervacija</option><option value="2">2 · Veter potvrđuje</option><option value="1">1 · Grad potvrđuje</option></select></label><label class="field">Status korisnika<select name="approved"><option value="yes">Prethodno odobren korisnik</option><option value="no">Novi korisnik čeka odobrenje</option></select></label><label class="field">Pristup prostoru<select name="available"><option value="yes">Domar ili zamjena su dostupni</option><option value="no">Pristup još nije osiguran</option></select></label></details><div class="form-result" id="booking-result" role="status" hidden></div><button class="button button-dark" type="submit" style="margin-top:20px">Provjeri ogledni termin</button> <button class="text-link" type="button" data-open="calendar" data-booking-calendar>Prikaži kalendar</button></form><p class="program-note">Namjene i nazivi prostorija ovdje su ogledni. Početak stvarnih rezervacija ovisi o potvrdi Grada.</p>'
};
function show(html){content.innerHTML=html;if(!dialog.open){lastOpener=document.activeElement;dialog.showModal()}const title=$('#dialog-title');if(title)title.focus({preventScroll:true});dialog.scrollTop=0;document.body.style.overflow='hidden'}
function close(){dialog.close()}
dialog.addEventListener('close',()=>{document.body.style.overflow='';if(lastOpener&&lastOpener.getClientRects().length)lastOpener.focus();else menu.focus()});
$('.dialog-close').addEventListener('click',close);
dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
function showEvent(id){
 const e=events[id];if(!e)return;currentEvent=id;
 const mine=joined.has(id),free=e.places-(mine?1:0);
 show(top('OGLEDNA AKTIVNOST',e.name)+'<span class="tag tag-green">'+e.category+'</span><div class="event-detail-meta"><div><span>Datum i vrijeme</span><strong>'+e.day+'<br>'+e.time+'</strong></div><div><span>Mjesto</span><strong>'+e.location+' · ogledno</strong></div></div><p>'+e.description+'</p><p>'+e.age+'</p><div class="event-capacity"><span>Slobodna mjesta <strong>'+free+' / '+e.places+'</strong></span><progress max="'+e.places+'" value="'+free+'" aria-label="Slobodna mjesta"></progress>'+(mine?'<span class="event-joined">Ogledna prijava zabilježena</span>':'')+'</div>'+demo+'<form id="join-form"><label class="field">Sudionik u demonstraciji<select name="participant"><option>Ogledni sudionik A</option></select></label><div class="event-detail-actions"><button class="button button-dark" type="submit">'+(mine?'Otkaži oglednu prijavu':'Isprobaj prijavu')+'</button><button class="text-link" data-save-event="'+id+'" type="button">Spremi ogledni termin</button><button class="text-link" type="button" data-open="calendar" data-show-day="'+schedule.iso(e)+'">Natrag na kalendar</button></div><div class="form-result" id="join-result" role="status" hidden></div></form>');
}
function renderSlots(){
 const f=$('#booking-form');if(!f)return;
 const d=new FormData(f),space=d.get('space'),day=d.get('day'),slotBox=$('#booking-slots');
 slotBox.replaceChildren();
 let free=0;
 for(const hour of hours){
  const state=schedule.availability(day,space,hour,bookings);
  if(state==='free')free++;
  const b=document.createElement('button');b.type='button';b.className='slot slot-'+state;b.dataset.hour=hour;
  b.setAttribute('aria-pressed',String(selectedHour===hour));b.textContent=timeLabel(hour)+' · '+slotLabel[state].toLowerCase();
  if(state==='unavailable')b.disabled=true;
  slotBox.append(b);
 }
 $('#availability-note').textContent=space==='music'?'Soba za probe još se oprema. Rezervacija nije dostupna.':free+' od '+hours.length+' termina slobodno.';
}
function result(id,text,error=false){const el=$(id);el.textContent=text;el.hidden=false;el.classList.toggle('error',error);el.scrollIntoView({block:'nearest'})}
document.addEventListener('click',e=>{
 const dayButton=e.target.closest('[data-calendar-day]');
 if(dayButton){calendarDay=dayButton.dataset.calendarDay;show(calendarView());$('[data-calendar-day="'+calendarDay+'"]').focus({preventScroll:true});return;}
 let op=e.target.closest('[data-open]');if(op){let k=op.dataset.open;if(views[k]){
  if(k==='calendar')calendarDay=op.hasAttribute('data-booking-calendar')?$('#booking-day').value:(op.dataset.showDay||'all');
  show(views[k]());
  if(k==='booking'){
   selectedHour=null;
   if(['workshop','meeting'].includes(op.dataset.bookSpace))$('#booking-space').value=op.dataset.bookSpace;
   if(days.some(d=>d.bookable&&d.key===op.dataset.bookDay))$('#booking-day').value=op.dataset.bookDay;
   if(hours.includes(Number(op.dataset.bookHour)))selectedHour=Number(op.dataset.bookHour);
   renderSlots();
  }
 }}
 let ev=e.target.closest('[data-event]');if(ev)showEvent(ev.dataset.event);
 let slot=e.target.closest('[data-hour]');if(slot){selectedHour=Number(slot.dataset.hour);renderSlots();$('#booking-slots [aria-pressed=true]').focus({preventScroll:true});$('#booking-result').hidden=true}
 let save=e.target.closest('[data-save-event]');if(save){let id=save.dataset.saveEvent,ev=events[id],lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Veter//MKC ogled//HR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:mkc-demo-'+id+'@veter.hr','DTSTAMP:20261211T120000Z','DTSTART:'+ev.date+'T'+ev.start,'DTEND:'+ev.date+'T'+ev.end,'SUMMARY:OGLEDNO - '+ev.name,'LOCATION:MKC Novi Marof - ogledni program','DESCRIPTION:Ogledni termin za prezentaciju. Vrijeme je lokalno u Novom Marofu. Ovo nije stvarno zakazano događanje.','END:VEVENT','END:VCALENDAR'];const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='mkc-ogled-'+id+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
});
document.addEventListener('change',e=>{if(e.target.matches('#booking-form select'))$('#booking-result').hidden=true;if(e.target.matches('#booking-space,#booking-day')){selectedHour=null;renderSlots();$('#booking-result').hidden=true}});
document.addEventListener('submit',e=>{
 if(e.target.id==='idea-form'){e.preventDefault();if(!e.target.reportValidity())return;const d=new FormData(e.target);if(d.get('title').trim().length<3||d.get('idea').trim().length<20){result('#idea-result','Upiši naslov od barem tri znaka i opis od barem 20 znakova.',true);return}result('#idea-result','Ogledna ideja „'+d.get('title').trim()+'” unesena je u ovaj prikaz. Sljedeći korak u stvarnom sustavu bio bi odgovor koordinatora i dogovor s mentorom. Podaci nisu poslani ni spremljeni.')}
 if(e.target.id==='join-form'){e.preventDefault();const was=joined.has(currentEvent);if(was)joined.delete(currentEvent);else joined.add(currentEvent);showEvent(currentEvent);result('#join-result',was?'Ogledna prijava je otkazana i mjesto je ponovno slobodno.':'Ogledna prijava je zabilježena u ovom prikazu. Broj slobodnih mjesta smanjen je za jedan. Organizatoru nije poslana poruka.')}
 if(e.target.id==='booking-form'){e.preventDefault();const d=new FormData(e.target),q={model:Number(d.get('model')),approved:d.get('approved')==='yes',available:d.get('available')==='yes',space:d.get('space'),day:d.get('day'),hour:selectedHour,bookings};const res=schedule.check(q,bookings);if(res.status==='confirmed'){bookings.push({day:q.day,space:q.space,start:q.hour,end:q.hour+1});renderSlots()}result('#booking-result',res.text,['conflict','no-access','not-ready','invalid'].includes(res.status))}
});
})();
