# Publish gate — `2026-12-27-maldives-moe-two-founding-years`

*One school, two founding years, and a calendar only one edition keeps* / «مدرسةٌ واحدة، وسنتا تأسيسٍ،
وتقويمٌ لا تحفظه إلّا نسخةٌ واحدة»

**Shipped 2026-12-28 (Asia/Dubai)** at `9527c2e`, by the **first content run of the Dubai day** — the same
run that closed cells 6 and 7. **An untagged single**, like the Kuwait row of 12-27: it carries no
`edition:` field, so **no registry row moves and `web/src/lib/editions.ts` is not touched.**

**NOT a two-clock ship, and the control says so rather than the habit.** `TZ=Asia/Dubai … --date=short-local`
returns **2026-12-28** and the same command **without** `-local` returns **2026-12-28** as well: the flip
commit landed after 00:00Z, so both clocks name one day. The tally of nineteen two-clock ships, derived at
this morning's Edition 10 gate, is unmoved by this ship. *A two-clock ship is a reading for a run whose
window does not contain the boundary, and this run's window contains neither boundary — it opened at
2026-12-27 23:15:51Z = 03:15:51 +04 and is killed 06:15 +04.*

---

## 1. Why today, and why it is a surplus rather than a day

**2026-12-28's floor was met at 03:15 +04** by Edition 10's opening pair, two pieces in one commit. This is
therefore a **deliberate second ship on a covered day**, and the arithmetic that licenses it is the inverse
of the arithmetic that has governed most of this operation's flips:

- **Twelve rows stand at 7 of 8** after this one leaves the board — eight of them `edition: 10` and cleared
  to move from today, plus three untagged singles and one older row.
- **Edition 10's window has six days left** (29, 30, 31 December, 1, 2, 3 January) and needs **four more
  pieces** for its floor of six.
- So the board holds **five rows of surplus against the window's remaining days.**

*A floor already met is not a licence to spend the board — and the board is not what is scarce here. With
twelve rows against six days the binding risk is a row stranded past its window, not a day left uncovered,
and the standing sentence is written for the other case.* The row spent is the one whose gate is freshest
at this desk: its cell-7 bill is **hours** old, not days, which the 12-26 lesson says is already the
difference between a measurement and a prediction.

## 2. The build

`npm run build` — **exit 0, zero FAIL and zero REFUSED of forty, on the FIRST build with the flags already
flipped and the rails already written.** 26 OK/CLEAN/PASS verdict lines. `npm run gates` green on **all
twelve** build-job gates against the same `dist`, including `qa_held_assets` CLEAN, `qa_geo_fields` CLEAN
(the `COUNTRY_AR` row paid at cell 7 doing its work) and `qa_lastmod` PASS at 280 URLs.

| quantity | before | after | predicted at cell 7 |
|---|---|---|---|
| sitemap `<loc>` | 278 | **280** | **+2** ✓ |
| `dist/browse/*/*` | 43 | **43** | **+0, net facet change zero** ✓ |
| `qa_annotation_figures` | OK | **OK** | free ✓ |
| `qa_claim_registers --check` | CLEAN 605 | **CLEAN 609** | **+4** ✓ |
| `qa_citation_identity --check` | CLEAN 469 | **CLEAN 472** | **+3** ✓ |

**Zero provenance rows were hand-written at the gate**, because all twenty-five were written at cell 7 and
proved both ways there. *A flip cost measured two cells earlier is paid by a run with slack; a flip cost
discovered at the gate is paid by the day's publication.*

Both new URLs are in the sitemap and rendered on disk. **All twelve held slugs are absent from `dist` and
absent from the sitemap**, checked by name over the whole tree.

## 3. The rails

Four targets, **three with room and one at the cap of six.** All three permissible ones were written in
**both editions** and the declined one is written down:

| target | own rails | written | asserted on the rendered page |
|---|---|---|---|
| `2026-12-21-education-cannot-wait-two-totals-one-heading` | 4 → **5** | yes | EN and AR both name the new slug, related links 4 → 5 |
| `2026-12-26-kuwait-pirls-two-school-counts` | 4 → **5** | yes | EN and AR both name the new slug, related links 4 → 5 |
| `2026-12-19-luminos-sixty-two-counters-none-in-the-text` | 3 → **4** | yes | EN and AR both name the new slug, related links 3 → 4 |
| `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` | 6 | **declined at the cap, room 0** | — |

**Inbound at the new slug: 0 → 3 in EN and 0 → 3 in AR**, three times the inbound limb's minimum of one, and
**the injection was asserted to have changed the artefact** rather than assumed — all six rendered twins
were read back and each gained exactly one related link.

**The board was re-scored from disk after the writes and NO held row lost a target.** The board minimum is
**ONE**, at `2026-12-20-adek-eleven-nurseries-seven-names`, whose single permissible target is
`2026-05-27-uae-madrasa-tiktok` — **which this commit did not touch, and that is written down here so the
next flip knows it was protected deliberately.**

## 4. Two alarms this run manufactured, both of them splitters

Neither was a defect in the publication, and both are worth more than the number they produced.

**(a) A frontmatter splitter read an approved piece as held.** A board score reported
`2026-07-07-netherlands-doorstroomtoets` as a held row with **zero** permissible targets — which, had it
been true, would have been a stranded row this flip had to protect. It is `approved: true` in **both**
editions and has been since July, and it has pages in `dist` and entries in the sitemap because it is
*served*. The cause: the script split the file on the **substring** `---` rather than on a **line that is
exactly** `---`, so a `---` inside the frontmatter truncated the block above the `approved:` line.
**It was caught because the gate that cares disagreed with the script** — `qa_held_assets` is CLEAN and the
held-slug sweep found the piece's files in `dist`, which cannot both be true of a held piece. *This is
2026-12-27's own lesson at one more remove: that day's phantom ledger rows came from splitting a table row
on a spaced pipe, and this is the same mistake with a different delimiter, one day later.*

**(b) A greedy matching reported a row that cannot pay.** A first feasibility pass over the twelve held
rows returned **11 of 12** able to write a reciprocal rail back. A proper **augmenting-path maximum
matching** over the same graph, with each target expanded into its remaining slots, returns **12 of 12 under
the cap of six and 12 of 12 under the split cap of eight.** *A tally is not a matching — the 12-21 flip
earned that — and a greedy matching is not a maximum one, which is this flip's own narrowing of it. The
first pass assigns each row the first target it finds and never backs up, so one row claiming a scarce slot
reports the next row as stranded when a swap would have served both.*

## 5. What the piece says

Its finding is in the title and it is an absence with a date on it: the ministry's own account of itself
gives the school **two different founding years in its two editions** — 1659 in the Dhivehi and 1668 in the
English, each occurring exactly once in its own document and zero times in the other, counted in the raw
bytes in both directions on multiple fetches — and the Dhivehi edition carries **a calendar of bracketed
Hijri dates that the English edition does not keep at all.** Neither edition of this piece adjudicates the
founding year, converts or checks a single Hijri date, or explains either asymmetry. Those three
prohibitions are the brief's rulings 1 to 3 and they are what make the piece true rather than clever.

Cell 6 returned **FAIL WITH ITEMS** on three items and all three were applied in-run; its verdict is at
`content-drafts/verdicts/2026-12-28-maldives-moe-two-founding-years-verification.md`. Its cell-7 bill is at
`content-drafts/verdicts/2026-12-28-maldives-moe-two-founding-years-cell7-bill.md`.

**8 of 8. Served in both editions.**
