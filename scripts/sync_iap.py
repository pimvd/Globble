#!/usr/bin/env python3
"""Creates or updates the coin in-app purchases in App Store Connect from
AppStore/iap.json and AppStore/iap/<locale>.json.

Safe to run on every release: each product is looked up by product ID, and
only what differs from the repo is written (name and review note, the text per
locale, the base price, availability, the review screenshot).

Needs the same App Store Connect API key as the release (Admin role):
  ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_PATH (the .p8 file)
and the `cryptography` package for signing the token.

Not done here, because Apple only allows it in App Store Connect itself: the
Paid Apps Agreement, and submitting the first purchases together with an app version.

Run: python3 scripts/sync_iap.py
"""
import base64
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "AppStore"
API = "https://api.appstoreconnect.apple.com"


class SyncError(Exception):
    pass


class NotFound(Exception):
    pass


def token_claims(key_id, issuer_id, now=None):
    now = int(now if now is not None else time.time())
    header = {"alg": "ES256", "kid": key_id, "typ": "JWT"}
    payload = {"iss": issuer_id, "iat": now, "exp": now + 15 * 60, "aud": "appstoreconnect-v1"}
    return header, payload


def make_token(key_id, issuer_id, key_path):
    """An ES256 JSON Web Token for the App Store Connect API."""
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.hazmat.primitives.asymmetric.utils import decode_dss_signature

    def encode(data):
        raw = data if isinstance(data, bytes) else json.dumps(data, separators=(",", ":")).encode()
        return base64.urlsafe_b64encode(raw).rstrip(b"=")

    header, payload = token_claims(key_id, issuer_id)
    signing_input = encode(header) + b"." + encode(payload)
    key = serialization.load_pem_private_key(Path(key_path).read_bytes(), password=None)
    r, s = decode_dss_signature(key.sign(signing_input, ec.ECDSA(hashes.SHA256())))
    signature = r.to_bytes(32, "big") + s.to_bytes(32, "big")
    return (signing_input + b"." + encode(signature)).decode()


class AppStoreConnect:
    """A minimal JSON:API client. A fresh token per call keeps long runs valid."""

    def __init__(self, token):
        self.token = token

    def request(self, method, path, params=None, body=None):
        url = API + path + ("?" + urllib.parse.urlencode(params) if params else "")
        data = json.dumps(body).encode() if body is not None else None
        request = urllib.request.Request(url, data=data, method=method, headers={
            "Authorization": f"Bearer {self.token()}", "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                raw = response.read()
        except urllib.error.HTTPError as error:
            if error.code == 404 and method == "GET":
                raise NotFound(path) from error
            raise SyncError(f"{method} {path}: HTTP {error.code} {error.read().decode(errors='replace')}") from error
        return json.loads(raw) if raw else {}

    def upload(self, operation, chunk):
        headers = {h["name"]: h["value"] for h in operation.get("requestHeaders", [])}
        request = urllib.request.Request(operation["url"], data=chunk, method=operation["method"], headers=headers)
        with urllib.request.urlopen(request, timeout=120):
            pass


class Sync:
    def __init__(self, api, folder=ROOT, log=print):
        self.api = api
        self.folder = Path(folder)
        self.log = log
        self.config = json.loads((self.folder / "iap.json").read_text(encoding="utf-8"))
        self.app = json.loads((self.folder / "app.json").read_text(encoding="utf-8"))
        self.texts = {locale: json.loads((self.folder / "iap" / f"{locale}.json").read_text(encoding="utf-8"))
                      for locale in self.app["locales"]}
        self._territories = None

    def run(self):
        apps = self.api.request("GET", "/v1/apps", {"filter[bundleId]": self.app["bundle_id"]})["data"]
        if not apps:
            raise SyncError(f"no app with bundle ID {self.app['bundle_id']} in App Store Connect")
        app_id = apps[0]["id"]
        for product in self.config["products"]:
            iap = self.product(app_id, product)
            self.localizations(iap, product["key"])
            self.price(iap, product)
            self.availability(iap)
            if product.get("review_screenshot"):
                self.screenshot(iap, self.folder / product["review_screenshot"])
        self.log("In-app purchases are in sync.")

    def product(self, app_id, product):
        found = self.api.request("GET", f"/v1/apps/{app_id}/inAppPurchasesV2",
                                 {"filter[productId]": product["product_id"], "limit": "200"})["data"]
        wanted = {"name": product["reference_name"], "reviewNote": product["review_note"]}
        if not found:
            self.log(f"Creating {product['product_id']}")
            created = self.api.request("POST", "/v2/inAppPurchases", body={"data": {
                "type": "inAppPurchases",
                "attributes": {**wanted, "productId": product["product_id"], "inAppPurchaseType": product["type"]},
                "relationships": {"app": {"data": {"type": "apps", "id": app_id}}}}})
            return created["data"]["id"]
        iap = found[0]
        current = iap.get("attributes", {})
        if any(current.get(key) != value for key, value in wanted.items()):
            self.log(f"Updating {product['product_id']}")
            self.api.request("PATCH", f"/v2/inAppPurchases/{iap['id']}", body={"data": {
                "type": "inAppPurchases", "id": iap["id"], "attributes": wanted}})
        return iap["id"]

    def localizations(self, iap, key):
        existing = {item["attributes"]["locale"]: item for item in self.api.request(
            "GET", f"/v2/inAppPurchases/{iap}/inAppPurchaseLocalizations", {"limit": "200"})["data"]}
        for locale, texts in self.texts.items():
            wanted = {"name": texts[key]["name"], "description": texts[key]["description"]}
            item = existing.get(locale)
            if item is None:
                self.api.request("POST", "/v1/inAppPurchaseLocalizations", body={"data": {
                    "type": "inAppPurchaseLocalizations",
                    "attributes": {**wanted, "locale": locale},
                    "relationships": {"inAppPurchaseV2": {"data": {"type": "inAppPurchases", "id": iap}}}}})
            elif any(item["attributes"].get(field) != value for field, value in wanted.items()):
                self.api.request("PATCH", f"/v1/inAppPurchaseLocalizations/{item['id']}", body={"data": {
                    "type": "inAppPurchaseLocalizations", "id": item["id"], "attributes": wanted}})

    def price(self, iap, product):
        territory, wanted = self.config["base_territory"], product["base_price"]
        try:
            current = self.api.request("GET", f"/v1/inAppPurchasePriceSchedules/{iap}/manualPrices", {
                "include": "inAppPurchasePricePoint", "filter[territory]": territory})
        except NotFound:
            current = {}  # a new IAP has no price schedule yet
        if any(item.get("attributes", {}).get("customerPrice") == wanted for item in current.get("included", [])):
            return
        points = self.api.request("GET", f"/v2/inAppPurchases/{iap}/pricePoints",
                                  {"filter[territory]": territory, "limit": "8000"})["data"]
        point = next((p["id"] for p in points if p["attributes"]["customerPrice"] == wanted), None)
        if point is None:
            raise SyncError(f"{product['product_id']}: {wanted} is not a price point in {territory}")
        self.log(f"Setting {product['product_id']} to {wanted} in {territory}")
        self.api.request("POST", "/v1/inAppPurchasePriceSchedules", body={
            "data": {"type": "inAppPurchasePriceSchedules", "relationships": {
                "inAppPurchase": {"data": {"type": "inAppPurchases", "id": iap}},
                "baseTerritory": {"data": {"type": "territories", "id": territory}},
                "manualPrices": {"data": [{"type": "inAppPurchasePrices", "id": "${price}"}]}}},
            "included": [{"type": "inAppPurchasePrices", "id": "${price}", "attributes": {"startDate": None},
                          "relationships": {"inAppPurchasePricePoint": {
                              "data": {"type": "inAppPurchasePricePoints", "id": point}}}}]})

    def availability(self, iap):
        try:
            self.api.request("GET", f"/v2/inAppPurchases/{iap}/inAppPurchaseAvailability")
            return
        except NotFound:
            pass
        if self._territories is None:
            self._territories = [t["id"] for t in self.api.request("GET", "/v1/territories", {"limit": "200"})["data"]]
        self.api.request("POST", "/v1/inAppPurchaseAvailabilities", body={"data": {
            "type": "inAppPurchaseAvailabilities", "attributes": {"availableInNewTerritories": True},
            "relationships": {
                "inAppPurchase": {"data": {"type": "inAppPurchases", "id": iap}},
                "availableTerritories": {"data": [{"type": "territories", "id": t} for t in self._territories]}}}})

    def screenshot(self, iap, path):
        data = path.read_bytes()
        checksum = hashlib.md5(data).hexdigest()  # noqa: S324 - Apple asks for MD5
        try:
            current = self.api.request("GET", f"/v2/inAppPurchases/{iap}/appStoreReviewScreenshot")["data"]
            if current and current.get("attributes", {}).get("sourceFileChecksum") == checksum:
                return
            if current:  # Apple keeps one per purchase, so the old one has to go first
                self.api.request("DELETE", f"/v1/inAppPurchaseAppStoreReviewScreenshots/{current['id']}")
        except NotFound:
            pass
        self.log(f"Uploading review screenshot {path.name}")
        reserved = self.api.request("POST", "/v1/inAppPurchaseAppStoreReviewScreenshots", body={"data": {
            "type": "inAppPurchaseAppStoreReviewScreenshots",
            "attributes": {"fileName": path.name, "fileSize": len(data)},
            "relationships": {"inAppPurchaseV2": {"data": {"type": "inAppPurchases", "id": iap}}}}})["data"]
        for operation in reserved["attributes"]["uploadOperations"]:
            start = operation["offset"]
            self.api.upload(operation, data[start:start + operation["length"]])
        self.api.request("PATCH", f"/v1/inAppPurchaseAppStoreReviewScreenshots/{reserved['id']}", body={"data": {
            "type": "inAppPurchaseAppStoreReviewScreenshots", "id": reserved["id"],
            "attributes": {"uploaded": True, "sourceFileChecksum": checksum}}})


def main():
    missing = [name for name in ("ASC_KEY_ID", "ASC_ISSUER_ID", "ASC_KEY_PATH") if not os.environ.get(name)]
    if missing:
        print(f"Missing environment variable(s): {', '.join(missing)}")
        return 1
    api = AppStoreConnect(lambda: make_token(
        os.environ["ASC_KEY_ID"], os.environ["ASC_ISSUER_ID"], os.environ["ASC_KEY_PATH"]))
    try:
        Sync(api).run()
    except SyncError as error:
        print(f"::error::{error}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
