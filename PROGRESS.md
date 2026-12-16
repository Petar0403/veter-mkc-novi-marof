# MKC Novi Marof · razvoj ogleda

11. prosinca 2026. (Zagreb) · 0.2.0 · main · kod 83c7678 · specifikacija i razvojni standard v1.0

- Dovršeni su autorska naslovnica „Stara škola. Novi ritam.”, prikaz za uske zaslone, animacije s mogućnošću zaustavljanja, izbor događanja, kalendar s oglednim rezervacijama, prijava i otkazivanje, preuzimanje termina, ideje te početna WordPress tema. Radni vizual čeka potvrdu.
- Prošli su 16 logičkih scenarija, provjere paketa, pregled u Chromeu, mjerenja na 24 veličine prikaza te interakcije na tri širine. Vidi TESTS.md.
- [Ogledna stranica MKC-a](https://petar0403.github.io/mkc-novi-marof-ogled/) je objavljena na GitHub Pagesu. Izvori su preneseni u [privatni repozitorij](https://github.com/Petar0403/veter-mkc-novi-marof) (a20e1d0), a sedam datoteka iz dist u [javni repozitorij](https://github.com/Petar0403/mkc-novi-marof-ogled) (547181b). Projekt Sites ostao je na verziji 0 zbog mrežnog ograničenja.
- Pokretanje i pakiranje opisani su u README.md. Samostalni HTML s obje fotografije dostupan je i bez mreže.
- Sljedeći zadatak je provjeriti temu u izoliranom WordPressu i potvrditi naslov, oba retka u prilagodniku, mobilni izbornik, prikaz sadržaja i obrasce. Isprobati na stvarnom telefonu.
- Prije produkcije Grad mora potvrditi identitet, pristup prostorima, model odgovornosti i programe. Posebno provjeriti prava fotografija. Stvarne prijave, ovlasti, obavijesti i pohrana nisu implementirane.

## 16. prosinca 2026. · MKCZ Cinematic 0.3.0
- Polazni privatni main 3475435b9db1f680bdf0226ea727ed814d344806, provjeren na GitHubu. Specifikacija i razvojni standard 1.0; AI standard 1.0; odabrani filmski smjer potvrđen u razgovoru.
- Dovršen izdvojeni lokalni prototip u prototypes/cinematic, s autorskim privremenim WebP fotografijama, tipografskim znakom MKCZ, uvodom, zasebnim mobilnim rasporedom, zaustavljanjem pokreta i zadržanom oglednom funkcionalnošću. Izvorna verzija src/dist i WordPress nisu mijenjani. Nema javne objave, instalacija ili novih troškova.
- 16/16 logičkih scenarija prolazi; pravila identična; sintaksa i struktura samostalnog HTML-a prolaze. Vizualni i preglednički regresijski testovi blokirani nedostupnim lokalnim izvršnim preglednikom; stvarni prikaz i Design Score neocijenjeni.
- Model High prema direktoru; početna preostala kvota 65 %, završna nije izmjerena. Jedan agent, pristup datotekama, GitHub i terminal. Bez novih ovisnosti.
- Sljedeći zadatak: direktor otvara samostalni HTML u Chromeu ili lokalni prototip u razvojnom repozitoriju. Pokrenuti pripremljene pregledničke testove i pregledati desktop/mobilne snimke. Kriteriji: bez prelijevanja i pogrešaka, potvrđeni ogledni tokovi, čitljiv naslov i dostupne radnje, bez pokreta kod smanjenog kretanja. Tek nakon prihvata koncepta integrirati u src/dist/WordPress te zamijeniti privremene fotografije novim RAW obradama. Javna objava zahtijeva zasebno odobrenje.

- Razvojna grana: cinematic-0.3.0; polazni commit naveden iznad. Samostalni HTML predviđen za osobni pregled.

## 16. prosinca 2026. · MKCZ Cinematic 0.3.1
- Polazni commit 2619f49b45310d91400512b2408909500c190f09 na privatnoj grani cinematic-0.3.0. Direktor je pregledao 0.3.0 i potvrdio vizualni smjer, uz zahtjev za življom fotografijom.
- 0.3.0 potrošnja prema direktoru: približno 65 % → 52 %, razlika 13 postotnih bodova. Zbog toga je ovaj zadatak ograničen samo na fotografiju i pokret, bez novih biblioteka, dodatnih agenata, fotografija ili novih pokušaja već blokiranog preglednika.
- Izveden kontinuirani, spor filmski pomak kadra (9 s u smjeru, izmjenično), meko podizanje svjetla (7 s, izmjenično) i jači odziv na miš. Pauza animacija zadržava kadar; smanjeno kretanje ostaje mirno. Ostale sekcije i programska logika nisu mijenjane. 
- 16/16 logičkih scenarija, sintaksa JS i struktura samostalnog paketa prolaze. Novi preglednički testovi pripremljeni, ali neizvršeni (Chromium nedostupan). Završna kvota nije izmjerena; početna 52 %.
- Sljedeći korak: direktor preuzima MKCZ_Cinematic_0.3.1.html, pregledava animaciju barem 15 sekundi, pomicanje mišem i pauzu, te potvrđuje intenzitet. Nova fotografija i integracija u glavni izvor dolaze tek nakon prihvata.

## 16. prosinca 2026. · MKCZ Cinematic 0.3.2
- Polazni commit 705a3554008cd11817883ef4cb66dc7915f4ec7e na privatnoj grani cinematic-0.3.0. Direktor je potvrdio efekt dubine 0.3.1 i zatražio dodatno animiranje ruba zgrade te gumb rezervacije uz program i ideju.
- Dovršeni: žuti svjetlosni obris ručno praćen po postojećem fotografskom kadru, animiran svakih 12 s; obris dijeli zajednički foto sloj, povećanje i pomak. Dodana radnja „Rezerviraj prostor” koja otvara nepromijenjen ogledni postupak, mobilna mreža s dva glavna gumba i idejom ispod. Ostale sekcije i fotografije nisu mijenjane.
- 16/16 logičkih testova, identična pravila, statička struktura i sintaksa prolaze. Pregledničke skripte proširene, neizvršene zbog poznate blokade. Vizualni rezultat provjerava direktor. Početna/završna kvota ovog zadatka nije izmjerena; posljednji potvrđeni podatak 52 % nakon 0.3.0.
- Sljedeći zadatak: pregledati MKCZ_Cinematic_0.3.2.html na računalu i mobitelu, potvrditi praćenje obrisa, intenzitet žute linije i rad gumba; nove autorske fotografije zahtijevat će ponovno trasiranje prema kadru. Produkcija i WordPress ostaju netaknuti.

## 16. prosinca 2026. · MKCZ Cinematic 0.4.0
- Polazni commit 99ab163b7f5ba8c2fb878b4855493ab516c790be na privatnoj grani cinematic-0.3.0. Direktor je prihvatio 0.3.2, prijavio 46 % preostale kvote (0.3.1 i 0.3.2 zajedno 6 postotnih bodova) i odobrio vizualnu nadogradnju ostatka stranice. Naslovnicu zadržati do novih fotografija.
- Dovršeno: urednički kalendarski prikaz programa; tamna sekcija prostora s autentičnim kadrom ulaza i izravnim odabirom dvaju oglednih prostora, odvojen filmski glazbeni studio s apstraktnim stiliziranim zvučnim valom i jasnim statusom opremanja; veliki žuti kadar ideja mladih; usklađene informacije, pitanja i podnožje. Jednokratni prijelazi uz smanjeno kretanje/pauzu; slike i HTML naslovnice identični prethodnoj verziji.
- Nema dodatnih ovisnosti, agenata, lažnih fotografija interijera ili stvarnih prijava. Pravila rezervacija identična; postojeći modal samo unaprijed odabire povučeni ogledni prostor. Src/dist/WordPress i javna stranica nisu mijenjani. Početna kvota 46 %, završna neizmjerena.
- 16/16 testova pravila rezervacije, JavaScript sintaksa, uravnotežena HTML struktura, 12 unutarnjih poveznica i 6 lokalnih resursa prolaze. Pregledničke skripte nadopunjene, nisu izvršene jer lokalni Chromium i dalje nedostupan. Vizualni prikaz, stvarne interakcije, Design Score i pristupačnost čekaju pregled.
- Sljedeći zadatak: korisnički pregled MKCZ_Cinematic_0.4.0.html na računalu i mobitelu, posebno program, izravni odabir prostora, studio, ideje i njihove prijelaze. Nakon odobrenja vizualnog smjera i novih fotografija slijedi tehnička integracija uz stvarnu provjeru.

## 16. prosinca 2026. · MKCZ Cinematic 0.4.1
- Polazni commit b3c4fbbb5a5e33dd680a1afd2f8b0169ed9a2915; direktor je dostavio snimku bočnog prikaza u kojem je tekst „Sve aktivnosti” odrezan, a rubovi strelica stisnuti. Naslijeđena pravila omjera visine i širine primjenjivala su mobilno flex sužavanje i fiksnu širinu gumba na širokom portretnom prikazu.
- Ciljana ispravka CSS-a: filteri prirodne širine s prelamanjem, dvije kolone na uskim zaslonima, stabilni ciljevi 44 × 44 px uz događanja i bez naslijeđenog zakretanja strelice. Sadržaj, naslovnica i programski kod nepromijenjeni. Nema novih ovisnosti ili objave.
- 16/16 testova pravila, sintaksa pripremljenih testnih skripti i struktura paketa prolaze. Dodatni testovi pripremljeni za visoke prikaze 960 × 1280 i 1024 × 1366, mjerljive granice teksta i strelica. Neizvršeni u pregledniku zbog poznate nedostupnosti izvršnog Chromiuma. Preostala kvota nije izmjerena.
- Sljedeći zadatak: korisnički provjeriti MKCZ_Cinematic_0.4.1.html u istom bočnom prikazu i po potrebi prijaviti druge sitne nedostatke.

## 16. prosinca 2026. · MKCZ Cinematic 0.4.2
- Polazni commit e03ff2b94b5adbb4c39974602828556a41edc28d na privatnoj grani cinematic-0.3.0. Direktor je potvrdio 0.4.1, klonirao repozitorij u Documents/GitHub i prijavio preveliku fotografiju i naslov te pomicanje izvan okvira u lokalnom Chromeu. GitHub Desktop postaje način preuzimanja izmjena.
- Dovršeno: fiksni fotografski okvir s izričitim rezanjem unutarnjeg animiranog sloja, bez naslijeđenog povećanja okvira; manji kadar u omjeru 3:2 na širokom zaslonu, ublaženo povećanje kamere i pomak mišem, mekši rubovi, naslov približno 20 % manji na širokom zaslonu. Obris, akcije, pauza, smanjeno kretanje i ostale sekcije zadržani.
- 16/16 logičkih scenarija, sintaksa i struktura paketa prolaze. Preglednički testovi (uključujući granice animiranog kadra) pripremljeni, neizvršeni zbog nedostupnog izvršnog Chromiuma. Medium prema direktoru; kvota nije izmjerena. Jedan agent, terminal/datoteke i GitHub, bez novih ovisnosti.
- Sljedeći zadatak: direktor na lokalnoj grani cinematic-0.3.0 preuzima izmjene (Fetch/Pull origin), osvježava prototypes/cinematic/index.html u Chromeu (Ctrl+F5), provjerava puni ciklus kamere i pomak mišem, proporcije naslova i fotografije na cijelom zaslonu. Potvrditi i mobilni prikaz. Nema izmjene javne stranice, main, src/dist ili WordPressa.

## 16. prosinca 2026. · MKCZ Cinematic 0.4.3
- Polazni commit 0e404e94fc6ed56eec5f5ad4740bdee03811feed. Direktor je video pregledom u Chromeu prijavio premalen fotografski kadar, preslab žuti obris i statičan zvučni val. Odobrio tri ciljane izmjene.
- Dovršeno: približno 15 % veći široki kadar, približen naslovu i s mekšim rubovima; fiksno rezanje i postojeća tipografija ostaju. Stalno vidljiv jači žuti obris sa sjajem i svjetlosnim segmentom iste putanje. Jednokratni zvučni val zamijenjen kontinuiranim simuliranim ritmom različitih faza/trajanja, s odzivom na miš i automatskom pauzom izvan zaslona. Bez zvuka, novih ovisnosti ili promjene ostatka sadržaja.
- 16/16 logičkih scenarija, sintaksa, struktura paketa i statičke provjere prolaze; prošireni preglednički testovi neizvršeni (izvršni preglednik nedostupan). Medium, početna kvota 31 % prema direktoru, završna nije izmjerena. Jedan agent, terminal/datoteke i GitHub.
- Sljedeći zadatak: na lokalnoj grani cinematic-0.3.0 Fetch/Pull origin i Ctrl+F5 u Chromeu. Pregledati 12–15 s svjetlosnog obrisa, kadriranje cijelog zaslona te neprekinuti rad zvučnog vala, odziv na miš i zaustavljanje animacija. Javna objava, WordPress i main ostaju nepromijenjeni.

## 16. prosinca 2026. · MKCZ Cinematic 0.5.0
- Polazni commit 33e0123528e98bd7904af61eba7ebd6051b2f62c na cinematic-0.3.0. Video pregled 0.4.3 potvrdio je pokret obrisa i studija; direktor odobrio funkcionalnu fazu 0.5.0, izgled naslovnice zadržan do novih fotografija.
- Dovršeni: zajednički ogledni raspored u assets/schedule.js; kalendar s cijelim tjednom i pojedinim danima, pregled dostupnosti i izravno otvaranje rezervacije sa slobodnim prostorom/danom/satom; blokiranje javnog programa u istom prostoru; detalj aktivnosti, mjesta i prijave; zaseban filter ideja mladih. Ponuđeni radni dani 15.–19. veljače 2027. i 16–20 h predstavljaju ogledne podatke, nisu potvrđeno radno vrijeme. Tri postojeća modela rezervacije zadržana; samo potvrđeni termini mijenjaju privremeno stanje. Nema stvarnih prijava, korisničkih računa ili obavijesti.
- 16/16 starih i 23/23 novih logičkih provjera, sintaksa, paket (12 veza / 7 resursa) prolaze. Pregledničke skripte nadopunjene, neizvršene zbog poznate blokade Chromiuma. Jedan agent, terminal/datoteke i GitHub, bez novih ovisnosti. Preostala kvota nije izmjerena.
- Sljedeći zadatak: na lokalnoj grani cinematic-0.3.0 Fetch/Pull origin i Ctrl+F5 u Chromeu. Otvoriti kalendar, odabrati ponedjeljak 15., provjeriti zauzetost 16–18 h radioničkog prostora zbog programa, rezervirati 18–19 h i provjeriti ažurirani kalendar; isprobati sva tri modela i prikaz na mobitelu. Prije produkcije potrebni poslužiteljska obrada i autorizacija, pravila Grada, provjera istodobnosti i sigurnosti. Main, javni prikaz, src/dist i WordPress nisu mijenjani.
