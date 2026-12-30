# Globble

3D-spel waarin je een groeiend gat door steden over de hele wereld sleept. Voertaal van code, teksten en overleg: Nederlands.

## Afspraken
- Werk rechtstreeks op `master`, zonder pull requests, tot Pim zegt dat PR's nodig zijn.
- Geen bouwstap: `www/` is het hele spel en werkt offline, als website en later in de app.
- In de app komen filmpjes van AdMob (debug-builds en `test_ads`-releases tonen testadvertenties), op de website is het een herkenbare testreclame. Nooit reclame tijdens het spelen, alleen vrijwillig voor een beloning.
- Zet geen sleutels of wachtwoorden in de repo.

## App
- `ios/` is een Capacitor-project (`com.pvd.globble`). Wijzig het spel in `www/`, nooit in `ios/App/App/public`.
- `native/` is onze eigen koppeling met AdMob, StoreKit en opslag; `www/app.js` is de spelkant daarvan. Gekochte munten altijd eerst bewaren, dan pas afronden.
- De workflow Build mag je starten (publieke repo). Release alleen als Pim erom vraagt. Website draait vanzelf bij een push op `master` en zet alles op `vandijkcloud.nl/Globble/` (hoofdletter telt). Zie `RELEASE.md`.

## Bestanden
- `www/modellen.js`: alle 3D-modellen, opgebouwd uit simpele vormen.
- `www/landen.js`: per land de kleuren, voorwerpen, huizen en het beroemde bouwwerk.
- `www/levels.js`: soorten levels en de tijdslimiet.
- `www/tijden.js`: gegenereerd, niet met de hand aanpassen.
- `www/skins.js`: 20 skins voor het gat en 8 slokeffecten (munten), 19 landskins (30 sterren in een land) en de skin van het startpakket. Sleutels nooit wijzigen, want die staan in de voortgang.
- `www/geluid.js`: geluid op basis van echte CC0-opnames in `www/opnames.js` (gemaakt door `scripts/maak_geluiden.py`). `VAN` bepaalt naar welk materiaal een ding klinkt; geef nieuwe voorwerpen daar een plek. Meet met `node test/geluid.js -v`.
- `www/opslag.js`: bewaren, oude gegevens omzetten en samenvoegen.
- Vallen (`val` in `spel.js`): steun op de rand laat dingen kiepen, zonder steun vallen ze recht. `test/vallen.js` bewaakt dat.
- `www/taal.js`: Engelse vertaling. Elke tekst loopt via `t('Nederlandse tekst')`.
- `www/spel.js`: stad bouwen, spelregels, schermen, winkel en beeld.

## Regels bij aanpassen
- `need` in `SOORT` is de maat van een ding: modellen worden daar automatisch net onder geschaald. Wanneer iets in het gat past, staat in `o.past` (berekend in `geo`): voor langwerpige dingen is dat kleiner, want die duiken met één kant omlaag.
- Levels of landen veranderd? Draai `npm run tijden`, daarna `npm run check` en `npm test`.
- Bewaarde voortgang staat onder `slokop.save` (de oude werktitel). Verander die sleutel en de landnamen erin niet zonder omzetting.
- Muntpakketten staan in `www/app.js` en `AppStore/iap.json`; `scripts/validate_metadata.py` controleert dat ze gelijk zijn.
- Model, land of skin veranderd? Draai `npm run prenten`: de plaatjes in `www/prenten` worden vooraf gemaakt, het spel tekent ze niet zelf.
- Beeld veranderd? Maak nieuwe screenshots: `node test/screenshots.js <nl|en> <iphone|ipad>`.
- "Zonder reclame" (`App.zonder`) is gekocht (`App.gekocht`, altijd uit StoreKit, nooit zelf bewaren) of vrijgespeeld (`Opslag.vrij`, voorwaarden in `Opslag.VRIJ`).
- Munten en power-ups wijzig je alleen via `bij(...)`: `www/opslag.js` is een kasboek per toestel dat iCloud veilig kan samenvoegen.
- Voeg nieuwe landen achteraan toe, zodat de volgorde van vrijspelen gelijk blijft.
- Teksten: het Nederlands is de sleutel. Engels staat in `www/taal.js`, Duits, Frans, Spaans, Italiaans en Portugees in `www/talen.js`. Een nieuwe tekst hoort in alle zes; `test/talen.js` controleert dat.
- Extra rondes: `extraInfo` in `www/levels.js`. Index 190 en verder is Grand Tour, daarna Zen; opgeslagen als `<Land>-tour` en `<Land>-zen`. Ze tellen niet mee voor de landskin. Tijden komen uit `test/tour.js`.
