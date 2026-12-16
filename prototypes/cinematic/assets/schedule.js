(function(root){
'use strict';
const events={
 plakat:{name:'Od ideje do plakata',day:'Ponedjeljak, 15. veljače 2027.',date:'20270215',time:'16:00 – 17:30',start:'160000',end:'173000',category:'Kreativnost',categoryKey:'kreativnost',space:'workshop',location:'Radionički prostor',age:'Za mlade od 12 godina · ogledni uvjet',description:'Osmisli poruku i izradi plakat. Isprobaj raspored elemenata, boje i tipografiju uz podršku mentora.',places:8},
 igre:{name:'Ekipa za stolom',day:'Srijeda, 17. veljače 2027.',date:'20270217',time:'17:00 – 19:00',start:'170000',end:'190000',category:'Druženje',categoryKey:'druzenje',space:null,location:'Prostor za druženje',age:'Za mlade od 12 godina · ogledni uvjet',description:'Od prve partije do male ekipe koja sama organizira večer igara. Dogovorimo igre, objasnimo pravila i odigramo zajedno.',places:12},
 film:{name:'Od prvog kadra do kratkog filma',day:'Četvrtak, 18. veljače 2027.',date:'20270218',time:'16:30 – 18:00',start:'163000',end:'180000',category:'Znanje',categoryKey:'znanje',space:'workshop',location:'Radionički prostor',age:'Za mlade od 14 godina · ogledni uvjet',description:'Isprobaj kadar, svjetlo i zvuk na mobitelu. Pripremi kratku priču i prvi kadar, uz dogovor o fotografiranju i objavi.',places:6},
 ideje:{name:'Što želiš da se ovdje događa?',day:'Petak, 19. veljače 2027.',date:'20270219',time:'18:00 – 19:00',start:'180000',end:'190000',category:'Ideje mladih',categoryKey:'ideje',space:null,location:'Susret s mentorom',age:'Otvoren susret mladih · ogledni uvjet',description:'Predloži aktivnost i otkrij kako je pokrenuti. Razgovaramo o interesima, potrebnoj podršci i ulozi mladih u organizaciji.',places:10}
};
const days=['Ponedjeljak','Utorak','Srijeda','Četvrtak','Petak','Subota','Nedjelja'].map((name,i)=>({key:'2027-02-'+(15+i),name,short:['Pon','Uto','Sri','Čet','Pet','Sub','Ned'][i],number:15+i,bookable:i<5}));
const spaces={workshop:'Radionički prostor',meeting:'Prostor za sastanke',music:'Soba za probe'};
const hours=[16,17,18,19];
const iso=event=>event.date.slice(0,4)+'-'+event.date.slice(4,6)+'-'+event.date.slice(6,8);
const clock=t=>Number(t.slice(0,2))+Number(t.slice(2,4))/60;
const programBlocks=Object.values(events).filter(event=>event.space).map(event=>({day:iso(event),space:event.space,start:clock(event.start),end:clock(event.end)}));
const occupancy=bookings=>[...programBlocks,...bookings];
const availability=(day,space,hour,bookings)=>{
 if(!days.some(d=>d.key===day&&d.bookable)||!['workshop','meeting'].includes(space)||!hours.includes(hour))return 'unavailable';
 if(programBlocks.some(b=>b.day===day&&b.space===space&&hour<b.end&&hour+1>b.start))return 'program';
 return bookings.some(b=>b.day===day&&b.space===space&&hour<b.end&&hour+1>b.start)?'busy':'free';
};
const check=(q,bookings)=>{
 if(!days.some(d=>d.key===q.day&&d.bookable)||!Object.hasOwn(spaces,q.space))return {status:'invalid',text:'Odaberi ponuđeni prostor i radni dan u oglednom tjednu.'};
 return root.MkcRules.check({...q,bookings:occupancy(bookings)});
};
root.MkcSchedule={events,days,spaces,hours,iso,availability,check,initialBookings:()=>[{day:'2027-02-16',space:'workshop',start:17,end:18}]};
})(typeof globalThis!=='undefined'?globalThis:this);
