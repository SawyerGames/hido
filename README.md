# Hido · SawyerGames

Valós idejű GPS-alapú, városi bújócska Taipei területén. Mobilra optimalizált PWA, első fejlesztői próba (V1.0).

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

Teszt: node tests/game.test.cjs

## Próbaszabályok
10 percenként egy segítség, 15 percenként kötelező kihívás. A segítségtípus 30 perc után használható ismét. A jelenlegi GPS-küszöb 100 méter. A gyors próba 60-szorosan gyorsított és szimulált GPS-t használ. A négy próbarejtekhely terepi ellenőrzésre vár. A fényképes nyomok és a múzeumi adatok még nem véglegesek. A repóban tárolt rejtekhelyek a forráskódot megnyitó felhasználóknak láthatók, ezért ez a verzió becsületességen alapul.

## Adatkezelés
A GPS-pozíciót nem tárolja, a fotókat nem tölti fel az alkalmazás. A játékmenetet és az eredményeket a böngésző helyi tárolójában tartja.

A karakter és a grafikai elemek a Hido projekthez készültek. A repository közzététele önmagában nem ad felhasználási engedélyt.

## V1.1
Hido az eredeti 16 képkockával beugrik a bokorba és OK-jelet mutat. A játék kezdete előtt megjelenik az INDULHAT A JÁTÉK! felirat; az animáció egyáltalán nem számít bele a játékidőbe. A gyors próba és az éles mód ugyanazt a nyitányt használja.
