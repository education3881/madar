# `served characters` is not a unit — how to measure a register's text, and what the control is

**Filed 2026-12-17 by the daily run, out of Edition 10 row 2's cell 5.** A method note, not a numbered
ruling: nothing in a piece's verdict earned one, and the thing this fixes is a measurement procedure.

---

## The occasion

One register, six documents, one hour, **three different answers** to how much text each serves:

| document | `<title>` counted as served text | `<title>` excluded | what the two bodies print |
|---|---:|---:|---:|
| `/ar-AE/…/NurseriesTest/Nurseries-About` | 1,636 | 1,516 | 1,650 |
| `…/Private-Nurseries` | 1,657 | 1,530 | 1,671 |
| `…/Public-Nurseries` | 1,657 | 1,530 | 1,671 |
| `…/Early-Education-Policies` | 1,930 | 1,800 | 1,946 |
| `…/Open-a-Nursery` | 2,050 | 1,929 | 2,066 |
| `/ar-AE/Education-System/Nurseries` | 4,542 | 4,425 | 4,564 |

**And the byte counts reproduced exactly** — 129,138 · 129,228 · 129,222 · 130,588 · 130,641 · 136,505,
the cell-3 figures to the digit, read a day apart. *So the fetch is not in question. The unit is.*

**The phrase *served characters* appears nowhere in `agents/tools/`, nowhere in the RUNBOOK and nowhere in
this guidebook**, and dozens of served pieces print a figure in it. It has been a house unit for months
with no definition behind it.

## What it costs, demonstrated rather than argued

The two documents `Private-Nurseries` and `Public-Nurseries` differ by one word. Both editions of the piece
said they differ **in served text at three places and six character positions**, naming the `h1`, the last
breadcrumb item, and *the navigation title beside it* — and then said, in the next sentence, that the two
`<title>` elements differ the same way **outside** the served text.

One stripper, run twice, differing in exactly one name:

- `<title>` counted as served text → **three places, six positions**
- `<title>` excluded → **two places, four positions**

**So the third place was the `<title>`, and one paragraph counted it twice.** Read in the raw markup the
difference stands in **six** places and **two** of them are served: `<h1 class="field-title">` and the
anchor text of `<li class="breadcrumb-item last">`. The four a reader never sees are the `<title>`, the
`og:title`, the `twitter:title`, and the `title` attribute on that same breadcrumb anchor.

*An instrument that calls a document's head part of its body will report a difference a reader cannot see,
and will report it in the vocabulary of what a reader sees.*

## The method, in the order the steps must run

1. **Fetch and record the BYTE count first.** `curl -sS -o f.html -w '%{http_code} %{size_download}'`. The
   byte count is instrument-free. **It is the control for everything below**: a register that still serves
   the same bytes has not changed, so any disagreement in a derived figure is a disagreement between
   instruments.
2. **Read bytes in BINARY when you quote a byte count.** The 2026-12-16 Edition 10 brief records every byte
   figure in an earlier cell being an **under-count by that file's CR count** — read in Python text mode,
   which folds CRLF, on eleven files at once, each short by 1,090 to 1,155 carriage returns. *The register
   served byte-identical documents hours apart and the apparent change was this desk's newline handling.*
3. **Strip to served text with the exclusions stated.** Exclude `script`, `style`, `noscript` — and
   **exclude `head` and `title`.** A `<title>` is not served text: it is painted in a tab, not in the
   document. Collapse whitespace. **Entity-decode** (`convert_charrefs=True`), because `&#39;` is one
   character to a reader and six to a matcher.
4. **Never compare a served-character figure against one produced by another instrument.** Three readings
   above, one register. Only the **relative** claim survives a change of instrument — *these two documents
   differ at N places* — and only when both readings come from the same stripper with one name changed.
5. **Name the method in the annotation beside every served-character figure you print**, or do not print
   the figure. A number in an undefined unit is a measurement of its author.

## The reference stripper this note is written against

```python
from html.parser import HTMLParser
class S(HTMLParser):
    """Served text ONLY: no script/style/noscript, and NO <title> or <head>."""
    def __init__(self):
        super().__init__(convert_charrefs=True); self.out=[]; self.skip=0
    def handle_starttag(self, t, a):
        if t in ('script','style','noscript','title','head'): self.skip += 1
    def handle_endtag(self, t):
        if t in ('script','style','noscript','title','head') and self.skip: self.skip -= 1
    def handle_data(self, d):
        if not self.skip: self.out.append(d)

def served(html_text):
    p = S(); p.feed(html_text)
    return ' '.join(''.join(p.out).split())
```

**This is a reference, not a standard.** Nothing in the corpus was measured with it, and the forward
question of 2026-12-17 is precisely whether any two published figures in this unit agree about the unit at
all. **Do not "correct" a single published served-character figure on the strength of this file** — the
2026-12-04 timezone amendment's warning is exact: *a broken verification rule does not merely fail to catch
errors; it manufactures them against the artefacts that were right.*

## The one-line rule

**A byte count is instrument-free and a character count is not — fetch the bytes, state the stripper, and
compare only within one instrument.** `<title>` is in the document and not on the page.

## Why no gate

Forty assertions put one byte beside another. A figure whose unit is undefined is invisible to every one of
them by construction, and a gate asserting *this corpus's served-character figures are reproducible* would
red every build until the whole corpus were re-measured against a method nobody has agreed. That is #93's
reasoning, and it is also why the forward question asks for a **count of agreement** before anything is
asserted.
