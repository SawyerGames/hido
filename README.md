# Hido · SawyerGames

Valós idejű GPS-alapú, városi bújócska Taipei területén. Mobilra optimalizált PWA, fejlesztői próba (V1.3).

## GitHub Pages
A repository gyökérmappájában található az index.html. A Settings → Pages → Build and deployment → Deploy from a branch beállításnál válasszuk a main ágat és a / (root) mappát. A Pages közzététel után a Settings → Pages oldalon látható az alkalmazás címe.

## Együtt fejlesztjük
- index.html: alkalmazás belépési pontja
- style.css: megjelenés
- game.js: játékmotor és rejtekhely-adatbázis
- app.js: felület és interakciók
- manifest.webmanifest: PWA neve és ikonja
- sw.js: offline gyorsítótár
- assets/: Hido karakter és mobilikonok

Teszt: node tests/game.test.cjs; node tests/intro.test.cjs; node tests/sound.test.cjs

## Próbaszabályok
Az első segítség azonnal elérhető, az első kérés után 5 perc, a második és minden további kérés után 10 perc a várakozás. 15 percenként kötelező kihívás. A segítségtípus 30 perc után használható ismét. A jelenlegi GPS-küszöb 100 méter. A gyors próba 60-szorosan gyorsított és szimulált GPS-t használ. A négy próbarejtekhely terepi ellenőrzésre vár. A fényképes nyomok és a múzeumi adatok még nem véglegesek. A repóban tárolt rejtekhelyek a forráskódot megnyitó felhasználóknak láthatók, ezért ez a verzió becsületességen alapul.

## Adatkezelés
A GPS-pozíciót nem tárolja, a fotókat nem tölti fel az alkalmazás. A játékmenetet és az eredményeket a böngésző helyi tárolójában tartja.

A karakter és a grafikai elemek a Hido projekthez készültek. A repository közzététele önmagában nem ad felhasználási engedélyt.

## V1.1
Hido az eredeti 16 képkockával beugrik a bokorba és OK-jelet mutat. A játék kezdete előtt megjelenik az INDULHAT A JÁTÉK! felirat; az animáció egyáltalán nem számít bele a játékidőbe. A gyors próba és az éles mód ugyanazt a nyitányt használja.


## V1.2 (2026-12-19)
- Bújj el, Hido! – áttetsző, elhalványuló háttér előtt az eredeti 16 képkockás animáció; OK-jel, majd INDULHAT A JÁTÉK! A játékidő csak ezt követően indul. Új játék esetén játssza le, a folytatáskor nem.
- Új, veszteségmentes WebP képkockalap, explicit képkocka-időzítés, háttérbe küldéskor az animáció időzítése szünetel. Ha nem sikerül betölteni, újrapróbálás vagy külön jóváhagyott indítás animáció nélkül.
- Verziózott erőforrások, az új service worker aktiváláskor átveszi a vezérlést és törli a régi Hido-gyorsítótárakat.
- A kezdő nyom azonnal elérhető; az első használat után 5, a továbbiak után 10 perc. A gombonkénti 30 perces tesztpihenő változatlan.
- Az új segítség és kihívás eltérő hangjelzést kap. Alapértelmezésben bekapcsolva; kikapcsolható. A böngésző a hanghoz felhasználói érintést igényelhet, és a háttérben vagy lezárt kijelző mellett nem garantálható a hang.
- Nyomok és kihívások külön megnyitható, helyben tárolt naplói, teljesítési időkkel. Régebbi mentésekben a korábbi teljesített kihívásoknak csak a száma volt meg.
- A keresőképernyő egymás alá rendezi a stoppert és a csapatot, a két visszaszámlálót, a segítségpanelt (aktív kihívással, ha van), a két naplógombot, majd a megtalálás/megszakítás gombjait. Lábléc: A game by Zsolnai Tamás.
- Frissítés: a kibontott ZIP tartalmát a SawyerGames/hido tároló gyökérmappájába töltsd fel, a meglévő azonos nevű fájlokat cserélve. GitHub Pages közzététel után nyisd meg újra a játékot. A helyi mentés megmarad; az animációt új játék indításával teszteld.

## V1.3 (2026-12-19)
- Az eredeti 16 rajz vízszintesen Hido fejéhez igazított képkockákon marad. A böngésző képernyőfrissítéséhez időzített vászonanimáció, folytonos elrugaszkodás külön karakterréteggel, finom nyújtás és összenyomódás a pózoknál, fix helyű zárófelirat. Az elmosódott, duplázott köztes képeket elkerülő megoldás; nem teljesen új kézzel rajzolt képkockasor.
- A Megszerzett nyomok és Eddigi kihívások kattintható számlálókártya a két időzítő alatt. A felugró naplók függőlegesen görgethetők, látható görgetősáv nélkül.
- Frissített service worker és erőforrás-verziók. A játék szabályai nem változtak.
