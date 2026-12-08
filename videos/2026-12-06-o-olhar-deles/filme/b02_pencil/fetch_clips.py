import json, os, re, urllib.request, urllib.parse

OUT_DIR = "videos/2026-12-06-o-olhar-deles/filme/b02_pencil/clips_raw"
os.makedirs(OUT_DIR, exist_ok=True)

USED_IDS = {
    "1548", "1479", "45868", "1552", "1478", "33017", "6178", "50688",
    "35896", "21812", "52075", "47899", "48856", "576", "10365", "518"
}

HEADERS = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/125.0 Safari/537.36"}

def search_mixkit(query, limit=15):
    url = f"https://mixkit.co/free-stock-video/{urllib.parse.quote(query)}/"
    req = urllib.request.Request(url, headers=HEADERS)
    html = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    # Find video asset URLs or IDs in Mixkit page
    ids = []
    for m in re.finditer(r"https://assets\.mixkit\.co/videos/(\d+)/\1-(?:1080|720|preview)\.mp4", html):
        vid = m.group(1)
        if vid not in USED_IDS and vid not in ids:
            ids.append(vid)
    # Also find /videos/(\d+)/ patterns
    for m in re.finditer(r"assets\.mixkit\.co/videos/(\d+)/", html):
        vid = m.group(1)
        if vid not in USED_IDS and vid not in ids:
            ids.append(vid)
    return ids[:limit]

def download_mixkit(vid, out_path):
    for q in ["1080", "720"]:
        url = f"https://assets.mixkit.co/videos/{vid}/{vid}-{q}.mp4"
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
                if len(data) > 200_000:
                    with open(out_path, "wb") as f:
                        f.write(data)
                    return url, len(data)
        except Exception:
            continue
    return None, 0

def search_wikimedia_wolves():
    # Search Wikimedia Commons for free wolf videos (.webm / .ogv) excluding already used ones
    url = "https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srsearch=Canis+lupus+filetype:video&srlimit=15&format=json"
    req = urllib.request.Request(url, headers={"User-Agent": "NimelDocumentaryBot/1.0"})
    data = json.loads(urllib.request.urlopen(req, timeout=20).read().decode("utf-8"))
    results = []
    for item in data.get("query", {}).get("search", []):
        title = item["title"]
        if "Canis_lupus_PO_1" in title or "Tierpark_Eberswalde" in title:
            continue
        info_url = "https://commons.wikimedia.org/w/api.php?action=query&titles=" + urllib.parse.quote(title) + "&prop=imageinfo&iiprop=url|size|mime|extmetadata&format=json"
        ireq = urllib.request.Request(info_url, headers={"User-Agent": "NimelDocumentaryBot/1.0"})
        idata = json.loads(urllib.request.urlopen(ireq, timeout=20).read().decode("utf-8"))
        pages = idata.get("query", {}).get("pages", {})
        for p in pages.values():
            ii = (p.get("imageinfo") or [{}])[0]
            mime = ii.get("mime", "")
            size = ii.get("size", 0)
            furl = ii.get("url", "")
            if ("video" in mime or furl.endswith((".webm", ".ogv"))) and 500_000 < size < 45_000_000:
                meta = ii.get("extmetadata", {})
                lic = meta.get("LicenseShortName", {}).get("value", "CC")
                artist = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "Wikimedia")).strip()
                results.append({"title": title, "url": furl, "size": size, "license": lic, "artist": artist})
    return results

targets = {
    "lab": ("science", 3),
    "dog": ("dog", 12),
    "puppy": ("puppy", 6),
    "human_dog": ("dog-owner", 4),
}

found = {}
for cat, (q, n) in targets.items():
    try:
        ids = search_mixkit(q, n + 6)
        found[cat] = ids
        print(f"Mixkit [{cat} / {q}]: {len(ids)} fresh IDs -> {ids[:8]}")
    except Exception as e:
        print(f"Mixkit [{cat}] error: {e}")
        found[cat] = []

# Download selected unique Mixkit clips
manifest = {}
picked = set(USED_IDS)

def grab(slot, cat_list):
    for cat in cat_list:
        for vid in found.get(cat, []):
            if vid in picked:
                continue
            out = os.path.join(OUT_DIR, f"{slot}.mp4")
            url, sz = download_mixkit(vid, out)
            if url:
                picked.add(vid)
                manifest[slot] = {"source": "Mixkit Free License", "id": vid, "url": url, "bytes": sz}
                print(f"  OK {slot} <- {url} ({sz/1e6:.1f} MB)")
                return True
    print(f"  MISS {slot}")
    return False

slots = [
    ("b02_lab_1", ["lab"]),
    ("b02_lab_2", ["lab"]),
    ("b02_dog_face_1", ["dog"]),
    ("b02_dog_eye_1", ["dog"]),
    ("b02_dog_face_2", ["dog", "puppy"]),
    ("b02_dog_face_3", ["puppy", "dog"]),
    ("b02_human_dog_1", ["human_dog", "dog"]),
    ("b02_shelter_1", ["dog", "puppy"]),
    ("b02_human_dog_2", ["human_dog", "dog"]),
    ("b02_dog_outro", ["dog", "puppy"]),
]

for slot, cats in slots:
    grab(slot, cats)

# Grab 2 fresh Wikimedia wolf videos
try:
    wolves = search_wikimedia_wolves()
    print(f"Wikimedia wolves found: {len(wolves)}")
    for idx, w in enumerate(wolves[:2], start=2):
        slot = f"b02_wolf_{idx}"
        ext = ".webm" if w["url"].endswith(".webm") else ".ogv"
        out = os.path.join(OUT_DIR, slot + ext)
        req = urllib.request.Request(w["url"], headers={"User-Agent": "NimelDocumentaryBot/1.0"})
        data = urllib.request.urlopen(req, timeout=45).read()
        with open(out, "wb") as f:
            f.write(data)
        manifest[slot] = {"source": f"Wikimedia Commons ({w['license']})", "title": w["title"], "artist": w["artist"], "url": w["url"], "bytes": len(data)}
        print(f"  OK {slot} <- {w['title']} ({len(data)/1e6:.1f} MB, {w['license']})")
except Exception as e:
    print(f"Wikimedia wolf error: {e}")

with open(os.path.join(OUT_DIR, "manifest.json"), "w") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)
print(f"Saved manifest with {len(manifest)} fresh clips.")
