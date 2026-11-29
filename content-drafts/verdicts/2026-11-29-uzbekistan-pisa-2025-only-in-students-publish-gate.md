# Publish gate — `2026-11-27-uzbekistan-pisa-2025-only-in-students` · cell 8 · 2026-11-29

**Edition 06's SEVENTH piece, which is the founder directive's TARGET of one a day reached, seven days
before the edition's window closes.** The floor of six was met on 2026-11-28; this is the first piece of
this edition to ship above it.

## First: the hold of 2026-11-28 is SPENT, not lifted, and the difference matters

Yesterday's evening content run held both gate-ready pieces and wrote the reasoning into the ledger so
this run would not re-decide it. **That reasoning is quoted and then applied rather than re-argued:**

> 2026-11-28's floor was **already met twice** before this run began … Flipping Uzbekistan tonight would
> have put a **third** piece on a day that was already safe and left **one** gate-ready piece to cover
> 11-29, with nothing behind it for 11-30. Holding both covers **both** days.

**Nothing in that has gone false. It has come due.** The hold was a conditional judgment whose condition
was *the day 11-28 is already safe*, and 11-29 is a different day with nothing on it. The recorded plan
named this piece as 11-29's ship, by name and in order, and this run executes that plan. *A hold that is
executed on the day it named is not a decision a later run gets to re-take; re-opening it would be the
error the ledger note was written to prevent, arriving from the other direction.*

**And the ordering constraint that fixed the order is now DISCHARGED.** The row's recorded blocker was
that its `related:` rail names `2026-11-27-saudi-pisa-2025-two-clocks-disagree`, held at the time, so a
flip would put an approved page's forward rail on a slug the build does not serve. Saudi shipped on
2026-11-28. **All three rails re-checked against their own `approved:` on disk in this run, both editions
each — six readings, all `true`** (`pisa-2025-three-lists-of-risers`, `saudi-pisa-2025-two-clocks-disagree`,
`uae-pisa-2025-all-three-lists`). The constraint is measured discharged, not remembered discharged.

**The day after this is covered**: `2026-11-28-uruguay-pisa-2025-own-account` at 7 of 8, whose own rail
names *this* slug and is unblocked by this flip — which is the ordering the corpus fixed, now running
forward one step — and `2026-11-28-mongolia-pisa-2025-second-cycle` at 6 of 8 behind it.

## A. The eight cells

| Cell | Artefact | Date |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-11-27-uzbekistan-pisa-2025-only-in-students-brief.md` | 2026-11-27 |
| 2 EN draft | `content-drafts/drafts/2026-11-27-uzbekistan-pisa-2025-only-in-students.md` | 2026-11-27 |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-11-27-uzbekistan-pisa-2025-only-in-students.md` — **PASS** | 2026-11-27 |
| 4 AR composition | `content-drafts/drafts/2026-11-27-uzbekistan-pisa-2025-only-in-students-ar.md` | 2026-11-27 |
| 5 Arabic Editor's gate | `content-drafts/verdicts/ar/2026-11-27-uzbekistan-pisa-2025-only-in-students-arabic-gate.md` — **APPROVED**, seven corrections, span count identical before and after | 2026-11-28 |
| 6 Verifier | `content-drafts/verdicts/2026-11-28-uzbekistan-pisa-2025-only-in-students-verification.md` — **FAIL WITH ITEMS on the central claim**, spine repaired under `-editor-disposition.md`, **re-verification PASS in the same run**. Ruling **#162** | 2026-11-28 |
| 7 Still + og card | `web/public/stills/` and `web/public/og/` | 2026-11-28 |
| 8 The flag | **this document** | 2026-11-29 |

## B. The five standing checks

1. **Editor and Arabic verdicts on file** — yes, both, with the Verifier's between them, and the Verifier's
   is the only one in this edition that had to be taken twice. The second verdict is read as the live one
   and the first is read as its reason.
2. **Hero still and share card on disk** — yes, and now *served* rather than withheld. The og card was
   **looked at rather than assumed** (the 2026-08-18 rule): valid 1200×600, all five PNG chunks CRC-correct,
   and the drawing it carries is the one the alt text describes — the long orange upright descending more
   than twice the depth of the ink upright beside it, the six-pixel mark above the rule at the far left,
   and **the two dotted empty rectangles standing on the rule with nothing inside them.**
3. **`astro build` clean with the flags already flipped** — run **before** this commit was written, which is
   the rule the UAE flip earned on 2026-11-28. It earned its keep again: see §D.
4. **Assertions green** — the full postbuild set, plus the **twelve build-job gates run locally out of the
   workflow file** (`npm run gates`, CLEAN, 12 of 12), so the local gate set is the deploy's gate set.
   **40 of 43 gate the deploy.**
5. **Held-slug leak** — the invariant **inverts** at a flip (the 2026-08-09 rule), so it is asserted in both
   directions rather than one. `qa_pair_frontmatter` reads **55 pairs, 53 approved, 2 held** (was 55 / 52 / 3),
   and `qa_held_assets` is **CLEAN at 2 held slugs, 53 approved, 106 control assets** — so this piece now
   contributes bytes and the two still held contribute none.

## C. The rail step, and the hub is DECLINED A SECOND TIME — which is now a pattern, not an omission

The 2026-11-27 amendment is binding: at cell 8 the forward edges are derived from the piece's **own final
`related:`**, not from cell 1's list. Three slugs, so three reciprocal edges were owed. **Two were written,
in both collections — four file edits — and the third was DECLINED:**

| Older piece | Rails before | After | Note |
|---|---|---|---|
| `2026-11-27-saudi-pisa-2025-two-clocks-disagree` | 4 | **5** | under the cap |
| `2026-11-26-uae-pisa-2025-all-three-lists` | 4 | **5** | under the cap |
| `2026-11-26-pisa-2025-three-lists-of-risers` | **6** | **6** | **DECLINED — no edge written** |

**The decline is the same one the Saudi flip made yesterday, for the same reason, and that is the fact
worth recording.** The edition's opener reached the convention's cap of six on the UAE flip of 2026-11-28;
that gate handed the question forward because *answering it inside a flip commit would be a rail policy
invented at the one moment nobody can review it*, and the Saudi gate declined on the same ground and named
**2026-11-29's weekly review** as the shortest possible wait for the right desk.

**That review had not run when this gate was written**, so this run does not pre-empt it. But a decline
taken once is a deferral and a decline taken twice in two days is a **de facto rule nobody voted for** —
which is exactly how `CLAUDE.md`'s *a habit, not a gate* defect forms. So this gate hands the weekly review
a sharper question than the Saudi gate could:

> **The hub's degree is now a function of the edition's size, and the edition is not finished.** Every
> piece of Edition 06 points at `pisa-2025-three-lists-of-risers`, because it is the edition's opener and
> the one piece the others are all follow-ups to. Four pieces have now been owed a forward edge from it and
> **two have been refused one**. Three answers remain defensible — raise the cap for a hub, displace its
> oldest edge, or keep declining and say so in the convention — and **the cost is no longer one inbound
> path on one piece for one day. It is two, and it compounds once per ship for the rest of this edition.**

**What the decline costs, stated rather than hidden:** a reader on the edition's opener has no link to this
piece or to Saudi Arabia. Both reverse edges exist, so each pair is connected in one direction, and the
opener is reachable from both home pages and both editions pages. Recorded because an omission nobody
writes down is how a convention becomes a silent rule.

## D. What the flip-time build found — TWO gates, and one of them is the class's cheapest instance yet

The build ran three times before it exited 0. **Both failures are the structural fact the UAE flip named:
a gate scoped to the approved corpus is blind to a held piece, so a flip is the first moment it is asked
anything at all about that piece.**

| Order | Gate | What it said | Cleared by |
|---|---|---|---|
| 1 | `qa_claim_registers --check` | **1 cited register with no archive row** — `gov.uz/oz/edu`, the Uzbek state portal | the network `--emit` half, which is what it is for. It came back **archived, snapshot 2026-11-16, HTTP 200.** Register now **386 rows**: `archived 314 · live-only 49 · walled-no-snapshot 10 · ours-git-archived 10 · cited-as-archive 2 · GONE 1` |
| 2 | `qa_annotation_figures` | **23 annotation quantities** neither printed in a body nor carrying a provenance | **twelve rows written BY HAND**, as #114 requires, each naming where the figure was read from. The tool never seeds its own register |

**One of the two cleared in the publication's favour in a way worth naming.** The piece's closing section is
an account of Uzbek doors that do not open — `uzedu.uz` redirecting to a portal with no occurrence of
`pisa`, `stat.uz` at 403, `pisa.uz` not resolving — and the gate's answer is that **the portal as this piece
read it is archived, snapshot 2026-11-16.** So the one claim in the piece that is about an absence rather
than about a figure is itself re-verifiable by a reader. *A negative finding needs a snapshot more than a
positive one does, because the register it describes is the register most likely to change without telling
anyone.*

**The twelve hand rows are 23 reds because the register is keyed by slug and token, not by edition** — the
same provenance clears both editions, and the EN edition carries one token the AR does not. **And what the
twelve rows ARE says the same thing the Saudi flip's thirteen said, one day later and with no
counterexample:** two archive capture timestamps, three of their minute and second fields, two byte counts
of archive objects, one ruling number (#161), two chapter table labels the tokeniser read as decimals
(`2.4`, `2.11`), one comma-split fragment of a table row, and **exactly one real figure about education** —
Latvia's `+11.4`, the opposite end of the table whose largest movement is this piece's subject. *Eleven of
twelve annotation quantities this gate stopped on are the provenance apparatus ruling #161 requires,
counting itself.* That is the cost of documenting where a figure came from, and it is recorded rather than
resented.

**`qa_citation_identity` stayed green, where it red on the Saudi flip.** The difference is the self-citation:
Saudi's annotations cite this publication's own earlier pieces and so introduced quotation-bearing registers
with no reading on file. **This piece cites no Madār page** — it is the first in this edition whose entire
register set is somebody else's — so the gate had nothing new to ask about.

## E. What ships

**"The largest movement in the chapter, printed only in halves"** · `2026-11-27-uzbekistan-pisa-2025-only-in-students`
· EN title 59/100, dek **198**/200; AR title 43/100, dek **183**/200; `edition: 6`.

The finding, after the spine repair ruling #162 required: PISA 2025 measures Uzbekistan's movement in both
of its units and prints the larger one **only in halves**. Table I.2.8 gives **−46.1 percentage points** in
low performers in science, the largest movement in a table of seventy-six entries, against an OECD
average-35 that went *up* 1.2. The score-point change is printed **twice and never whole** — I.2.12 at **+85
for girls and +80 for boys**, I.2.10 at **+85 for disadvantaged and +87 for advantaged students**, the
largest row in each — while Tables I.2.6 and I.2.9, the two that would print it as one figure, have no Uzbek
row, **I.2.6 because its note asks for all three subjects at once and not because the system is short of
science.** The negative claim now ships with its own enumeration: every cell reading `Uzbekistan` across all
fourteen numbered tables, **eight of fourteen**, named in `sources[]` in both editions.

**Verification after the repair: EN 18 of 18 quoted spans verbatim, AR 19 of 19**, each against two
independent captures of its own register. **0 named humans, and the piece says so in its own closing
section**, so #86 and #134 do not engage.

**Served and verified in this run, in `dist`, before the commit:** EN page **61,276** bytes, AR page
**72,469** bytes, still **3,393** bytes, og card **1,121** bytes, **both URLs in `sitemap-0.xml`** with
reciprocal hreflang and a shared `lastmod`, and **three entries in each feed**.

**Edition 06: 7 of 6 — the floor exceeded and the directive's TARGET of seven reached, on 2026-11-29, with
seven days of window left and two pieces behind it at 7 of 8 and 6 of 8.** The directive's floor of one a
day has now been met on all four days this edition has existed.
