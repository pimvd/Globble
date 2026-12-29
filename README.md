# Globble

Een groeiend gat op wereldreis. 19 landen, 190 levels, sterren, munten en power-ups.

## Spelen
Open `www/index.html`, of start `npm start` en open het getoonde adres. Installeren is niet nodig.

## Testen
Nodig: Node en Playwright (`npm install`, daarna `npx playwright install chromium`).

- `npm test`: loopt alle schermen langs en speelt de app na (aankopen, filmpjes, vertaling)
- `npm run check`: een automatische speler controleert of elk level haalbaar is
- `npm run tijden`: meet alle levels opnieuw en schrijft `www/tijden.js`

Gebruik je een eigen Chromium, zet dan `CHROMIUM` op het pad daarvan.

## Licentie
Globble is niet open source: © 2026 Pim van Dijk, alle rechten voorbehouden. Zie [LICENSE](LICENSE). Onderdelen van anderen staan in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

## iPhone-app
De app is een Capacitor-schil om `www/`. Nodig: een Mac met Xcode en Node 24.

1. `npm install`
2. `npm run ios` (kopieert het spel naar de app; herhaal dit na elke wijziging in `www/`)
3. `npx cap open ios` en druk in Xcode op Run

De workflow **Build** in GitHub Actions bouwt de app ook, maar alleen als je hem zelf start.

Uitbrengen naar TestFlight en de App Store: zie [RELEASE.md](RELEASE.md).
