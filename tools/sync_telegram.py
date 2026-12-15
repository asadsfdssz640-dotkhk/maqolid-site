"""MAQOLID: Telegram kanalidagi yangi postlarni saytga qöşadi.

Ishlatiş:
  python tools/sync_telegram.py            # yangi postlarni assets/posts.js ga qöşadi, rasmlarni yuklaydi
  python tools/sync_telegram.py --dry-run  # faqat körsatadi, hech narsa yozmaydi
  python tools/sync_telegram.py --check 2466-2473   # saytdagi postlar bilan solişTirish (sinov)

Faqat YANGI postlar qöşiladi (raqami saytdagi eng katta raqamdan katta). Mavjud postlar özgarmaydi.
"""
import json, re, sys, subprocess, pathlib, urllib.request
from datetime import datetime, timedelta, timezone
from bs4 import BeautifulSoup

CHANNEL = "MAQOLID"
ROOT = pathlib.Path(__file__).resolve().parent.parent
POSTS_JS = ROOT / "assets" / "posts.js"
IMG_DIR = ROOT / "assets" / "img"
ANCHOR = "window.MAQOLID_POSTS = [\n"
UA = {"User-Agent": "Mozilla/5.0 (MAQOLID site sync)"}
TZ = timezone(timedelta(hours=5))

# ---------- alifbo ----------
AP = "'‘’ʻʼ`"
PROTECT = set()
_hp = ROOT / "tools" / "himoya.txt"
if _hp.exists():
    PROTECT = {l.strip() for l in _hp.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")}


def _protected(base):
    core = re.sub(r"^[^\w]+|[^\w]+$", "", base)
    if not core:
        return False
    if core in PROTECT:
        return True
    letters = re.sub(f"[{AP}]", "", core)
    # içida bosh harf bor nom (WhatsApp, iPhone) yoki özbekçada yöq harfli xorijiy söz (Welopōʻai)
    return bool(re.search(r"[a-zA-Z][A-Z]", letters)) or any(c.isalpha() and ord(c) > 127 and c not in "öğşçÖĞŞÇ" for c in letters)


def _conv_plain(w):
    w = re.sub(f"([oO])[{AP}]", lambda m: "ö" if m.group(1) == "o" else "Ö", w)
    w = re.sub(f"([gG])[{AP}]", lambda m: "ğ" if m.group(1) == "g" else "Ğ", w)
    w = w.replace("sh", "ş").replace("SH", "Ş").replace("Sh", "Ş")
    w = w.replace("ch", "ç").replace("CH", "Ç").replace("Ch", "Ç")
    return re.sub(f"(?<=\\w)[{AP}](?=\\w)", "ʼ", w)


def _conv_word(tok):
    tok = re.sub(r"(?<=[A-Z])S[hH]", "Ş", tok)  # AQSh -> AQŞ
    tok = re.sub(r"(?<=[A-Z])C[hH]", "Ç", tok)
    if any(c.isalpha() and ord(c) > 127 and c not in "öğşçÖĞŞÇ" and c not in AP for c in tok):
        return tok  # xorijiy harfli söz (Welopōʻai) — tegilmaydi
    if _protected(tok) and not re.search(f"[{AP}](?=[a-zöğşç]+$)", tok):
        return tok
    # "WhatsApp’da" -> himoyalangan asos + özgaradigan qöşimça
    m = re.match(f"^(.*?\\w)([{AP}])(\\w.*)$", tok)
    if m and _protected(m.group(1)):
        return m.group(1) + "ʼ" + _conv_plain(m.group(3))
    if _protected(tok):
        return tok
    return _conv_plain(tok)


def to_new_alphabet(s):
    s = re.sub(r'"([^"\n]+)"', r"«\1»", s)
    return "".join(p if p.isspace() else _conv_word(p) for p in re.split(r"(\s+)", s))


# ---------- Telegram ----------
def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode("utf-8", "replace")


def _bg_url(el):
    m = re.search(r"url\(['\"]?([^'\")]+)", (el.get("style") or "")) if el else None
    return m.group(1) if m else ""


EMOJI_LEAD = re.compile(r"^[^\w«\"(]+")


def parse_messages(html):
    soup = BeautifulSoup(html, "html.parser")
    out = []
    for m in soup.select(".tgme_widget_message[data-post]"):
        post = m["data-post"]
        if not post.startswith(CHANNEL + "/"):
            continue
        pid = int(post.split("/")[1])
        t = m.select_one(".tgme_widget_message_text")
        tm = m.select_one("time[datetime]")
        if not t or not tm:
            continue  # matnsiz (faqat media) postlar ötkazib yuboriladi
        for e in t.select("i.emoji"):
            e.replace_with(e.get_text())
        src_a = next((a for a in t.select("a") if a.get_text(strip=True) == "Manba"), None)
        first_b = t.find("b")
        title_raw = first_b.get_text(" ", strip=True) if first_b else ""
        for br in t.select("br"):
            br.replace_with("\n")
        text = t.get_text()
        lines = [l.strip() for l in text.split("\n")]
        paras, cur = [], []
        for l in lines + [""]:
            if l:
                cur.append(l)
            elif cur:
                paras.append(cur); cur = []
        if not paras:
            continue
        if not title_raw:
            title_raw = paras[0][0]
        title = EMOJI_LEAD.sub("", title_raw).strip()
        title = re.sub(r"\s*[^\w»)%.!?]+$", "", title)
        label = ""
        body = []
        for i, p in enumerate(paras):
            for l in p:
                plain = EMOJI_LEAD.sub("", l).strip()
                if i == 0 and (plain == title or l.strip() == title_raw or EMOJI_LEAD.sub("", title_raw).strip().startswith(plain)):
                    continue
                if plain.startswith("Manba"):
                    mm = re.match(r"Manba\s*[·•|-]\s*(.+)", plain)
                    label = mm.group(1).strip() if mm else ""
                    continue
                if l.lstrip().startswith("@" + CHANNEL) or plain == CHANNEL or re.search(r"PDF[’'ʼ]?da", plain):
                    continue
                if l != plain and len(p) > 1:  # röyxat qatori (🔹 ...)
                    plain = "— " + plain
                plain = re.sub(r"\s*[^\w»)%.!?:;,\-]+$", "", plain) if not re.search(r"[\w»)%.!?:;,]$", plain) else plain
                if plain:
                    body.append(plain)
        ph = m.select_one(".tgme_widget_message_photo_wrap") or m.select_one(".tgme_widget_message_video_thumb")
        dt = datetime.fromisoformat(tm["datetime"]).astimezone(TZ)
        out.append({
            "id": pid,
            "time": dt.strftime("%Y-%m-%dT%H:%M:00+05:00"),
            "hour": dt.hour + dt.minute / 60,
            "title": title, "body": body, "label": label,
            "source": src_a["href"] if src_a else "",
            "img_url": _bg_url(ph),
        })
    return out


def rukn_for(hour):
    if 10 <= hour < 12: return "tech"
    if 12 <= hour < 14: return "space"
    if 14 <= hour < 16: return "useful"
    if 18 <= hour < 20: return "fun"
    if hour >= 22: return "science"
    return "useful"


def site_posts():
    js = "global.window={};require('vm').runInThisContext(require('fs').readFileSync(process.argv[1],'utf8'));process.stdout.write(JSON.stringify(window.MAQOLID_POSTS))"
    return json.loads(subprocess.check_output(["node", "-e", js, str(POSTS_JS)]))


def to_entry(m, image):
    return {"id": m["id"], "rukn": rukn_for(m["hour"]), "title": to_new_alphabet(m["title"]), "time": m["time"],
            "image": image, "source": m["source"], "sourceLabel": to_new_alphabet(m["label"]),
            "text": [to_new_alphabet(b) for b in m["body"]]}


def js_block(o):
    q = lambda s: json.dumps(s, ensure_ascii=False)
    txt = ",\n".join("      " + q(t) for t in o["text"])
    return (f'  {{\n    id: {o["id"]},\n    rukn: {q(o["rukn"])},\n    title: {q(o["title"])},\n    time: {q(o["time"])},\n'
            f'    image: {q(o["image"])},\n    source: {q(o["source"])},\n    sourceLabel: {q(o["sourceLabel"])},\n    text: [\n{txt}\n    ]\n  }},\n')


def download(url, pid):
    out = IMG_DIR / f"{pid}.jpg"
    if out.exists():
        return f"assets/img/{pid}.jpg"
    try:
        data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
    except Exception as e:
        print("rasm yuklanmadi:", pid, e); return ""
    if len(data) < 1000 or data[:2] != b"\xff\xd8":
        print("rasm emas:", pid); return ""
    out.write_bytes(data)
    return f"assets/img/{pid}.jpg"


def collect(min_id):
    msgs, url = {}, f"https://t.me/s/{CHANNEL}"
    for _ in range(5):  # ko'pi bilan ~100 post orqaga
        page = parse_messages(fetch(url))
        if not page:
            break
        for m in page:
            msgs[m["id"]] = m
        lowest = min(m["id"] for m in page)
        if lowest <= min_id:
            break
        url = f"https://t.me/s/{CHANNEL}?before={lowest}"
    return msgs


def main():
    args = sys.argv[1:]
    posts = site_posts()
    have = {p["id"] for p in posts}
    if "--check" in args:
        a, b = map(int, args[args.index("--check") + 1].split("-"))
        msgs = collect(a - 1)
        ok = 0
        for pid in range(a, b + 1):
            if pid not in msgs or pid not in have:
                print(f"{pid}: kanalda={pid in msgs} saytda={pid in have}"); continue
            e = to_entry(msgs[pid], "x" if msgs[pid]["img_url"] else "")
            s = next(p for p in posts if p["id"] == pid)
            diffs = [k for k in ("title", "text", "source", "sourceLabel", "time") if e[k] != s[k]]
            if bool(e["image"]) != bool(s["image"]): diffs.append("image")
            print(f"{pid}: {'MOS ✔' if not diffs else 'FARQ: ' + ', '.join(diffs)}")
            for k in diffs:
                if k in ("title", "text"):
                    print("   skript:", json.dumps(e[k], ensure_ascii=False)[:600]); print("   sayt  :", json.dumps(s[k], ensure_ascii=False)[:600])
            ok += not diffs
        print(f"NATIJA: {ok}/{b - a + 1} mos")
        return
    top = max(have)
    msgs = collect(top)
    new = sorted((m for pid, m in msgs.items() if pid > top), key=lambda m: m["id"], reverse=True)
    if not new:
        print("Yangi post yöq. Saytdagi oxirgi post:", top); return
    entries = []
    for m in new:
        image = "" if "--dry-run" in args or not m["img_url"] else download(m["img_url"], m["id"])
        e = to_entry(m, image or ("(rasm bor)" if "--dry-run" in args and m["img_url"] else ""))
        entries.append(e)
        print(f'+ {e["id"]} {e["time"][5:16]} {e["rukn"]:7} {"rasm" if e["image"] else "-":4} {e["title"]}')
    if "--dry-run" in args:
        print("DRY-RUN: hech narsa yozilmadi."); return
    src = POSTS_JS.read_text(encoding="utf-8")
    assert src.count(ANCHOR) == 1, "posts.js boşlanişi topilmadi"
    POSTS_JS.write_text(src.replace(ANCHOR, ANCHOR + "".join(js_block(e) for e in entries), 1), encoding="utf-8")
    site_posts()  # posts.js hali ham töğri ekanini tekşiradi
    print(f"Qöşildi: {len(entries)} ta post")


if __name__ == "__main__":
    main()
