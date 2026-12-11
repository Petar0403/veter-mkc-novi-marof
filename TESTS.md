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
