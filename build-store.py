#!/usr/bin/env python3
"""Build the Chrome Web Store upload zip.

The Web Store assigns its own extension ID (ngjdgamhbjanmoecdpmgmenmcapiiddp),
so the uploaded manifest drops the local "key" field and uses the OAuth client
registered for that ID. The manifest in the repo stays set up for loading the
unpacked extension locally.

Usage: python3 build-store.py   → dist/chrome-availability-<version>.zip
"""
import json
import os
import zipfile

STORE_CLIENT_ID = "498370373932-1hsss8gnbgvhs2gn2jb30ccn7ojd0hja.apps.googleusercontent.com"
FILES = ["background.js", "content.js", "content.css", "lib.js", "settings.js", "popup.html", "popup.js"]

here = os.path.dirname(os.path.abspath(__file__))
os.chdir(here)
manifest = json.load(open("manifest.json"))
manifest.pop("key", None)
manifest["oauth2"]["client_id"] = STORE_CLIENT_ID

os.makedirs("dist", exist_ok=True)
out = f"dist/chrome-availability-{manifest['version']}.zip"
icons = sorted(f"icons/{f}" for f in os.listdir("icons") if f.endswith(".png"))
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("manifest.json", json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
    for f in FILES + icons:
        z.write(f)
print(out)
