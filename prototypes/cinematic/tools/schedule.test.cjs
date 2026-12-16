// Iz korijena repozitorija: node prototypes/cinematic/tools/schedule.test.cjs
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={};vm.createContext(ctx);
for(const file of ['rules.js','schedule.js'])vm.runInContext(fs.readFileSync('prototypes/cinematic/assets/'+file,'utf8'),ctx);
const s=ctx.MkcSchedule,bookings=s.initialBookings();
const q={model:3,approved:true,available:true,space:'workshop',hour:18,day:'2027-02-16'};
const cases=[
 ['slobodno',q,'confirmed'],
 ['rezervirano',{...q,hour:17},'conflict'],
 ['program 15. veljače',{...q,day:'2027-02-15',hour:16},'conflict'],
 ['djelomično preklapanje 17:00–17:30',{...q,day:'2027-02-15',hour:17},'conflict'],
 ['nakon programa',{...q,day:'2027-02-15',hour:18},'confirmed'],
 ['djelomično preklapanje 16:30–17:00',{...q,day:'2027-02-18',hour:16},'conflict'],
 ['drugi prostor',{...q,day:'2027-02-15',hour:16,space:'meeting'},'confirmed'],
 ['soba za probe',{...q,space:'music'},'not-ready'],
 ['nepoznat prostor',{...q,space:'unknown'},'invalid'],
 ['vikend',{...q,day:'2027-02-20'},'invalid'],
 ['drugi mjesec',{...q,day:'2027-03-16'},'confirmed'],
 ['model 1',{...q,model:1},'city-review'],
 ['model 2',{...q,model:2},'coordinator-review'],
 ['novi korisnik',{...q,approved:false},'city-review'],
 ['pristup nije osiguran',{...q,available:false},'no-access']
];
for(const [name,input,status] of cases)assert.equal(s.check(input,bookings).status,status,name);
assert.equal(s.availability(q.day,q.space,17,bookings),'busy');
assert.equal(s.availability('2027-02-15','workshop',17,bookings),'program');
assert.equal(s.availability('2027-02-15','meeting',17,bookings),'free');
assert.equal(s.availability('2027-02-16','music',17,bookings),'unavailable');
assert.equal(s.availability('2027-02-21','meeting',17,bookings),'unavailable');
bookings.push({day:q.day,space:q.space,start:q.hour,end:q.hour+1});
assert.equal(s.availability(q.day,q.space,18,bookings),'busy');
assert.equal(s.check(q,bookings).status,'conflict');
assert.equal(s.initialBookings().length,1);
assert.equal(s.check({...q,day:'2027-05-17'},bookings).status,'invalid');
assert.equal(s.validDate('2027-02-30'),false);
assert.equal(s.week('2027-03-01')[0].key,'2027-03-01');
assert.equal(s.week('2027-03-01')[6].key,'2027-03-07');
assert.equal(s.month('2027-02-15').length,28);
assert.equal(s.month('2027-03-01').length,31);
assert.equal(s.moveMonth('2027-02-15',1),'2027-03-01');
assert.ok(s.sortedEvents().some(([,e])=>e.date==='20270312'));
const a={name:'Filmska radionica',description:'Dovoljno dug ogledni opis za najavu.',categoryKey:'kreativnost',places:10,organizer:'Ogledna skupina',contact:'ogled@example.invalid',price:'free',registration:'yes'};
assert.equal(s.validateAnnouncement(a),true);
assert.equal(s.validateAnnouncement({...a,description:'kratko'}),false);
assert.equal(s.validateAnnouncement({...a,places:0}),false);
assert.equal(s.validateAnnouncement({...a,categoryKey:'unknown'}),false);
const future={...q,day:'2027-03-16',hour:18};
const event=s.makeEvent(a,future);
assert.ok(event);
assert.equal(event.date,'20270316');
assert.equal(event.contact,undefined);
assert.equal(s.sortedEvents().some(([,e])=>e.name===a.name),false);
s.events.test=event;
assert.equal(s.availability(future.day,future.space,18,bookings),'program');
assert.equal(s.check(future,bookings).status,'conflict');
assert.equal(s.makeEvent(a,{...future,day:'2027-03-20'}),null);
console.log('42 scenarija zajedničkog kalendara, rezervacije i javne najave prolaze.');
