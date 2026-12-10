"""Fallbeispiele für /strategie-call (Abschnitt „Aus der Praxis“).

Quellen:  _fallbeispiele/<nn>-<name>.txt  (Kopfblock zwischen '---', Zeilen 'feld: wert',
          Listen mit '- ' darunter, Kommentare mit '#')
Ausgabe:  Block zwischen <!-- FALLBEISPIELE:START --> und <!-- FALLBEISPIELE:END -->
          in strategie-call/index.html

Aufruf (im Repo-Root):  python _fallbeispiele/build.py

Schalter je Karte:
  sichtbar                       false = Karte entfällt
  kundenname_freigegeben         false = kein Firmenname, kein Logo, kein Link, kein Referenzkontakt
  ansprechpartnerin_freigegeben  false = kein Referenzkontakt
  logo_freigegeben               true  = Logo wird gezeigt, sobald die Datei
                                         assets/fallbeispiele/<name>-logo.(svg|webp|png|jpg) existiert

Keine sichtbare Karte -> der ganze Abschnitt entfällt. Eine Karte -> volle Breite.
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_fallbeispiele"
PAGE = ROOT / "strategie-call" / "index.html"
LOGO_DIR = ROOT / "assets" / "fallbeispiele"
START, END = "<!-- FALLBEISPIELE:START -->", "<!-- FALLBEISPIELE:END -->"
PFLICHT = ("titel", "kopfzeile", "merkmale", "ausgangslage", "vorgehen", "ergebnis", "beteiligt")
SCHALTER = ("sichtbar", "kundenname_freigegeben", "ansprechpartnerin_freigegeben", "logo_freigegeben")


def parse(path):
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"﻿?---\r?\n(.*?)\r?\n---", raw, re.S)
    if not m:
        sys.exit(f"{path.name}: Kopfblock zwischen '---' fehlt")
    data, last = {}, None
    for n, line in enumerate(m.group(1).splitlines(), 2):
        s = line.strip()
        if not s or s.startswith("#"):
            continue
        if s.startswith("- "):
            if last is None or not isinstance(data[last], list):
                sys.exit(f"{path.name}, Zeile {n}: Listeneintrag ohne Feld davor")
            data[last].append(s[2:].strip())
            continue
        if ":" not in s:
            sys.exit(f"{path.name}, Zeile {n}: 'feld: wert' erwartet")
        k, v = s.split(":", 1)
        k, v = k.strip(), v.strip()
        data[k] = v if v else []
        last = k
    for k in SCHALTER:
        v = str(data.get(k, "")).lower()
        if v not in ("true", "false"):
            sys.exit(f"{path.name}: Schalter '{k}' muss true oder false sein")
        data[k] = v == "true"
    for k in PFLICHT:
        if not data.get(k):
            sys.exit(f"{path.name}: Feld '{k}' fehlt")
    for k, v in data.items():
        if isinstance(v, str) and re.search(r"\[[^\]]*\]", v):
            sys.exit(f"{path.name}: Feld '{k}' enthält eckige Klammern (Platzhalter?)")
    data["name"] = re.sub(r"^\d+-", "", path.stem)
    return data


def logo_tag(d):
    for ext in ("svg", "webp", "png", "jpg"):
        f = LOGO_DIR / f"{d['name']}-logo.{ext}"
        if not f.exists():
            continue
        w = h = None
        if ext == "svg":
            vb = re.search(r'viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"', f.read_text(encoding="utf-8", errors="ignore"))
            if vb:
                w, h = float(vb.group(1)), float(vb.group(2))
        else:
            try:
                from PIL import Image
                with Image.open(f) as im:
                    w, h = im.size
            except Exception:
                pass
        dim = ""
        if w and h:
            dim = f' width="{round(48 * w / h)}" height="48"'
        alt = html.escape(d.get("logo_alt") or "Logo")
        return (f'          <img class="lp-case__logo" src="/assets/fallbeispiele/{f.name}" alt="{alt}"'
                f'{dim} loading="lazy" decoding="async" />\n')
    return ""


def card(d):
    e = html.escape
    named = d["kundenname_freigegeben"]
    out = ['        <article class="scard lp-case">\n']
    if named and d["logo_freigegeben"]:
        out.append(logo_tag(d))
    out.append(f'          <h3>{e(d["titel"])}</h3>\n')
    kopf = d["kopfzeile"]
    if named and d.get("kopfzeile_name"):
        kopf = d["kopfzeile_name"] + " · " + kopf
    out.append(f'          <p class="lp-case__kopf">{e(kopf)}</p>\n')
    out.append('          <ul class="lp-case__tags">' + "".join(f"<li>{e(t)}</li>" for t in d["merkmale"]) + "</ul>\n")
    for key, label in (("ausgangslage", "Ausgangslage"), ("vorgehen", "Vorgehen"), ("ergebnis", "Ergebnis")):
        out.append(f'          <p><strong>{label}:</strong> {e(d[key])}</p>\n')
    out.append(f'          <p class="lp-case__beteiligt"><strong>Beteiligt:</strong> {e(d["beteiligt"])}</p>\n')
    fuss = []
    if named and d.get("website_url") and d.get("website_text"):
        fuss.append(f'<a href="{e(d["website_url"])}" target="_blank" rel="noopener">{e(d["website_text"])}</a>')
    if named and d["ansprechpartnerin_freigegeben"] and d.get("referenzkontakt"):
        fuss.append(f'Referenzkontakt: {e(d["referenzkontakt"])}, auf Anfrage')
    if fuss:
        out.append('          <p class="lp-case__fuss">' + " · ".join(fuss) + "</p>\n")
    out.append("        </article>\n")
    return "".join(out)


def main():
    cases = [parse(f) for f in sorted(SRC.glob("*.txt"))]
    visible = [c for c in cases if c["sichtbar"]]
    if visible:
        block = ("\n  <!-- 3.8 Fallbeispiele: erzeugt von _fallbeispiele/build.py – nicht von Hand ändern -->\n"
                 '  <section class="lp-cases-section">\n    <div class="wrap">\n'
                 "      <h2>Aus der Praxis</h2>\n"
                 '      <div class="lp-cases">\n' + "".join(card(c) for c in visible) +
                 "      </div>\n    </div>\n  </section>\n  ")
    else:
        block = "\n  "
    s = PAGE.read_text(encoding="utf-8")
    pat = re.compile(re.escape(START) + r".*?" + re.escape(END), re.S)
    if not pat.search(s):
        sys.exit(f"Marker {START} fehlt in {PAGE.relative_to(ROOT)}")
    s = pat.sub(lambda m: START + block + END, s, count=1)
    PAGE.write_text(s, encoding="utf-8", newline="")
    print(f"strategie-call/index.html: {len(visible)} von {len(cases)} Fallbeispielen sichtbar")
    for c in visible:
        print(f"  - {c['name']}" + ("" if c["kundenname_freigegeben"] else " (anonym)"))


if __name__ == "__main__":
    main()
