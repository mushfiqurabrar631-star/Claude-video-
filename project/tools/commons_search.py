import json, sys, urllib.request, urllib.error, urllib.parse, re
UA = "HiddenEconomyDoc/1.0 (documentary research)"
def q(params):
    params.update(format="json")
    u = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    import time
    for k in range(6):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=40)); time.sleep(1.5); return r
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(10 * (k + 1))
    raise SystemExit("rate limited")
out = {}
for term in sys.argv[1:]:
    d = q(dict(action="query", generator="search", gsrsearch=term + " filetype:video", gsrnamespace=6, gsrlimit=25,
               prop="imageinfo", iiprop="url|size|extmetadata|mime"))
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        lic = m.get("LicenseShortName", {}).get("value", "")
        art = re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", ""))[:60]
        out[p["title"]] = dict(term=term, w=ii.get("width"), h=ii.get("height"), dur=ii.get("duration"),
                               size=ii.get("size"), lic=lic, artist=art, url=ii["url"], page=ii.get("descriptionurl"))
json.dump(out, open("commons_hits.json", "w"), ensure_ascii=False, indent=1)
for t, v in sorted(out.items(), key=lambda kv: kv[1]["term"]):
    if (v["w"] or 0) >= 1280:
        print(f'{v["term"][:18]:18} {v["w"]}x{v["h"]} {round(v["dur"] or 0)}s {v["lic"][:14]:14} {t[5:80]}')
