# Globble

3D-spel waarin je een groeiend gat door steden over de hele wereld sleept. Voertaal van code, teksten en overleg: Nederlands.

## Afspraken
- Werk rechtstreeks op `master`, zonder pull requests, tot Pim zegt dat PR's nodig zijn.
- Geen bouwstap: `www/` is het hele spel en werkt offline, als website en later in de app.
- Reclame is nu alleen een herkenbare testversie. Nooit reclame tijdens het spelen, alleen vrijwillig voor een beloning.
- Zet geen sleutels of wachtwoorden in de repo.

## App
- `ios/` is een Capacitor-project (`com.pvd.globble`). Wijzig het spel in `www/`, nooit in `ios/App/App/public`.
- iOS-builds in GitHub Actions kosten macOS-minuten: niet starten zonder toestemming van Pim.

## Bestanden
- `www/modellen.js`: alle 3D-modellen, opgebouwd uit simpele vormen.
- `www/landen.js`: per land de kleuren, voorwerpen, huizen en het beroemde bouwwerk.
- `www/levels.js`: soorten levels en de tijdslimiet.
- `www/tijden.js`: gegenereerd, niet met de hand aanpassen.
- `www/spel.js`: stad bouwen, spelregels, schermen, winkel en beeld.

## Regels bij aanpassen
- `need` in `SOORT` bepaalt hoe groot het gat moet zijn; modellen worden daar automatisch net onder geschaald.
- Levels of landen veranderd? Draai `npm run tijden`, daarna `npm run check` en `npm test`.
- Bewaarde voortgang staat onder `slokop.save` (de oude werktitel). Verander die sleutel en de landnamen erin niet zonder omzetting.
- Voeg nieuwe landen achteraan toe, zodat de volgorde van vrijspelen gelijk blijft.
