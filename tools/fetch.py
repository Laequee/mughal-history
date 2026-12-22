import sys, os, json, time, urllib.request, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from selection import S
from PIL import Image
sys.stdout.reconfigure(encoding="utf-8")
UA = "MughalStoryboard/1.0 (educational project)"
IMG = sys.argv[1]; RAW = os.path.join(IMG, "_raw")
HERE = os.path.dirname(os.path.abspath(__file__))
def req(url, tries=4):
    for i in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=120).read()
        except Exception as e:
            print("  retry", str(e)[:40], url[:70], flush=True); time.sleep(20 * (i + 1))
    raise RuntimeError(url)
def api(titles, width):
    data = urllib.parse.urlencode({"action":"query","titles":"|".join("File:"+t for t in titles),"prop":"imageinfo",
        "iiprop":"url|size","iiurlwidth":width,"format":"json"}).encode()
    r = urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php", data=data, headers={"User-Agent": UA}), timeout=120)
    d = json.load(r)
    norm = {n["to"]: n["from"] for n in d["query"].get("normalized", [])}
    out = {}
    for p in d["query"]["pages"].values():
        out[norm.get(p["title"], p["title"])[5:]] = p["imageinfo"][0]
    return out
cache = os.path.join(HERE, "info.json")
if os.path.exists(cache):
    info = json.load(open(cache, encoding="utf-8"))
else:
    info = {}; info500 = {}
    srcs = [e["src"] for e in S]
    for i in range(0, len(srcs), 40):
        info.update(api(srcs[i:i+40], 960)); time.sleep(3)
    for i in range(0, len(srcs), 40):
        for k, v in api(srcs[i:i+40], 500).items(): info[k]["thumb500"] = v.get("thumburl")
        time.sleep(3)
    json.dump(info, open(cache, "w", encoding="utf-8"), indent=1)
man = []; failed = []
for e in S:
    out = os.path.join(IMG, e["file"])
    ii = info[e["src"]]
    raw = os.path.join(RAW, e["file"] + ".src")
    try:
        if not os.path.exists(raw):
            if ii.get("width", 0) > 960:
                data = req(ii["thumburl"])
            else:
                try: data = req(ii["url"], 2)
                except RuntimeError: data = req(ii["thumb500"])
            open(raw, "wb").write(data); time.sleep(3)
        im = Image.open(raw); im.load()
    except Exception as ex:
        failed.append(e["file"]); print("FAIL", e["file"], ex, flush=True); continue
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, (255,255,255)); bg.paste(im, mask=im.split()[-1]); im = bg
    else:
        im = im.convert("RGB")
    im.thumbnail((900, 900), Image.LANCZOS)
    q_ = 80
    while True:
        im.save(out, "JPEG", quality=q_, optimize=True, progressive=True)
        if os.path.getsize(out) <= 200_000 or q_ <= 60: break
        q_ -= 5
    m = {k: e[k] for k in ("file","title","artist","date","source","license") if k in e}
    m["url"] = ii["descriptionurl"]; m["w"], m["h"] = im.size
    m["scenes"] = e["scenes"]; m["chars"] = e["chars"]; m["caption"] = e["caption"]
    man.append(m)
    print(f"{e['file']} {im.size} {os.path.getsize(out)//1024}KB q{q_}", flush=True)
json.dump(man, open(os.path.join(IMG, "manifest.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("total", len(man), "failed", failed)
