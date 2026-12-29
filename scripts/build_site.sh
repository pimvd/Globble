#!/bin/sh
# Stelt de website samen in de map site/: voorpagina, privacy, support en het spel in spelen/.
set -eu
cd "$(dirname "$0")/.."
rm -rf site
mkdir -p site/spelen site/screenshots/en site/screenshots/nl
cp website/*.html site/
cp -R www/. site/spelen/
cp ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png site/icon.png
cp AppStore/screenshots/en-US/iphone-*.png site/screenshots/en/
cp AppStore/screenshots/nl-NL/iphone-*.png site/screenshots/nl/
