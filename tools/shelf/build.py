# Builds public/shelf.js and public/cards.js, and retired/check-data.js (for the retired reading page), from build_spec.py and the harvest.
# Usage, from the top of the repo: python -I -X utf8 tools/shelf/build.py tools/shelf public [--check-links]
import sys, os, json, re, subprocess, concurrent.futures, importlib.util, datetime

here = os.path.dirname(os.path.abspath(__file__))
spec_ = importlib.util.spec_from_file_location("build_spec", os.path.join(here, "build_spec.py"))
S = importlib.util.module_from_spec(spec_); spec_.loader.exec_module(S)
harvest, public = sys.argv[1], sys.argv[2]
check_links = "--check-links" in sys.argv
books = json.load(open(os.path.join(harvest, "ls_books.json"), encoding="utf-8"))
vids = json.load(open(os.path.join(harvest, "qt_videos.json"), encoding="utf-8"))
problems = []

def clean(s):
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace(" " + chr(0x2014) + " ", ", ").replace(chr(0x2014), ", ").replace("–", "-").replace("…", "...").replace(" ", " ")
    return re.sub(r"\s+", " ", s).strip()

def first_sentence(desc, cap=130):
    d = clean(desc)
    m = re.match(r"(.+?[.!?])(\s|$)", d)
    s = m.group(1) if m else d
    if len(s) < 25 and m:  # very short opener: take two sentences
        m2 = re.match(r"(.+?[.!?]\s+.+?[.!?])(\s|$)", d)
        if m2: s = m2.group(1)
    if len(s) > cap: s = s[:cap].rsplit(" ", 1)[0].rstrip(",;:") + "..."
    return s

shelf = []
ids = set()
def add(item):
    if item["id"] in ids: problems.append("duplicate id " + item["id"]); return
    ids.add(item["id"]); shelf.append(item)

# microbooks
for idx, themes in S.BOOKS.items():
    b = books[idx]
    add({"id": "b%d" % b["id"], "type": "microbook", "title": clean(b["title"]).rstrip("."), "url": b["link"],
         "teaser": S.BOOK_TEASER.get(idx) or first_sentence(b["desc"]), "themes": themes})
def bid(idx): return "b%d" % books[idx]["id"]

# songs
for pos, themes in S.SONGS.items():
    v = vids[pos - 1]
    add({"id": "s%d" % pos, "type": "song", "title": clean(v["title"]), "url": v["url"], "teaser": "By %s." % clean(v["channel"]).replace(" - Topic", "").split(" - ")[0], "themes": themes, "golden": True})
# videos
for pos, (title, themes) in S.VIDEOS.items():
    v = vids[pos - 1]
    if v.get("sensitive") or str(v.get("channel", "")).startswith("ERR"): problems.append("video %d is sensitive or missing: %s" % (pos, v["title"]))
    ch = clean(v.get("channel", "")).replace(" - Topic", "").replace("VEVO", "").strip()
    add({"id": "v%d" % pos, "type": "video", "title": title, "url": v["url"], "teaser": ("From %s, in the Qrious Therapy library." % ch) if ch else "In the Qrious Therapy library.", "themes": themes})
# pages
for key, (typ, title, url, teaser, themes) in S.PAGES.items():
    add({"id": key, "type": typ, "title": title, "url": url, "teaser": teaser, "themes": themes})

# link check, with curl (the same reader that opened every site earlier)
linkreport = {}
if check_links:
    def code(u):
        try:
            r = subprocess.run(["curl", "-sS", "-L", "-o", os.devnull, "-w", "%{http_code}", "--max-time", "45", "-A", "Mozilla/5.0 (shelf builder; link check)", u], capture_output=True, text=True, timeout=80)
            return u, r.stdout.strip() or "000"
        except Exception as e:
            return u, "000"
    urls = sorted(set(i["url"] for i in shelf))
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        for u, c in ex.map(code, urls): linkreport[u] = c
    bad = {u: c for u, c in linkreport.items() if c != "200"}
    json.dump(linkreport, open(os.path.join(harvest, "linkcheck.json"), "w"), indent=1)
    print("links checked:", len(linkreport), "not 200:", bad)
else:
    p = os.path.join(harvest, "linkcheck.json")
    if os.path.exists(p): linkreport = json.load(open(p))
dropped = [i for i in shelf if linkreport and linkreport.get(i["url"], "200") != "200"]
shelf = [i for i in shelf if i not in dropped]
ids = set(i["id"] for i in shelf)

# cards
def line(kind, idx, text):
    text = clean(text)
    if kind == 'A':
        desc = clean(books[idx]["desc"])
        for sent in re.split(r"(?<=[.!?])\s+", text):
            if sent not in desc: problems.append("archive line not found in book %d (%s): %s" % (idx, books[idx]["title"], sent))
        if bid(idx) not in ids: problems.append("archive line's book is not on the shelf: %d" % idx)
        return {"t": text, "b": bid(idx)}
    return text
def ref(d):
    if d is None: return None
    if d not in ids: problems.append("a common wish points at something not on the shelf: " + str(d)); return None
    return d
themes = []
for tid, label, _w, lines in S.THEMES:
    themes.append({"id": tid, "label": label, "gentle": tid == "missing", "words": S.WORDS[tid], "lines": [line(*l) for l in lines]})
common = []
theme_ids = [t["id"] for t in themes]
for cid, filed, theme, says, lines, book, door in S.COMMON:
    if theme not in theme_ids: problems.append("common wish %s has unknown theme %s" % (cid, theme))
    c = {"id": cid, "filed": filed, "theme": theme, "says": says, "lines": [line(*l) for l in lines]}
    if book is not None: c["book"] = ref(bid(book))
    if door is not None: c["door"] = ref(door)
    common.append(c)
for t in themes:
    for th in [i for i in shelf]:
        for x in th["themes"]:
            if x not in theme_ids: problems.append("shelf item %s has unknown theme %s" % (th["id"], x))
    doors = [i for i in shelf if i["type"] != "microbook" and t["id"] in i["themes"]]
    rb = [i for i in shelf if i["type"] == "microbook" and t["id"] in i["themes"]]
    print("%-8s lines %2d  microbooks %2d  doors %2d" % (t["id"], len(t["lines"]), len(rb), len(doors)))

def js(o): return json.dumps(o, ensure_ascii=False, separators=(", ", ": "))
today = "7 Dec 2026"
out = []
out.append("/* THE SHELF: Clive's best things across his sites (docs/PLAN.md, section 4).\n * Built on %s from each site's own list of pages; every link was opened before it was shelved.\n * type: microbook, video, song, page, episode or game. themes: the wish themes it answers (see cards.js).\n * golden: one of Clive's own songs, which the golden card may choose.\n * Other people's videos are linked through their qrioustherapy.com page, never straight to YouTube.\n * To take something off the shelf, delete its line. To add something, copy a line and change it.\n */" % today)
out.append("(function (root) {\n  'use strict';\n  var WishShelf = [")
out.append(",\n".join("    " + js(i) for i in shelf))
out.append("  ];\n  root.WishShelf = WishShelf;\n  if (typeof module !== 'undefined' && module.exports) { module.exports = WishShelf; }\n})(typeof self !== 'undefined' ? self : this);\n")
open(os.path.join(public, "shelf.js"), "w", encoding="utf-8", newline="\n").write("\n".join(out))

out = []
out.append("/* THE CARDS: the themes, the common wishes and the lines (docs/PLAN.md, section 3).\n * A line written as plain words was DRAFTED for the booth, in the Department voice.\n * A line written as { t: the words, b: a book } is CLIVE'S OWN, from the opening of that\n * LineSwiper microbook (b is the book's id on the shelf, shelf.js), and the card sends the reader on to it.\n * THE TONE RULE: a fortune reflects, it never predicts. No promise that a wish will come true.\n * Nothing about health, money or other people's choices presented as foretold. Witness, do not fix.\n * words / says: a whole word or phrase (an s on the end is allowed); a star means any ending.\n * gentle: true marks a theme that comes before everything else (no golden card, no common wish from\n * another theme), so a wish about missing someone is never answered with a joke.\n * The order of the themes matters: a tie goes to the earlier one. The last theme catches everything else.\n */")
out.append("(function (root) {\n  'use strict';\n  var WishCards = {\n    themes: [")
tl = []
for t in themes:
    tl.append("      { id: %s, label: %s,%s\n        words: %s,\n        lines: [\n%s\n        ] }" % (js(t["id"]), js(t["label"]), " gentle: true," if t["gentle"] else "", js(t["words"]), ",\n".join("          " + js(l) for l in t["lines"])))
out.append(",\n".join(tl))
out.append("    ],\n    common: [")
cl = []
for c in common:
    extra = "".join(", %s: %s" % (k, js(c[k])) for k in ("book", "door") if c.get(k))
    cl.append("      { id: %s, filed: %s, theme: %s%s,\n        says: %s,\n        lines: [\n%s\n        ] }" % (js(c["id"]), js(c["filed"]), js(c["theme"]), extra, js(c["says"]), ",\n".join("          " + js(l) for l in c["lines"])))
out.append(",\n".join(cl))
out.append("    ],\n    hour: {\n      late: %s,\n      early: %s\n    }\n  };\n  root.WishCards = WishCards;\n  if (typeof module !== 'undefined' && module.exports) { module.exports = WishCards; }\n})(typeof self !== 'undefined' ? self : this);\n" % (js(S.HOUR["late"]), js(S.HOUR["early"])))
open(os.path.join(public, "cards.js"), "w", encoding="utf-8", newline="\n").write("\n".join(out))

# what Clive reads at the stop, beyond the cards and the shelf themselves
mine = lambda v: v.get("channel") in ("Subject Zero - Topic", "Qrious Zero - The Department of Qrious Threads", "The QR Collective - Topic")
songs = []
for pos, v in enumerate(vids, 1):
    if not mine(v): continue
    songs.append({"title": clean(v["title"]), "url": v["url"], "channel": clean(v["channel"]).replace(" - Topic", ""), "credit": v.get("by", ""),
                  "on": ("s%d" % pos) in ids, "why": S.SONGS_LEFT.get(pos, "")})
credited_not_his = [{"title": clean(v["title"]), "url": v["url"]} for v in vids if v.get("by", "").replace(" ", "").lower() == "qriouszero" and not mine(v)]
check = {"built": today, "songs": songs, "creditedNotHis": credited_not_his, "sitesLeft": [list(x) for x in S.SITES_LEFT],
         "dropped": [{"title": i["title"], "url": i["url"], "code": linkreport.get(i["url"])} for i in dropped],
         "linksChecked": len(linkreport), "library": len(vids), "microbooksRead": len(books)}
open(os.path.join(os.path.dirname(os.path.abspath(public)), "retired", "check-data.js"), "w", encoding="utf-8", newline="\n").write("/* For retired/cards-to-check.html only: what was found and what was left out. Not on the live site. */\nvar WishCheck = " + json.dumps(check, ensure_ascii=False, indent=1) + ";\n")

nlines = sum(len(t["lines"]) for t in themes) + sum(len(c["lines"]) for c in common)
narch = sum(1 for t in themes for l in t["lines"] if isinstance(l, dict)) + sum(1 for c in common for l in c["lines"] if isinstance(l, dict))
print("shelf %d (microbooks %d, songs %d, videos %d, others %d); themes %d; common %d; lines %d (archive %d, drafted %d); songs found %d, on shelf %d" % (
    len(shelf), sum(i["type"] == "microbook" for i in shelf), sum(i["type"] == "song" for i in shelf), sum(i["type"] == "video" for i in shelf),
    sum(i["type"] in ("page", "episode", "game") for i in shelf), len(themes), len(common), nlines, narch, nlines - narch, len(songs), sum(s["on"] for s in songs)))
for f in ("shelf.js", "cards.js"):
    t = open(os.path.join(public, f), encoding="utf-8").read()
    if chr(0x2014) in t: problems.append("em dash in " + f)
    print(f, len(t.encode("utf-8")), "bytes")
print("PROBLEMS:" if problems else "no problems")
for p in problems: print("  -", p)
