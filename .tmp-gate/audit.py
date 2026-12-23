import re, html, sys, unicodedata, json
sys.path.insert(0, '.tmp-gate')
from served import served_text

AR = '/tmp/adek_fetch_1223/ar.html'
EN = '/tmp/adek_fetch_1223/en.html'
ar_closed, ar_spaced = served_text(AR)
en_closed, en_spaced = served_text(EN)

def norm_ws(s):
    return re.sub(r'\s+', ' ', s).strip()

ar_c = norm_ws(ar_closed); ar_s = norm_ws(ar_spaced)
en_c = norm_ws(en_closed); en_s = norm_ws(en_spaced)

draft = open(sys.argv[1], encoding='utf-8').read()
parts = draft.split('\n---\n')
# frontmatter is between first --- and the next
fm_end = draft.index('\n---\n', 3)
front = draft[:fm_end]
body = draft[fm_end+5:]
# cut the hand-off section
m = re.search(r'\n---\n+## التسليم', body)
pub_body = body[:m.start()] if m else body
handoff = body[m.start():] if m else ''

def spans(text):
    out = []
    for mm in re.finditer(r'«([^»]*)»', text):
        s = mm.group(1)
        out.append(s)
    return out

def strip_md(s):
    s = s.replace('**','').replace('*','').replace('`','')
    return norm_ws(s)

print('=== ARABIC GUILLEMET SPANS IN PUBLISHED BODY ===')
body_spans = [strip_md(s) for s in spans(pub_body)]
seen=set(); uniq=[]
for s in body_spans:
    if s not in seen:
        seen.add(s); uniq.append(s)
print('total occurrences', len(body_spans), 'distinct', len(uniq))
bad=[]
for s in uniq:
    inc = s in ar_c
    ins = s in ar_s
    ine = s in en_c
    status = 'LITERAL-closed' if inc else ('literal-spaced-only' if ins else ('EN-register' if ine else 'NOT-IN-REGISTER'))
    if not inc:
        bad.append((s, status))
    print(('  OK  ' if inc else '  ??  '), status, '|', s[:110])
print()
print('--- not literal closed-up:', len(bad))

print()
print('=== ARABIC GUILLEMET SPANS IN sources[] ANNOTATIONS ===')
ann_spans = [strip_md(s) for s in spans(front)]
seen=set(); auniq=[]
for s in ann_spans:
    if s not in seen: seen.add(s); auniq.append(s)
print('occurrences', len(ann_spans), 'distinct', len(auniq))
for s in auniq:
    inc = s in ar_c
    print(('  OK  ' if inc else '  ??  '), ('closed' if inc else ('spaced' if s in ar_s else ('EN' if s in en_c else 'NOT-IN-REGISTER'))), '|', s[:110])
