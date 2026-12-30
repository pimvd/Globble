#!/usr/bin/env python3
"""Toont hoe het met de laatste builds in App Store Connect staat. Leest alleen, verandert niets.

Vraagt ASC_KEY_ID, ASC_ISSUER_ID en ASC_KEY_PATH in de omgeving.
"""
import json
import os
from pathlib import Path

from asc import AppStoreConnect, make_token

app = json.loads((Path(__file__).parent.parent / "AppStore/app.json").read_text())
bundle = app.get("bundle_id", "com.pvd.globble")
api = AppStoreConnect(lambda: make_token(os.environ["ASC_KEY_ID"], os.environ["ASC_ISSUER_ID"], os.environ["ASC_KEY_PATH"]))
app_id = api.request("GET", "/v1/apps", {"filter[bundleId]": bundle})["data"][0]["id"]
builds = api.request("GET", "/v1/builds", {"filter[app]": app_id, "sort": "-uploadedDate", "limit": 5, "include": "buildBetaDetail"})
beta = {i["id"]: i["attributes"] for i in builds.get("included", []) if i["type"] == "buildBetaDetails"}
for b in builds["data"]:
    a = b["attributes"]
    ref = (b["relationships"].get("buildBetaDetail", {}).get("data") or {}).get("id")
    d = beta.get(ref, {})
    print(f"BUILD {a['version']}: {a['processingState']}, verlopen={a['expired']}, encryptie={a['usesNonExemptEncryption']}, "
          f"intern={d.get('internalBuildState')}, geupload={a['uploadedDate']}")
for g in api.request("GET", f"/v1/apps/{app_id}/betaGroups", {"limit": 20})["data"]:
    a = g["attributes"]
    print(f"GROEP intern={a.get('isInternalGroup')}, alle builds automatisch={a.get('hasAccessToAllBuilds')}")
