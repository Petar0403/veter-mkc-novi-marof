# Opseg ogleda 0.2.0

Nalog direktora od 11. prosinca 2026. traži pregled pripreme, ogled početne stranice, WordPress temu, fotografije centra, mobilnu prilagodbu i Sites poveznicu za prezentaciju.

Početna sadrži program, prostore, uključivanje mladih, informacije o centru, česta pitanja i uvjete ogleda.
Koristi se radna oznaka MKC. Noćnu fotografiju dostavio je direktor, a prizor radionice preuzet je iz galerije Županije.
Događanja, datumi, prava korisnika, dostupnost i nazivi prostorija su označeni ogledni podaci.
Soba za probe prikazuje se kao zaseban projekt koji još treba opremiti.
Model 3 pokazuje potvrdu samo uz odobrenog korisnika, slobodan termin i pokriven pristup.
Postoje i prikazi čekanja odluke Grada ili Vetera.

Konačni produkcijski WordPress sustav i dodaci nisu dovršeni ovim ogledom.
Mjerila prihvata su vizualni desktop i mobilni prikaz, funkcionalni ogledni postupci, provjeren WordPress paket i javno dostupna poveznica za prezentaciju.
Preostale provjere imaju ograničenja opisana u TESTS.md i PROGRESS.md.

## Plan

1. Pregled izvora i pripreme — dovršeno.
2. Implementacija ogleda i početne teme — dovršeno.
3. Programske i strukturne provjere — dovršeno.
4. Chrome i mobilna emulacija provjereni. WordPress instalacija preostaje.
5. GitHub Pages — javni ogled objavljen i provjeren.

## Odluke i povijest

11. prosinca 2026. — vlastiti lagani HTML/CSS/JS prikaz i početna WordPress tema, bez preuzetog predloška ili plaćenih ovisnosti.
11. prosinca 2026. — statički Sites ogled prema izričitom nalogu direktora. Postojeći javni webovi nisu mijenjani.
11. prosinca 2026. — fotografije su privremene, s navedenim izvorom i granicama uporabe u LICENSES.md.
11. prosinca 2026. — prvi pokušaj objave na Sitesu blokiran je mrežnim ograničenjem.

## Sigurnost i izvori

Poslužiteljska obrada nije implementirana. Klijentska provjera služi demonstraciji i ne predstavlja zaštitu stvarnih rezervacija.
Prije produkcije potvrditi pravila obrade podataka, prava na fotografije, pristupačnost, ovlasti, validaciju, obavijesti i kopije.
Ne izvoditi nove pravne zaključke iz ovog tehničkog ogleda.

https://developer.wordpress.org/themes/core-concepts/theme-structure/
https://developer.wordpress.org/themes/core-concepts/including-assets/
https://varazdinska-zupanija.hr/vijesti/stara-skola-postala-novi-dom-mladih-novi-marof-otvorio-multifunkcionalni-centar-vrijedan-1-5-milijuna-eura.html
Provjereno 11. prosinca 2026.

## Dopuna 11. prosinca 2026. · 0.2.0

Direktor traži noćnu fotografiju centra i izražajniju prezentaciju te provjeru GitHuba i Sitesa. Autorski prijedlog „Stara škola. Novi ritam.” koristi noćnu paletu, žuti rukopis i svjetlosni obris krova. Na pročelju se otvara ogledni kalendar. Raspored potvrđenih termina vrijedi do osvježavanja prikaza. Vivid Sites poslužio je kao referenca za kretanje i kompoziciju, bez preuzimanja koda ili predložaka.


11. prosinca 2026. — direktor je odobrio prijenos na GitHub i objavu ogleda. [Ogledna stranica MKC-a](https://petar0403.github.io/mkc-novi-marof-ogled/) koristi samo sadržaj dist. Izvorni kod teme ostaje privatan. Izmjene u privatnom repozitoriju ne objavljuju se automatski.

## Dopuna 16. prosinca 2026. · MKCZ 0.3.0 (razvojni koncept)
Direktor je odabrao filmski smjer „Stara škola. Novi ritam.” i potvrdio prava uporabe vlastitih fotografija IMG_4646 i IMG_4648. Fotografije su privremene do novog RAW fotografiranja. MKCZ je radna oznaka. Odvojeni lokalni prototip nalazi se u prototypes/cinematic; do korisničkog prihvata ne mijenjaju se src, dist, WordPress ili javna demonstracija. Očuvati oglednu programsku logiku, pristupačnost i oznake testnog sadržaja.

## Dopuna 17. prosinca 2026. · MKCZM 0.5.6
Direktor odredio novu radnu oznaku MKCZM; primjenjuje se na svim vidljivim pozicijama filmskog ogleda, uz ispravak mobilnog naslova „Česta pitanja”. Identitet i dalje nije službeno potvrđen od Grada.
