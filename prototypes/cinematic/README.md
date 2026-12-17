# MKCZM — Stara škola. Novi ritam. · razvojni koncept 0.5.6
17. prosinca 2026. · Veter j.d.o.o.

## Pokretanje
Otvori `index.html` iz ove mape u Chromeu ili Edgeu. Sve su slike i skripte lokalne.
Za samostalni HTML bez dodatnih datoteka iz korijena repozitorija pokreni:
```sh
python prototypes/cinematic/tools/package.py
```
Otvori `artifacts/MKCZM_Cinematic_0.5.6.html`. Nema instalacije ili mrežnog slanja obrazaca.

## Kreativni postupak
Veter Smjer: između filmske fotografije, svijetlog zajedničkog prostora i kulturnog plakata direktor je odabrao filmski smjer. Prvi kadar koristi stvarno pročelje i snažnu tipografiju, s jasnim putem prema programu. Druga dva smjera nisu implementirana. Radni tipografski znak MKCZM nije odobren gradski identitet.
Veter Pokret: spokojan početni kadar → jednokratno otkrivanje pročelja (1,65 s, skaliranje/prozirnost) → prirodan prijelaz prema programu. Diskretna promjena položaja prati miš na širem zaslonu. Sve akcije vidljive odmah; bez preuzimanja pomicanja i bez zvuka. Dodir ima miran kadar, a smanjeno kretanje i ručno zaustavljanje poništavaju pokrete.
Veter Kritika: pregled stvarnih desktop i mobilnih snimaka nije dovršen zbog nedostupnog izvršnog Chromiuma i zabrane lokalnih URL-ova u povezanom pregledniku. Design Score: neocijenjeno do stvarnog prikaza.

## Granice
Izolirana kopija funkcionalnog ogleda 0.2.0 radi očuvanja javnog prikaza i postojećeg WordPress generatora do odobrenja smjera. Pravila rezervacije ostala su doslovno jednaka; izmjene JS-a odnose se na pokret i izvore. Demonstracijski termini, prijave i ideje nisu stvarni.
Fotografije u assets/centar.webp i assets/ulaz.webp mogu se zamijeniti novim optimiziranim autorskim fotografijama; nakon zamjene provjeriti omjer, položaj kadra, veličinu i čitljivost. Izvornici ostaju izvan repozitorija.
Nema dodatnih ovisnosti, ne koristiti build.py iz korijena za ovaj koncept. WordPress tema nije izmijenjena.

## 0.3.1 — Živi kadar
Direktor je potvrdio vizualni smjer 0.3.0 i zatražio dinamičniju fotografiju. Dodan je spori filmski pomak objektiva (9 s u svakom smjeru) i kontrolirana promjena mekog toplog svjetla (7 s), bez treperenja ili izmišljanja arhitektonskih elemenata. Pokret reagira i na miš; ručna pauza zadržava trenutačni kadar. Smanjeno kretanje prikazuje mirnu fotografiju. Sve ostale funkcije i izgled ostaju jednaki.

## 0.3.2 — Svjetlosni obris i rezervacija
Prema zahtjevu direktora dodan je ručno označen vanjski rub zgrade iz fotografskog kadra IMG_4646 (900 × 600). Žuta linija iscrtava se i postupno nestaje u ciklusu od 12 s. Slika i linija dijele isti 3:2 koordinatni prostor, pomak i povećanje. U mirnom prikazu ostaje diskretan obris. Radnja „Rezerviraj prostor” smještena je među glavne radnje, otvara isti ogledni postupak kao postojeća navigacija; na malim zaslonima program i rezervacija stoje u dva stupca, ideja u sljedećem retku.

## 0.4.0 — Usklađena početna stranica
Prihvaćena filmska naslovnica ostaje neizmijenjena. Program dobiva urednički kalendarski prikaz s jačom hijerarhijom datuma, filterima i postojećim akcijama. Prostori dobivaju autentičan kadar ulaza te dva izravna odabira oglednog prostora; podaci i pravila rezervacije ostaju isti. Glazbeni studio u zasebnoj je tamnoj sekciji sa stiliziranim zvučnim valom i jasnom oznakom projekta u pripremi. Ideje mladih predstavljene su velikim tipografskim žutim kadrom s postojećim postupkom uključivanja. Informacije i česta pitanja čine mirniji završetak. Jednokratni prijelazi koriste IntersectionObserver samo kao vizualni dodatak; sadržaj je uvijek dostupan i bez JavaScripta. Smanjeno kretanje i postojeća pauza isključuju pokrete. Nove fotografije prostorija i događanja nisu izmišljane.

## 0.4.1 — korekcija prikaza programa
Prema snimci direktora u visokom bočnom prikazu, naslijeđeni CSS za omjer stranica sužavao je filtere i strelice događanja neovisno o širini. Filteri se sada dimenzioniraju prema sadržaju i prelamaju umjesto rezanja teksta; na malom zaslonu koriste dvije kolone. Akcije događanja imaju puni kvadratni cilj od 44 × 44 px, tekst ne stisne strelicu, a hover više ne zakreće strelicu. Nije mijenjan sadržaj, naslovnica ni funkcionalna logika.

## 0.4.2 — stabilan fotografski kadar
Na cijelom zaslonu fotografija i naslov djelovali su preveliko, a pomak je otkrivao rub fotografije. Foto okvir je nepomičan i izričito odrezuje sloj kamere; fotografija i žuti obris ostaju zajedno, uključujući pomak mišem. Na širokom zaslonu okvir je ograničen širinom i visinom prikaza uz izvorni omjer 3:2 i meke rubne prijelaze. Povećanje kamere je 1–4,5 %, umjesto 1,5–8,5 % uz dodatno naslijeđeno povećanje; naslov na širokom zaslonu približno 20 % manji. Na malim zaslonima ostaje odvojen prikaz teksta i slike. Sadržaj i postupci rezervacija nepromijenjeni. Lokalno osvježavanje: GitHub Desktop, grana cinematic-0.3.0, Fetch/Pull origin, u Chromeu Ctrl+F5.

## 0.4.3 — življi kadar i studio
Prema video pregledu direktora kadar na širokom zaslonu povećan je oko 15 %, približen naslovu i ima mekše rubove, bez pomicanja samog okvira. Naslov je ostao veličine 0.4.2. Žuta linija ima jači stalni obris, sjaj i kratki svjetlosni segment koji prati istu SVG putanju. Stilizirani zvučni val radi kontinuirano uz različito trajanje i fazu pojedinih stupaca; reagira na miš, zastaje izvan vidljivog prikaza i ne reproducira zvuk. Smanjeno kretanje i ručno isključivanje animacija ostaju podržani.

## 0.5.0 — interaktivni program i rezervacija
Tjedni ogled 15.–21. veljače 2027. ima dnevne filtere, detalje aktivnosti, pregled dostupnosti dvaju oglednih prostora i izravan odabir slobodnog sata. Za radne dane ponuđeni su jednosatni termini 16–20 h; vikend u ovoj demonstraciji nema termina. Javni program koji se odvija u radioničkom prostoru blokira i djelomično preklapajući sat. Program „Ekipa za stolom” i susret mladih nemaju dodijeljen jedan od dva rezervabilna prostora, pa ih ne blokiraju. Ovo je odluka za ogled, ne utvrđeni raspored centra.

Podaci su u assets/schedule.js, provjera se oslanja na postojeći rules.js. Detalji prikazuju vrijeme, mjesto, slobodna mjesta, oglednu prijavu/otkazivanje i preuzimanje termina. Izravni odabir iz kalendara unaprijed postavlja dan, prostor i sat, uz postojeća tri modela provjere. Samo potvrđeni ogledni termini mijenjaju kalendar u memoriji preglednika; zahtjevi na provjeru nisu stvarno poslani ili trajno pohranjeni. Nema korisničkih računa, baze podataka, obavijesti ni poslužiteljske kontrole istodobnosti.

Iz korijena pokrenuti `node tools/test.js` i `node prototypes/cinematic/tools/schedule.test.cjs`. Lokalno otvoriti prototypes/cinematic/index.html (GitHub Desktop: Fetch/Pull origin). Uz postojeći Playwright i Chrome, preglednički test: `python prototypes/cinematic/tools/package.py`, potom `node prototypes/cinematic/tools/browser.cjs`. 

## 0.5.1 — višemjesečni program i prijedlog najave
Kalendar ima pregled tjedna i mjeseca, prethodno/sljedeće razdoblje, povratak na ogledni danas te kronološke nadolazeće najave. Kako postojeći ogledni program koristi veljaču 2027., demonstracijski datum je izričito označen 15. veljače 2027.; produkcijski prikaz koristit će stvarni datum. Dvije dodatne izmišljene najave demonstriraju buduće tjedne i mjesece. Ogledni termini ponuđeni su radnim danima do 14. svibnja 2027., 16–20 h; ne predstavljaju odobreni raspored centra.

Rezervaciju završava vidljiv gumb „Rezerviraj termin” uz sažetak. Zatvorena aktivnost nema javnu najavu. Javna traži naslov, vrstu, oglednog organizatora/kontakt, opis, broj sudionika, te podatke o naplati i prijavama. Dodatno dobna skupina, detaljan opis, oprema i opcionalni plakat. Lokalni JPG/PNG/WebP do 5 MB dekodira se i ponovno kodira u JPEG do 1200 px, s lokalnim pregledom ili zadanim vizualom. Ništa se ne šalje niti trajno sprema. Koristiti izmišljene podatke i testne vizuale.

Potvrđena rezervacija zauzima prostor; javna najava ostaje na čekanju do zasebne simulacije odobrenja. Za modele 1 i 2 javni zahtjev čeka simulaciju odobrenja; prije objave ponovno se provjerava zauzetost. Tek tada se dodaju podaci u zajednički ogledni kalendar. Kontakt organizatora se ne prenosi u javnu najavu. Nema stvarnog uredničkog sustava, naknadnog uređivanja objava, pohrane, naplate ni stvarnih korisničkih računa. Osvježavanje vraća početno stanje.

## 0.5.2 — višesatni termini, optimizacija vizuala i istek
Ogledni termini imaju trajanje 1–4 sata, pri čemu se provjerava cijeli raspon unutar ponuđenih 16–20 h. Preklapanje s bilo kojim dijelom rezervacije ili javnog programa blokira cijeli raspon. Sažetak i objavljena aktivnost prikazuju stvarno ogledno trajanje.

Lokalno se prihvaća JPG, PNG ili WebP do 25 MiB, uz provjeru formata po zaglavlju i dekodiranje do 80 megapiksela. Vizual se ponovno kodira u JPEG, počevši od najdulje stranice 1600 px i kvalitete .88; ako je potrebno, smanjuju se kvaliteta i dimenzije do cilja najviše 400 KiB. Ako cilj ne može biti dostignut, datoteka se odbija. Informacija o stvarnoj veličini izlaza vidljiva je u obrascu. Zadržava se samo optimizirani primjerak u memoriji, uz zamjenu i uklanjanje. Odobrene najave s plakatima pojavljuju se u kalendaru i aktualnom/nadolazećem programu. Uređivanje najave čuva termin; odobrenje izmjena je zasebna ogledna radnja.

Simulirani sat počinje 15.2.2027. i napreduje kako vrijeme prolazi. Provjera svakih 30 sekundi uklanja istekle ogledne termine, javne najave, prijave i njihove vizuale iz memorije i prikaza. U kalendaru „Simuliraj istek termina” omogućuje jednokratno pomicanje oglednog sata do 21 h odabranog dana radi demonstracije. Osvježavanje vraća početni ogled. Stvarni sustav još nema poslužiteljsko spremište, automatiziranu obradu, periodičan posao brisanja medija ni sigurnu evidenciju. Za produkciju zasebno definirati rokove čuvanja rezervacijske evidencije i fizičko brisanje vizuala s poslužitelja.

## 0.5.3 — večernji kadar i paljenje svjetala
Iz četiri autorska CR2 kadra odabran je IMG_4784 zbog vidljivog krova i cjelovitog pročelja. RAW je dekodiran lokalno (ImageMagick/LibRaw), uz podizanje sjena i srednjih tonova te blažu korekciju svijetlih dijelova; nema generirane arhitekture. Izlazi su centar.webp (2400 × 1600, 117 960 B) i centar-mobile.webp (1200 × 800, 40 184 B), bez metapodataka izvornika. Izvornici ostaju izvan Gita.

Pet stvarnih prozora dobiva toplo svjetlo kroz ručno trasirane staklene plohe uz zadržavanje okvira. Svaki se pali jednom, od 1,75 do približno 6,34 s, s mekim prijelazom; ostali prozori ostaju tamni. To je dekorativna simulacija, ne prikaz stvarne rasvjete. Žuta putanja ručno prati novu geometriju i dijeli isti 3:2 koordinatni sustav s fotografijom i prozorima. Nepomični okvir reže sliku pri zumiranju. Ručna pauza zaustavlja prijelaze; smanjeno kretanje prikazuje mirnu osvijetljenu fotografiju. Na širokim zaslonima povećan je dopušteni maksimalni kadar, uz prilagođeno zatamnjenje za tekst; na mobilnom je zaseban lakši resurs istog omjera.

Kalendar, rezervacije, ostale slike i sadržaj nisu mijenjani. Pregled u lokalnom Chromeu/Edgeu potreban je za vizualni prihvat. Samostalni HTML izrađuje se postojećim package.py; testovi videa/pokreta pripremljeni su u visual.cjs. 

## 0.5.4 — korekcija obrisa i šestog prozora
Prema snimci direktora obris je ponovno trasiran po rubovima izvornog kadra s uvećanom koordinatnom mrežom: pregibi krova, oba dimnjaka, vrhovi i desni rub pročelja. Dodan je donji krajnji desni prozor, s odvojenim staklima i izuzetim deblom stabla; pali se posljednji od 6,05 s i završava oko 7,2 s. Mali tavanski prozor ostaje taman. Fotografije, raspored i funkcionalnost nepromijenjeni.

## 0.5.5 — fotografska dorada i prirodnije svjetlo
Prema odobrenju direktora korištena je klasična lokalna RAW obrada. Za zadržavanje stvarnog natpisa, ploha slova iz tamnije ekspozicije IMG_4785.CR2 lokalno je afino poravnata na isti natpis u osnovnom kadru IMG_4784.CR2. Korigiran je ljubičasti odsjaj u neutralnije bijelo svjetlo; nije korišten novoiscrtan, generiran ili pretipkan natpis. Na donjem pročelju primijenjena je umjerena lokalna oštrina. Stablo ispred donjeg desnog prozora uklonjeno je maskiranim kloniranjem okolnih stvarnih piksela fasade, prozora, temelja i tla. Riječ je o retuširanoj fotografiji, ne dokumentarnom prikazu zgrade bez stabla.

Kadar i koordinatni prostor 3:2 ostali su jednaki, pa je žuti obris nepromijenjen. U svih šest prozora precizirane su unutarnje plohe stakala, ukinuta je maska stabla, uvedene su tri bliske tople nijanse i umjerene razlike intenziteta. Redoslijed i trajanje paljenja, smanjeno kretanje te pauza zadržani. Blago ublaženo bočno zatamnjenje radi vidljivosti natpisa. WebP izlazi: 2400 × 1600 (127 040 B), 1200 × 800 (41 176 B). Izvornici ostaju izvan repozitorija.

## 0.5.6 — naziv MKCZM i mobilni naslov
Radna oznaka MKCZM usklađena je u naslovu kartice, zaglavlju, podnožju, oglednim najavama, izvorima, kalendarskom izvozu i ikoni ZM. Mobilni naslov „Česta pitanja.” zadržava razmak pri skrivanju prijeloma retka. Duljina oznake prilagođena uskim zaslonima. Funkcionalna logika i fotografije nepromijenjene.
