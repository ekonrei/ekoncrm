#!/usr/bin/env python3
"""Builds the EKON CRM site pages.

Each file in tools/pages/ is the <main> content of one page, with a JSON
front-matter comment on its first line. This script wraps it in the shared
head, nav and footer (tools/partials.py) and writes the .html file at the
repository root. Run:  python3 tools/build.py
The built .html files are committed; Vercel serves them as-is (no build step).
"""
import json, pathlib, re, sys
sys.dont_write_bytecode = True
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import partials

def build(src: pathlib.Path):
    raw = src.read_text()
    m = re.match(r'<!--meta\s*(\{.*?\})\s*-->\s*', raw, re.S)
    if not m:
        raise SystemExit(f'{src.name}: missing <!--meta {{...}} --> front matter')
    meta = json.loads(m.group(1))
    body = raw[m.end():]
    name = src.name
    html = partials.page(name, meta, body)
    (ROOT / name).write_text(html)
    return name

if __name__ == '__main__':
    only = set(sys.argv[1:])
    done = [build(p) for p in sorted((HERE / 'pages').glob('*.html')) if not only or p.name in only]
    for extra in getattr(partials, 'GENERATED', []):
        done += extra(ROOT, only)
    print('built', len(done), 'pages:', ' '.join(done))
