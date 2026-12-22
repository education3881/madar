# Cell 7 — hero still, share card, pair placed, and the flip bill measured and PAID

**Row:** Edition 10, row 8 · `2026-12-19-adek-two-editions-one-address`
**Cell:** 7 of 8 — the asset cell and the bill cell
**Run:** the SECOND content run of the 2026-12-22 Dubai day, opened 2026-12-22 01:52Z = 05:52 +04
**Verdict:** **7 of 8 REACHED.** The pair is in `web/src/content/` held, both assets exist and are
withheld from `dist`, all three flip bills are measured and PAID, and a flags-flipped build of the
whole tree is **exit 0 with zero red of forty**. The row owes nothing but its flag.

---

## 0. THE SLUG CHANGED, AND THAT IS THIS CELL'S LARGEST FINDING

**The slug this row carried through cells 1 to 6 reds one of the forty gating assertions, and it reds it
only at the flip.** It was `2026-12-19-adek-one-address-for-two-editions`. It is now
`2026-12-19-adek-two-editions-one-address`. Nothing else about the piece moved: the title is unchanged, the
dek is unchanged, both bodies are unchanged, and no URL has ever been served at either form.

**The mechanism, read in the gate's own source rather than inferred from the message.**
`agents/tools/qa_date_identity.py:244` builds the population its non-vacuity limb compares against:

```python
editions_pages = {r for r in pages_seen if r.endswith("editions/index.html")}
```

An article route in this publication is `articles/<slug>/index.html`. A slug ending in `...two-editions`
therefore produces `articles/2026-12-19-adek-one-address-for-two-editions/index.html`, **which ends with the
string `editions/index.html`**, so the gate counted two article pages as editions indexes and refused:

```
✗ non-vacuity: declared standing rows were found on ['ar/editions/index.html', 'editions/index.html']
  and the editions indexes are ['ar/articles/2026-12-19-adek-one-address-for-two-editions/index.html',
  'ar/editions/index.html', 'articles/2026-12-19-adek-one-address-for-two-editions/index.html',
  'editions/index.html'] — the two sets must be equal
```

**It is this operation's own recorded class, in a new place: a string search cannot tell a route from a
slug that ends in the same characters.** The 2026-12-21 Edition 09 opening earned the same lesson against
`qa_composition` limb 2, where a provenance comment's prose was counted as registry rows; there the repair
was to move the PROSE, and here the repair is to move the SLUG, for the same reason — the gate is one of
the forty and a content run may not edit it.

**THE GATE IS WRONG AND THE SLUG IS WHAT A CONTENT RUN CAN MOVE.** A path ending in `editions/index.html`
is not necessarily an editions index; the correct test is equality against the two known routes, or a
segment boundary. **That repair is handed forward as this run's forward question and is not made here.**

**AND THE CLASS IS WIDER THAN THIS ROW, WHICH IS WHY IT IS WORTH THE WORDS.** Measured at this cell over
the whole approved corpus against the served route directories (`_astro about ar articles browse covers
editions fonts map og stills valence wordmark`), **THREE ALREADY-SERVED SLUGS END IN A ROUTE DIRECTORY
NAME**:

| served slug | ends with | the route path it would have to collide with |
|---|---|---|
| `2026-12-12-sierra-leone-eight-counters-no-year` | `ar` | `ar/index.html` |
| `2026-12-04-malaysia-pisa-2025-twelve-points-a-year` | `ar` | `ar/index.html` |
| `2026-12-11-colombia-icfes-four-calendars-no-fonts` | `fonts` | `fonts/index.html` |

None of the three reds anything **today**, because `qa_date_identity:217` is the only suffix recogniser of
this shape in the forty — every other route test in `agents/tools/qa_*.py` is an equality
(`rel == "index.html"`) or a prefix (`startswith("ar" + os.sep)`), both of which a slug cannot reach. *The
exposure is one gate wide and it is three slugs deep: the next gate written with `endswith` on a route
suffix reds the build on a piece that shipped weeks earlier.*

**The candidate slug was checked against the same list before the rename rather than after:** no served
route directory is a suffix of `2026-12-19-adek-two-editions-one-address`, and the flipped build then
returned `qa_date_identity: PASS … 2 declared standing row(s) carry a date with no frontmatter behind it,
one on each of the 2 editions indexes` — the two the gate exists to find.

**What the rename touched.** Six tracked files renamed with `git mv` so the history follows (the brief,
both drafts, and the cells 3, 5 and 6 verdicts), four untracked artefacts renamed (the still, the share
card, both collection files), and the slug string replaced inside eight files — `arabicVersion`,
`englishVersion`, `hero.src` and each artefact's own self-reference. **The three dated run logs
(12-19, 12-20, 12-21) and the two recon files are left carrying the old slug, because they are records of
what the row was called on those days and are correct as history.** The ledger's own row 8 line is live
state and is repaired, with the old slug named as superseded.

---

## 1. THE DRAWING

`web/public/stills/2026-12-19-adek-two-editions-one-address.svg`, 1200 by 600, paper cream `#FAFAF7`, ink
`#0E1B2C`, one mark in kiln orange `#D94F2A`.

**Ten horizontal rules at a single scale of three pixels to the address**, every left-aligned rule
beginning at x = 100 and every right-aligned rule ending exactly where the rule it partitions ends. The
whole drawing is counts-as-lengths and nothing is labelled or numbered.

| y | what it is | x1 | x2 | length | addresses |
|---|---|---|---|---|---|
| 72 | every address the index declares | 100 | 1129 | 1029 | 343 |
| 138 | serve an `og:url` | 100 | 1036 | 936 | 312 |
| 147 | serve none | 1036 | 1129 | 93 | 31 |
| 213 | the distinct addresses the 312 name | 100 | 568 | 468 | 156 |
| 279 | declared values whose hyphens are served as spaces | 100 | 1000 | 900 | 300 |
| 288 | declared values that keep their hyphens | 1000 | 1036 | 36 | 12 |
| 354 | **canonical links — NOT DRAWN** | — | — | — | **0** |
| 363 | **`hreflang` attributes — NOT DRAWN** | — | — | — | **0** |
| 429 | of the 156, those answering a 247-byte filter page | 100 | 475 | 375 | 125 |
| 429 | **a three-pixel GAP** — the one address of undetermined byte length | 475 | 478 | 3 | 1 |
| 429 | **KILN ORANGE** — those answering with a document | 478 | 568 | 90 | 30 |
| 495 | documents serving at least one `<link>` element | 100 | 1120 | 1020 | 340 |
| 504 | documents serving none | 1120 | 1129 | 9 | 3 |

**THREE PARTITIONS CLOSE IN THE COORDINATES AND NOT MERELY IN THE PROSE:**

- 936 + 93 = 1029, so rows 2 and 3 span the top rule exactly;
- 900 + 36 = 936, so rows 5 and 6 span row 2 exactly;
- 375 + 3 + 90 = 468, so row 9's three parts span row 4 exactly, **and the orange ends at x = 568, which is
  where row 4 ends**;
- 1020 + 9 = 1029, so the foot pair spans the top rule once more.

And 468 is exactly half of 936, so **the fold the piece reports is a geometric relation the drawing holds**:
312 pages, 156 addresses, each declared twice.

**THE ABSENCE IS DRAWN AS ABSENCE.** The gap from a group's last rule to the next group's first rule is 66
and the pitch inside a group is 9; the distance from y = 288 to y = 429 is **141 = 66 + 9 + 66**, exactly
the span a group of two would have occupied. The two rules that belong there are the canonical links and
the language attributes, both zero across all 343 documents. *A count of zero is the one quantity this
house form can render without drawing anything, and this piece's title is an absence.*

**The orange is the only mark on the page that is not ink**, and it is the 30 declared addresses that
answer with a document — **every one of them an English document and not one of them Arabic**, which is the
piece's spine.

### 1a. TWO DEFECTS IN THIS CELL'S OWN ASSET PROSE, FOUND BY MEASURING RATHER THAN BY READING

The ledger's row-8 line asked cell 7 by name to derive the still's prose at the moment the asset is written
rather than copy it. It was derived, **and the first draft of the derivation was wrong twice**:

1. the `<desc>` and the `aria-label` said **ELEVEN** horizontal rules, counting the three-pixel gap as a
   rule. **Ten strokes are drawn.** The gap is not a rule; that is the whole point of it.
2. the `<desc>` said every left-aligned rule begins at **x = 160**, which is the sibling still's left
   margin and not this one's. **It is x = 100.**

Both were caught by a script that parsed the ten `<line>` elements out of the finished file and printed
each one's length divided by three, not by re-reading the sentence. *A `desc` written from the data the
drawing was built from reads exactly like a `desc` written from the drawing; only the file can tell you
which one you have.* Two further softenings followed from the same reading: *the only colour on the page*
became *the only mark on the page that is not ink* (the paper and the ink are colours too), and *the group
pitch is 66* became *the gap from a group's last rule to the next group's first rule is 66*, because the
first is ambiguous between 66 and 75 and only one of the two is in the file.

**This is the seventh asset-prose defect this operation has recorded since 2026-12-02 and the first caught
before the file was committed rather than after the flag moved.**

---

## 2. THE SHARE CARD, PROBED RATHER THAN ASSUMED

`web/public/og/2026-12-19-adek-two-editions-one-address.png`, written by
`web/scripts/make-og-card.mjs`, **1200 × 600, three channels, 617 bytes.** The sibling ADEK card is 997
bytes, so the size is in family for a two-colour line drawing; the ~11 KB in the script's own header is a
corpus average over richer stills.

**The raster was read back at the drawing's own coordinates** rather than trusted because `sharp` exited 0:

| probe | x, y | pixel |
|---|---|---|
| top rule, mid-span | 600, 72 | `14,27,44` — ink |
| top rule, beyond its end | 1160, 72 | `250,250,247` — paper |
| the void where a canonical rule would be | 600, 354 | `250,250,247` — paper |
| the orange segment | 520, 429 | `217,79,42` — kiln orange |
| the ink segment on the same row | 300, 429 | `14,27,44` — ink |
| the three-address rule at the foot | 1124, 504 | `14,27,44` — ink |
| margin | 50, 300 | `250,250,247` — paper |

Seven probes, seven agreements with the SVG's declared palette and geometry. **The card is the drawing and
not a picture of something else.**

---

## 3. THE PAIR IS PLACED, HELD, AND INVISIBLE

Both files are in the collection with `approved: false`, the hand-off sections stripped, `hero.src`,
`hero.alt` and `hero.caption` written in each edition's own language. `qa_pair_frontmatter`: **CLEAN — 96
pairs, 83 approved, 13 held**, up from 12 held.

A full build of the held tree is **exit 0, zero red of forty, sitemap 254** — byte-equal to the live
origin's count — and the pair contributes **zero** sitemap entries, **zero** page directories, **zero**
stills in `dist` and **zero** share cards in `dist`. The four standing assertions on held pieces hold.

### 3a. A SCHEMA DEFECT CELLS 2 TO 6 COULD NOT SEE

The first attempt to place the pair **failed the content sync**, before any gate ran:

```
[InvalidContentEntryDataError] articles → 2026-12-19-adek-one-address-for-two-editions
  countries: Array must contain at least 2 element(s)
```

Both drafts carried `countries: [United Arab Emirates]`, a one-element list, against
`web/src/content.config.ts:25`'s `z.array(z.string().min(1)).min(2).optional()`. **The field is for a
multi-country piece** — its own doc comment says so, and it exists because *a piece whose honest
deliverable is "four rulers, four crowns" is not a Mauritius piece*. This piece measures one country.

**The field is REMOVED from both editions and from both drafts**, not padded. `country: United Arab
Emirates` stands alone, which is what the schema asks of a single-country piece and what the sibling ADEK
row already does. *No cell before cell 7 builds, so a frontmatter field that the schema refuses is
invisible to cells 1 through 6 by construction — the same structural blindness this edition keeps meeting
from the other side with the citation gates.*

---

## 4. THE THREE FLIP BILLS — MEASURED, PAID, AND PROVED BEFORE THE FLAG

The verifier's cell-6 verdict recorded that this row's bills were unmeasurable until cell 7 placed the pair.
They were measured on a flags-flipped working tree at this cell and paid in the same cell.

| bill | as measured on the flipped tree | paid | re-read |
|---|---|---|---|
| `qa_claim_registers --check` | **FAIL — 6 cited registers have no row** | `--emit`, 40 asked, 1 throttled, 639 rows on file | **CLEAN — every one of 544 cited registers has a dated observation** |
| `qa_citation_identity --check` | **FAIL — 3 registers supply a quoted identity token and have no row** | `--emit --budget=12 --spacing=2` | **CLEAN — every one of 410 quotation-bearing registers has a dated reading on file** |
| `qa_annotation_figures` | **FAIL — 2 annotation quantities**, both the token `193,378`, one per edition | **ONE hand-written provenance row** | **OK — every annotation quantity is in its own body or carries a provenance** |

**The annotation bill is one token and the payment is worth more than the row, because paying it
re-verified the piece's whole population.** `193,378` is the byte length of
`https://www.adek.gov.ae/sitemap.xml` itself — the one quantity in this annotation that no register prints,
being a measurement OF the register rather than a figure read off it, which is why it is in no body. It was
**re-fetched at this cell on 2026-12-22**, three days after the piece's own reading, with a browser-shaped
user agent and no archive: **http 200 and 193,378 bytes again, byte for byte, carrying 347 `<loc>` entries
resolving to 343 distinct addresses** — the same 347 and the same 343 both bodies state. *A provenance row
was owed and a reproduction of the piece's population is what the owing bought.*

**Then the maximal flip was built.** Both flags plus **both** permissible reciprocal rails written in both
editions:

| rail target | rails before | after | room under the cap of six |
|---|---|---|---|
| `2026-12-11-colombia-icfes-four-calendars-no-fonts` | 4 | 5 | 1 left |
| `2026-07-07-nz-ncea-corequisite` | 3 | 4 | 2 left |

Two rails is **twice** the inbound limb's minimum of one, nothing was declined, and neither target was at
the cap, so no held row's slot was spent. Result: **exit 0, ZERO FAIL and ZERO REFUSED of forty, sitemap
254 → 256**, which is **exactly the +2 the cell-6 verdict predicted from `taxonomy.ts`'s own facet bars
before any sitemap was read** — `country: United Arab Emirates` and `region: MENA` long past their bars,
neither theme near one, net facet change zero.

**The revert was then proved rather than assumed:** flags back to `false`, the four rail-target files
restored with `git checkout --`, rebuild **exit 0, zero red of forty, sitemap back to 254, and zero
occurrences of the slug in `dist/sitemap-0.xml` or `dist/stills/`.** No residue.

---

## 5. WHAT CELL 8 IS OWED, AND WHEN

**This row ships no earlier than 2026-12-28**, the first day of Edition 10's window. It is not a candidate
for any remaining Edition 09 day and was never offered as one.

Cell 8 inherits a flip that has been built green end to end. What it must still do on the day:

1. **re-count both rail targets from disk**, because a rail cap is a property of the board on the day and
   not of a piece, and Colombia stood at 4 of 6 with one slot left after this pre-flight;
2. **write both rails in the flip commit**, not before it — the inbound limb cannot be pre-paid;
3. **not touch `web/src/lib/editions.ts`** unless this is the FIRST piece of Edition 10, in which case the
   registry row's floor of two binds and two pieces ship in one commit;
4. re-read the three bills, since every one of them is a count over the whole approved corpus and this
   pre-flight's absolutes will have moved by the 28th. **The DELTAS are what this cell measured**: +2
   sitemap URLs, +1 provenance row, 6 claim-register rows and 3 citation-identity rows, all four already on
   disk.

---

## 6. THE FORWARD QUESTION THIS CELL HANDS UP

**`qa_date_identity.py:244` recognises an editions index by a path SUFFIX, and an article slug can satisfy
that suffix.** The repair is an equality against the two known routes or a segment-boundary test; the
instrument is one of the forty and a content run may not edit it. Three already-served slugs end in a
served route directory name and none of them reds anything today, which makes this a latent class rather
than a live defect — but the piece that found it was three days from publication and the gate would have
red on publication day.
