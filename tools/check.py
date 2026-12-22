import sys, json, re, urllib.request, urllib.parse, html, time
sys.stdout.reconfigure(encoding="utf-8")
UA = "MughalStoryboard/1.0 (educational project)"
API = "https://commons.wikimedia.org/w/api.php"

def get(params):
    params["format"] = "json"
    data = urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(API, data=data, headers={"User-Agent": UA})
    for i in range(6):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                d = json.load(r)
            time.sleep(1)
            return d
        except urllib.error.HTTPError as e:
            print("  HTTP", e.code); time.sleep(20 * (i + 1))
    return {}

def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()

titles = [l.strip() for l in open(sys.argv[1], encoding="utf-8") if l.strip() and not l.startswith("#")]
for i in range(0, len(titles), 20):
    chunk = titles[i:i+20]
    d = get({"action": "query", "titles": "|".join("File:" + t for t in chunk), "prop": "imageinfo",
             "iiprop": "size|extmetadata", "iiextmetadatafilter": "LicenseShortName|Artist|DateTimeOriginal|ImageDescription|Credit"})
    for p in d.get("query", {}).get("pages", {}).values():
        if "missing" in p:
            print("MISSING", p["title"]); continue
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        g = lambda k, n=60: strip(em.get(k, {}).get("value", ""))[:n].replace("\n", " ")
        print(f"{p['title'][5:][:90]} | {ii.get('width')}x{ii.get('height')} | {g('LicenseShortName')} | {g('Artist',40)} | {g('DateTimeOriginal',25)} || {g('ImageDescription',140)} || {g('Credit',80)}")
