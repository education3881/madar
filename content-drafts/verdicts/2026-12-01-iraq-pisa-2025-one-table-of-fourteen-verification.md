# Verification verdict — `2026-12-01-iraq-pisa-2025-one-table-of-fourteen`

**Verifier · 2026-12-02 (evening content run) · cell 6 of 8 · RESULT: FAIL WITH ITEMS ON TWO CLAIMS IN THE
BODY, both repaired in-run and RE-VERIFIED PASS. FOUR corrections, all applied in both editions, plus one
addition to the provenance that is a finding rather than a repair.**

Scheduled the run after the pair verdict, per 2026-09-06: cell 5, the Arabic Editor's gate, was filled by
the 2026-12-02 daily run and this is the next run. **Drafter ≠ verifier holds** — nothing in this piece was
written at this desk, and every claim below was reached by re-fetching the registers and re-deriving the
counts with this desk's own parser, never by reading the draft's reasoning.

## 0. The second channel — two registers re-opened, every quantity re-derived

| Register | Route | Result |
|---|---|---|
| `www.oecd.org` chapter page, direct | no archive | **403 again**, 5,795 bytes. The refusal is re-tested and not routed around (#159's family) |
| OECD Chapter 2, capture `20261104162528`, **raw `id_` route** | fetched **twice** independently | **2,426,000 bytes decompressed, sha256 `e5a429b0…f071`, both times.** See correction 3 |
| `gov.krd/moe-en/` | direct, client named | **200, 43,825 bytes** — the compose figure to the digit |
| `gov.krd/moe-en/publications/` | direct, client named | **200, 36,444 bytes** — to the digit |
| `gov.krd/moe/` (Kurdish) | direct, client named | **200, 52,434 bytes** — to the digit |
| `gov.krd/moe-ar/` (Arabic) | direct, client named | **200, 42,427 bytes** — to the digit |
| `gov.krd/english/search/?q=` ×4 | direct, client named | **200, 26,059 bytes on all four**, identical |
| all four `gov.krd` pages | direct, **default client** | **403, 5,183 bytes.** See the addition |

**Nine of the piece's ten quoted spans were re-tested verbatim and all nine are present exactly once each**
in the chapter: the Figure I.2.3 note, the Table I.2.3 note, the gender-band sentence with its comma before
the parenthesis, the top-decile sentence, the low-spread clause, the *lower than 410 points* clause, the
deprivation sentence, Table I.2.4's ranking rule and its `Source:` line. **The four ministry spans
reproduce too**: the mandate sentence (once), both spellings of the minister's name with his post, and
`16 May 2022` **three times** — one per news item, which is the claim.

**The extracted-text sha256 of the English ministry page reproduces exactly**, `458a70dcad4aeeb2de77f188…`,
on five fetches at 43,825 bytes with five different *byte* hashes. The per-response variation was re-diffed
rather than taken on trust: **246 bytes in eleven runs**, every one inside the `__CF$cv$params` object, the
challenge-platform ray id, or Cloudflare's email-protection cipher, **with the length unmoved**. The
annotation's diagnosis is confirmed in both of the two places it names. **And the Arabic page's declared
extracted-text digest reproduces in full**: `7608e8bfa5f0ee82e5379712071719a0f48f7d4ef4626722938afbc0d37917b0`
at 1,679 characters, against a declared prefix of `7608e8bfa5f0ee8…`.

## 1. What reproduced, and it is almost everything

Re-derived from the fetched bytes by this desk's own table parser, with no reference to the draft:

- **Fourteen table elements.** Three carry no system row — **I.2.2** (aggregated proficiency levels),
  **I.2.5** (within-country correlations across domains), **I.2.14** (the chapter's own index of figures and
  tables). **Eleven carry a row per system.** ✓
- **Table I.2.1: 92 rows, one header and 91 data rows**, strictly non-increasing in mean score from 597
  (B-S-J-Z (China)) to 317 (Rwanda), with **no average or total row** among them. ✓
- **The Kurdistan Region (Iraq) appears in exactly ONE of the fourteen tables**, I.2.1, and the string
  `Kurdistan` occurs **five** times inside it — its own label and four other systems' comparison lists. ✓
- **Those four are Morocco 358, Paraguay 355, Guatemala 351 and Zambia 337**, and the region's own
  not-different list names exactly those four back: *"Morocco, Paraguay, Guatemala, Zambia"*. ✓
- **I.2.3 and I.2.4 hold 85 systems each**, and the set difference against I.2.1's 91 returns, in both
  directions and with **no exception**, the six the Figure I.2.3 note names: *Cambodia, Dushanbe
  (Tajikistan), Kurdistan Region (Iraq), Mauritius, Rwanda, Zambia*. `I.2.3 − I.2.1` and `I.2.4 − I.2.1` are
  both empty of systems. ✓
- **Presence over the eleven row tables:** Kurdistan Region (Iraq) **1**, Dushanbe (Tajikistan) **1**,
  Mauritius **1**, Rwanda **1**, Zambia **1**, Lebanon **4**, Cambodia **9**, Mongolia **9**, Palestinian
  Authority **9**, Ukrainian regions (17 of 27) **9**. Every count the draft states. ✓ *(See correction 2
  for what the nines are not.)*
- **Five prose passages name the system outside the tables** — the string `Kurdistan` occurs **five** times
  in the chapter with its table elements removed, and the five are the five the draft describes. **Two are
  superlatives.** In the gender band's list of eight the region is **seventh as the chapter orders them**,
  and the top-decile sentence names **two** systems. ✓
- **String counts, exactly:** `Kurdistan` **10**, `Ukrainian regions` **16**, `Dushanbe` **6**. ✓
- **The I.2.4 probe, which cell 3 asked for and cell 4 answered, reproduces with its control.** The segment
  between the I.2.4 element and the I.2.5 element is **3,446 characters** at this desk (declared 3,449), and
  `paper-based`, `delivered on computer` and `Only countries and economies where` are **absent from all
  three**. The same probe over I.2.3's trailing matter returns **all three present** and a note opening with
  a bare `1.`. **The positive control works and the negative is bounded by a table element, not a label.** ✓
- **The label inconsistency reproduces:** `Notes:` on I.2.1 and I.2.9, `Note:` on I.2.6 and I.2.9, a bare
  `1.` on I.2.3, and **neither on I.2.4**. ✓
- **Cambodia's three-year row reads 35, 18, 29** — science, reading, mathematics — and Georgia's 38, 10, 26
  stands above it as the table's first data row, which independently re-confirms the piece that shipped
  earlier today. ✓
- **The ministry's three trees are at three dates:** Kurdish newest item **10 نیسان 2026 = 10 April 2026**
  (then 22 December 2025 and 08 September 2025, so that tree is publishing this year), Arabic newest
  **23 تشرين الأول 2022 = 23 October 2022**, English **16 May 2022** ×3, meetings on 12 and 13 April 2022. ✓
- **The Kurdish menu carries what the English Publications page does not:** بڵاوکراوەکان, یاساکان, بڕیار,
  فەرمانی وەزاری, ڕێنماییەکان, راپۆرت and گۆڤاری پەروەردە و فێرکردن — publications, laws, decisions,
  ministerial orders, directives, a report and an education journal. The English Publications page, 1,429
  characters, lists **Tenders** and **Poster** under its own heading and nothing else. ✓
- **The search endpoint is proved useless in the direction the piece needs.** `?q=PISA`, `?q=education`,
  `?q=OECD` and `?q=exam` each return **"No results match your search."** once, at an identical **26,059
  bytes** and 941 extracted characters. **The piece makes no claim that the register is silent, and it is
  right not to.** ✓
- **The mandate divergence reproduces:** the Arabic and Kurdish mandate sentences are parallel to each other
  and **not** to the English one, and the minister is named in the English tree while the other two carry
  his office without his name — which is the separately commissioned row's spine, not this one's. ✓

## 2. Correction 1 — A FIGURE IN THE FIRST PARAGRAPH. The region is the 86th row, not the 87th

**The draft opened: *"The chapter ranks ninety-one education systems… The eighty-seventh is not a country."*
It is the eighty-SIXTH.** Derived two independent ways from the fetched bytes:

- positionally: Table I.2.1's data rows run 1 … 91 and the Kurdistan Region (Iraq) is row **86**, with
  **Guatemala 87th at 351** immediately below it;
- arithmetically, in case a tie convention could rescue the 87: **85 systems score strictly above 352**, and
  **352 is held by exactly one system**, so the rank is 85 + 1 = **86** under any convention. Thirteen mean
  values do tie somewhere in this table, so the check was worth making; none of them is 352 and none is
  above it in a way that could push the region down.

**The cause is a header row counted as a system.** The table element holds **92** rows; 91 of them are data.
Counting rows gives 87; counting *systems* gives 86 — and the error sits in the same sentence as the words
*ninety-one education systems*, so the paragraph contradicted itself and nobody heard it. *The instrument
that produced the 87 was a row count that did not know what a row was, which is ruling #163's family one
step on from the string search that nearly cost the Georgia piece its population.*

**Repaired in both editions** — EN *"The eighty-sixth is not a country."*, AR «والسادسُ والثمانون في هذا
الترتيب ليس دولة.» — and in the EN annotation's spine line, the EN hand-off's derived-counts list, and
`CLAUDE.md`, which carried `87th of 91`. **The brief and the cell-3 verdict are left as dated records**, per
the rule the Georgia gate wrote this morning: the repair follows the bytes a reader can fetch.

## 3. Correction 2 — A SET IDENTITY, and it contradicted the piece's own mechanism

**The draft said Cambodia *"has a row in nine of the eleven tables — the same nine as Mongolia, as the
Palestinian Authority and as the Ukrainian regions (17 of 27)."* The count is right for all four systems and
the set identity is FALSE.**

| System | Its nine |
|---|---|
| **Cambodia** | I.2.1, **I.2.6, I.2.7, I.2.8, I.2.9**, I.2.10, I.2.11, I.2.12, I.2.13 |
| Mongolia · Palestinian Authority · Ukrainian regions (17 of 27) | I.2.1, **I.2.3, I.2.4**, I.2.6, I.2.8, I.2.10, I.2.11, I.2.12, I.2.13 |

The latter three really do share one set of nine. **Cambodia's differs in four places: it holds I.2.7 and
I.2.9 and it is absent from I.2.3 and I.2.4.** And the absence is *this piece's own argument* — Cambodia sat
the assessment on paper, so the science subscales and the computational problem solving comparison are
closed to it **exactly as they are to the Kurdistan Region (Iraq)**. A sentence written to show that paper is
not the whole reason asserted that the paper system's tables are identical to a computer system's.

*Two systems can hold the same number of rows in this chapter for opposite reasons, and the count on its own
does not say which.* **Repaired in both editions** by replacing the identity with the two sets and the
mechanism. **It also re-confirms the Mongolia piece from the other side:** Mongolia is absent from I.2.9, the
decennial table, which was that piece's whole finding, and Cambodia is in it.

## 4. Correction 3 — the archive capture has TWO routes and the annotation described only one

The annotation declared **no sha256** for the OECD chapter, on measured grounds: 2,545,210 bytes reproducing
exactly while the hash moved between sessions, *"so something inside the archive's own wrapper differs per
session while occupying the same number of bytes"*, and therefore *"a declared hash promises a reader
reproducibility and this one cannot deliver it."*

**The diagnosis is right and the conclusion is too wide.** The instability belongs to the **wrapped replay**,
which is what was fetched. The capture also has a **raw route** — the `id_` form, which ruling #161 already
names — and it reproduces:

| | bytes | sha256 |
|---|---|---|
| this verification, fetch 1 | **2,426,000** | `e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71` |
| this verification, fetch 2 | **2,426,000** | identical |
| `…georgia-pisa-2025-rank-not-in-the-chapter`, declared 2026-11-30 | **2,426,000** | identical |
| the same piece, re-fetched at its own cell 6 | **2,426,000** | identical |

**Four readings across three days, two pieces and two runs, all identical.** So **one capture has been cited
by this publication at two byte counts — 2,545,210 and 2,426,000 — and both readings are correct about
different objects**, the replay and the snapshot.

*A byte count is a property of the route, not of the capture, and a hash that cannot be declared over one
route can be declarable over another.* **Repaired in both annotations**, which now declare the raw route's
count and digest, name the wrapped route's per-session variation as the reason the wrapped form is not
cited, and say which of the two is the citable one.

## 5. The addition — `gov.krd` answers a named client and refuses an unnamed one

**Not a repair: the annotation never claimed otherwise. It is the thing a later run most needs and no
artefact recorded it.** Fetched from this runner with the HTTP client's default identification, **all four
`gov.krd` pages answer 403 at 5,183 bytes** with Cloudflare's *"Sorry, you have been blocked… The action you
just performed triggered the security solution."* Fetched with the client named, **the same four answer 200**
at the four compose-time byte counts, to the digit.

*A verification that re-fetched with the default client would have recorded four 403s and reported this
ministry unreachable — the instrument's refusal read as the register's.* **Ruling #163 pointed at a
User-Agent, and the sixth register in eight days to earn it.** It is also the sharpest form yet, because the
two readings disagree about a *door* rather than about a figure: on one the piece's whole fourth section is
first-party evidence, on the other it is a wall. Written into both annotations.

## 6. Measured, not corrected — the character counts are extractor-dependent

Three figures did not reproduce exactly, all of one class, and the annotation already declares the class:

| Figure | Declared | This desk | Δ |
|---|---|---|---|
| chapter, extracted characters | 295,132 / 295,134 | **294,604** | 528 to 530 |
| I.2.4 trailing matter | 3,449 | **3,446** | 3 |
| I.2.3 trailing matter | 6,886 | **7,080** | 194 |

**No conclusion rests on any of them.** The I.2.4 finding is a presence test over a segment bounded by two
table elements, and the three strings are absent at both measurements; the string counts the body actually
uses — 10, 16, 6 — reproduce exactly, because a count of occurrences is invariant under whitespace handling
and a count of characters is not. *The annotation's own note that the two-character gap is "a property of the
extractor's whitespace handling and not of the chapter" is confirmed and its size is now bounded at three
readings rather than two.* **Recommendation, handed to the Editor and not applied:** a character count of
somebody else's document is a measurement of our extractor; where one must be printed it should name the
extractor or be replaced by a count of occurrences, which is route-independent.

## 7. What this cell did NOT do

- **Annex A5 was not opened.** The draft says only that the Figure I.2.3 note names it, which is true, and
  this cell did not widen that.
- **No significance claim was tested**, because the piece makes none. Table I.2.1's colour legend compares
  each system to the OECD average, which is a different claim from a change being significant, and the
  annotation already bounds itself to that.
- **The news archives behind each tree's `more` link were not walked**, so the piece's refusal to make any
  absence claim about the ministry stands unweakened — and the search-endpoint control is now proved at a
  second desk.

## 8. The flip cost, measured at cell 6 rather than discovered at cell 8

**#165's corollary, paid forward — and this piece's cost was STALE BY CONSTRUCTION**, because the Arabic
gate added a source entry on 2026-12-02 after the last measurement, and this cell has now edited four source
entries and two bodies. **It is therefore measured here, after the repairs, and not before them.** Both
archive registers already hold dated rows for all six of this piece's cited URLs, so the two gates that red
the Brunei flip are pre-paid; what is owed is annotation provenance, and it is owed on a register that this
cell has just made larger.

**MEASURED, AND THE FIRST DRAFT OF THIS SECTION WAS WRONG ABOUT WHETHER IT COULD BE.** It said that
because `qa_annotation_figures` is scoped to the approved corpus and structurally blind to a held piece (the
2026-08-09 inversion, the UAE flip's lesson), *"the number cannot be read until the flags move."* That is a
claim about the GATE and it was taken for a claim about the QUANTITY. The gate's blindness is in its
population, not in its arithmetic: **import it and replace exactly one thing — the population — and the bill
is readable now**, which is `font_payload_population.py`'s construction reused, so the two readings cannot
disagree about method.

| | annotation quantities | distinct tokens | **rows owing provenance** |
|---|---|---|---|
| this piece, both editions | **146** | **50** | **24** |
| `2026-12-01-kurdistan-region-three-registers-one-ministry` | **61** | **24** | **13** |

The 24 owed here: `08`, `11`, `28`, `38`, `85`, `86`, `91`, `161`, `163`, `403`, `1,429`, `1,679`, `2,388`,
`2,748`, `2.2`, `2.5`, `2.14`, `5,183`, `246`, `295,132`, `295,134`, `2,426,000`, `2,545,210`,
`20261104162528`. **Five of the 24 were created by this cell** — the raw route's byte count, the 403, the
5,183, the 246-byte diff and the `86` that replaced the `87` — which is what *stale by construction* means
in rows rather than in prose.

**And the measurement had to be taken twice.** Tested against the whole draft file it read **23**; tested
against the **served body** — between the frontmatter and the hand-off separator — it reads **24**. A draft
carries a hand-off section the reader never sees, and a token living only there was being credited as *in
the body*. *A provenance bill measured against a draft file understates itself.* **Binding for the next
cell 6 that measures a cost: the operand is the served body, not the file.**

*On the Georgia reading — 6 of 44 rows were figures about education — a provenance bill is mostly not
figures, and the cheapest moment to write it is the cell that created it.*

**PAID AT CELL 7 IN THE SAME RUN, AND PROVED RATHER THAN ASSERTED.** The count moved from 24 to **25**
once the pair gate forced a sixth `gov.krd` register into the English edition (see the cell-7 note below),
and all **25** rows were hand-written into `agents/stats/annotation-figures.json` with the register and
clause each token was read from. **Then the payment was TESTED**: the pair was copied to a scratch tree,
`approved: true` set in both editions, and the three gates that red the Brunei flip run against it —

| Gate | On the flags-flipped scratch tree |
|---|---|
| `qa_annotation_figures` | **OK** — 4,248 quantities over 58 approved pieces, every one in its own body or carrying a provenance |
| `qa_claim_registers --check` | **CLEAN** — 405 cited registers, every one with a dated observation |
| `qa_citation_identity --check` | **CLEAN** — 283 quotation-bearing registers, every one with a dated reading |

**All six `gov.krd` URLs had NO row in either archive register when this cell started**, which is precisely
the Brunei flip's first two red gates waiting to happen; both were filled by the network `--emit` halves run
against the same scratch tree, because those halves are blind to a held piece in exactly the way the check
halves are. *This is the first flip cost in this edition that has been shown paid rather than said to be
paid, and the difference is one command.* **Nothing at cell 8 is owed on this bill. If a later run finds it
owing, the claim to disbelieve is this table, and the way to disbelieve it is to re-run the three commands.**

## 9. The decision

**FAIL WITH ITEMS on two body claims — the 87th and the same-nine — both repaired in both editions in this
run, and RE-VERIFIED PASS.** Four corrections applied (the ordinal, the set identity, the capture's two
routes, and the ordinal's two downstream copies), one addition to the provenance of both editions, one
measurement recorded and not corrected, and one recommendation handed to the Editor.

**The spine survives intact and is stronger for correction 2.** The Kurdistan Region (Iraq) has a row in
**one of the eleven** tables that carry a row per system, is discussed in **five** passages of prose, twice
at a superlative, and the two tables it is missing from alongside five other systems are missing exactly the
six the chapter's own figure note names as paper-based — one of which explains itself and one of which says
nothing. **And the counter-example now carries the mechanism rather than contradicting it.**

## 10. Cell 7, filled in the same run

**Hero still** `web/public/stills/2026-12-01-iraq-pisa-2025-one-table-of-fourteen.svg`, 5,495 bytes, zero
`<text>` elements, re-derived from its own geometry rather than read off its `desc`: **eleven horizontal
rules** evenly spaced 38 px apart from y 110 to y 490 — one per numbered table that carries a row per system
— with **one orange upright** crossing the topmost rule only, at **x = 536.11**, which is 85/90 of the way
along a rule running 130 → 560 and therefore the **86th of 91**, the figure this cell corrected. Ten rules
carry nothing, which is the drawing's claim. Beside them, **five strokes** at 95 px spacing over the same
height — the five prose passages — **the lower two drawn at 170 px against the upper three at 90 px**,
because the fourth and fifth in the chapter's own order are the two superlatives. Nothing joins the groups,
because the chapter prints no relation between them. The three tables that carry no system row are **not
drawn**, and the `desc` says why: a table with no system row can neither hold nor withhold this one, and a
denominator of fourteen would be padded.

**Og card** `web/public/og/2026-12-01-iraq-pisa-2025-one-table-of-fourteen.png`, **1,361 bytes**, generated
FROM the still with sharp/librsvg per the 2026-08-18 rule — *the raster card is generated from the still,
never hand-drawn twice* — and then **looked at rather than assumed**: 1200×600, five chunks, all CRCs
correct, a nine-entry palette carrying the exact paper-cream `(250,250,247)` and kiln-orange `(217,79,42)`.
Decoded pixel by pixel, the orange sits at **x 535–536, y 97–122**, and the page shows **thirteen**
horizontal ink bands — which is the correct union of the eleven rule positions and the five stroke
positions, three of which coincide. Ink is **1.70%** of the card, inside the house range (Brunei 0.30%,
Georgia 2.31%).

**And cell 7 red a gate, which is the argument for placing the pair two cells early rather than at the
flip.** `qa_pair_frontmatter` failed: the Arabic edition cited `gov.krd/arabic/search/?q=بيزا` and the
English edition did not — the register the Arabic Editor's gate walked on 2026-12-02. **Ruling #42 settles
it: a register either is or is not in the record for a piece, and that is not a language question.** The
Arabic tree is a register of the world, not a property of our Arabic edition, so it was re-queried at this
desk (three queries — the Arabic subject, an Arabic control and a Latin query — all three **200 at an
identical 25,945 bytes**, all three printing **the English** `"No results match your search."`, zero Arabic
negatives) and added to the English edition with its own annotation. The Arabic annotation's clause claiming
*no counterpart in the English edition* was amended, with the reason: **#86's bound is what Arabic can do
and English cannot, and reading a register is not that.** Gate CLEAN afterwards, 58 pairs, 1 held.

**Both assets are withheld from `dist` by `heldAssets.mjs`** — verified, not assumed: `find dist -iname
"*2026-12-01-iraq*"` returns nothing, and `qa_held_assets` is CLEAN at 57 approved slugs. **Build exit 0.**

**Cell 7 closed. The piece stands at 7 of 8 and owes nothing but its flag, with its bill paid and the
payment tested.**
