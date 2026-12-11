# MKC Novi Marof — ogled početne stranice

Verzija 0.2.0 · 11. prosinca 2026. · Veter j.d.o.o.

Autorski ogled za prezentaciju modela rada centra, programa i uključivanja mladih.
Odgovarajući izvori su glavna specifikacija v1.0, razvojni standard v1.0 i završni prijedlog za Grad od 10. prosinca 2026.

## Pokretanje

Samostalni HTML u artifacts može se otvoriti izravno u pregledniku.
Za razvoj poslužiti mapu dist statičnim HTTP poslužiteljem.
Izvor je u src. Izrada u ovoj sesiji koristila je ugrađeni Python.

- Python tools/build.py izrađuje dist i WordPress ZIP.
- Node tools/test.js provjerava logiku rezervacije.
- Node tools/browser.cjs nakon izrade provjerava interakcije u zasebnom pregledniku uz instalirane Playwright i Chrome.
- Python tools/checks.py provjerava strukturu i izrađuje samostalni HTML.
- Node --check src/assets/demo.js i Node --check src/assets/rules.js provjeravaju sintaksu.

Na Windowsu može biti potreban puni put do Pythona iz instaliranog razvojnog okruženja. Ovisnosti za izradu su standardna Python biblioteka i Node.js.

## Arhitektura i opseg

HTML/CSS/JavaScript za prezentaciju. Klijentska demonstracija bez poslužiteljske pohrane.
WordPress je klasična početna tema u wordpress/veter-mkc.
Stvarne rezervacije i ovlasti u produkciji razvijaju se zasebnim dodatkom.
Prilagodba je predviđena na širinama 540, 800 i 1100 piksela. Provedene provjere opisane su u TESTS.md.
Obje su fotografije lokalne. Vidi LICENSES.md.
Korisničke prijave i poruke nikamo se ne šalju.

Sites projekt appgprj_6b1c02eb642481919f29fecf2d01ad82.
Manifest .openai/hosting.json postavljen je za mapu dist.
Prijenos na udaljeni repozitorij nije uspio zbog mrežnog ograničenja. Nema potvrđene javne objave.
Ne prikazivati očekivanu adresu kao aktivnu poveznicu.
Pristupni tokeni nisu dio izvora ili paketa.

## Daljnji rad

Provjeriti izgled na fizičkom mobitelu, testirati temu u zasebnom WordPressu i završiti Sites objavu kroz podržani postupak kada mrežni pristup bude dostupan.
Pročitati PROGRESS.md i TESTS.md. Aktualni poslovni dokumenti ostaju u projektnoj mapi i Library.

## Prijenos

Za zaseban privatni repozitorij koristiti razvojni paket. U javni korijen statičkog poslužitelja prenijeti samo sadržaj dist, s datotekom index.html i mapom assets. Za GitHub Pages pripremljen je zaseban statički ZIP. Tu mogućnost koristiti samo uz odobrenje objave na toj platformi i prema dostupnom planu. WordPress temu instalirati isključivo iz zasebnog paketa teme u testni WordPress.
