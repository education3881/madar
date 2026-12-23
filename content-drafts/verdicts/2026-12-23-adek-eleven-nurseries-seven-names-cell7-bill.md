# Cell 7 — the hero still, the og card, the pair placed, and the flip bill

**Piece:** `2026-12-20-adek-eleven-nurseries-seven-names`
**Edition:** 10, row 9
**Cell:** 7 of 8 — the still, the card, the pair in the collection, and the bill measured
**Desk:** the 2026-12-23 evening content run
**Date:** 2026-12-23 (Asia/Dubai; the runner's own clock reads 2026-12-23 UTC and the two agree
for every minute of this run, which opened 15:50:04Z = 19:50 +04 and is killed 22:50 +04 —
**this run crosses no Dubai midnight and every date in this file is one day in both clocks**)
**Outcome:** **CELL 7 FILLED. THE FLIP BILL IS MEASURED, PAID AND PROVED, AND THE PAGE COST WAS
PREDICTED FROM `taxonomy.ts` BEFORE ANY SITEMAP WAS READ AND LANDED EXACTLY.**

**The flag has NOT moved and may not move before 28 December**, which is the first day of this
piece's own edition window. What this cell leaves for cell 8 is the flag and the reciprocal rails,
and the rails are arithmetic that is already done below.

---

## 1. The hero still

`web/public/stills/2026-12-20-adek-eleven-nurseries-seven-names.svg`, **4,751 bytes**, XML
well-formed, drawn from the piece's own counts and from nothing else.

| Property | Value |
|---|---|
| viewBox | `0 0 1200 600` |
| ground | `#FAFAF7` |
| ink | `#0E1B2C` |
| orange | `#D94F2A` |
| stroke-width | `2.4` throughout |

**What the drawing says, and every number in it is the piece's own:**

- **Three short rules** at y = 93, 105, 117, each running x 200 → 332 — length **132**, pitch
  **12**. They are the register's own prose above its list, and they are short because the prose
  is short.
- **A clear band of 90** between the prose and the list, which is exactly **three times the list's
  own pitch of 30** — so the gap is measured in the units of the thing it separates rather than
  chosen.
- **Eleven long rules** at y = 207, 237, 267, 297, 327, 357, 387, 417, 447, 477, 507 — pitch
  **30**, every one running x 200 → 1060, length **860**. Eleven entries, every one the same width,
  because the register gives every entry the same fields.
- **Three brackets** at x = 140, arms running 140 → 180, spanning y 297–357, y 417–447 and y
  477–507. They are the three repeated names, and each spans exactly as many rules as that name has
  entries: **three, two and two**.
- **The arms stop 20 clear of the rules** at x = 200 and touch nothing, which is deliberate and is
  stated in the `<desc>` in those words: a bracket groups entries, it does not alter them.
- **Three of the eleven rules are ORANGE** — y = 237, 477, 507 — and they are the entries whose
  name does not carry the word *Nursery*. Eight ink, three orange, **eleven**.
- **Margins are symmetric and measured:** 93 above the first prose rule and 93 below the last list
  rule (600 − 507 = 93); 140 to the left of the brackets and 140 to the right of the rules
  (1200 − 1060 = 140).

**The `<desc>`'s own arithmetic was verified against the generated coordinates rather than
asserted:** 8 ink + 3 orange = **11**; brackets **3**; the rules no bracket spans are y = 207, 237,
267 and 387, which is **4**, and 4 + 3 = **SEVEN** — the title's own count, derived from the drawing
instead of copied into the prose beside it.

*This is the discipline the 2026-12-05 Lebanon gate and the 2026-12-09 China gate both earned the
hard way — an asset's description is the only served prose in this pipeline that no editorial cell
is pointed at, and the only defence is to compute the description from the file. Every relation
this `<desc>` asserts was read back out of the coordinates it describes.*

---

## 2. The og card

`web/public/og/2026-12-20-adek-eleven-nurseries-seven-names.png`, **868 bytes**, **1200 × 600**,
bit depth 4, colour type 3, **6 palette entries**.

**Generated canonically:** `cd web && node scripts/make-og-card.mjs
2026-12-20-adek-eleven-nurseries-seven-names` — the house generator, which rasterises the still at
density 200 and runs a palette pass. **An earlier card drawn in this same run with headless Chrome
(4,264 bytes) was DELETED unread**, because the RUNBOOK's rule is that the raster card is generated
from the still and never hand-drawn twice. *Two drawings of one picture are two things that can
disagree, and the second one is always the one nobody checks.*

**The card was PROBED rather than eyeballed. Twenty-one coordinates were read out of the PNG and
all 21 are as drawn:**

- cream at all four margins (above the prose, below the list, left of the brackets, right of the
  rules);
- ink at each of the three prose rules;
- ink or orange at every one of the eleven entry rules, each matching the still's own colour for
  that row;
- ink on both bracket verticals;
- cream in the 20-pixel clear gap between an arm's end and the rule it points at — **the one
  measurement in this drawing that would be invisible in a thumbnail and is the whole of the
  bracket's claim**;
- cream in the void between the prose block's right edge and the list's.

**No Pillow in this environment**, so the probe is a dependency-free PNG decoder written for this
cell (filter types 0–4, palette/4-bit and truecolour). *A probe that cannot be run is a probe that
was not run.*

---

## 3. The pair placed

| File | Bytes |
|---|---|
| `web/src/content/articles/2026-12-20-adek-eleven-nurseries-seven-names.md` | 33,558 |
| `web/src/content/articles-ar/2026-12-20-adek-eleven-nurseries-seven-names.md` | 47,692 |

Both at **`approved: false`**. Hand-off sections stripped from both — *the 2026-12-02 Iraq lesson,
that a draft's hand-off section is not served and a bill measured against a draft file understates
itself; the operand is the served body, and the served body is what is in the collection.*

`hero.alt` written in both editions **from the SVG's own coordinates**, which is the §0 row I
obligation discharged at the one cell that can discharge it: rows 207 through 507 at a pitch of 30,
three brackets spanning three, two and two, three orange rules, eight ink, and the arms standing 20
clear.

`level: ECE` is in `web/src/content.config.ts`'s enum; all three themes resolve in
`web/src/lib/i18n-geo.ts`; all three `related:` slugs resolve and are `approved: true` in **both**
editions.

---

## 4. The flip bill — measured on a flags-flipped tree, PAID, and PROVED

The three flip-sensitive gates are scoped to the approved corpus and are structurally blind to a
held piece, so the only way to read this bill before cell 8 is to flip the flags in the working
tree, run, and revert. That was done.

| Gate | Result with the flags flipped |
|---|---|
| `qa_claim_registers --check` | **CLEAN at 545 registers** — zero new |
| `qa_citation_identity --check` | **CLEAN at 414** — zero new |
| `qa_annotation_figures` | **FAIL — 7 quantities owing provenance** |

**The seven are two distinct tokens**: `200` six times, and `16` once.

**PAID with TWO register rows, not seven**, because `agents/stats/annotation-figures.json` is keyed
on slug plus token and **a slug is shared by both editions** — so one row answers a token wherever
it occurs in either language. Entries **1,797 → 1,799**. Both rows carry substantive provenance: the
`200` is the HTTP status this desk read from all three registers on four separate dates, and the
`16` is the sixteenth of the register's own list.

**Re-run with the flags still flipped: `qa_annotation_figures` OK — 3,366 of 3,366 registered.**

**One finding recorded and NOT repaired here**, because it is not this piece's defect and this cell
may not change a gate: the `16`'s companion token `17` passes the gate's `in_body` limb **for the
wrong reason** — the digits occur in both bodies inside the date `2025-12-17`, which is ruling #62's
boundary. Handed to the quality function as an observation, not fixed by the cell that found it.

*A bill measured at cell 7 is paid by a run with slack; a bill discovered at cell 8 is paid by the
day's publication. The 2026-12-02 Brunei flip red three gates on a bill three artefacts said was
already paid, and the 2026-12-02 Georgia flip twelve hours later red nothing on a bill that was
measured AND proved. This cell did it in the Georgia order.*

---

## 5. The page cost, derived before any sitemap was read

`web/src/lib/taxonomy.ts:109-114` holds the facet bars, and they are arithmetic rather than a
guess: a `region` page is emitted at `n >= 1`, a `topic` page at `n >= 2 && n < total/2`, and a
`country` page at `n >= 2`.

Tallied over the approved corpus twice, with and without this piece:

| Quantity | Without | With |
|---|---|---|
| approved pieces | 84 | 85 |
| emitted facet pages | **35** | **35** |

**Net facet change ZERO. Nothing gained and nothing lost. Predicted page cost: +2 — the piece's own
two article URLs and nothing else.**

The one facet that moves at all is `topic/national identity`, which reaches **n = 1** with this
flip and therefore stays below the `n >= 2` topic bar. *A theme crossing either bound moves the page
count independently of the pieces added, and crossing the upper bound DELETES a page — which is how
the 2026-12-10 kindergarten flip came in two under its own prediction. Both bounds were checked.*

**CONFIRMED: the flipped build served a sitemap of 258 against the held build's 256. Exactly +2.**

---

## 6. The reciprocal rails — the arithmetic cell 8 does not have to re-do

`qa_body_links.py:217` builds `inbound` over approved pieces only and fails any approved piece with
`inbound == 0`, printing *no piece points at it*. So a flip with no rail written back reds one of
the twelve build-job gates and strands the day, and **the rail bill is payable only in the flip
commit or after it — it cannot be pre-paid.** What CAN be pre-paid is the arithmetic, and it is
here.

| Target | Outbound now | After a reciprocal | Permissible? |
|---|---|---|---|
| `2026-12-12-fe-y-alegria-thirteen-years-ten-entries` | 5 | 6 | **YES**, at the cap of six |
| `2026-05-27-uae-madrasa-tiktok` | 4 | 5 | **YES**, with room |
| `2026-06-10-rak-iqra-arabic-diglossia` | 6 | **7** | **YES, under the 2026-12-20 SPLIT CAP of eight only** |

**All three were written in both editions on the scratch tree and the build came back exit 0 with
zero red of forty at sitemap 258.** The injection was asserted to have changed the artefact rather
than assumed to have: `2026-05-27-uae-madrasa-tiktok` serves **5** related links in both editions
where it served 4, `2026-06-10-rak-iqra-arabic-diglossia` serves **7** where it served 6, and the
new slug appears in all six rendered twins of the three targets.

**The 2026-12-23 growth finding is applied and it names the target:** a cell 8 spends its reciprocal
slot on the **lowest-inbound** permissible target rather than on whichever has the most room, and
over these three that is `2026-05-27-uae-madrasa-tiktok` at inbound 5.

**THE CONTESTED SLOT IS WRITTEN DOWN, which is the mechanism that has protected a held row's last
target four times in this operation's record and costs nothing to execute:**
`2026-12-21-education-cannot-wait-two-totals-one-heading` — assigned by the ledger to ship
**2026-12-25** — holds **exactly ONE** permissible target under the cap of six, and it is
`2026-12-12-fe-y-alegria-thirteen-years-ten-entries`, which is one of this piece's three. **Under
the 2026-12-20 split cap of eight that target still holds room after both rails**, so nothing is
stranded either way — but cell 8 should know that this is a slot somebody else needs, and that
spending it is only free because the split cap exists.

*A rail cap is a property of the board on the day and not of a piece. This piece ships on or after
28 December and the board will have moved; the instruction to cell 8 is to RE-COUNT from disk, not
to trust this table.*

---

## 7. The two builds

| Build | Flags | Rails | Exit | Sitemap | Red of forty |
|---|---|---|---|---|---|
| control | held | none | **0** | **256** | **0** |
| maximal flip | both true | all three | **0** | **258** | **0** |

The control's 256 is **identical to the live origin's**, read at the top of this run with
`qa_prior_publication --observe` (run `51329391770`, head `e312f8ded68d`, conclusion **success**,
strand **0**).

**With the pair held, `2026-12-20-adek-eleven-nurseries-seven-names` reaches `dist` ZERO times** —
no page, no sitemap entry, no feed item, and **both assets withheld**: `dist/stills/2026-12-20-adek*`
and `dist/og/2026-12-20-adek*` do not exist. The four standing assertions that make a held piece
invisible are doing their work on this piece's own bytes.

**The scratch tree was then REVERTED and the revert PROVED:** `web/src/content` restored from a
pre-injection copy, both flags back to `approved: false`, and `git status --short web/src/content`
returning exactly two lines, both of them the new untracked files of this cell — **no injected rail
survives anywhere and no stale `approved: true` exists under `web/src/content`.** The held build was
then re-run on the restored tree and came back exit 0 at sitemap 256 with the assets withheld again.

*The 2026-12-04 probe that red `qa_pair_frontmatter` instead of the gate it was aimed at is the
reason this paragraph exists: a scratch tree that is not proved reverted is a defect waiting for
whichever run commits next, and it reads exactly like a clean one.*

---

## 8. What this cell did NOT do

- **It did not move the flag.** The row ships on or after 2026-12-28, the first day of Edition 10's
  window. Cell 8 is the flag plus the rails, and nothing else.
- **It did not touch `web/src/lib/editions.ts`, and the reason is COUNTED rather than assumed:**
  Edition 10 holds **nine rows and every one of them is `approved: false`**, so no Edition 10 piece
  is served and whichever of them flips first OPENS the edition. **The registry row therefore does
  move — in the opening commit, at cell 8 — and `qa_selector_coverage` limb 1 reds when the
  `current` edition holds exactly one approved piece, so the row's floor of two means this piece
  cannot open Edition 10 alone.** If it is the first to flip, cell 8 must pair it; if another row
  flips first, cell 8 touches no registry row at all. *A tag is not a deadline and a tag is not an
  opening either — the question is what is already served, and it is derivable in one command.*
- **It did not change a gate.** The `17` finding in §4 is handed on rather than fixed.
- **It did not re-render the still to fit its own description.** Every relation the `<desc>` asserts
  was read back out of the coordinates; nothing disagreed, so nothing moved. *The 2026-12-06
  Malaysia rule: when the prose and the drawing disagree, the one made of measurements wins, and a
  re-render nothing requires is a new chance to break what works.*
