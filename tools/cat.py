import sys, json, re, urllib.request, urllib.parse, html, time
sys.stdout.reconfigure(encoding="utf-8")
UA = "MughalStoryboard/1.0 (educational project)"
API = "https://commons.wikimedia.org/w/api.php"

def get(params):
    params["format"] = "json"
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for i in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                d = json.load(r)
            if "error" in d:
                print("  API ERR", d["error"].get("code")); time.sleep(10); continue
            time.sleep(1)
            return d
        except urllib.error.HTTPError as e:
            print("  HTTP", e.code); time.sleep(15 * (i + 1))
    return {}

def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()

n = int(sys.argv[1])
flt = sys.argv[2].lower().split("|") if sys.argv[2] != "-" else None
for c in sys.argv[3:]:
    print("=== " + c)
    pages = []
    cont = {}
    while True:
        prm = {"action": "query", "generator": "categorymembers", "gcmtitle": "Category:" + c,
             "gcmlimit": n, "gcmtype": "file|subcat", "prop": "imageinfo", "iiprop": "size|extmetadata",
             "iiextmetadatafilter": "LicenseShortName|Artist|DateTimeOriginal"}
        prm.update(cont)
        d = get(prm)
        pages += d.get("query", {}).get("pages", {}).values()
        if "continue" in d and len(pages) < n:
            cont = d["continue"]
        else:
            break
    seen=set(); pp=[]
    for p in pages:
        if p["title"] in seen: continue
        seen.add(p["title"]); pp.append(p)
    pages = sorted(pp, key=lambda p: p["title"])
    if flt: pages = [p for p in pages if p["ns"]==14 or any(k in p["title"].lower() for k in flt)]
    for p in pages:
        if p["ns"] == 14:
            print("  [cat] " + p["title"][9:]); continue
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        art = strip(em.get("Artist", {}).get("value", ""))[:35]
        dt = strip(em.get("DateTimeOriginal", {}).get("value", ""))[:22]
        print(f"  {p['title'][5:]} | {ii.get('width')}x{ii.get('height')} | {lic} | {art} | {dt}")
