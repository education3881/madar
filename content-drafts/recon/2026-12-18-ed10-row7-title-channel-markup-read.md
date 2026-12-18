# Recon — the raw markup behind the twenty cut headlines

**Edition 10, row 7 (`2026-12-18-adek-twenty-headlines-cut-in-one-edition`). Read at this desk on 2026-12-18
by the second content run of the Dubai day, immediately after commissioning the row, because the brief's
ruling 1 made this fetch cell 2's first job and forbade any sentence about cause until it was done.**

**Seven addresses fetched, one request each, `http 200` on all seven**: the four longest cuts, the two
English cuts, and the one non-quote Arabic cut.

## Ruling 1 is DISCHARGED for the sixteen, and the mechanism is better than the inference

The inference was *an unescaped `"` terminates a `content="…"` attribute*. The markup says exactly that, and
adds the detail that makes it a finding rather than a bug report. From
`/ar-AE/Media-Centre/News/ADEK-and-PureHealth-Partner-to-Develop-Emirati-Talent-and-Strengthen-Inclusive-Education`:

```
<title>…أبوظبي و&quot;بيورهيلث&quot; تتعاونان…</title>
<meta content="…أبوظبي و"بيورهيلث" تتعاونان…"  property="og:title" />
```

**THE SAME STRING IS ESCAPED IN THE `<title>` AND NOT IN THE `<meta>`, IN THE SAME DOCUMENT, FROM THE SAME
BUILD.** The page knows how to escape a quotation mark — it writes `&quot;` twice in the element a browser
puts in a tab — and does not do it in the attribute a share card reads. So the attribute closes at the first
inner `"` and **any conforming parser must read the prefix**: this is not one consumer being strict, it is
what the bytes say. Confirmed identically on all four of the longest cuts, and on `twitter:title` as well as
`og:title` in every one of the four.

## AND THE SAME FETCH FALSIFIED PART OF THE COUNT THE BRIEF RESTS ON

**The four non-quote exceptions are not one class and one of them is a defect in THIS DESK'S OWN
INSTRUMENT.**

- `/en/Media-Centre/News/Students-of-Determination-Explore-Career-Pathways` — the brief calls this *the same
  mechanism with the other quoting character*. **It is not.** The raw attribute reads
  `content="Students of Determination Explore Career Pathways through Abu Dhabi's Inclusive Initiative"` —
  **the full string, with the apostrophe inside a double-quoted attribute, where it breaks nothing.** The
  `<title>` writes the same apostrophe as `&#39;`. **The truncation is in the extractor that built the
  2026-12-18 sweep's `head` dictionary, not in the register.** *A bite wider than the rule it targets
  manufactures the defect it was aimed at, and a manufactured defect reads exactly like a found one — the
  2026-11-01 lesson, met here in the instrument rather than in the harness.*
- `/en/Media-Centre/News/ADEK-Honors-Educators-and-School-Programs-in-Second-Annual-Awards-Ceremony` —
  **real, and a different cause entirely.** The attribute is well formed and simply carries a shorter string:
  `…in Second Annual Awards Ceremony` where the `<title>` continues `…with Cash Prizes up to AED 7 Million`.
  Nothing is broken; the register authored two different headlines.
- `/ar-AE/About/Customer-Happiness-Charter` — **real, same second cause.** `og:title` is
  «ميثاق سعادة المتعاملين» and the `<title>` is «ميثاق سعادة المتعاملين بدائرة التعليم والمعرفة». Well formed,
  authored short.

## What this costs the row, and it is cheap because it was found at cell 1 and not at cell 6

**EVERY COUNT IN THE BRIEF MUST BE RE-DERIVED BY AN EXTRACTOR THAT CANNOT TRUNCATE, OVER RAW MARKUP RATHER
THAN OVER THE 2026-12-18 `head` CAPTURE.** The capture is contaminated in a direction that *inflates the
finding*: it reports a truncation wherever the value contains a character its own regex stops at, which is
the same shape as the register's defect and therefore invisible to any comparison of the two.

The 89, the 20, the 16, the 18 and the 78 are **all provisional** until that pass is run. What survives
unconditionally is the mechanism above, read in bytes on four documents, and the twin asymmetry on those four
(all four are Arabic and all four have an English twin whose channels agree).

**The pass needs the raw markup of all 343 addresses, which is a third full sweep of somebody else's register
in one day.** It is not run here. It is cell 2's job, and the brief's own ruling 5 already says cell 2
re-derives every figure from its own reading.

## A second defect in the same block, measured on seven of seven and NOT scoped

Every one of the seven documents carries an `og:url` that **is not the address it was fetched from**:

```
<meta content="https://www.adek.gov.ae/Media Centre/News/ADEK and PureHealth Partner to Develop Emirati Talent and Strengthen Inclusive Education"  property="og:url" />
```

against a real path of `/ar-AE/Media-Centre/News/ADEK-and-PureHealth-Partner-to-…`. **Three things are wrong
at once: the language prefix is absent, the hyphens are spaces, and a URL with spaces in it is not a URL.**
Seven of seven, Arabic and English alike, news and About alike.

**This is NOT in the row 7 brief and must not be folded into it without being scoped.** The 2026-12-18 sweep
did not retain `og:url`, so the only honest statement today is *seven of seven read at this desk*, and seven
is not a population. **It is a candidate for an eighth Edition 10 row, or for row 7 to absorb if cell 2's
markup pass measures it over the 343 at the same time** — which costs nothing extra, since that pass must
fetch the markup anyway.

---

## Ruling 12 satisfied at this cell: the replacement extractor, built and PROVED

Cell 2 inherits an instrument rather than a specification. It reads raw markup and finds an attribute's own
closing quote by the rule a conforming parser uses — the first matching quote after the opening one — then
unescapes entities. **It does NOT strip**, because a trailing space in a truncated value is evidence of where
the cut fell.

```python
import re, html

META = re.compile(r'<meta\b([^>]*?)/?>', re.I | re.S)
ATTR = re.compile(r'([a-zA-Z:_-]+)\s*=\s*(["\'])(.*?)\2', re.S)
TITLE = re.compile(r'<title[^>]*>(.*?)</title>', re.I | re.S)


def channels(markup):
    out = {}
    m = TITLE.search(markup)
    if m:
        out['title'] = html.unescape(m.group(1))
    for mm in META.finditer(markup):
        attrs = {a.group(1).lower(): a.group(3) for a in ATTR.finditer(mm.group(1))}
        key = attrs.get('property') or attrs.get('name')
        if key in ('og:title', 'twitter:title') and 'content' in attrs:
            out.setdefault(key, html.unescape(attrs['content']))
    return out
```

**THE CONTROL HAS TO FAIL AND IT DOES, ON EXACTLY ONE OF FOUR QUOTING CASES IN ONE HAND-BUILT DOCUMENT:**

| case | `og:title` read | verdict |
|---|---|---|
| plain value, nothing quoted | whole | silent |
| `Abu Dhabi's Inclusive Initiative` — apostrophe in a double-quoted attribute | **whole** | silent — *and the 12-18 sweep truncated here* |
| `A &quot;quoted&quot; name` — escaped properly | whole, unescaped to `A "quoted" name` | silent |
| `A "quoted" name left bare` | **`'A '`** | **BITES** — the register's own defect, trailing space intact |

**One of four truncates and it is the one the bytes require.** *A bite aimed at the real published defect is
the only one that tells you where the limb's edge actually is.*

**Run against the seven captured documents it reproduces the defect on the four quote cases with the trailing
space preserved, returns the FULL string for the apostrophe case — confirming the artefact above — and shows
the two authored-short cases as what they are.** On every one of the seven, `twitter:title` is cut exactly as
`og:title` is.
