# MKC Novi Marof — ogled početne stranice

Verzija 0.2.0 · 11. prosinca 2026. · Veter j.d.o.o.

Autorski ogled za prezentaciju modela rada centra, programa i uključivanja mladih.
Odgovarajući izvori su glavna specifikacija v1.0, razvojni standard v1.0 i završni prijedlog za Grad od 10. prosinca 2026.

[Ogledna stranica MKC-a](https://petar0403.github.io/mkc-novi-marof-ogled/)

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

## Objava i daljnji rad

Razvojni kod i tema spremljeni su u [privatni repozitorij](https://github.com/Petar0403/veter-mkc-novi-marof). Za prikaz se koristi [javni repozitorij](https://github.com/Petar0403/mkc-novi-marof-ogled). GitHub Pages objavljuje korijen grane main javnog repozitorija. U njemu su samo index.html i mapa assets iz dist. Privatna grana gh-pages nije izvor javnog prikaza.

1. Za daljnji rad preuzeti privatni main u zasebnu mapu. Lokalna povijest prije prvog prijenosa ostaje sačuvana odvojeno. Ne prepisivati udaljenu povijest prisilnim prijenosom.
2. Nakon izmjena izraditi i provjeriti dist. Izmjene u privatnom repozitoriju ne pokreću javnu objavu.
3. Za objavu nove verzije prenijeti samo provjereni sadržaj dist u javni repozitorij, provjeriti GitHub Actions i otvoriti javnu poveznicu.

Projekt Sites ostao je bez objavljene verzije. Poslovna dokumentacija čuva se zasebno. Za daljnju provjeru testirati prikaz na fizičkom mobitelu i instalirati temu u testni WordPress. Vidi PROGRESS.md i TESTS.md.

## Zasebni koncept MKCZ 0.3.0
Na razvojnoj grani s filmskim konceptom otvori `prototypes/cinematic/index.html`; bez instalacije. Samostalni HTML gradi se naredbom `python prototypes/cinematic/tools/package.py`. Ne mijenja postojeći dist, temu niti javnu objavu. Provjere i ograničenja navedeni su u TESTS.md; smjer čeka odobrenje.
