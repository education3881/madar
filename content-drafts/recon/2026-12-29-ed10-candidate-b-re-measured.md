# Edition 10 — candidate B re-measured, and the spine moves to the figures

**Desk:** second content run, 2026-12-29 (Asia/Dubai). **Register:** Statistics Centre – Abu Dhabi,
`scad.gov.ae`. **Why this file exists:** `content-drafts/recon/2026-12-24-ed10-candidate-b-reanchored.md`
ends *may not be commissioned as written, and whoever re-reads it re-measures first.* This run re-measured
first. **Everything below was read at this desk on 2026-12-29, twice, minutes apart, and the register was
also rendered in a real browser.**

---

## 1. Reachability, and the variation named rather than asserted away

Eight documents, each fetched **twice**, all **200**, **zero redirects** on every fetch:

| Path | http | bytes read 1 | bytes read 2 |
|---|---|---|---|
| `/education` | 200 | 425,654 | 425,654 |
| `/statistical-publications` | 200 | 223,811 | 223,811 |
| `/download-publications` | 200 | 398,195 | 398,195 |
| `/publications-and-methodologies` | 200 | 243,648 | 243,656 |
| `/ar/education` | 200 | 431,375 | 431,383 |
| `/ar/statistical-publications` | 200 | 227,057 | 227,057 |
| `/ar/download-publications` | 200 | 406,542 | 406,542 |
| `/ar/publications-and-methodologies` | 200 | 247,900 | 247,900 |

**No document is byte-identical across the two reads, and every differing run is platform scaffolding**,
enumerated here because the 2026-12-29 daily run's own rule is that a byte-equality claim over a live
register must name the fields allowed to move, and the enumeration is per register. On this register the
moving fields are **six**: `Liferay.authToken`, a `fragment-<uuid>` div id, a four-letter portlet id that
occurs twice (in the div and in the `render(...)` call that names it), an
`__UNNAMED_COMPONENT__<uuid>`, a four-letter button id inside the UAE Pass login form, and a
cache-busting `t=<epoch-ms>` on the theme's own CSS and combo URLs — which moved from `1773418763942` to
`1773419044753` between the two reads. One `<script data-senna-track="temporary">` tag also changes
position in the head on two of the eight. **Nothing in any differing run is content**, and the two
documents whose length moved by eight bytes moved by that tag's reordering alone.

*A bare `cmp` reports 155,591 differing byte positions on `/publications-and-methodologies` and 308,898 on
`/ar/education`; both numbers are an eight-byte insertion shifting the remainder of the file. **A byte
comparison of two reads of a live register reports an offset as a disagreement**, which is the shape of
every false alarm this operation has had from a splitter — and here it would have reported the register as
having rewritten three quarters of itself in four minutes.*

## 2. What the 12-24 reading recorded, and what is true today — the figures MOVED

The 12-24 file recorded the page's summary as five figures, the first of them
**`Students in School Education – Annually in Abu Dhabi: 466111 People (2026)`**, and recorded `466111` as
occurring **twice in each edition**.

**Today `466111` occurs ZERO times in either edition, on both reads, and so does the English label
`Students in School Education`.** The five figures the page summarises today are:

| Indicator, as the register names it | Figure | Period as printed |
|---|---|---|
| Pupil-Gender Ratio in School Education by Region – Annually in Abu Dhabi | **95.48** Female pupil per 100 male pupils | `(2026)` |
| Private Schools by Region – Annually in Abu Dhabi | **221** Number | `(2026)` |
| Classrooms by District – Annually in Abu Dhabi | **332** Number | `(Jan 2026)` |
| Secondary School Graduates by Gender – Annually in Abu Dhabi | **24291** People | `(Jan 2026)` |
| Graduates in Applied Technology Schools by Gender – Annually in Abu Dhabi | **1288** People | `(Jan 2026)` |

So **three of the 12-24 five survive unchanged** (332, 24291, 1288), **one left** (466111) and
**one — `Schools by District: 7` — moved out of the summary and is still on the page**, as card 9 of 10.
Two figures the 12-24 summary did not carry are in today's summary (95.48 and 221).
**This desk does not say why, and does not say when between 24 and 29 December it happened.**

*A near-trap avoided and recorded because it would have reached a body: the Arabic string
«الطلاب في التعليم المدرسي» occurs **six** times on `/ar/education` today, which reads like the student
indicator surviving in Arabic. It is a substring of the ratio indicator's own name,
«نسبة النوع بين الطلاب في التعليم المدرسي حسب المنطقة». **There is no student-count indicator in either
edition.** A label matched as a substring of a longer label is #163's family: the instrument found the
characters and not the indicator.*

## 3. THE SPINE — ten indicators are served inside one section, and the page both hides it and deletes it

Measured on all four documents (`/education` and `/ar/education`, both reads):

- The served bytes carry **`<section id="scad-ksi-ssr" class="scad-ksi-ssr" data-ksi-ssr="1" dir="ltr"
  aria-label="Key Statistics Indicators - Abu Dhabi">`**, **8,238 characters** of the English document's
  423,820 and **7,984** of the Arabic's.
- Inside it: the heading, a one-line intro, a prose summary sentence naming **five** indicators, and
  **ten** `class="card"` blocks — each with its figure, its unit, its reference period and its source line.
  **`class="card"` occurs 10 times inside the section and ZERO times outside it**, in all four documents.
- The page's own inline stylesheet carries, verbatim, **`.scad-ksi-ssr {display:none;}`**.
- The visible label **`Showing 10 Indicators`** sits **outside** the section, twice, in both editions —
  **in English on the Arabic page as well.**

**Rendered in a real browser (headless Chrome, 20 s virtual-time budget, both editions, live URLs), the
section is NOT IN THE DOCUMENT AT ALL.** `<section id="scad-ksi-ssr">` is absent from the post-script DOM
of both editions, while `.scad-ksi-ssr {display:none;}` is still in it. In its place a script paints the
**same ten indicators in the same order** — and **rounds two of them**:

| | served bytes (the removed section) | painted by the script |
|---|---|---|
| Secondary School Graduates by Gender | **24291** People | **`24.3K`** / **«24.3 ألف»** |
| Graduates in Applied Technology Schools by Gender | **1288** People | **`1.3K`** / **«1.3 ألف»** |
| the other eight | 95.48 · 221 · 332 · 718 · 474 · 718 · 7 · 718 | identical |

**So the exact figures 24,291 and 1,288 are served only inside the part of the page that is hidden by its
own stylesheet and then removed by its own script.**

## 4. What the ten are, and the thing that is not among them

The ten cards, in the order the section serves them:

| # | Indicator | Figure | Unit | Reference period |
|---|---|---|---|---|
| 1 | Pupil-Gender Ratio in School Education by Region – Annually | **95.48** | Female pupil per 100 male pupils | 2026 |
| 2 | Private Schools by Region – Annually | **221** | Number | 2026 |
| 3 | Classrooms by District – Annually | **332** | Number | Jan 2026 |
| 4 | Secondary School Graduates by Gender – Annually | **24291** | People | Jan 2026 |
| 5 | Graduates in Applied Technology Schools by Gender – Annually | **1288** | People | Jan 2026 |
| 6 | Teachers in Applied Technology Schools by Gender – Annually | **718** | People | Jan 2026 |
| 7 | Schools by Region and Sector – Annually | **474** | Number | 2026 |
| 8 | Teachers in Applied Technology Schools by Citizenship – Annually | **718** | People | Jan 2026 |
| 9 | Schools by District – Annually | **7** | Number | Jan 2026 |
| 10 | Teachers in Applied Technology Schools – Annually | **718** | People | Jan 2026 |

- **Not one of the ten is a count of students.** The only pupil figure is a ratio.
- **Three of the ten are the same figure, 718**, under three breakdowns of one indicator — by gender, by
  citizenship, and undifferentiated — all with the same reference period.
- **Three of the ten are counts of schools: 474, 221 and 7.** This desk reports what the register prints
  and **does not reconcile them**: the three carry three different breakdowns and two different reference
  periods, and nothing on the page states how they relate.
- The section's own summary names **five** of the ten: cards 1 to 5.
- Both editions print the literal **`Jan 2026`** — an English month abbreviation — **18 times each**.

## 5. The findings that are REAL and are NOT this piece

Measured today and reserved, so that nobody treats the omission as an oversight:

**(a) Two canonicals on every page, and the platform's one always names the English document.** All eight
documents carry exactly **two** `<link rel="canonical">` and **two** `<meta property="og:url">`, on both
reads:

| | the tag carrying `id="scad-seo-canonical"` | the tag carrying `data-senna-track="temporary"` |
|---|---|---|
| four English pages | the page's own address | the same address — **so they agree** |
| four Arabic pages | the page's own `/ar/` address | **the English address** — **so they disagree** |

The `og:url` pair splits the same way, in the same order, on the same eight documents. Each page carries
**six** `hreflang` occurrences. **This is sharper than the 12-24 reading, which recorded the 4–0 split and
not the mechanism: the attributes name which tag is which**, and the English edition is self-consistent
only because its own address and its English address are the same string. **It is reserved for a row of
its own** — it is a different subject from the figures, and Edition 10 is already serving a held row on
adjacent ground.

**(b) The served platform diagnostic, and the EN/AR asymmetry reproduces exactly.** `/education` serves
**three** occurrences of `No ThemeID specified in the URL.`, and **all three** name the collection that
failed — `Unable to filter publications.`, `… dashboards.`, `… methodologies.` `/ar/education` serves
**three** occurrences of «لم يتم تحديد معرف الموضوع (ThemeID) في الرابط.» and «يتعذر» occurs **once**, so
**two of the three Arabic diagnostics are bare.** The literal `ThemeID` is served to an Arabic reader in
Latin script inside an Arabic sentence. The six other documents serve the diagnostic zero times.

**(c) The 12-24 `Hidden` warning holds and is now explained.** The word `Hidden` / «مخفي» still prints
immediately before the figure block in a flattened extraction, and it is still the label of a hidden
submit button in an unrelated platform form. **It is NOT the heading over the figures** — and the heading
that is, `Key Statistics Indicators - Abu Dhabi`, is the `aria-label` of the very section the page hides.
*Two different things in one document are called hidden, one of them in the markup's own words and one of
them only by a flattening instrument, and only the first is true.*

**(d) The `${value}` / `${changeClass}` placeholders are NOT served markup.** An eleventh `card-value`
block carrying unexpanded template literals appears in a raw search of both the served bytes and the
rendered DOM. It is inside a `<script>`. **It may not be reported as served text**, and it was within one
line of being so.

## 6. Unestablished, and named so that nobody assumes it

What changed on the register between 24 and 29 December, and when; why the platform diagnostic is served
at all; whether any of the three school counts is reconcilable with any other; whether `718` under three
breakdowns is one measurement or three; whether the two rounded figures are rounded anywhere else on the
register; whether an archive holds a capture of this page from either date; and whether the section is
removed for every reader or only for one whose scripts run. **No intent is inferred anywhere above, and
the register is not said to be hiding anything from anybody** — a stylesheet declaration and a script
removal are what the document does, not what anyone meant.

**Every URL named above answered 200 at this desk on 2026-12-29 and every figure was read from served
bytes at that reading.**
