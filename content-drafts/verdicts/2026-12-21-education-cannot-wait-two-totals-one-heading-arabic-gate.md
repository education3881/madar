# Arabic Editor's gate — 2026-12-21-education-cannot-wait-two-totals-one-heading

**Cell 5 of 8. Edition 09, row 9. Gate run 2026-12-21 (Asia/Dubai), the same run that composed cell 4.**

**VERDICT: APPROVED WITH TWO REPAIRS APPLIED IN-RUN.**

Both repairs are the same class, and the class has a name in this operation's record: **a quotation
mark around text no register wrote** (the GCC gate, 2026-12-02, which caught this desk's own Arabic
rendering of an English table label inside quotation marks). This gate ran the English cell's own
failing instrument on the fresh Arabic, found the class once, and then found a SECOND instance in the
body that the instrument cannot see at all — and the second one turned out to be **legitimate, and was
proved legitimate rather than argued legitimate.**

---

## 1. The span check — the instrument that failed the English, run on the Arabic

Both of `qa_citation_identity`'s relevant patterns (`straight-single` and `guillemet`) extracted from
all nine Arabic `sources[]` annotations, each span searched in its own URL's freshly fetched served
text, normalised on whitespace only.

**First run: `19 of 20 quoted spans present in the register attributed; 1 absent.`**

The absence:

```
ABSENT guillemet [the-ecw-team] 'مَيْسَا جَلْبوط'
```

**This is the GCC class exactly.** The team page serves the director's name in Latin letters; the
guillemets asserted that the page serves it in Arabic, and it does not. The annotation's own prose
already said the rendering was this desk's — *والاسمُ مَرْويٌّ في العربيّة … بالعُرف* — which is
**the aggravating fact and not the mitigating one**: a note that explains in words that a span is a
rendering, while the punctuation around that span claims it is a quotation, is a sentence disagreeing
with its own marks. A reader who trusts the marks is told the register writes an Arabic name it does
not write; a reader who trusts the prose is told the opposite. **The marks are the stronger signal,
because they are the thing this publication asserts with an instrument.**

**Repair applied:** the guillemets are dropped, the rendering is attributed to this desk in so many
words, and the annotation now states the rule it is obeying — *بلا علامةِ اقتباسٍ لأنّ السجلَّ لم
يكتبه هكذا* — with a closing sentence naming what the surviving marks in that annotation do mean:
*وما بين علامتَي الاقتباس في هذا الهامش هو ما يخدمه السجلُّ بحروفه، لا ما يرويه هذا المكتب.*

**Second run: `19 of 19 present; 0 absent.`** The span count falls by one because the span stopped
being a quotation, not because a quotation was deleted.

## 2. The second instance — the one the instrument cannot reach, and the one that survives

The span check reads `sources[]` and nothing else. The Arabic **body** carries exactly one guillemet
span, and it is the fund's own name:

> صندوق «التعليم لا يمكن أن ينتظر» (Education Cannot Wait, ECW)

That is the same question in the same shape — guillemets around an Arabic rendering of an English
name — and this gate would have had to drop them on the same reasoning, **except that this register
publishes in Arabic and the question is therefore answerable.** It was asked rather than assumed: all
62 Arabic pages the register declares in its own `sitemap.xml` were enumerated, the first fourteen
fetched, and the exact span searched in their served text.

| asked | carrying the span | occurrences |
|---|---|---|
| 14 of 62 | **3** | 2, 5 and 6 |

- `/ar/news-stories/press-releases/tsryh-mshtrk-hwl-wd-almdrsyn-alwkhym-fy-alymn` — **2**
- `/ar/news-stories/press-releases/sndwq-altlym-la-ymkn-yntzr-yln-n-mnht-thfyzyt-bqymt-512-mlywn-dwlar` — **5**
- `/ar/news-stories/press-releases/ydw-sndwq-altlym-la-ymkn-yntzr-walshbkt-almshtrkt-lwkalat-altlym-fy` — **6**

**So the body's guillemets are around the register's own Arabic bytes and they stay.** The rendering
is not this desk's; it is the fund's, read in served text on three of its own pages, thirteen
occurrences between them.

**The two instances are the whole lesson of this cell: the same punctuation around the same kind of
object is a defect in one place and a citation in the other, and nothing but a fetch separates them.**
A name the register writes in Arabic may be quoted in Arabic; a name it writes only in Latin may not
be. *The question is never whether a rendering is good — both of these are — it is whether the marks
are telling the truth about who wrote it.*

**No tenth source entry was added for the three Arabic pages.** The evidence lives here, because the
two editions' `sources[]` lists are compared by `qa_pair_frontmatter` and a citation added to one
edition at cell 5 buys a red gate at cell 8 for a claim the body does not make. *The body says the
fund is called this; the register's own Arabic is why that is sayable, and a verdict is the right
place for a reason.*

## 3. Register discipline

Nine annotations, nine URLs, all nine fetched at this cell. Every Latin span in the Arabic annotations
carries the register's own characters — the em dash, the curly apostrophe, the acute, the ampersand in
`Impact & Results` — which is the English cell's **Uruguay class** (2026-11-30: an annotation folding
diacritics out of quotations the body carries) checked in the edition where it has never yet been
found. **Zero folded characters.**

Body prose carries **zero** straight double quotes, **zero** curly double quotes and **zero**
straight-single pairs, so the only quotation convention in the Arabic body is the guillemet, and
there is one of them.

## 4. The two axes

**Figures.** Parity counted at cell 4 and re-counted here: **zero in each direction over 35 shared
figures.** The Arabic body carries 51 runs of Latin digits, which is this corpus's convention
(`166,378 بايتًا`) and not a lapse — three figures first composed as Arabic words were restored to
digits at cell 4 precisely so this axis could be counted at all.

**Assertions.** Both editions carry **six** sections. *(The cell-4 hand-off said seven and six; it
counted the English file's `## HAND-OFF` as a section. Corrected here by counting the published
headings only — and it is the same defect as the English cell's own three wrong counts, a count taken
before the last edit or against the wrong population.)* The Arabic asserts nothing the English does
not: the 46 addresses, the 43 labelled figures, the 16,066,331 sum, the two totals under one heading,
the 33 and its unnamed list, and the bounded absence. The two registers of absence — what was counted
and what was not — close both bodies.

## 5. What this cell did not do

It did not re-verify the 46 country pages or the sum; that is cell 6's work and must be a different
run (2026-09-06). It did not touch the English body. It added no source. It left the Switzerland row
in `COUNTRY_AR`, paid at cell 4, where it is.

**Cell 5 closed. Row 9 stands at 5 of 8, owing cell 6 (a different run), cell 7 and its flag.**
