"""Print a publications.yml entry for a DOI, using Crossref metadata.

Usage:
    python3 scripts/add_publication.py 10.1093/nar/gkae742

Paste the printed block at the right place (newest first) in _data/publications.yml,
then wrap the lab PI in <b></b> and add # (equal contribution) or * (corresponding) by hand.
"""
import json
import re
import sys
import urllib.request


def initials(given):
    parts = re.split(r"[\s]+", given.strip())
    out = []
    for p in parts:
        sub = [s for s in p.split("-") if s]
        out.append("-".join(s[0].upper() + "." for s in sub))
    return "".join(out)


def main(doi):
    req = urllib.request.Request(f"https://api.crossref.org/works/{doi}", headers={"User-Agent": "ssynlab-site/1.0"})
    m = json.load(urllib.request.urlopen(req, timeout=30))["message"]
    names = [f"{initials(a.get('given', ''))} {a.get('family', '')}".strip() for a in m.get("author", [])]
    authors = ", ".join(names[:-1]) + (", and " + names[-1] if len(names) > 1 else names[0] if names else "")
    authors = authors.replace("J. Shin", "<b>J. Shin</b>", 1)
    title = re.sub(r"<[^>]+>", "", (m.get("title") or [""])[0]).strip()
    journal = (m.get("container-title") or [""])[0]
    year = (m.get("issued") or {}).get("date-parts", [[None]])[0][0]
    details = ", ".join(x for x in [m.get("volume"), m.get("page") or m.get("article-number")] if x)
    q = lambda s: json.dumps(s, ensure_ascii=False)
    print(f"- year: {year}\n  title: {q(title)}\n  authors: {q(authors)}\n  journal: {q(journal)}\n  details: {q(details)}\n  doi: {q(m['DOI'])}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
