(function(root){
'use strict';
const events={
 plakat:{name:'Od ideje do plakata',day:'Ponedjeljak, 15. veljače 2027.',date:'20270215',time:'16:00 – 17:30',start:'160000',end:'173000',category:'Kreativnost',categoryKey:'kreativnost',space:'workshop',location:'Radionički prostor',age:'Za mlade od 12 godina · ogledni uvjet',description:'Osmisli poruku i izradi plakat. Isprobaj raspored elemenata, boje i tipografiju uz podršku mentora.',places:8},
 igre:{name:'Ekipa za stolom',day:'Srijeda, 17. veljače 2027.',date:'20270217',time:'17:00 – 19:00',start:'170000',end:'190000',category:'Druženje',categoryKey:'druzenje',space:null,location:'Prostor za druženje',age:'Za mlade od 12 godina · ogledni uvjet',description:'Od prve partije do male ekipe koja sama organizira večer igara. Dogovorimo igre, objasnimo pravila i odigramo zajedno.',places:12},
 film:{name:'Od prvog kadra do kratkog filma',day:'Četvrtak, 18. veljače 2027.',date:'20270218',time:'16:30 – 18:00',start:'163000',end:'180000',category:'Znanje',categoryKey:'znanje',space:'workshop',location:'Radionički prostor',age:'Za mlade od 14 godina · ogledni uvjet',description:'Isprobaj kadar, svjetlo i zvuk na mobitelu. Pripremi kratku priču i prvi kadar, uz dogovor o fotografiranju i objavi.',places:6},
 ideje:{name:'Što želiš da se ovdje događa?',day:'Petak, 19. veljače 2027.',date:'20270219',time:'18:00 – 19:00',start:'180000',end:'190000',category:'Ideje mladih',categoryKey:'ideje',space:null,location:'Susret s mentorom',age:'Otvoren susret mladih · ogledni uvjet',description:'Predloži aktivnost i otkrij kako je pokrenuti. Razgovaramo o interesima, potrebnoj podršci i ulozi mladih u organizaciji.',places:10}
};
// Stabilan datum ogleda čuva postojeće sadržaje; produkcija će koristiti stvarni datum.
const today='2027-02-15', lastDay='2027-05-14';
const parseDate=key=>new Date(key+'T12:00:00Z');
const validDate=key=>typeof key==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(key)&&Number.isFinite(+parseDate(key))&&parseDate(key).toISOString().slice(0,10)===key;
const shift=(key,n)=>{const d=parseDate(key);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const weekday=key=>(parseDate(key).getUTCDay()+6)%7;
const weekStart=key=>shift(key,-weekday(key));
const monthStart=key=>key.slice(0,7)+'-01';
const moveMonth=(key,n)=>{const d=parseDate(monthStart(key));d.setUTCMonth(d.getUTCMonth()+n);return d.toISOString().slice(0,10)};
const formatDate=key=>new Intl.DateTimeFormat('hr-HR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(parseDate(key));
const monthLabel=key=>new Intl.DateTimeFormat('hr-HR',{month:'long',year:'numeric',timeZone:'UTC'}).format(parseDate(key));
const isBookable=key=>validDate(key)&&key>=today&&key<=lastDay&&weekday(key)<5;
const dayInfo=key=>({key,name:['Ponedjeljak','Utorak','Srijeda','Četvrtak','Petak','Subota','Nedjelja'][weekday(key)],short:['Pon','Uto','Sri','Čet','Pet','Sub','Ned'][weekday(key)],number:Number(key.slice(-2)),bookable:isBookable(key)});
const week=key=>Array.from({length:7},(_,i)=>dayInfo(shift(weekStart(key),i)));
const month=key=>Array.from({length:Number(shift(moveMonth(key,1),-1).slice(-2))},(_,i)=>dayInfo(shift(monthStart(key),i)));
const days=week(today);
// Dodatne izmišljene najave za provjeru višemjesečnog prikaza.
events.foto={name:'Fotografska šetnja',day:'Subota, 27. veljače 2027.',date:'20270227',time:'16:00 – 17:00',start:'160000',end:'170000',category:'Kreativnost',categoryKey:'kreativnost',space:null,location:'Centar i okolica',age:'Ogledna dobna skupina 12+',description:'Pronađi zanimljiv kadar grada i podijeli svoju fotografsku priču.',places:12};
events.glazba={name:'Večer mladih glazbenika',day:'Petak, 12. ožujka 2027.',date:'20270312',time:'18:00 – 19:00',start:'180000',end:'190000',category:'Koncert',categoryKey:'koncert',space:null,location:'Centar · ogledno',age:'Otvoreni ogledni program',description:'Predstavljanje ideja i izvedbi mladih glazbenika.',places:20};
const spaces={workshop:'Radionički prostor',meeting:'Prostor za sastanke',music:'Soba za probe'};
const hours=[16,17,18,19];
const iso=event=>event.date.slice(0,4)+'-'+event.date.slice(4,6)+'-'+event.date.slice(6,8);
const clock=t=>Number(t.slice(0,2))+Number(t.slice(2,4))/60;
const programBlocks=()=>Object.values(events).filter(event=>event.space).map(event=>({day:iso(event),space:event.space,start:clock(event.start),end:clock(event.end)}));
const occupancy=bookings=>[...programBlocks(),...bookings];
const availability=(day,space,hour,bookings)=>{
 if(!isBookable(day)||!['workshop','meeting'].includes(space)||!hours.includes(hour))return 'unavailable';
 if(programBlocks().some(b=>b.day===day&&b.space===space&&hour<b.end&&hour+1>b.start))return 'program';
 return bookings.some(b=>b.day===day&&b.space===space&&hour<b.end&&hour+1>b.start)?'busy':'free';
};
const check=(q,bookings)=>{
 if(!isBookable(q.day)||!Object.hasOwn(spaces,q.space))return {status:'invalid',text:'Odaberi ponuđeni prostor i radni dan u oglednom razdoblju.'};
 return root.MkcRules.check({...q,bookings:occupancy(bookings)});
};
const categories={kreativnost:'Radionica',znanje:'Predavanje',koncert:'Koncert',druzenje:'Druženje',ideje:'Ideje mladih',ostalo:'Ostalo'};
const sortedEvents=()=>Object.entries(events).sort((a,b)=>a[1].date.localeCompare(b[1].date)||a[1].start.localeCompare(b[1].start));
const validateAnnouncement=a=>Boolean(a&&typeof a.name==='string'&&a.name.trim().length>=3&&a.name.length<=100&&typeof a.description==='string'&&a.description.trim().length>=20&&a.description.length<=1000&&Object.hasOwn(categories,a.categoryKey)&&Number.isInteger(a.places)&&a.places>=1&&a.places<=100&&a.organizer?.trim().length>=2&&a.contact?.trim().length>=2&&['free','paid'].includes(a.price)&&['yes','no'].includes(a.registration));
const makeEvent=(a,q)=>{
 if(!validateAnnouncement(a)||!isBookable(q.day)||!hours.includes(q.hour)||!['workshop','meeting'].includes(q.space))return null;
 return {name:a.name,description:a.description,categoryKey:a.categoryKey,category:categories[a.categoryKey],places:a.places,organizer:a.organizer,age:a.age||'Dobna skupina nije određena',price:a.price,registration:a.registration,detail:a.detail,equipment:a.equipment,image:a.image||'',space:q.space,location:spaces[q.space],date:q.day.replaceAll('-',''),day:dayInfo(q.day).name+', '+formatDate(q.day),time:q.hour+':00 – '+(q.hour+1)+':00',start:q.hour+'0000',end:(q.hour+1)+'0000'};
};
root.MkcSchedule={events,days,spaces,hours,iso,availability,check,today,lastDay,validDate,shift,weekday,weekStart,monthStart,moveMonth,formatDate,monthLabel,isBookable,dayInfo,week,month,categories,sortedEvents,validateAnnouncement,makeEvent,initialBookings:()=>[{day:'2027-02-16',space:'workshop',start:17,end:18}]};
})(typeof globalThis!=='undefined'?globalThis:this);
