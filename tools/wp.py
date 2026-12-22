import sys, json, urllib.request, urllib.parse
sys.stdout.reconfigure(encoding="utf-8")
UA = "MughalStoryboard/1.0 (educational project)"
arts = sys.argv[1].split("|")
for i in range(0, len(arts), 20):
    q = urllib.parse.urlencode({"action":"query","titles":"|".join(arts[i:i+20]),"prop":"pageimages","piprop":"name","redirects":1,"format":"json"})
    req = urllib.request.Request("https://en.wikipedia.org/w/api.php?"+q, headers={"User-Agent": UA})
    d = json.load(urllib.request.urlopen(req, timeout=60))
    for p in d["query"]["pages"].values():
        print(p["title"], "=>", p.get("pageimage"))
