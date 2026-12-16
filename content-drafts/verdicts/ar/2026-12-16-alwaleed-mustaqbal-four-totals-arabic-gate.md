# Arabic Editor's gate — `2026-12-15-alwaleed-mustaqbal-four-totals`

**Cell 5. Edition 09, row 7. 2026-12-16 (Asia/Dubai), by the DAILY RUN — a desk that is not cell 4's**,
cells 3 and 4 having both been closed by the 12-16 afternoon content run (permitted: 2026-09-06 binds the
verifier, not the composer).

**VERDICT: APPROVED — FOUR CORRECTIONS APPLIED IN-RUN, ACROSS BOTH EDITIONS, AND ONE NEW REGISTER ADDED
TO BOTH ANNOTATIONS.**

**THE GATE'S ONE LARGE FINDING: THE REGISTER PUBLISHES AN ARABIC EDITION OF THE THIRD-PHASE NEWS ITEM,
IT PRINTS THAT PAGE'S ADDRESS INSIDE THE ENGLISH ONE, NO CELL HAD READ IT, AND IT SETTLES EVERY NAME
QUESTION THIS ROW HAD.**

---

## CORRECTION 1 — THE TWO NAMED HUMANS WERE THIS DESK'S RENDERINGS AND THEY DID NOT HAVE TO BE

Cell 4's Arabic named two people: `ريم ملّاوي، المديرةُ التنفيذيّةُ للمبادرات العالميّة` and
`الدكتور عمرو عبد الله، المديرُ الإقليميُّ للبرامج`. **Both titles were rendered from the English page**,
and the Arabic project page this row cites carries the string `عمرو` **zero** times, so nothing in the
seven cited registers evidenced either rendering. The English register prints **no pronoun and no gendered
title** for either person — *"Reem Mallawi, Executive Manager … stated:"*, *"Dr. Amr Abdalla, Regional
Program Director … added:"* — so under the 2026-10-04 binding the Arabic edition was making **two
determinations of its own about two real people**, and the hand-off carried no
`named humans — gender read from register: N of M` line at all.

**Then the register turned out to have answered the question already.** The English item's data payload
carries a `translatedSlug` field holding the slug of its own Arabic twin. That page answers **http 200 at
40,912 bytes** and prints:

> صرّحت **الأستاذة ريم ملّاوي**، المديرة التنفيذية للمبادرات العالمية في مؤسسة الوليد للإنسانية

> و افاد **الدكتور عمرو عبد الله**، مدير البرامج في منطقة الخلي بمؤسسة التعليم من اجل التوظيف

**So the gender is read off a morpheme this register prints** — `صرّحت` feminine against `افاد` masculine,
with `الأستاذة` and `المديرة` beside the first — **and not off how either name sounds**, which is the exact
defect the 2026-10-04 count found twice. The determination count for this piece is now **0 of 2**.

Three things were wrong in the Arabic and all three are now the register's own words:

1. **The honorific was missing.** The register writes `الأستاذة ريم ملّاوي`; the draft wrote the bare name.
2. **The second title was the English one.** The register's Arabic says `مدير البرامج في منطقة الخلي` —
   programme director for the Gulf region — where the English says *Regional Program Director*. Carried
   now **as the register spells it**, including that spelling, with the divergence stated in the sentence
   (#19) and both renderings attributed to the page that prints each (#101 clauses 3 and 4).
3. **The partner body's Arabic name was never quoted.** It is now, and the register names it twice in one
   sentence and not the same way: `مؤسسة التعليم من اجل التوظيف` in the attribution and
   `مؤسسة التدريب من أجل التوظيف` inside the quotation — *education* in the one and *training* in the
   other, with `من اجل` hamza-less in the first. **Recorded in both annotations and built on in neither.**
   *It is the piece's own subject wearing a name instead of a number, and a gate does not widen a brief.*

---

## CORRECTION 2 — A FOURTH DOCUMENT THE INDEX DOES NOT REACH, AND THE REGISTER NAMES IT ITSELF

The Arabic twin's own slug occurs **zero times in all five sitemaps**, searched percent-encoded **and
raw** — the search had to be run both ways, because **this register's sitemaps carry raw Arabic characters
inside `<loc>` rather than percent-encoding them**, which a percent-encoded-only search would have reported
as absence.

Both bodies now carry it: *the register publishes a second edition of this item, prints the address of it
inside the first, and indexes neither.* **It strengthens the piece's central claim and contradicts
nothing** — the dek's *three* is the three documents that state the programme's size, and this is a fourth
document, not a fourth statement.

---

## CORRECTION 3 — A COLUMN HEADER THAT IS FALSE OF ONE OF ITS OWN EIGHT ROWS

The sitemap table in both editions headed a column **paths beginning `/en/`** and gave `sitemap.xml` as
**8**. Counted by that literal prefix it is **7**: the eighth URL is
`https://alwaleedphilanthropies.org/en`, the bare English root with no trailing slash. **The 8 is right and
the header was wrong**, so the header now reads *English edition* and both bodies state the one-character
reason in place. *Cell 4's record reads measured by path PREFIX rather than by substring, which is the right
method and does not return eight; the number came from a wider reading than the header declared.*

---

## CORRECTION 4 — A BYTE LENGTH IS A PROPERTY OF THE REQUEST, AND NOW THE ANNOTATION SAYS SO

The verifying desk's first sweep read four of this host's HTML pages **367 bytes longer than every figure
in the annotation**, on all four, exactly 367 each, while the five sitemaps and `robots.txt` reproduced to
the byte. A constant offset across four documents of 36 KB to 90 KB is not drift, so it was run down rather
than noted:

| request | `/en/projects/In-collaboration-…` |
|---|---|
| `Accept: */*` sent | **89,099 bytes** — the annotation's figure, reproduced |
| no `Accept` header | **89,466 bytes**, +367 |
| no `User-Agent` | **http 403** |

**The header, not the document.** And a second property fell out of the same test: **three consecutive
reads at 89,099 bytes returned three different `sha256` digests**, so this host varies content inside a
constant length. Both annotations now name the client convention under which every byte figure for this
host was taken, and say that *byte-identical* here is a claim about the **length**.

*This is the Fe y Alegría row's unit lesson at a second register inside one run, and it is worse in kind:
there the two readings were two rulers applied to one response, here they are two responses. A length cited
as read is a reading of one request.* **Handed to the standing queue rather than fixed by this cell** — it
touches every byte length this publication has ever cited.

---

## VERIFIED AND UNCHANGED

**Every byte length in both annotations reproduced exactly** under the named convention, eight documents
fetched at this desk on 2026-12-16:

`/en/projects/In-collaboration-…` **89,099** · the Arabic project page **115,557** · third-phase news
**35,909** · second-phase news **39,838** · `robots.txt` **331** · `/en/projects` **1,377,790** · Ejada
**45,115** · the Arabic news twin **40,912** (new).

| claim | re-derived here | verdict |
|---|---|---|
| five sitemaps hold 8, 34, 50, 50, 50 URLs | 8, 34, 50, 50, 50 | ✅ |
| each but the first is two editions of one list | campaigns 17 + 17; the three fifties 25 + 25 each | ✅ |
| `sitemap.xml` has no Arabic path | 0 under `/ar/` | ✅ |
| the cap is on items at 25, campaigns the control at 17 | reproduced | ✅ |
| none of the three cited pages is in any sitemap | 0 hits, case-insensitive, percent-encoded **and** decoded | ✅ |
| `robots.txt` is 331 bytes and names five sitemaps, all first-party | 331 bytes, five, all on the apex | ✅ |
| quoted Arabic spans are literal in the register's raw bytes | **25 of 26 distinct spans literal in raw; 0 absent** | ✅ |
| the 26th is the title, rendered-only | `&quot;EFE&quot;` occurs **2** in raw, `"EFE"` **0** | ✅ |
| the double space inside `من الطلاب  في البرامج` is the register's | present, twice, un-normalised | ✅ |
| figure parity EN↔AR | **zero differences in both directions** | ✅ |

**The span count is restated and the restatement is the point.** Cell 4 reported *17 of 18*. No population
returns 18: the Arabic body carries **23 guillemet occurrences over 21 distinct spans**, the annotations
**20 distinct**, the union **26 distinct**. The verified statement is **25 of 26 literal in the raw markup,
the 26th rendered-only and declared in its own entry** — the same conclusion the cell reached, over a
population that can be re-counted. *A count whose population is unnamed agrees with nobody's re-reading,
including a later reading by the desk that took it.*

---

## SCHEMA, FLAGS, RAILS

```
EN  title 64/100 · dek 186/200        re-measured after every repair, code points
AR  title 51/100 · dek 189/200        re-measured after every repair, code points
approved: false in BOTH editions · edition: 9 · country: Saudi Arabia · countries: [Saudi Arabia, Yemen]
sources[]: 7 → 8 in BOTH editions, the eighth the Arabic news twin; all 8 URLs identical across the pair
YAML re-parsed with yaml.safe_load in both editions after every edit (item 194's class)
guillemets in AR sources[]: 20 open / 20 close, balanced · HTML tags in AR sources[]: 0
AR/EN body ratio 0.809 (2,000 to 2,473 whitespace-separated tokens incl. inline markup — ruler named,
  because correction 4 is about exactly this), against the corpus median of 0.809 over 85 approved pairs
tashkeel 50.5 per 100 words, below the corpus p75 of 54.3
named humans: 2 · gender read from the register's own morpheme: 2 of 2 · determinations of this desk's: 0
```

**Rails re-priced from disk at this cell, both editions, identical in each:**
`yemen-teacher-pay-continuity` room **3** · `gaza-education-continuity` **3** ·
`turkiye-earthquake-school-recovery` **3** · `rohingya-myanmar-curriculum` **3**. All four
`approved: true` in both editions. **Re-count at cell 8** — `gaza-education-continuity` is a target
CLAUDE.md records as the single slot a held Palestine row has needed before.

---

## WHAT CELL 6 OWES, WITH THE ROW'S FOUR STANDING ITEMS UNCHANGED

The Verifier must be a run that is **none of cells 2's, 3's or 4's** — and cell 3 and cell 4 were one run,
so **three desks are spent and this gate is the fourth**. The four items cell 3 wrote down stand:

1. The *two-year* span the register applies both to Phase III and to the 2023–2025 project — **take it or
   decline it in writing**.
2. **Re-derive 61 / 25 / 36 from `href` attributes, not path occurrences** — cell 3's loose extraction
   returned 62 and 37.
3. **Read the Arabic Mustaqbal page as prose**, not as a payload. *This gate has now read the Arabic NEWS
   twin as prose and that is a different document; item 3 is not discharged.*
4. Nothing may say why a page is absent from a sitemap, name any of the six as the programme's size, or add
   any two of them.

**And two more from this cell:** the partner body's two Arabic names in one register sentence are recorded
and unused — cell 6 takes them or declines them; and the `Accept`-header finding is a standing-queue item,
not a sentence in this piece.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-21**, the edition's window.

---

## THE ONE THING THIS GATE WOULD CARRY FORWARD

**Before rendering a name, ask whether the register has an edition in the name's own script — and look for
it in the register's payload, not in its navigation.** Seven registers were cited on this row and all seven
were read; the eighth existed the whole time, its address printed inside the first, reachable by no link,
no menu and no sitemap on the host. **It answered every name question the Arabic edition had been about to
answer for itself.** *The 2026-10-04 binding tells the composer to read gender off the register's own
pronoun and to write the determination down where no register carries it. It does not say how hard to look
for the register first, and on this host the looking was one field in a JSON blob.*
