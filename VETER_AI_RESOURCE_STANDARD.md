# VETER – standard racionalnog korištenja AI resursa

**Vlasnik:** Veter j.d.o.o.  
**Verzija:** 1.0  
**Datum:** 15. prosinca 2026.  
**Primjena:** svi postojeći i budući projekti društva, uključujući ChatGPT, Work, Codex i lokalne razvojne alate.  
**Status:** standard za uvođenje odobrenjem direktora.

## 1. Svrha i odnos prema razvojnim pravilima

Cilj je ostvariti najveću praktičnu vrijednost uz najmanju nepotrebnu potrošnju AI kvote, vremena i novca, bez smanjivanja kvalitete, sigurnosti ili zakonske usklađenosti. AI prvenstveno koristiti za kreativnost, stručnu analizu, programiranje i odluke; ponavljajuće tehničke radnje prepustiti običnim programskim alatima.

Ovaj dokument dopunjuje `VETER_RAZVOJNA_PRAVILA.md` i odobrene specifikacije projekata. Ne ukida obvezne provjere, sigurnosna pravila, dokumentaciju niti granice ovlasti. U pogledu opsega pojedinačne AI sesije primjenjuje se strože ograničenje iz ovog standarda: ne prelaziti automatski na sljedeću fazu izvan izričito zadanog opsega. Široki izvršni nalozi iz postojećih specifikacija predstavljaju plan projekta, a ne dopuštenje za neograničen autonomni rad.

## 2. Razlog uvođenja

Dana 15.12.2026. rad na Veter Web Studiju vrlo je brzo iscrpio raspoloživu petosatnu kvotu. Dobivena je početna radna verzija, dokumentacija, dvije vlastite vještine i osnovni testovi, ali dio važnih integracija i automatiziranih provjera ostao je nedovršen. Prema izvještaju direktora potrošnja je dosegnula približno 70 % tijekom rada, a potom 100 %.

Točan obračun potrošnje po radnji nije dostupan. Grafičko upravljanje, snimke zaslona, široki autonomni nalozi, dodatni agenti, veliki kontekst i ponovljeni pokušaji smatraju se mogućim uzrocima povećane potrošnje, ne dokazanim udjelima. Petosatna kvota nije jamstvo pet sati neprekidnog rada. Ne pretpostavljati da promjena modela ili prelazak između Worka i Codexa osigurava novu kvotu. Aktualne uvjete pretplate i dostupnost postavki provjeriti prema službenim informacijama kada su potrebni.

## 3. Odabir najjednostavnijeg načina rada

| Zadatak | Zadani način |
|---|---|
| Planiranje, kratka analiza, pisanje uputa i dokumentacije | Obični ChatGPT ili izravno uređivanje datoteka |
| Čitanje i ciljane izmjene repozitorija | Dostupna GitHub integracija ili Git |
| Lokalno programiranje i dijagnostika | Codex s pristupom relevantnoj radnoj mapi i terminalu |
| Instalacije, dohvat ovisnosti, sinkronizacija | Provjerene terminalske naredbe, skripte, GitHub Desktop |
| Ponavljajući testovi | Projektne skripte, Playwright, testni sustav ili CI, bez AI agenta kada nije potreban |
| Kreativni koncept i stručna vizualna kritika | AI uz ciljane reference i stvarni prikaz |
| Složeni višekoračni posao koji opravdava autonomiju | Work, uz ograničen opseg |
| Jednostavna lokalna radnja bez programskog pristupa | Kratka uputa direktoru |
| Grafičko upravljanje računalom | Samo ako je nužno i nema prikladne programske alternative |

Ne pokretati AI sesiju radi izvršavanja već pripremljene obične naredbe ako je direktor može sigurno izvršiti sam. Lokalni rad nije sam po sebi besplatan: AI obrada u lokalnom Codexu može trošiti kvotu. Klasična skripta bez AI poziva ne troši AI kvotu, ali može imati druge troškove (npr. CI minute ili vanjski API).

## 4. Obvezna pravila pojedinačnog naloga

1. Jedan konkretan zadatak ili mala, jasno omeđena skupina povezanih radnji.
2. Prije izvršenja utvrditi ulazne datoteke, očekivani rezultat, kriterij prihvata, dopuštene alate i točku zaustavljanja.
3. Pročitati obvezna razvojna pravila, aktualnu specifikaciju i relevantnu projektnu dokumentaciju prema osnovnom standardu. Ne učitavati nepovezane poslovne dokumente, cijele arhive, velike generirane datoteke ili povijest razgovora bez potrebe.
4. Ne ponavljati potvrđene instalacije i istraživanja ako nema promjene ili konkretnog razloga za novu provjeru. Provjeriti stvarno stanje dijela sustava koji se mijenja.
5. Koristiti jednog agenta kao zadani izbor. Dodatne agente, paralelne sesije i opsežne neovisne analize koristiti samo uz posebno obrazloženu potrebu i odobrenje direktora.
6. Prednost dati izravnom pristupu datotekama, terminalu i strukturiranim rezultatima. Ne snimati zaslon nakon svake radnje kada se rezultat može potvrditi drugačije.
7. Ne instalirati alate, vještine, MCP servise ili biblioteke samo zato što postoje na popisu kandidata. Aktivirati samo ono što je potrebno i provjereno.
8. Ne širiti zadatak na nove funkcionalnosti, demonstracije, grafike, dokumente ili istraživanja bez naloga.
9. Nakon prvog neuspjeha utvrditi uzrok. Dopustiti najviše jedan dodatni, smisleno izmijenjen pokušaj. Ako je prepreka već potvrđena (npr. nedostupan mrežni pristup ili ovlasti), zaustaviti se odmah. Ne vrtjeti petlje niti zaobilaziti sigurnosna ograničenja.
10. Provesti relevantne stvarne testove, sačuvati rezultate, ažurirati postojeću evidenciju i završiti sesiju. Ne pokretati sljedeći zadatak automatski.

Za rutinski zadatak koristiti najviše jedan krug provedbe i jedan ciljani krug korekcije. Ako je potrebno više rada, predati međurezultat s blokadom. Za ozbiljne sigurnosne ili funkcionalne nedostatke ne proglašavati zadatak dovršenim radi štednje resursa; evidentirati da kriterij nije ispunjen.

## 5. Model, razina razmišljanja i kontekst

| Vrsta zadatka | Preporuka |
|---|---|
| Kratke upute, dokumentacija, jednostavne naredbe | Instant ili najniža dostupna dovoljna razina |
| Manje izmjene koda i rutinska dijagnostika | Niža dostupna razina |
| Funkcionalni razvoj, uobičajena analiza | Medium ako je dostupan i potreban |
| Složen dizajn, arhitektura, zahtjevna dijagnostika, sigurnost | High kada složenost opravdava |
| Iznimno zahtjevan, jasno ograničen problem | Extra High ili napredniji model samo po potrebi |

Nazivi i dostupnost postavki ovise o proizvodu i pretplati. Ne pretpostavljati fiksnu uštedu određenog modela. Koristiti standardnu brzinu rada ako postoji izbor; skuplje ili ubrzane režime ne uključivati bez odobrenja. Za novi nepovezani zadatak koristiti novi razgovor s kratkom primopredajom, umjesto neograničenog gomilanja konteksta. Učitavati samo vještine koje odgovaraju zadatku. Ne pokušavati štedjeti izostavljanjem obveznih sigurnosnih ili pravnih provjera.

## 6. Kontrola kvote i pravila zaustavljanja

Direktor prije i poslije svakog autonomnog zadatka provjerava raspoloživu kvotu u dostupnom sučelju. Agent ne smije izmišljati stanje kvote niti pretpostavljati da je može očitati ili automatski ograničiti. Ako je stvarni podatak nedostupan, u evidenciju upisati „nije izmjereno”.

Početni interni proračun za sljedeće razdoblje korištenja (probni ciljevi, ne tehnička ograničenja pružatelja):

| Namjena | Ciljani udio ukupne kvote |
|---|---:|
| Rutinske tehničke radnje | 5 % |
| Razvojne integracije | 10 % |
| Razvoj vještina | 15 % |
| Programiranje | 25 % |
| Kreativni rad | 15 % |
| Kontrola kvalitete | 10 % |
| Rezerva | 20 % |
| **Ukupno** | **100 %** |

Operativne zaštitne mjere:

- Po obnovi kvote početi jednim malim zadatkom, ne cjelokupnim projektnim nalogom. Cilj probnog zadatka je najviše 5 postotnih bodova ukupne kvote; to nije zajamčena granica.
- Ako je moguće, direktor tijekom prvog autonomnog zadatka provjerava potrošnju nakon nekoliko minuta i prekida rad ako kvota neočekivano brzo pada. Ne oslanjati se na vremensko trajanje kao mjeru potrošnje.
- Ako jedan mali zadatak potroši više od 10 postotnih bodova, prije sljedećeg analizirati opseg, model i način izvršenja te smanjiti zadatak ili odabrati drugi postupak.
- Pri 20 % preostale kvote ne pokretati novi autonomni zadatak bez izričite odluke direktora. Rezervu koristiti prvenstveno za pohranu rada, primopredaju i hitne korekcije.
- Spremati važne međurezultate čim nastanu, ne tek na kraju. Ako direktor prekine sesiju zbog kvote, već spremljena dokumentacija mora omogućiti nastavak.

Ako alat nema stvarno podržan limit izvršenja ili pristup podacima o kvoti, nijedan tekstualni nalog ne jamči zaustavljanje na određenom postotku. Granice se provode malim zadacima, završetkom nakon rezultata i korisničkom kontrolom.

## 7. Automatizacija i kontrola kvalitete

Za ponavljajuće instalacije i provjere pripremiti pregledne, verzionirane skripte. Prije instalacije provjeriti izvor, verziju, licencu, ovisnosti, ovlasti i moguće troškove. Ne izvršavati neprovjerene skripte i ne smanjivati sigurnosne postavke radi uštede.

Automatizirane testove pokretati izravno, bez stalnog AI nadzora. AI-u dati sažetak rezultata i relevantne pogreške, a pune zapisnike samo kada su potrebni. Vizualni testovi trebaju automatski snimati unaprijed odabrane prikaze; ljudsku ili AI vizualnu kritiku primijeniti na reprezentativne snimke i stvarne razlike. Referentne snimke ne obnavljati samo radi prolaska testa. Ne prikazivati neprovedene testove kao uspješne.

Kreativna kvaliteta ostaje obvezna. Ne uklanjati potreban dizajnerski rad radi kvote, nego unaprijed definirati opseg, broj varijanti i kriterije završetka. Za svaki ciklus vizualne kritike u pravilu provesti do dvije ciljane korekcije; dodatne cikluse zasebno zadati ako su potrebni.

## 8. Evidencija i mjerenje

Koristiti postojeći `PROGRESS.md` i po potrebi `DECISIONS.md` i `TESTS.md`. Ne duplicirati cijelu projektnu dokumentaciju. Za zadatke kod kojih se prati potrošnja dodati kratak zapis:

```markdown
- Datum i zadatak:
- Okruženje, model, razina razmišljanja (ako su poznati):
- Preostala kvota prije / poslije:
- Razlika u postotnim bodovima (ako je izmjerena):
- Trajanje (ako je poznato):
- Način rada: terminal / datoteke / preglednik / grafičko upravljanje
- Dodatni agenti i ponovljeni pokušaji:
- Isporučeni rezultat i dokaz testiranja:
- Blokade i nepotrebne radnje:
- Sljedeći konkretan zadatak:
```

Ne pripisivati ukupnu promjenu kvote pojedinom zadatku ako su istodobno radile druge sesije ili se kvota u međuvremenu obnovila. Postotne bodove razlikovati od relativne postotne promjene. Ako su dostupni samo zaokruženi podaci, označiti mjerenje kao približno.

Prva mjerenja provoditi tijekom stvarno korisnih, malih zadataka: čitanje ciljane datoteke, mala izmjena koda, provjera paketa ili pokretanje postojećeg testa. Ne trošiti kvotu na umjetne usporedne eksperimente bez praktične koristi. Uspoređivati slične zadatke u istom okruženju; grafičko upravljanje posebno evidentirati ako je potrebno. Nakon nekoliko usporedivih mjerenja prilagoditi proračun i preporuke prema stvarnim rezultatima.

## 9. Predložak kratkog naloga za Work ili Codex

> Primijeni VETER_RAZVOJNA_PRAVILA.md, VETER_AI_RESOURCE_STANDARD.md i aktualnu specifikaciju projekta. Pročitaj relevantne upute AGENTS.md i stanje u PROGRESS.md.
>
> Zadatak: [jedan konkretan zadatak].
>
> Ulaz i opseg: [repozitorij, grana, relevantne datoteke].
>
> Kriterij prihvata: [provjerljiv rezultat].
>
> Koristi terminal, izravan pristup datotekama ili postojeću skriptu prije grafičkog upravljanja. Bez dodatnih agenata, nepotrebnog istraživanja i širenja opsega. Najviše dva smislena pokušaja problematične radnje. Ako je potrebna jednostavna ručna radnja direktora, napiši kratku uputu i zaustavi se.
>
> Provedi potrebne testove, spremi rezultat, kratko ažuriraj PROGRESS.md i završi rad. Ne prelazi na sljedeću fazu. Ne mijenjaj produkciju, ne stvaraj troškove niti proširuj sigurnosne ovlasti bez odobrenja.

## 10. Uvođenje u projekte društva

1. Dodati ovaj dokument u datoteke projekta Veter j.d.o.o. uz postojeća razvojna pravila.
2. U upute projekta dodati obvezu primjene ovog standarda prije pokretanja Worka ili Codexa i pri izboru načina rada.
3. U relevantne privatne repozitorije prenijeti aktualnu verziju standarda i u `AGENTS.md` dodati poveznicu na njegovu stvarnu lokalnu putanju. Lokalni Codex ne mora imati pristup datotekama projekta ChatGPT. Sama prisutnost dokumenta na GitHubu ne jamči automatsku primjenu.
4. Pri nastavku razvoja koristiti kratki predložak iz odjeljka 9. Ne pokretati stari višefazni nalog bez ograničenja.
5. Za Veter Web Studio nastaviti od postojećeg stanja, na grani `studio-lab` repozitorija `Petar0403/veter-web-ctudio`, nakon provjere aktualnog stanja. Prvi praktični prioritet je lokalna provjera dostupnosti i instalacije već predviđenih testnih paketa, zatim zasebno pokretanje postojećih testova. Ne izrađivati novu demonstraciju radi provjere infrastrukture.
6. U ostalim projektima standard uvesti pri sljedećem stvarnom razvojnom zadatku; ne pokretati masovno autonomno preuređivanje repozitorija samo radi uvođenja pravila.

Datoteke projekta, lokalni repozitoriji i GitHub nisu automatski sinkronizirani. Verziju i stvarni prijenos potvrditi. Trenutačno izdanje ne potvrđuje da je standard već uveden u bilo koji repozitorij.

## 11. Financijske i sigurnosne granice

Dodatne licence, pretplate, krediti, naplatni API-ji, proširenja ovlasti i rizične radnje zahtijevaju izričito odobrenje direktora, u skladu s osnovnim razvojnim pravilima. Početni proračun novih troškova ostaje 0 €. Ne aktivirati automatsku nadoplatu radi nastavka rada bez odobrenja. Ne slati tajne ili nepotrebne osobne podatke vanjskim servisima. Ne zaobilaziti kvote ili sigurnosne mehanizme.

## 12. Održavanje i povijest izmjena

Standard revidirati prema izmjerenoj potrošnji, promjenama mogućnosti alata i iskustvu na stvarnim projektima. Promjene označiti verzijom i datumom te prenijeti u relevantna okruženja. Postavke proizvoda i kvote nisu trajne činjenice; provjeravati ih prema aktualnim službenim informacijama kada utječu na odluku.

| Verzija | Datum | Izmjena |
|---|---|---|
| 1.0 | 15.12.2026. | Prvo izdanje: ograničeni zadaci, odabir alata, kontrola kvote, zaustavljanje, automatizacija i evidencija. |
