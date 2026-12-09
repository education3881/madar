# Verifier's verdict — `2026-12-09-brazil-alfabetiza-four-dead-links`

**Cell 6. Verifier, 2026-12-09 (Asia/Dubai), DAILY run.** Edition 08, row 3. Draft pair:
`content-drafts/drafts/2026-12-09-brazil-alfabetiza-four-dead-links{,-ar}.md`. Editor's verdict and
Arabic gate in `content-drafts/verdicts/`, both dated 2026-12-09, both by the **morning content run**.

## VERDICT: **FAIL WITH ITEMS → SIX CORRECTIONS APPLIED IN-RUN → RE-VERIFIED PASS**

**And the independence this cell was asked to supply is real: cells 1 to 5 were run by one desk in one
run, this cell is a different run on the same Dubai day, and the four things the Arabic gate asked for
were all run.** Two of them came back clean, **one came back with the exact second error the gate
predicted**, and the fourth found a collision with the served corpus that no cell before it could see.

| # | Item | Where | Status |
|---|---|---|---|
| 1 | *three share buttons* on the FAQ; the register writes **four endpoints, eight share anchors, 27 anchors in all** | EN body, EN annotation, AR body, AR annotation | **repaired in all four** |
| 2 | *four pages and five stamps*; those four pages carry **seven** and the piece reads five | EN body, AR body | **repaired in both** |
| 3 | *three of the **six** pages read here*, twice, against the Arabic's **seven** and seven `sources[]` entries | EN only | **repaired, EN moved to the Arabic's number** |
| 4 | an unbounded superlative in the **LEAD** — *the newest page Inep has published on that research* — in a piece whose own close says six links bound nothing about the register | EN body, EN annotation, AR body, AR annotation | **repaired in all four** |
| 5 | `«ساعيب»`, a transliteration this corpus has never used, where the served Arabic edition of this piece's own first rail writes `Saeb` in Latin | AR dek, AR body, AR annotation ×2 | **repaired to `Saeb`, 4 occurrences** |
| 6 | the region digests both earlier cells call *stable* had **all six moved** twelve hours later | EN + AR area-page annotation | **re-measured and written in, both editions** |

---

## Ask 1 — re-derive the six links from the `href` attributes · **CLEAN, reproduced exactly**

Read from the area page's own `<main id="main-content">` region at this desk, independently, parsing
`href` attributes and never composing a path: **10 anchor elements, 7 pointing at `gov.br/inep`, 6
distinct**, and the six distinct addresses are the six the piece tables, character for character. All
four 404s re-probed: **404 with the identical 26-byte body `{"error_type": "NotFound"}`**, and
`resultados-1` **404s at the long shape too**, which is the piece's *one has no content at either shape*
confirmed rather than carried.

**Control, and it is the control the whole method rests on:** the long-shape path
`…/avaliacao-e-exames-educacionais/alfabetiza-brasil/resultados` occurs **zero** times in the area page's
raw bytes. The page writes the short path and only the short path.

## Ask 2 — re-take all six region digests · **THE FIGURES HAVE MOVED, AND THE INSTRUMENT IS CLEARED FIRST**

| region | cells 2–3, this morning | cell 6, ~18:30 UTC | delta |
|---|---|---|---|
| area page | 32,297 B · `6902c7dbe02655e1` | **32,372 B · `89e9f9dd67e3bf82`** | +75 |
| news item | 17,426 B · `f96e92a535a6e33a` | **17,634 B** | +208 |
| method page | 11,176 B · `5cc5868b1c12e107` | **11,273 B** | +97 |
| results page | 10,122 B · `7c126e0e86f836c6` | **10,198 B** | +76 |
| FAQ | 16,087 B · `4efb0b718201bc3d` | **16,224 B** | +137 |
| leadership | 335,464 B · `fc071ad7500a6604` | **336,685 B** | +1,221 |

**The instrument is cleared before the register is accused, in two directions.** (a) Four fresh readings
of the area page one minute apart return **32,372 B and one digest, byte for byte** — so the evening
figure is as stable inside its window as the morning figure was inside its own. (b) **Three candidate
boundary definitions were computed and NONE reproduces the morning number**: the opening tag is 24 bytes
and the closing 7, giving 32,341 (inner), 32,348 (inner + close) and 32,372 (both) against a morning
32,297 — so the difference is not where this desk cuts the element.

**WHAT CHANGED INSIDE THE REGION WAS NOT LOCATED AND NO CAUSE IS ASSERTED.** The delta is not a constant
per anchor (2.7 to 9.7 bytes) nor per tag (0.37 to 1.56), so the per-element template hypothesis is
measured and rejected rather than left as a guess; the region carries no token, nonce or `cfemail`
payload of the kind row 1's register turned out to hold. *That is this piece's own ruling 2 — report the
status and the measurement, never the mechanism — applied to our own instrument instead of to INEP's
links.*

**Nothing the piece claims is falsified by it.** The four date stamps did not move, every quoted span
still fires, and the link population is unchanged. What was wrong was a **framing**: an annotation that
calls a digest *stable in all seven readings* invites a reader to re-take it, and a reader who re-takes
it tomorrow gets a different number and concludes we misreported. Both editions now carry the
re-measurement with its hour, and the morning figures are kept as the record of the morning. *A digest is
quotable with its reading window or not at all — #167 narrowed one more turn, by the operand's clock
rather than by its boundary.*

## Ask 3 — re-count the five stamps · **THE GATE PREDICTED A SECOND ERROR AND THERE WAS ONE**

The Arabic gate repaired *four pages, four stamps* to *four pages and five stamps* at cell 5 and wrote
that *a repaired count is the likeliest place for a second error*. Counted at this desk over the four
pages' own served text:

| page | `Publicado em` | `Atualizado em` | stamps |
|---|---|---|---|
| news item | 04/12/2023 18h29 | 27/10/2026 15h15 | **2** |
| FAQ | 05/11/2026 11h40 | — none, confirmed by a must-miss control | **1** |
| method page | 30/05/2023 16h54 | 09/11/2023 12h29 | **2** |
| results page | 30/05/2023 16h53 | 31/05/2023 10h19 | **2** |

**Seven, not five.** The five are the stamps the piece **reads**; the sentence introducing them asserted
what the pages **carry**. And the piece's own next paragraph proves it knew: *the results page, last
modified 31 May 2023 — the day after it went up* is a reference to the sixth stamp. Repaired in both
editions by stating the population and the boundary in the sentence, per the brief's ruling 5.

*The class is now three deep in two days and the cause is the same every time: a count that takes its
cardinality from a neighbouring noun. Cell 5 caught 'four pages therefore four stamps'; cell 6 caught
'five stamps therefore one each on the other three' and 'three share buttons' two sections earlier. **A
repaired count is not a counted count** — the repair fixes the number and leaves the method that produced
it in place.*

## Ask 4 — the Arabic transliterations · **A COLLISION WITH THE SERVED CORPUS, AND THE PIECE'S OWN RULE DECIDES IT**

The gate asked that `«ساعيب»` be checked against the Arabic body's own usage, and *within* the piece it
was perfectly consistent — 4 occurrences, one form, no competitor. **The population it needed to be
checked against was the corpus**, and there it fails: `2026-06-25-brazil-crianca-alfabetizada`, Arabic
edition, **approved and served since June**, writes the same acronym as `Saeb` in Latin script inside
Arabic prose, five times, including inside guillemets — `«Saeb» القائمِ على العيِّنة`. **That piece is
this one's first `related:` rail**, so a reader following the rail would meet two Arabic renderings of one
instrument.

**And this piece's own Arabic gate states the rule that settles it**: `Inep` stays in Latin *because the
register's own pages write it that way in running Portuguese prose*. The register writes `Saeb` that way
too. The piece applied its rule to one acronym and not to the other. Repaired to `Saeb` in all four
places — dek, body, and two annotation entries — and the Arabic dek recounted at **186** code points.

*The standing question is wider than this piece and is handed on rather than settled here: does Madār
transliterate Latin-script assessment acronyms in Arabic prose at all? Three served pieces' worth of
practice says no and no ruling says anything. Filed as a guidebook entry today, not as a ruling.*

---

## The standard trace, run beside the four asks

**Figures.** Nineteen quoted spans were tested against the pages each is attributed to, on this desk's own
captures: **18 fired.** The one that did not is `a BNCC determina que as crianças, ao término do 2º ano do
ensino fundamental, estejam alfabetizadas`, which this desk looked for on the FAQ and which lives on the
**news item** — and it is in neither body nor annotation, only in the drafter's note to cell 3, where it
is attributed to *the register* and to no page. **No served claim rests on it; the miss was this desk's
own choice of page.** The `743` was counted per page: **news 2, results 1, FAQ 2, area 0, method 0** —
three pages, which is the body's claim derived independently. The remit and leadership pages reproduced
**twelve of twelve** claims, including `Atualizado em 08/04/2026`, `Decreto nº 11.204`, the last duty
verbatim, both named office-holders with their posts and both named substitutes, and the leadership
page's own two stamps.

**Three must-miss controls, all correctly silent:** `743` on the method page (0 in text and raw),
`Atualizado em` on the FAQ (0 in text and raw), the long-shape results path as an `href` on the area page
(0 in raw).

**Guardrails (#19).** Carried: *this piece makes no claim about whether that promise was kept*; *it does
not say why any link is dead*; *six links on one region of one page bound nothing about a register of this
size*; *adhered and represented are not the same predicate, and the register does not bridge them*. The
one guardrail that was **missing** is item 4 above — the piece disclaimed register-wide knowledge in its
close and asserted it in its lead.

**Schema caps, both editions, counted here and not carried:** EN title **49**/100, dek **192**/200; AR
title **47**/100, dek **186**/200. Both frontmatters parse; **14 keys each**, `sources` 7 and `related` 3
in both, the three rails byte-identical between editions.

**Flag state (#18).** `approved: false` in both editions. The pair is still in `content-drafts/drafts/`
and has **not** entered `web/src/content/`, which is cell 7's move. Nothing of this piece reaches `dist`.

**Rails resolve.** All three targets are `approved: true` in **both** editions, and their inbound counts
re-derived from disk at this desk are Brazil **8**, Uruguay **5**, Hong Kong **3** — matching the brief's
cell-1 arithmetic exactly. The brief's standing instruction holds: **cell 8 must not write a reciprocal
from the Brazil piece**, which is already two over the practice cap.

**Portuguese diacritics (brief ruling 7).** Swept both files for nine stripped forms. Every hit is either
a URL path, which the register itself writes in ASCII, or cell 2's own description of the defect it
repaired, quoted in backticks. **And this cell folded one itself** — `'area de resultados'` in its own
replacement text for the FAQ annotation — caught by running the sweep on its own output rather than on
the file it inherited, and repaired before the commit. *Third desk in three days to commit this fold and
the second to catch it in its own hand; the cause is the commit-message ASCII rule reaching where it does
not belong, which `CLAUDE.md` names and which naming does not prevent.*

**Envelope.** The body is **1,364 words** against the brief's 1,300, from 1,303 at cell 5. **All 61 added
words are corrections** and the overrun is taken rather than paid for by cutting evidence — the Brunei
precedent, third application. The Arabic is **1,104** from 1,037. Both self-describing counts in the
draft headings were stale after the repairs and were updated.

## Considered and deliberately NOT changed

- **`So the pages Inep has kept current are the two its own links reach`.** Read strictly this
  generalises over a register the piece has not enumerated. It stands, because the sentence sits inside a
  section that has just tabled the four pages it is about and the referent is the four; an edit here
  would buy precision the context already supplies. **Named so the next reader does not have to find it
  twice.**
- **The region digests themselves.** They are re-measured and recorded, not re-declared: the morning
  figures stay in both annotations as the morning's record. Replacing them would destroy the only
  evidence that the handle moves.
- **The PDF.** Not opened, per the brief's ruling 1, and this cell did not open it either.

## What cell 7 inherits

1. **Hero still and og card owed**, plus the pair's move into `web/src/content/**` with
   `approved: false` and both assets withheld from `dist`.
2. **The annotation provenance bill is NOT yet measured.** `qa_annotation_figures` will count every
   digit-bearing quantity in these two annotations, and this pair's annotations are unusually
   figure-dense for a non-numeric piece: six region byte counts twice over, seven page-length ranges,
   five date stamps, four digests and the 26-byte 404 bodies. **Measure it at cell 7 and pay it on a
   flags-flipped scratch tree before the flag moves** — six consecutive flips have cost nothing at the
   gate by doing exactly that.
3. **The `desc` of the still and both `hero.alt` fields are the one served prose no editorial cell is
   pointed at.** Five asset-prose defects in eight days. Whatever the drawing measures, the sentence
   about it is checked against the coordinates.
4. **No `edition: 8` piece may ship before Monday 2026-12-14**, and Edition 08's registry row has a floor
   of two approved pieces. Rows 1 and 2 are the floor; this row is the slack the directive asks for.
