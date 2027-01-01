# Globble uitbrengen

Drie workflows onder **Actions**. Build en Release start je met de hand; Website draait ook vanzelf na een wijziging op `master`.

| Workflow | Doet | Heeft nodig |
| --- | --- | --- |
| **Build** | Bouwt de app, start hem in een simulator (met schermfoto's) en test de release-build | niets |
| **Release to TestFlight** | Archiveert, ondertekent en uploadt; zet desgewenst winkelteksten, screenshots en muntpakketten klaar | `ASC_*` |
| **Website** | Zet voorpagina, privacy, support en het spel (`spelen/`) op `vandijkcloud.nl/Globble/` | `FTP_*` |

Indienen bij Apple blijft handwerk.

## Eenmalig: voor TestFlight
1. **App aanmaken** in App Store Connect: iOS, naam *Globble: Hole World Tour*, taal English (U.S.), bundle-ID `com.pvd.globble`, SKU `globble`. Staat de bundle-ID er nog niet, maak hem dan eerst aan in de developer portal, met In-App Purchase en iCloud (alleen *key-value storage*) aan. Klaagt het archiveren over iCloud, dan ontbreekt dat vinkje.
2. **Secrets** in GitHub (Settings → Secrets and variables → Actions): `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`. Dezelfde sleutel als bij Burrow werkt; hij moet de rol Admin hebben.
3. Start **Release to TestFlight** met `upload_build` en `test_ads` aan. Deze build toont testadvertenties en de testmodus.

## Eenmalig: voor de website
In GitHub, Settings → Secrets and variables → Actions:
- **Secrets** `FTP_HOST`, `FTP_USERNAME`, `FTP_PASSWORD`: een FTP-gebruiker die bij de map `Globble` kan. De gebruiker van Burrow werkt alleen als die niet vastzit op de map `Burrow`.
- **Variable** (tabblad *Variables*) `FTP_DIR`: de map achter `vandijkcloud.nl/Globble/`, gezien vanuit die gebruiker en met een `/` aan het eind. Meestal `/Globble/`. Zit de gebruiker vast op de map `Globble` zelf, dan is het `/`. De hoofdletter telt.

## Voor de App Store
1. **AdMob:** de ID's van Globble staan in `ios/App/App/Info.plist`. Wil je zelf testen, maak dan een build met `test_ads` aan; die toont testadvertenties en de testmodus. Dien alleen een build in **zonder** `test_ads`, en tik nooit op je eigen echte advertenties. Koppel de app in AdMob zodra hij in de App Store staat.
2. **Toestemming:** maak in AdMob onder *Privacy & messaging* het Europese toestemmingsbericht aan. Zonder dat bericht krijgen Europese spelers geen filmpjes.
3. **app-ads.txt:** op `https://vandijkcloud.nl/app-ads.txt` hoort deze regel te staan: `google.com, pub-1367249274068663, DIRECT, f08c47fec0942fa0`. De FTP-gebruiker van Globble kan daar niet bij, dus dit gaat met de hand.
4. **Munten:** de overeenkomst voor betaalde apps moet actief zijn. Start daarna de release-workflow met `push_iap`. Koppel de drie muntpakketten en *No Ads* (€6,99) en *Starter Pack* (€2,99) bij de eerste inzending aan de versie. Prijzen en teksten staan in `AppStore/iap.json` en `AppStore/iap/`.
5. **Winkelteksten:** vul eerst de App Review-contactgegevens in, anders loopt fastlane vast. Start daarna met `push_metadata`.
6. **Website:** zie hieronder. Zonder werkende privacypagina keurt Apple de app af.
7. **Met de hand in App Store Connect:** subcategorieën (Casual, Puzzle), leeftijdsvragenlijst (geen geweld, gokken of chat; wel *advertenties* en aankopen) en App Privacy, zie hieronder. Kies niet de categorie *Kids*: daar gelden strenge regels voor reclame.

## App Privacy
Overgenomen uit de privacybestanden van Google in build 18 (`GoogleMobileAds` en `UserMessagingPlatform`). Controleer ze opnieuw na een update van de SDK.

| Gegeven | Doelen | Gekoppeld aan identiteit |
| --- | --- | --- |
| Coarse Location | Third-Party Advertising, Developer's Advertising, Analytics, App Functionality | ja |
| Device ID | Third-Party Advertising, Developer's Advertising, Analytics | ja |
| Product Interaction | Third-Party Advertising, Developer's Advertising, Analytics, App Functionality | ja |
| Advertising Data | Third-Party Advertising, Developer's Advertising, Analytics | ja |
| Crash Data | Analytics | nee |
| Performance Data | Third-Party Advertising, Developer's Advertising, Analytics, App Functionality | nee |
| Other Diagnostic Data | Third-Party Advertising, Developer's Advertising, Analytics | nee |

Tracking: overal **nee**. Google zet Device ID in zijn bestand op tracking, maar dat gaat over de reclame-ID van Apple. Die krijgt de app niet, want hij vraagt geen trackingtoestemming (ATT). Ga je die ooit wel vragen, dan verandert dit antwoord. iCloud en aankopen tellen niet mee: die gegevens komen niet bij ons terecht.

## Notities voor App Review

De tekst staat in `AppStore/review_notes.md` (hooguit 4000 tekens). Start de workflow **Review notes** om alleen die notitie bij te werken. `push_metadata` stuurt hem ook mee. Contactgegevens vul je in App Store Connect zelf in, want deze repo is openbaar.

## Versie verhogen
Pas `MARKETING_VERSION` (twee keer) aan in `ios/App/App.xcodeproj/project.pbxproj`. Het buildnummer is het aantal commits.

## Klaarzetten voor versie 1.1

- Controleer na het uitbrengen of de App Store alle zeven talen toont; 1.0 toonde alleen Nederlands omdat de taalmappen (`*.lproj`) ontbraken.
- De aankoop `zonderreclame` heet in het spel "Alles zonder filmpjes", maar bij Apple nog "Zonder reclame" / "No Ads": namen van aankopen die live staan zijn via de API niet te wijzigen (409, ACTIVE).
- Nieuwe screenshots en teksten over de Grand Tour en Zen; `release_notes` in alle talen.
