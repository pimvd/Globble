#!/usr/bin/env python3
"""Zet AppStore/review_notes.md bij App Review Information > Notes van de huidige versie.

Raakt niets anders aan. Vraagt ASC_KEY_ID, ASC_ISSUER_ID en ASC_KEY_PATH in de omgeving.
De logboeken zijn openbaar, dus contactgegevens worden nooit getoond.
"""
import json
import os
import re
import sys
from pathlib import Path

from asc import AppStoreConnect, NotFound, SyncError, make_token

ROOT = Path(__file__).resolve().parent.parent
MAX = 4000


def notes():
    text = (ROOT / "AppStore/review_notes.md").read_text(encoding="utf-8")
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S).strip()
    if not text or len(text) > MAX:
        raise SyncError(f"review notes: {len(text)} characters, must be 1 to {MAX}")
    return text


def main():
    text = notes()
    if "--check" in sys.argv:
        print(f"review notes ok: {len(text)} characters")
        return 0
    bundle = json.loads((ROOT / "AppStore/app.json").read_text(encoding="utf-8"))["bundle_id"]
    project = (ROOT / "ios/App/App.xcodeproj/project.pbxproj").read_text(encoding="utf-8")
    version = re.search(r"MARKETING_VERSION = ([^;]+);", project).group(1).strip()
    api = AppStoreConnect(lambda: make_token(os.environ["ASC_KEY_ID"], os.environ["ASC_ISSUER_ID"], os.environ["ASC_KEY_PATH"]))
    app = api.request("GET", "/v1/apps", {"filter[bundleId]": bundle})["data"][0]["id"]
    found = api.request("GET", f"/v1/apps/{app}/appStoreVersions", {"filter[versionString]": version, "filter[platform]": "IOS"})["data"]
    if not found:
        raise SyncError(f"version {version} does not exist in App Store Connect yet")
    print(f"Versie {version}: {found[0]['attributes'].get('appVersionState') or found[0]['attributes'].get('appStoreState')}")
    path = f"/v1/appStoreVersions/{found[0]['id']}/appStoreReviewDetail"
    try:
        detail = api.request("GET", path)["data"]
    except NotFound:
        detail = None
    if not detail:
        raise SyncError("fill in the App Review contact details in App Store Connect first")
    if (detail["attributes"].get("notes") or "").strip() == text:
        print("De notitie stond er al.")
        return 0
    api.request("PATCH", f"/v1/appStoreReviewDetails/{detail['id']}", body={"data": {
        "type": "appStoreReviewDetails", "id": detail["id"], "attributes": {"notes": text}}})
    if (api.request("GET", path)["data"]["attributes"].get("notes") or "").strip() != text:
        raise SyncError("the notes were sent but App Store Connect returns something else")
    print(f"Notitie bijgewerkt: {len(text)} tekens.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except SyncError as error:
        print(f"::error::{error}")
        sys.exit(1)
