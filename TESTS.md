# Provjere ogleda 0.2.0 · 11. prosinca 2026.

- Obje skripte prošle su node --check. Testovi tools/test.js prošli su svih 16 scenarija rezervacija.
- tools/checks.py potvrdio je jedinstvenost oznaka, 11 unutarnjih poveznica, 8 vrsta dijaloga, 6 lokalnih resursa, putanje WordPress teme, strukturu ZIP-a te samostalnost HTML-a. Izrada je uspješna. Lokalni HTTP poslužitelj vratio je 200 za početnu stranicu. Otvaranje pregleda u bočnom oknu nije uspjelo.
- U zasebnom Chromeu pregledane su snimke računala, tableta i mobilnog prikaza. Prilagođeni su prored, razmak slova, izbornik, preklapanje zvjezdica i osvijetljeni obris zgrade. Programski izmjerene 24 veličine prikaza širine od 320 do 2560 px bez vodoravnog prelijevanja stranice. Provjereno zaustavljanje i pokretanje animacija.
- Funkcionalni test tools/browser.cjs prošao je na 320, 390 i 1440 px. Uključuje dvije mobilne emulacije, smanjeno kretanje, odabir najave, prijavu, otkaz, preuzimanje ICS datoteke, izbornik i Escape, zauzet i slobodan termin, blokadu druge rezervacije, vidljivost rezervacije u kalendaru, ideju s HTML oznakom kao običnim tekstom, filtre, nedostupnost sobe u opisu te reset nakon osvježavanja. Nema JS pogrešaka niti vanjskih HTTP zahtjeva u ovim postupcima.
- Sites nije objavljen. Ponovni pokušaj pristupa postojećem repozitoriju nije prošao razrješenje DNS naziva.
- Preostaju stvarni uređaji, Safari i Firefox, sve tipkovničke putanje i čitač ekrana, PHP i WordPress instalacija te provjera produkcijskih funkcija nakon implementacije. Ne izvoditi zaključak o usklađenosti ili sigurnosti produkcije iz testova ogleda.

## GitHub Pages · 11. prosinca 2026.

[Ogledna stranica MKC-a](https://petar0403.github.io/mkc-novi-marof-ogled/) · 0.2.0

Stablo privatnog prijenosa a20e1d0 odgovara lokalnoj verziji 3001f23. Stablo javnog prijenosa 547181b odgovara mapi dist u toj verziji. Ponovljeno je svih 16 testova pravila rezervacije. GitHub je potvrdio [uspješnu objavu](https://github.com/Petar0403/mkc-novi-marof-ogled/actions/runs/48813562202). U Chromeu su provjereni noćna fotografija, naslov te otvaranje i zatvaranje tjednog kalendara znakom plus na pročelju i gumbom za zatvaranje.

## 0.3.0 — izdvojeni filmski koncept · 16.12.2026.
- Postojeći `node tools/test.js`: 16/16 prolazi nakon ispravke radnog direktorija. Usporedba `rules.js` potvrđuje da je kopija u konceptu identična.
- `node --check prototypes/cinematic/assets/demo.js`: prolazi; paketna skripta potvrđuje jedinstvene ID-ove, 11 postojećih unutarnjih poveznica, 6 lokalnih resursa, jednu H1 oznaku, noindex, hrvatski jezik, samostalni HTML i odsutnost mrežnog slanja/pohrane u skripti.
- Testni preglednik nedostupan: /usr/bin/chromium pokazuje na nepostojeći /opt/codex/browsers/chromium. Povezani Chrome odbija lokalni file: URL. Nisu izvršeni stvarni interakcijski ni vizualni testovi novog koncepta. Pripremljene prilagođene skripte browser.cjs i visual.cjs za lokalno izvršenje bez ponovnog razvoja.
- Iz korijena: `python prototypes/cinematic/tools/package.py`, zatim `node prototypes/cinematic/tools/browser.cjs` i `node prototypes/cinematic/tools/visual.cjs` uz postojeći Playwright/Chrome (ili varijablu CHROMIUM s putanjom do izvršne datoteke). Skripte će provjeriti ključne tokove, širine uključujući 320–1920 px, snimke računala/mobitela, smanjeno kretanje i zaustavljanje. Ne proglašavati prolaz prije stvarnog izvršenja.
- Veter Design Score nije dodijeljen. Potrebni vizualni pregled i ciljana korekcija, fizički telefon, sveobuhvatna pristupačnost i izvedbena mjerenja. WordPress, produkcija, javni repozitorij i stvarni podaci izvan opsega.

## 0.3.1 — animacija fotografije · 16.12.2026.
- Ponovljeno 16/16 logičkih scenarija; pravila i obje fotografije identični prethodnoj verziji. Sintaksa demo.js i samostalni paket (11 sidara, 6 lokalnih resursa) prolaze.
- Statički potvrđeni vremenski slijed kamere i svjetla, CSS ručna pauza, miran prikaz kod smanjenog kretanja. Dopunjena skripta visual.cjs za provjeru stvarnog stanja animacija (pokrenuto, pauzirano, smanjeno kretanje). Sintaksa skripte provjerena; nije izvršena u pregledniku.
- Izvršni Chromium i dalje nedostupan. Vizualni dojam, ponašanje stvarnih animacija i mobilna provjera čekaju korisnički pregled; bez nove ocjene dizajna.

## 0.3.2 — svjetlosni obris i rezervacija · 16.12.2026.
- Ponovljeno 16/16 logičkih scenarija. Pravila rezervacije ostaju identična. Sintaksa i struktura samostalnog paketa (11 poveznica i 6 lokalnih resursa) prolaze.
- Obris je ručno označen prema stvarnom obrisu fotografije IMG_4646 u koordinatama 900 × 600, zatim postavljen u isti 3:2 sloj kao fotografija. Statički potvrđeni nova akcija s data-open="booking", CSS animacije, pauza, smanjeno kretanje i mobilna mreža.
- Dopunjeni browser.cjs (otvaranje istog dijaloga s novog gumba prije postojećih testova) i visual.cjs (poravnanje oboda i foto sloja, stanja animacije). Sintaksa skripti prolazi. Neizvršeno: stvarna interakcija u pregledniku, mobilno prelamanje, vizualna preciznost obrisa i intenzitet animacije; lokalni Chromium i dalje nedostupan.

## 0.4.0 — Usklađena početna stranica · 16.12.2026.
- 16/16 logičkih scenarija prolazi; rules.js doslovno jednak 0.3.2, oba fotografska resursa neizmijenjena; HTML prije početka sekcije program identičan 0.3.2.
- Node provjera sintakse demo.js, browser.cjs i visual.cjs prolazi; samostalni HTML provjerava 12 unutarnjih poveznica, 6 lokalnih resursa i izostanak mrežnog slanja i pohrane. Svi parovi HTML oznaka zatvoreni; statički potvrđeni odabir dva ogledna prostora, SVG obris ostaje, 41 stupić stiliziranog vala i jednokratni prijelazi uz pauzu/smanjeno kretanje.
- Nadopunjeni preglednički testovi za odabir workshop/meeting i provjeru prelijevanja novih sekcija na 320–1920 px. Nisu izvršeni zbog nedostupnog izvršnog preglednika; fizički uređaji i vizualni Design Score također neprovjereni. Ne pripisivati statičkoj provjeri prolaz u pregledniku.

## 0.4.1 — korekcija programskih filtera · 16.12.2026.
- Na korisničkoj snimci dokazani odrezani tekst filtra i deformacija akcije; CSS ciljano ispravljen. Statički potvrđeni puna prirodna širina filtra, prelamanje, dvije kolone na malim zaslonima, kvadratne strelice bez flex sužavanja i fiksnog zakreta.
- Ponovljeno 16/16 logičkih scenarija, sintaksa testnih skripti i samostalni paket (12 unutarnjih poveznica; 6 lokalnih resursa). Pravila nepromijenjena.
- Visual.cjs uključuje visoke prikaze 960 × 1280 i 1024 × 1366 te stvarne granice teksta filtra i dimenzije strelica. Testiranje preglednikom neizvršeno; konačna potvrda u korisničkom prikazu preostaje.

## 0.4.2 — kompozicija naslovnice · 16.12.2026.
- Ponovljeno 16/16 logičkih scenarija, sintaksa demo.js i pregledničkih skripti, paket (12 unutarnjih poveznica i 6 lokalnih resursa).
- CSS: nepomični okvir s overflow:hidden i contain:paint, uklonjeno dodatno scale povećanje okvira; foto i SVG i dalje na zajedničkom sloju. Pomak mišem prenesen na unutarnji sloj; zadržane pauza i postavka smanjenog kretanja. Pripremljena provjera nepromijenjenih granica okvira tijekom ciklusa kamere i pomaka mišem, povećanja do 1.045 i 2560 × 1440 prikaza.
- Izvršni Chromium i u ovoj sesiji nedostupan (skripta /usr/bin/chromium ne nalazi /usr/lib/chromium/chromium), pa preglednički regresijski testovi nisu izvršeni. Potrebna potvrda stvarnog kadra i animacije u direktorovu lokalnom Chromeu.

## 0.4.3 — fotografski kadar, obris i zvučni val · 16.12.2026.
- 16/16 logičkih scenarija, sintaksa JS i pregledničkih skripti, struktura paketa (12 unutarnjih poveznica i 6 lokalnih resursa) prolaze. Pravila rezervacije identična glavnom ogledu. Statički potvrđeni identična putanja triju SVG slojeva, 41 stupić, nepomični okvir i veza promatrača vidljivosti s animacijom.
- Visual.cjs dopunjen provjerama svjetlosnog segmenta, neprekidne promjene amplitude, pauze izvan zaslona, odziva na miš i smanjenog kretanja. Pregledničke provjere nisu izvršene jer izvršni Chromium nije dostupan; vizualni prihvat u direktorovu lokalnom Chromeu preostaje.

## 0.5.0 — kalendar i rezervacije · 16.12.2026.
- 16/16 postojećih testova pravila; 23/23 novih scenarija zajedničkog rasporeda (djelomični preklop s programom, nepoznati prostor/datum, vikend, zauzeti/slobodni termin, zasebni prostori, sva tri modela, pristup, neopremljeni studio, osvježavanje oglednih podataka). Ukupno 39 provjera. Sintaksa JS i struktura paketa (12 unutarnjih poveznica i 7 lokalnih resursa) prolaze.
- Browser.cjs proširen za filter dana/ideja, predodabir prostora, dana i sata iz kalendara, blokade javnog programa, potvrdu i povratak u ažurirani kalendar te vikend. Pregledničko izvršenje i mobilni izgled nisu provjereni zbog nedostupnog izvršnog Chromiuma. Bez tvrdnji o stvarnim rezervacijama, poslužiteljskoj sigurnosti ili istodobnosti.

## 0.5.1 — program kroz više razdoblja i javna najava · 16.12.2026.
- 16/16 postojećih i 42/42 logičkih provjera kalendara, rezervacije i najave. Dodatno provjereni datumski prijelazi između tjedana/mjeseci, nevažeći datumi, ograničenja razdoblja, validacija naslova/opisa/kapaciteta, neprenošenje kontakta u javni događaj, objava u zajednički raspored i blokiranje konflikta. Sintaksa JS i struktura paketa (12 unutarnjih poveznica, 7 resursa) prolaze.
- Browser.cjs dopunjen za tjedni/mjesečni prikaz, povratak na ogledni danas, vidljivu rezervaciju, pregled javne najave, sigurno prikazivanje unesenih oznaka i simulaciju odobrenja. Nije izvršen zbog nedostupnog izvršnog Chromiuma. Učitavanje stvarnog testnog vizuala, raspored na mobitelu i puna tijela interakcije čekaju korisnički pregled. Poslužiteljska validacija, autentikacija, dozvole, pohrana i zaštita od istodobnih rezervacija nisu implementirane.

## 0.5.2 — raspon termina, plakat i istek · 16.12.2026.
- 16/16 postojećih + 65/65 proširenih logičkih provjera prolazi (ukupno 81). Provjereni višesatni raspon, djelomični konflikt, radno vrijeme, datum/simbolički sat, završetak najave, brisanje događanja/rezervacija/prijava/zahtjeva, gornje granice veličine i prepoznavanje JPG/PNG/WebP zaglavlja. Prošla sintaksa JS i struktura samostalnog paketa (12 unutarnjih poveznica i 7 lokalnih resursa).
- Browser.cjs proširen za dva sata, ograničenja početka, testni PNG, uklanjanje/zamjenu plakata, odobrenje javne najave, uređivanje i ponovno odobrenje, simulaciju isteka i uklanjanje iz javnog programa. Izvršni Chromium nije dostupan; preglednički testovi (uključujući stvarni rezultat kompresije datoteke od 25 MiB i mobilni raspored) nisu izvedeni. Produkcijska pohrana i server-side brisanje nisu implementirani.

## 17. prosinca 2026. · 0.5.3
- Provedeno: 16/16 postojećih testova pravila rezervacije i 65/65 provjera rasporeda. Sintaksa demo.js, browser.cjs i visual.cjs prolazi. Samostalni HTML: 408 149 B, 12 unutarnjih poveznica i 8 resursa.
- Statički provjereni: 5 slojeva rasvjete, 3 identične putanje obrisa, dva WebP resursa 2400 × 1600 i 1200 × 800 (117 960 B i 40 184 B), ugradnja oba resursa u izvanmrežni HTML, CSS jednokratnih animacija i pauze. Ručno pregledana kontaktna ploča četiri RAW dekodiranja i obrada odabranog kadra.
- Preglednički testovi pokrenuti s /usr/bin/chromium, ali pokretačka skripta nije našla izvršnu datoteku /usr/lib/chromium/chromium. Testovi stvarnog prikaza nisu izvršeni. Nema ponavljanja ni instalacije. Pripremljene provjere poravnanja fotografije i oba SVG sloja, mobilnog resursa, slijeda paljenja, smanjenog kretanja i pauze. Direktor treba potvrditi stvarni Chrome prikaz.

## 17. prosinca 2026. · 0.5.4
- Statički pregled novog obrisa na uvećanoj autorskoj fotografiji s koordinatnom mrežom i provjera donjeg desnog prozora. Šest slojeva, jednake putanje i šest rastućih odgoda provjereni. 81/81 logičkih testova, paket i sintaksa pripremljenih pregledničkih testova prolaze.
- Preglednički test nije ponovno pokretan zbog potvrđene blokade 0.5.3. Stvarni prikaz i animaciju provjerava direktor na radnoj stanici.

## 17. prosinca 2026. · 0.5.5
- Uspoređeni RAW natpisi s kontroliranom ekspozicijom i detalji prije/poslije retuša. Statički pregled šest osvijetljenih maski preko retuširane fotografije; provjera 6 odgoda, 3 tonaliteta i 2 WebP resursa u dopuštenim veličinama. Prikaz maski nije stvarni render CSS animacije.
- 81/81 logičkih testova, paket (423 423 B, 12 poveznica/8 resursa), sintaksa pripremljenih pregledničkih testova prolaze. Fotografija je ostala istog omjera; putanja žutog obrisa nepromijenjena.
- Preglednički test nije ponovno pokretan zbog prethodno potvrđene blokade. Lokalni Chrome pregled, čitljivost natpisa pod bočnim zatamnjenjem i izgled prijelaza čekaju potvrdu direktora.

## 17. prosinca 2026. · 0.5.6
- Statička provjera: MKCZM u naslovu, dvama logotipima i JS oznakama, razmak u FAQ naslovu, noindex zadržan. Sintaktička provjera demo.js i pripremljenih pregledničkih skripti prolazi. Logika rezervacije/rasporeda nije mijenjana; 81 prethodnih testova nije ponavljan zbog nedostupnog izvršnog okruženja. Mobilni pregled čeka potvrdu direktora.
