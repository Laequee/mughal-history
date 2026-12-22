import sys, json, re, urllib.request, urllib.parse, html
sys.stdout.reconfigure(encoding="utf-8")
UA = "MughalStoryboard/1.0 (educational project)"
API = "https://commons.wikimedia.org/w/api.php"

def get(params):
    params["format"] = "json"
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    import time
    for i in range(6):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                d = json.load(r)
            if "error" in d:
                print("  API ERR", d["error"].get("code"), d["error"].get("info","")[:100]); time.sleep(10*(i+1)); continue
            time.sleep(1.5)
            return d
        except urllib.error.HTTPError as e:
            print("  HTTP", e.code); time.sleep(15*(i+1))
    return {}

def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()[:90]

n = int(sys.argv[1])
for q in sys.argv[2:]:
    print("=== " + q)
    d = get({"action": "query", "generator": "search", "gsrnamespace": 6, "gsrsearch": q,
             "gsrlimit": n, "prop": "imageinfo", "iiprop": "size|extmetadata",
             "iiextmetadatafilter": "LicenseShortName|Artist|DateTimeOriginal"})
    pages = sorted(d.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        art = strip(em.get("Artist", {}).get("value", ""))[:40]
        dt = strip(em.get("DateTimeOriginal", {}).get("value", ""))[:25]
        print(f"  {p['title'][5:]} | {ii.get('width')}x{ii.get('height')} | {lic} | {art} | {dt}")
