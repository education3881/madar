# Verification verdict — `2026-12-12-entreculturas-spanish-in-july-english-in-october`

**Cell 6. 2026-12-13 (Asia/Dubai), afternoon content run. Verdict: FAIL WITH ITEMS, SIX ITEMS, ALL SIX
REPAIRED IN-RUN, RE-VERIFIED, PASS. The envelope breach handed to this cell is PAID: 1,306 body words
arriving, 1,147 leaving, against a hard bar of 1,150.**

**STATED FIRST, BECAUSE IT IS THE ITEM THAT MATTERS: THE PIECE OPENED ON A QUOTATION NONE OF ITS TEN
CITED REGISTERS PRINTS.** The lead attributed <em lang="es">promovido por la Compañía de Jesús</em> to
*its own register*; the string `promovido` occurs **zero** times on all five Entreculturas HTML pages
this piece cites, counted in each, and is printed — twice, in two cases — on
`www.feyalegria.org/quienes-somos`, the **federation's** page, which is a register of the SIBLING row of
this edition and is in neither this piece's `sources[]` nor anywhere in its annotations. *The cause is
that two registers give the same page the same name, and both were read on one morning for two sibling
rows.*

**This cell is the fourth run to touch this row and the first to touch it that took none of cells 1 to 5**
(cells 1–4 by the 2026-12-12 morning and evening content runs, cell 5 by the 2026-12-13 early run), which
the 2026-09-06 rule requires independently of anything below.

---

## 0. Method — the second channel, named rather than asserted (#27)

Every load-bearing figure was confirmed through a second, independently-routed channel: **a fresh direct
fetch at this desk on 2026-12-13**, a day after the readings in the annotations, with a browser-shaped
user agent and no archive in the loop. Byte counts agree **to the digit** with cell 3's and cell 5's, on
all five HTML registers, both PDFs, the SVG, the two redirect destinations and the one 404:

| Register | annotation | this cell | |
|---|---|---|---|
| `informe-anual-entreculturas-2025` | 166,940 | **166,940** | 200 |
| `informe-anual-2024` | 166,378 | **166,378** | 200 |
| `informe-anual-entreculturas-2023` | 165,450 | **165,450** | 200 |
| `transparencia` | 232,908 | **232,908** | 200 |
| `quienes-somos` | 236,255 | **236,255** | 200 |
| `memorias.svg` | 1,229 | **1,229** | 200, `image/svg+xml` |
| home page (301 target of `/category/memorias/`) | 268,606 | **268,606** | 200 |
| `publicaciones_boletin36` (301 target of `/es/publicaciones`) | 160,248 | **160,248** | 200 |
| `InformeAnualEntreculturas2025_CAST.pdf` | 11,488,091 | **11,488,091** | 200, `application/pdf` |
| `Memoria2024_ESP.pdf` | 25,078,379 | **25,078,379** | 200, `application/pdf` |
| the guessed `…/2026/07/Minimemoria2025_ENG.pdf` | 404 at 157,767 | **404 at 157,767** | the desk's own error, reproduced |

**And every quoted span in both editions was re-tested with the instrument that will judge it at cell 8** —
`qa_citation_identity`'s own `served_text` and `norm`, imported and run against the bytes fetched here
rather than re-implemented. **Eleven spans, eleven PRESENT**, including the two this cell added. *An
identity check run with the gate's own normaliser is a different claim from one run with a hand-rolled
comparison, and it is the only one that predicts the gate.*

---

## 1. ITEM 1 — THE LEAD QUOTED AN UNCITED REGISTER. Both editions. Non-numeric row: **register (#43) and
quotation (#46)**.

As received, both bodies opened: *Entreculturas is the Spanish member of Fe y Alegría, the movement its
own register describes as <em lang="es">promovido por la Compañía de Jesús</em>.*

| Claim | Measured here | |
|---|---|---|
| `promovido`, any case, on `/quienes-somos/` | **0** | counted in the served bytes |
| `promovido` on all five cited Entreculturas pages | **0, 0, 0, 0, 0** | counted in each |
| `Promovido por la Compañía de Jesús` on `feyalegria.org/quienes-somos` | **1 capitalised + 1 lower-case** | 50,202 bytes, re-fetched here |
| `Entreculturas` on that federation page | **0** | so the register the quotation came from does not name the organisation the sentence is about |
| a federation register in this piece's `sources[]` | **none of the ten** | |

**Brief ruling 7 is the proximate cause and it is now spent:** it states that `/quienes-somos/` prints
<em lang="es">Promovido por la Compañía de Jesús</em> **twice**, and the count of two belongs to the
federation's page of the same name. The sibling row `2026-12-12-fe-y-alegria-thirteen-years-ten-entries`
cites that page correctly, quotes that exact span from it, and records its lower-case second occurrence —
so **the operation held the right reading in one row's annotation and the wrong attribution in the
other's body, written the same morning.**

**Repaired onto two spans of a register this piece does cite**, both verified PRESENT under the gate's own
normaliser:

- the `<h3>` heading <em lang="es">Somos una ONG de la Compañía de Jesús que defiende el derecho a la
  educación</em>, which is the organisation's own words about the order; and
- the legal name <em lang="es">Fundación Entreculturas – Fe y Alegría</em>, printed on the same page
  inside the register's own curly quotation marks in the paragraph opening
  <em lang="es">Bajo la denominación</em> and continuing <em lang="es">sujeta a la legislación
  española, queda constituida una Fundación privada, independiente, sin ánimo de lucro</em>, carried with
  the **EN DASH U+2013** the register writes and the spaces either side of it.

*The replacement is stronger than the sentence it replaces: the legal name joins the two organisations in
the register's own words, where `member` was an inference about a set.* The retired span is recorded in
both annotations **unquoted**, so no instrument reads a sentence this register does not serve as one that
it does.

## 2. ITEM 2 — THE MEMBERSHIP CLAIM RESTED ON NO REGISTER READ FOR THIS PIECE. Both editions.
Non-numeric row: **register (#43)**; the GCC parking condition of 2026-12-02 pointed at a relation
instead of a count.

`miembro` occurs **zero times on all five** of this piece's Entreculturas pages. What those pages do
carry is the legal name above, the sentence <em lang="es">Somos una ONG de la Compañía de Jesús</em>, an
accordion describing Fe y Alegría as <em lang="es">un movimiento internacional de Educación Popular
presente en 23 países</em> with the federation's logo beside it, and
<em lang="es">sujeta a la legislación española</em> in the constitution paragraph. **None of that is the
word *member*, and none of it is the exclusivity the definite article carried** — *the* Spanish member.

The federation's own register does state the relation, at `www.feyalegria.org/pais/espana` (200, 61,605
bytes, read at this cell), which names Entreculturas ten times and says
<em lang="es">Como Fe y Alegría España consolidamos formalmente en 1985 si bien no fue hasta 1999 que
dimos el paso decisivo al constituir la Fundación Entreculturas</em>. **It is not cited and the claim is
not restored from it**, for the reason brief ruling 6 gives: that register belongs to the sibling row, and
a piece reading a member's publication practice should open on the member's own words. *The ninth parking
condition says no load-bearing count may rest on a set's membership unless a register read that day states
it; this is the same rule with a relation in place of a count, and the honest repair is to quote the
relation the cited register does print.*

## 3. ITEM 3 — AN ENGLISH ANNOTATION FOLDED THE DIACRITICS OUT OF ITS SPANISH, WITH THE ARABIC CORRECT.
English edition only. Non-numeric row: **quotation (#46)**.

The `/quienes-somos/` entry quoted the transparency page's refusal of the weld as
`'en 46 paises, a traves de 233 proyectos'`. The register serves
<em lang="es">en 46 países, a través de 233 proyectos</em>, and **the Arabic edition of the same
annotation carries both accents.** Swept for the class across both files: the EN held exactly these two
folded forms and the AR held none.

**This is the Uruguay class of 2026-11-30 recurring**, which red `qa_citation_identity --emit` at that
flip on `anos` for `años` and `matematica` for `matemática` — *a quotation discipline that holds in the
body and lapses in the annotation* — and this is the first time the class has been found **with one
edition correct**, which is the 2026-12-10 Thailand still's shape moved from asset prose to a citation.
Repaired; the corrected span now reads PRESENT under the gate's own normaliser against that page's bytes.

## 4. ITEM 4 — THE SAME ANNOTATION SWAPPED THE MEMBER FOR THE FEDERATION A SECOND TIME. English edition
only. Non-numeric row: **register (#43)**.

The same sentence called it *the federation's own transparency page*. The page is
`entreculturas.org/transparencia/` — **this organisation's own** — and its sentence is
<em lang="es">Desde Entreculturas hemos acompañado a 377.080 personas en 46 países, a través de 233
proyectos</em>, verified here in its served bytes. **The Arabic annotation says
«صفحةُ الشفافيّة في السجلّ نفسِه» and is right.** *Two defects in one span, both in the English, both
right in the Arabic — and the second is ITEM 1's own confusion of the two organisations, surviving in a
second place after the body's instance was repaired.* Cell 5's verdict prose carries the same swap and is
left as the dated record it is.

## 5. ITEM 5 — A POSITIONAL CLAIM ABOUT A REGISTER'S SENTENCE. Both editions and both annotations.
**Axis 7 (position).**

Both bodies read *The six-name sentence **closes on**
<em lang="es">un nutrido grupo de coordinadores y coordinadoras</em>*. It does not: **eleven further
words follow that phrase before the full stop** — <em lang="es">con quienes, conjuntamente, orientan el
día a día de la organización</em>, counted on the register's own bytes. What closes there is the
**enumeration**. Repaired in all four places. *The enumeration is the thing the sentence was being cited
for, so the claim is true of the right object and was attached to the wrong one.*

## 6. ITEM 6 — `six bars` IN AN ANNOTATION THAT NO BODY REPEATED. Both annotations.
**Axis 8 (type/noun)**, and non-numeric row **I (asset prose)**.

Both `/memorias/` entries described the white path as drawing *two overlapping document outlines with six
bars inside them*. Measured from the file: the white path holds **seven subpaths**, one outer and six
inner, so **the count of six is right and the noun and the distribution are both wrong**.

| Inner subpath | Geometry | Where |
|---|---|---|
| 1 | a band **19.29 × 4.29** across the top | inside the BACK document |
| 2–5 | a two-by-two grid, each **8.57 × 5.36** | inside the BACK document |
| 6 | an **L-shaped region** — the only inner subpath carrying a curve | the FRONT document's unoverlapped part |

So five of the six lie inside **one** outline and the sixth is the other outline's own interior, which is
not a bar. **The body never carried the six**, and after this cell it carries neither the six nor the
three fills, so this is a repair to an annotation alone. *The asset-prose class `CLAUDE.md` has been tracking since 2026-12-02 has
been found in a `<desc>`, in a `hero.alt` and in a body; this is the first instance of it in an
ANNOTATION, and it was found by reading the subpaths and not by reading the sentence.*

---

## 7. WHAT PASSED — the figure trace on eight axes

Every load-bearing figure traced to its register at this cell, by a second route, on all eight axes
(vintage, direction, scope, position, condition, administration/coverage, funnel stage, type/noun):

- **The three Julys, in both channels.** `3 julio 2024` / `2024-07-03T11:16:46+02:00`,
  `11 julio 2025` / `2025-07-11T10:27:08+02:00`, `13 julio 2026` / `2026-07-13T12:35:56+02:00`. Exact.
- **The upload paths.** Spanish full report under `2024/07`, `2025/07`, `2026/07`; **English full report
  under `2024/10`, `2025/10`, `2026/10`.** Exact, in all three years, with every file name as printed.
  The month-only resolution is the one the path carries and the piece states the interval as three months
  and never in days (brief rulings 1 and 2, carried in the prose).
- **The document counts: 7, 7 and 8**, counted here with a widened href pattern and the control that cell
  5 established. The eighth is `Listado_subvenciones_Publicas_2025-.pdf`, labelled
  <em lang="es">Listado de subvenciones recibidas en 2025</em>, under `2026/10`, with no counterpart on
  the 2023 or 2024 pages, and the denominator is not padded.
- **The month distributions.** 2025 across **four** months (06: 2, 07: 2, 09: 2, 10: 2); 2023 across the
  **same four** (06: 2, 07: 1, 09: 2, 10: 2); 2024 across **three** (06: 2, 07: 3, 10: 2). **And in all
  three years the English full report is in the last month of the assembly.** Exact.
- **The labels, extracted with their hrefs.** 2023's seven are the bare codes `CAST`, `ENG`, `CAT`;
  2024's and 2025's shared seven are **identical to each other word for word**. The piece's *once rather
  than twice* survives.
- **The slugs**, and the sharper reading the body already had right: the 2024 page's own `<h4>` heading on
  the transparency page reads `Informe Anual Entreculturas 2024` **with** the organisation's name, and
  only the URL drops it. The body says *from its own URL* and not *from its own title*.
- **The transparency page**: 14 distinct further PDF hrefs, three `<h4>` headings naming all three years,
  `Cuentas anuales e informes de auditoría`, three `/publicacion/` links carrying the three disagreeing
  slugs.
- **The three 301s with their exact `Location` headers**, walked again here.
- **The SVG**: 1,229 bytes, `viewBox="0 0 50 50"`, `width`/`height` 50, **2 `<path>`, 0 `<rect>`**, three
  declared fills. The body's *two path elements and no rectangle at all* and its fifty pixels PASS; the
  painting order PASSES in both editions, path 1 red beneath path 2 white in document order, which is
  cell 5's Arabic repair confirmed from the file.
- **The five `Al cierre de 2025` sentences**, each closing on a different count — 7.491 socios y socias,
  22.812 donantes, 341 personas voluntarias, 287 personas colaboradoras, **377.080 las personas
  acompañadas** — and **zero** lower-case occurrences of that opening, which is cell 5's ITEM 2 confirmed.
- **The `26 sedes` heading** is an `<h2>`, `id="h-trabajamos-en-26-sedes-en-toda-espana"`, positioned
  **after** the glossary sentence, so the body's *a heading further down* is exact.
- **ITEM 4 of cell 5 re-counted independently, as that cell asked in writing.** The Iriberri sentence
  carries **one** masculine title; the sentence naming the six carries **two masculine and four
  feminine**; `Directora` occurs **exactly four times** on the page. **Three and four across the two
  sentences, two and four within the one.** Confirmed, unchanged.
- **The disproved hypothesis**: `Minimemoria2025_ENG.pdf` exists under `2026/09`, 200 and
  `application/pdf` at 3,629,803 bytes, and the guessed July path still answers 404. **The language set is
  constant across all three years**, which brief ruling 3 requires the body to say, and the body says it.

**Guardrail carriage (#19): all nine of the brief's rulings checked, eight carried, one spent.** Rulings
1, 2, 3, 4, 5, 8 and 9 are carried in the prose at the sentence that makes the claim. **Ruling 7 is spent
rather than carried**, for ITEM 1's reason — and no acronym is expanded in either edition, so the licence
it granted was never drawn on.

**One guardrail is NOT carried in the body and is resolved rather than waived — ruling 6's second half.**
The ruling's prohibition is honoured: this piece reports the member's holding-with-no-route and the
sibling reports the federation's list-with-gaps, and neither repeats the other. Its positive instruction —
*the inversion is the rail between them and it is the piece's closing move* — **is in neither body**, and
cell 3 independently decided the ending in a way that forecloses it. **Its own stated reason has expired:
it prescribed prose BECAUSE the sibling was held and its slug could not be a rail.** The sibling stands at
7 of 8 and this row at 6 of 8, so the sibling ships first. **Cell 8 therefore owes this piece one of two
things, and the test is one command:** if `2026-12-12-fe-y-alegria-thirteen-years-ten-entries` is
`approved: true` when this piece flips, its slug is added to this piece's `related:` as a **fifth** rail,
under the cap of six and under the 2026-11-29 binding; if it is still held, cell 8 owes the body one
sentence of prose making the inversion. *A substitute outlives the thing it substituted for unless
somebody checks.*

**Schema and flag checks.** EN title **41**/100, dek **194**/200; AR title **51**/100, dek **184**/200.
Both frontmatters parse, ten source entries each, zero `<em>` in either frontmatter. **`approved: false`
exactly once per file and `approved: true` ZERO times in every one of the nine files in this repository
bearing this slug** — briefs, verdicts, drafts, ledger and run logs all checked, which is #18's standing
duty and the 07-11 stale-duplicate trap. Neither edition is in `web/src/content/**`, which is correct at
cell 6. `qa_pair_frontmatter` **CLEAN** over the whole corpus with this pair included. The four
`related:` slugs resolve to files present and `approved: true` in **both** editions.

**Figure parity is EXACT IN BOTH DIRECTIONS after every repair above**, measured over the tag-stripped
bodies: EN-only `[]`, AR-only `[]`. *That is the check that made the envelope payment safe to execute in
one edition and mirror in the other: three `dateModified` timestamps and a hex fill left the English body,
and the Arabic had to lose the same four tokens or the pair would have disagreed about its own figures.*

---

## 8. THE ENVELOPE — handed to this cell by cell 5, and PAID

**Cell 5 left the body 151 words over a hard bar of 1,150 and named three candidate payments. The bar is
met: 1,147 words, three under, and that is AFTER this cell's own three additions cost eighteen.**

**The convention is named, because two desks have now produced three different numbers for one body** —
cell 3 read 1,314, cell 5 read 1,292 arriving and 1,301 leaving, and this cell reads 1,306 arriving. The
instrument used here, and the one the next desk should use:

```
python3 - <<'P'
import io,re
s=io.open(PATH,encoding='utf-8').read(); b=s.split('---',2)[2]
i=b.find('## Hand-off');  b = b[:i] if i>0 else b
print(len(re.sub(r'<[^>]+>','',b).split()))
P
```

*Frontmatter out, hand-off out, tags stripped, split on whitespace. A bar needs a convention before it
needs an enforcer, and three readings 22 apart is what a bar without one costs.*

**Cell 5's arithmetic reproduced exactly in structure under this convention**: candidate A (the
`dateModified` paragraph) 104, B (the self-correction's second paragraph) 69, C (the final commentary)
36; A+B meets the bar and the other two pairs fall 16 and 51 short. **The licence cell 5 handed over was
spent as follows, and the two payments it named are the two that were NOT made.** Every figure in this
table is a paragraph-level delta measured against `git show HEAD:`, not an estimate taken while editing —
**the eleven deltas sum to exactly the −159 the whole body moved**, which is the control.

| Paragraph | delta | what moved |
|---|---|---|
| the lead | **+5** | ITEMS 1 and 2: two quotations of a cited register in place of one from an uncited one |
| `Those paths carry a year and a month…` | **+11** | the absence finding folded in from the paragraph below, with its connective |
| the `dateModified` paragraph | **−104** | **the payment.** Its own closing clause says the field records *that* a page changed and not *what* changed, and it corroborates **one page of three**; all three values stay in all three annotations, verbatim, re-read direct at this cell |
| the people the register names | **−17** | the four portfolios (in both annotations) and the standing condition's own wording, against +1 for ITEM 5 |
| `Every one of the three resolves…` | **−19** | the fourteen documents' kinds, enumerated in the annotation — **the count of fourteen stays**, because it is ruling 9's dignity evidence |
| the `memorias.svg` sentence | **−14** | the three declared fills, asset internals in a piece about publication timing |
| `The third of those instances…` | **−13** | `which is why three years are read here and not ten` — method commentary, and `ten` is a number no register read here supports |
| the breadcrumb paragraph | **−5** | `built from those two words` |
| `In all three years the short report…` | **−5** | a sentence that restated the one in `Seven slots` |
| `The same seven documents appear…` | **+2** | scope: `every year` became `in all three years`, over a population of three |
| the labels paragraph | **0** | the three label phrases restated by their shared opening, at no net cost |

**Two of the eleven deltas are repairs that ADD, and both were paid for inside the same cell** — which is
the thing cell 5 could not do, because a gate that repairs a body has no slack of its own to spend.

**NOT PAID, and named as what they are.** Candidate **B**, the paragraph in which this publication reports
its own 404 — *a published correction is not cut to fit an envelope*, and cutting it would also have
orphaned the section heading above it and falsified the 2025 annotation's own closing clause, which says
in writing that the false claim is reported in the piece's own text. Candidate **C**, the closing two
sentences — **they are brief ruling 9's dignity carriage**, and a guardrail is not a payment. *Cell 5 was
right that the practice is a licence to be spent by the Verifier with the whole body in front of it; with
the whole body in front of it, the licence buys the right to decline the two cuts that cost a reader
something and to find the hundred and seventy-seven words that cost nothing.*

**The absence finding was kept out of the cut and folded into the paragraph above it** — *No visible text
on any of the three pages says so* — because it is the sentence a reader needs and the only one of that
paragraph's five the piece's service note depends on.

**The Arabic went 1,057 to 940 on the mirrored cuts**, 210 under the bar, and the mirror was not optional:
figure parity makes an envelope payment in one edition a payment in both.

---

## 9. THE RAIL ARITHMETIC, re-counted from disk at this cell — and a sentence in today's own run log
corrected

Over **80 collection pieces, 71 approved and 9 held at cell 7 or later, plus 5 rows still in
`content-drafts/drafts/`**:

| Target | outbound | room | inbound | other HELD rows naming it |
|---|---|---|---|---|
| `2026-09-01-sudan-cant-wait-to-learn` | 4 | **2** | 4 | the sibling row only |
| `2026-05-31-qatar-humanity-spark-strategy` | 4 | **2** | 4 | the sibling row only |
| `2026-07-07-chad-sudanese-refugee-schooling` | 4 | **2** | 4 | the sibling row only |
| `2026-07-07-turkiye-earthquake-school-recovery` | 3 | **3** | 2 | **none** |

**Nine slots against a demand of four, and no target is oversubscribed**: three of the four are wanted by
two held rows each and each has room for both, leaving room 1 at each after both flips. **This row cannot
be stranded at `qa_body_links`'s inbound limb under any order**, because Türkiye is uncontested with room
3 and one inbound rail is the limb's minimum.

**Today's own run log says three of these targets hold `room 2 against a demand of 3`.** The demand is
**2**. The cause is worth more than the correction: **a board sweep over `content-drafts/drafts/` counts
SHIPPED pieces as held**, because a draft copy keeps `approved: false` after its collection pair flips —
`2026-12-06-hunan-idle-campuses-eight-afterlives` and
`2026-12-08-china-rural-admissions-three-proofs-four-fakes` both name Chad and both shipped days ago.
**This cell's own first sweep made the identical error** and the control that caught it was reading
`web/src/content/articles/` instead and finding 71 approved where the draft-wide sweep found 43. *The
ledger's own in-flight note warns that a sweep over the served directories is blind to rows at cells 1 to
6; the complementary error is that a sweep over the drafts is blind to rows that have LEFT, and both are
#163's family — the population was the instrument's, not the board's.*

---

## 10. Flip costs, re-checked at this cell

- **`COUNTRY_AR` in `web/src/lib/i18n-geo.ts` still has no `Spain` key** — checked again here, zero
  matches. Cell 8 owes `Spain: 'إسبانيا'` or `qa_ar_language` reds the build.
- `REGION_AR` has `Europe`, `LEVEL_AR` has `K-12`, `THEME_AR` has `statistics` and `access`. No other
  vocabulary cost.
- **The #114 annotation-provenance bill is owed at cell 7** and is to be paid and proved on a
  flags-flipped scratch tree before the flag moves, per the 2026-12-02 rule. It is **larger after this
  cell than before it**: both annotations gained the two new quoted spans and the repair notes, and the
  `/quienes-somos/` entry gained the federation page's `50,202`, the Spain page's `61,605`, and the SVG's
  six measured subpath dimensions.
- **Cell 7 also owes the still's `<desc>` and both `hero.alt` fields the discipline this cell spent ITEM 6
  on**: an asset's description is the only served prose in this pipeline that no editorial cell is pointed
  at, and this row has now produced one defect of that class before an asset exists.

---

## Verdict

**FAIL WITH ITEMS — SIX — ALL SIX REPAIRED IN-RUN, RE-VERIFIED AGAINST THE REGISTERS, PASS. The envelope
is PAID at 1,147 of 1,150. Cell 6 closed. The row stands at 6 of 8.**

Two of the six were in both editions, two in the English alone with the Arabic correct, one in both
annotations, and one is a brief ruling retired rather than a body repaired. **Not one of the six is a
figure**, and four of the six are one class: **a register confused with another register of the same name,
read on one morning for two sibling rows.**

**Cell 7 is free to any run but this one.** Cell 8 owes, beyond its own work: the ruling 6 test named in
section 7, the `Spain` vocabulary row, the reciprocal rails re-counted on the day, and the provenance bill
paid and proved before the flag.
