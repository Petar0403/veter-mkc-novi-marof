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
 ['izvan tjedna',{...q,day:'2027-03-16'},'invalid'],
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
console.log('23 scenarija zajedničkog kalendara i rezervacije prolaze.');
