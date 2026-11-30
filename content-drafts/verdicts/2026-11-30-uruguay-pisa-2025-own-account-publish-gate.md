# Publish gate — `2026-11-28-uruguay-pisa-2025-own-account` · cell 8 · 2026-11-30

**Edition 06's EIGHTH piece, and the directive's floor of one a day met on all FIVE days this edition has
existed.** The floor of six was met on 2026-11-28 and the target of seven on 2026-11-29; this is the second
piece to ship above the target, with six days of window left.

**The recorded order was executed, not re-decided.** The 2026-11-29 weekly review, the 11-29 daily run and
both 11-29 content runs all wrote the same plan: *Uruguay 11-30, Mongolia 12-01, Brunei 12-02 — an order the
corpus fixes rather than the run choosing.* This run is the day that plan named. Four consecutive runs told
the next one that this flag was its first job; it was.

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-11-28-uruguay-pisa-2025-own-account-brief.md` | 2026-11-28 |
| 2 EN draft | `content-drafts/drafts/2026-11-28-uruguay-pisa-2025-own-account.md` | 2026-11-28 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-11-28-uruguay-pisa-2025-own-account.md` — **PASS** | 2026-11-28 |
| 4 AR composition | `content-drafts/drafts/2026-11-28-uruguay-pisa-2025-own-account-ar.md` | 2026-11-28 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/…-arabic-gate.md` — **APPROVED** | 2026-11-28 |
| 6 Verifier | `content-drafts/verdicts/2026-11-28-uruguay-pisa-2025-own-account-verification.md` — **PASS with two corrections, both applied in-run.** All four Uruguayan registers re-fetched DIRECTLY and all four reproduced; the first Ed06 piece verified without an archive in the loop | 2026-11-28 |
| 7 Still + og card | `web/public/stills/` and `web/public/og/` | 2026-11-28 |
| 8 The flag | **this document** | 2026-11-30 |

## B. The five standing checks

1. **Editor and Arabic verdicts on file** — yes, both, with the Verifier's between them. Cell 6 PASSED on
   first reading, which is only the second time in this edition (Qatar was the first).
2. **Hero still and share card on disk** — yes, and now *served* rather than withheld. **Both were looked
   at rather than assumed** (the 2026-08-18 rule), and the still was read against its own alt text line by
   line: three uprights at x = 400 / 520 / 640 rising from a true-zero rule at y = 520 to y = 176 / 160 / 142,
   which is **0.85 px to the score point against 404.9, 423.2 and 444.5** — the register's own three figures,
   re-derived here from the geometry rather than taken from the `desc`. Tallest at the right and shortest at
   the left, as the alt says. Two 18 px marks at **one shared y of 118**, one ink and one orange, centred over
   the tallest upright alone; nothing above the other two. The og card is valid **1200×600**, five PNG chunks,
   **all CRCs correct**. And the still is **clean of the #163 colour claim** — checked, because the 11-29
   evening run found that claim still live in four stills three of which were already served, and *an asset
   is served bytes too.*
3. **`astro build` clean with the flags already flipped** — run **before** this commit was written, which is
   the rule the UAE flip earned on 2026-11-28. It earned its keep for the third consecutive flip: see §D.
4. **Assertions green** — the full postbuild set, plus the **twelve build-job gates run locally out of the
   workflow file** (`npm run gates`, CLEAN, 12 of 12), so the local gate set is the deploy's gate set.
   **40 of 43 gate the deploy.**
5. **Held-slug leak** — the invariant **inverts** at a flip (the 2026-08-09 rule), so it is asserted in both
   directions. `qa_pair_frontmatter` reads **56 pairs, 54 approved, 2 held** (was 56 / 53 / 3), and
   `qa_held_assets` is **CLEAN at 2 held slugs, 54 approved, 108 control assets** — so this piece now
   contributes bytes and the two still held contribute none.

## C. The rail step — and the hub decline STOPS BEING A DEFERRAL TODAY

The 2026-11-27 amendment is binding: at cell 8 the forward edges are derived from the piece's **own final
`related:`**. Three slugs, so three reciprocal edges were owed. **Two were written, in both collections —
four file edits — and the third is declined:**

| Older piece | Rails before | After | Note |
|---|---|---|---|
| `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | 5 | **6** | written, **exactly at the cap** |
| `2026-11-27-uzbekistan-pisa-2025-only-in-students` | 3 | **4** | written, under the cap |
| `2026-11-26-pisa-2025-three-lists-of-risers` | **6** | **6** | **DECLINED — the third consecutive decline** |

**The UAE gate deferred this, the Saudi gate deferred it and named the 2026-11-29 weekly review as the right
desk, and the Uzbekistan gate deferred it a second time while writing that *a decline taken twice in two days
is a de facto rule nobody voted for*. The weekly review ran on 2026-11-29 and did not take the question up.**
So the deferral target has now passed without an answer, and a fourth deferral would make the Uzbekistan
gate's own warning come true. The plan file says every call inside it is the Manager's and the Editor's to
make. **This desk makes it, and the answer is: the cap holds at six, the decline is the convention's
settled answer rather than a waiting room, and the thing that was actually missing is named below.**

**Why not raise the cap.** The cap is **reader-facing, not structural** — measured here rather than assumed:
`RelatedReading.astro` renders *every* resolvable slug with **no slice and no limit**, and
`content.config.ts` declares `related: z.array(z.string()).optional()` with no `max`. So nothing would have
stopped a seventh rail, and the only thing six protects is the reader at the foot of a page. Raising it for a
hub makes the opener's rail grow with the edition — ten items by 6 December on the one piece most likely to be
a reader's first. *The convention is a judgment about how long a "continue reading" list can be before nobody
finishes it, and an edition getting bigger is not an argument that a reader got more patient.*

**Why not displace, which is the sharper half.** Displacing the hub's oldest edge is **deleting a published
inbound path**, and the hub's six rails are *themselves* forward edges that earlier flips wrote under this
same convention. Buying Uruguay's inbound path by deleting Thailand's or Bahrain's is not a gain, it is a
transfer — and item 72's whole diagnosis is that forward edges are scarce *because nothing ever goes back*.
**A convention that funds each new edge by destroying an old one has a constant edge count and calls it
growth.**

**What the decline actually costs, measured.** The corpus-wide rail distribution: **2 rails ×8, 3 ×15, 4 ×8,
5 ×7, 6 ×18, and nothing above 6** — so eighteen pieces sit exactly at a ceiling that no code enforces, which
is what an honoured convention looks like. A reader on the edition's opener has no link to Uruguay, to Saudi
Arabia or to Uzbekistan; **all three reverse edges exist**, so each pair is connected in one direction, and
the opener is reachable from both home pages and both editions pages.

**And the thing that was missing is not a seventh rail. It is that an article page does not link to its own
edition.** `/editions/` already groups **every approved piece by edition number** and so carries Edition 06's
complete set — Uruguay included from today — but the only route to it from an article is the **site header**,
not the page. Grepped and confirmed: `[...slug].astro` mentions `edition` nowhere. **A hub's rail is a
hand-curated list of six; an edition block is a generated list of all of them, and the second scales where
the first cannot.** Raised on the standing queue as the repair that retires this question for Editions 07 to
10 instead of re-asking it at every flip. *Three gates asked for a bigger bucket; the answer is that the
bucket was the wrong instrument.*

## D. What the flip-time build found — THREE gates, and the third one found a real defect in a served-to-be body

The build ran four times before it exited 0. **The first two failures are the structural fact the UAE flip
named: a gate scoped to the approved corpus is blind to a held piece, so a flip is the first moment it is
asked anything at all about that piece. The third is different, and it is why this section is worth reading.**

| Order | Gate | What it said | Cleared by |
|---|---|---|---|
| 1 | `qa_claim_registers --check` | **4 cited registers with no archive row** — all four Uruguayan | the network `--emit` half. Three came back **archived** (`pisa.anep.edu.uy/` snapshot 2026-05-19, `/Informes_nacionales` 2026-03-17, `/equipo` 2025-08-10, all 200) and **the executive report came back `live-only`: no archive anywhere holds it.** Register now **390 rows** |
| 2 | `qa_citation_identity --check` | **4 registers supplying a quoted identity token with no row** | the network `--emit` half — and it did not merely clear, it **found a defect**. See below |
| 3 | `qa_annotation_figures` | **44 annotation quantities** over **26 distinct tokens**, neither printed in a body nor carrying a provenance | **26 rows written BY HAND**, as #114 requires. The tool never seeds its own register |

**GATE 2 FOUND A DEFECT, AND IT IS THE FIRST TIME THIS GATE HAS CAUGHT ONE OF OURS AT A FLIP.** Two of the
four registers came back **`partial`** — some tokens found, some `absent` — and the pattern of the absences
was the diagnosis: `'…de 15 anos de educacion media'` **absent**, `'…de 15 años de educación media'`
**found**; `'Volumen 5 Logros en matematica'` **absent**, `'Volumen 5 Logros en matemática'` **found**.
**The English edition's annotation had stripped the diacritics out of its Spanish quotations.** It is a
quotation that is not verbatim, which is #46's subject exactly.

**The channel asymmetry is what makes it a defect rather than a convention.** Measured across all four
channels of this one piece: the **EN body** carries every Spanish span correctly accented (`áñóú`), the
**AR annotation** carries every one correctly accented, and **18 other EN files in the corpus carry accented
Latin in their own frontmatter** — including `2026-05-31-uruguay-eduia-lab-ceibal` and
`2026-07-07-chile-simce-return`. Only the EN **annotation** of this piece folded them. *One file, four
channels, and three of them already had it right — so this was not a house convention, it was one channel
written in the commit-message register.*

**Six repairs, each read against the register rather than inferred:** `matemática` ×3, `años`, `educación`,
`áreas`, and the institution's own name **`Administración Nacional de Educación Pública`** — that last one
confirmed by fetching `pisa.anep.edu.uy` live in this run, which prints exactly that form, and the same
file's **body already carried the accented form**, so the annotation was the odd one out inside its own
document. **After the repair all three HTML registers read `confirmed`**, up from `partial / partial /
confirmed`. The fourth is `unreadable-format`: the instrument cannot read a PDF, so the five spans from the
executive report are **outside its reach entirely** — which is ruling #163's shape a fourth time in a week,
and those spans are carried by cell 6's character-by-character comparison instead.

**And the register half of gate 1 is worth naming rather than ticking.** The executive report is
**`live-only` — no archive holds a snapshot of the document this piece's spine rests on.** The origin answers
200 to this runner today, and the annotation declares **6,397,306 bytes and sha256 `88bdb975…de1`**, which the
Verifier reproduced to the byte and to the hash by an independent direct re-fetch. So a reader can confirm
they are holding the same document; what no reader can do is recover it if ANEP takes it down. *Recorded
because the piece's whole finding is that this register exists, and the one thing we cannot do is guarantee
it keeps existing.*

**What the 26 hand rows ARE is the inverse of every previous flip in this edition, and that is a finding
about the piece.** Saudi's thirteen rows and Uzbekistan's twelve were almost entirely provenance apparatus —
capture timestamps, their minute and second fields, archive byte counts, ruling numbers — with *exactly one*
real figure about education between them. **Six of this piece's twenty-six are POSITIVE READS**: the byte
lengths of all four Uruguayan registers, the executive report's 76 pages, and its hash-bearing length. The
reason is the piece's own subject: **it is the first of Edition 06 whose national register answers**, so its
citations describe documents this desk fetched rather than captures it had to settle for. Recorded as
licence **a5** on the register. The other twenty are sixteen apparatus rows and four comma-split or
identifier fragments — including `9, -7` and `11, -10`, the two clocks, **both of which the body prints in
full with the register's own U+2212 minus sign**, read as single tokens only because the annotation lists
them with commas. Same class as Uzbekistan's `49.7, -42.5`. **Nothing in this piece is printed only in an
annotation.**

## C2. Item 169's class was checked, because this piece is the one that raised it

The Uruguay verdict of 2026-11-28 raised queue item **169**: *this corpus cites its own pieces by TITLE in
running prose, and nothing checks a title against the piece it names — the one claim in the corpus with no
checker at all.* **This piece's opening sentence names six Madār pieces by title in each edition**, so the
check was written by hand for this flip and run against the titles on disk.

**It found one of six wrong in each edition — the same one.** The body cited the Uzbekistan piece as
*The largest movement in the chapter* and «أكبرُ حركةٍ في الفصل», while the titles on disk are
*The largest movement in the chapter, **printed only in halves*** and «أكبرُ حركةٍ في الفصل، **لا تُطبَع
إلّا مقسومة**». The cited string is a **true prefix** of the real title and names the right piece, so it is a
truncation and not a falsehood — **but it is set in the same italics as the five exact titles beside it in one
sentence**, which makes it read as a quotation of the whole thing. Repaired in both editions to the full
title. **Six of six now exact, both editions.**

*The cause is visible and it is correction 1 of this piece's own verdict: that correction replaced a stale
Uzbekistan title with the head of the new one and stopped at the comma. A repair that fixes the piece it was
sent to and leaves a smaller instance of the same class is the shape `#113` named — and the instrument that
would have caught it is item 169, which this piece raised and nobody has built.* The ad-hoc check is 20 lines
and its result is in this gate; item 169 stays open, with its first measured hit rate: **1 of 6.**

## E. What ships

**"Uruguay printed the number the report did not"** · `2026-11-28-uruguay-pisa-2025-own-account` ·
EN title 45/100, dek **186**/200; AR title 41/100, dek **170**/200; `edition: 6`. AR: «أوروغواي طبعت الرقم الذي لم يطبعه التقرير».

The finding: **for the first time this edition, a country's own account of PISA 2025 can be read in served
text and put beside the OECD's.** Uruguay's national PISA programme published an executive report, three
volumes and a technical report dated **September 2026**, the month the OECD launched, and `pisa.anep.edu.uy`
answers this runner **200**. Where the two accounts overlap **they agree**: Table I.2.3 gives Uruguay's
science mean as **445** against an OECD average of **482**, and the national report gives
**"fue de 444,5 puntos en ciencias, 423,2 en lectura y 404,9 puntos en matemática"** — *444.5 and 445 are one
number.* What the national register prints and the international one does not is the other two figures in
that sentence: **reading at 423.2 and mathematics at 404.9 have no counterpart anywhere in the chapter**,
because Chapter 2's fourteen numbered tables print **no reading mean and no mathematics mean for any
system** — the property this publication established on *Saudi Arabia's reading, up five and down eighteen*
and which two further in-house parses have since confirmed independently (I.2.3's four columns are the
overall science scale and three **science** subscales, re-derived at both the Mongolia and Brunei cell-6
verdicts). Both clocks point the same way for Uruguay: **I.2.6 gives 9, −7, −4 and I.2.9 gives 11, −10, −14**.

**Five pieces of this edition closed by naming doors that do not open. This is the sixth, and it is the one
where the door opened.**

**Verification: EN 6 of 6 register spans verbatim, AR 7 of 8 plus five correctly identified own-title
spans**, against four registers re-fetched directly. **One named human**, Laura Noboa, with the register's
own token `Coordinadora` carried verbatim in both annotations under #86 and #134 — **and that token was
re-confirmed live today** by `qa_citation_identity --emit`, which reads `/equipo` as `confirmed`.

**Served and verified in this run, in `dist`, before the commit:** EN page **57,823** bytes, AR page
**70,591** bytes, still **2,968** bytes, og card **1,257** bytes, **both URLs in `sitemap-0.xml`** with
reciprocal hreflang, and **three entries in each feed**.

**Edition 06: 8 of 6 — the floor exceeded, the target of seven passed, on 2026-11-30, with six days of
window left and two pieces behind it at 7 of 8 each.** The directive's floor of one a day is met on all
**five** days this edition has existed, and exceeded on two of them.

**Tomorrow, 2026-12-01: `2026-11-28-mongolia-pisa-2025-second-cycle`.** Its rail named this slug and is
unblocked by this flip. **Its flip cost is already measured and should be taken FIRST, not last: 103
annotation quantities owe provenance** — four times what this flip cost, and this flip's 26 rows took the
better part of an hour.
