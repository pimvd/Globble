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
3. Start **Release to TestFlight** met alleen `upload_build` aan. Deze build toont testadvertenties en de testmodus.

## Eenmalig: voor de website
In GitHub, Settings → Secrets and variables → Actions:
- **Secrets** `FTP_HOST`, `FTP_USERNAME`, `FTP_PASSWORD`: een FTP-gebruiker die bij de map `Globble` kan. De gebruiker van Burrow werkt alleen als die niet vastzit op de map `Burrow`.
- **Variable** (tabblad *Variables*) `FTP_DIR`: de map achter `vandijkcloud.nl/Globble/`, gezien vanuit die gebruiker en met een `/` aan het eind. Meestal `/Globble/`. Zit de gebruiker vast op de map `Globble` zelf, dan is het `/`. De hoofdletter telt.

## Voor de App Store
1. **AdMob:** maak een account, een iOS-app en een advertentieblok *Rewarded*. Vervang in `ios/App/App/Info.plist` de waarden van `GADApplicationIdentifier` en `GlobbleRewardedAdUnit`. Met eigen ID's verdwijnt de testmodus vanzelf. Klik nooit op je eigen echte advertenties.
2. **Toestemming:** maak in AdMob onder *Privacy & messaging* het Europese toestemmingsbericht aan. Zonder dat bericht krijgen Europese spelers geen filmpjes.
3. **app-ads.txt:** zet de regel die AdMob geeft op `https://vandijkcloud.nl/app-ads.txt`.
4. **Munten:** de overeenkomst voor betaalde apps moet actief zijn. Start daarna de release-workflow met `push_iap`. Koppel de drie muntpakketten en *No Ads* (€6,99) en *Starter Pack* (€2,99) bij de eerste inzending aan de versie. Prijzen en teksten staan in `AppStore/iap.json` en `AppStore/iap/`.
5. **Winkelteksten:** vul eerst de App Review-contactgegevens in, anders loopt fastlane vast. Start daarna met `push_metadata`.
6. **Website:** zie hieronder. Zonder werkende privacypagina keurt Apple de app af.
7. **Met de hand in App Store Connect:** subcategorieën (Casual, Puzzle), leeftijdsvragenlijst (geen geweld, gokken of chat; wel *advertenties* en aankopen) en App Privacy, zie hieronder. Kies niet de categorie *Kids*: daar gelden strenge regels voor reclame.

## App Privacy
"Data Not Collected" klopt niet door AdMob. Google noemt voor zijn SDK deze gegevens ([bron](https://developers.google.com/admob/ios/privacy/data-disclosure), nalezen vlak voor de inzending):
- Coarse Location (afgeleid van het IP-adres)
- Device ID
- Product Interaction en Advertising Data
- Crash Data en Performance Data

Doelen: Third-Party Advertising en Analytics. Google zegt niet of dit "linked" of "tracking" is; bepaal dat met Apple's uitleg. De app vraagt geen trackingtoestemming en vraagt alleen niet-gepersonaliseerde advertenties aan. iCloud telt niet mee: die gegevens staan in het account van de speler en wij kunnen er niet bij.

## Notities voor App Review (plakken)
> Drag anywhere to move the hole. Swallow objects to grow and reach the goal before time runs out. No sign-in needed. Rewarded videos are always optional and only start after the player taps a button. Coin packs are consumables and No Ads and Starter Pack are one-time purchases that can be restored, in the Coins tab of the shop at the top right of the map. Progress syncs through iCloud key-value storage.

## Versie verhogen
Pas `MARKETING_VERSION` (twee keer) aan in `ios/App/App.xcodeproj/project.pbxproj`. Het buildnummer is het aantal commits.
