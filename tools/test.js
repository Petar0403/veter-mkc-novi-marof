'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('src/assets/rules.js','utf8'),context);
const check=context.MkcRules.check;
const seed={model:3,approved:true,available:true,space:'workshop',hour:18,day:'2027-02-16',bookings:[{day:'2027-02-16',space:'workshop',start:17,end:18}]};
const cases=[
['odobren i slobodan termin',{},'confirmed'],
['zauzet termin',{hour:17},'conflict'],
['susjedni raniji termin',{hour:16},'confirmed'],
['drugi prostor u istom satu',{hour:17,space:'meeting'},'confirmed'],
['drugi dan u istom satu',{hour:17,day:'2027-02-17'},'confirmed'],
['novi korisnik',{approved:false},'city-review'],
['pristup bez domara i zamjene',{available:false},'no-access'],
['model 1',{model:1},'city-review'],
['model 2',{model:2},'coordinator-review'],
['neopremljena soba',{space:'music'},'not-ready'],
['neodabran termin',{hour:null},'invalid'],
['izvan radnog vremena',{hour:20},'invalid'],
['neispravan model',{model:4},'invalid'],
['preklapanje duljeg termina',{hour:18,bookings:[{day:'2027-02-16',space:'workshop',start:17,end:19}]},'conflict']
];
for(const [name,patch,status] of cases){assert.equal(check({...seed,...patch}).status,status,name)}
const actual=[...seed.bookings];const first={...seed,bookings:actual};
assert.equal(check(first).status,'confirmed');
actual.push({day:first.day,space:first.space,start:first.hour,end:first.hour+1});
assert.equal(check(first).status,'conflict','druga rezervacija istog vremena');
assert.equal(check({...first,hour:19}).status,'confirmed','uzastopna rezervacija od 19h');
console.log('16 funkcionalnih scenarija prolazi. Obavijesti i istodobni zahtjevi na poslužitelju nisu dio ovih testova.');
