# The rail bet's first reading, and the lever is at cell 1 rather than cell 8

**2026-12-08, daily run. Growth function.** The 2026-12-06 weekly review set the bet — *the cap of six is
throttling the reachability of the newest work* — to be read on **2026-12-13**. Edition 07's first two
pieces flipped today, which makes this the bet's **first two data points**, taken on day zero.

## The reading

| | inbound rails | the bet's target | the comparable it was set against |
|---|---|---|---|
| `hong-kong-enrolment-one-level-crosses` | **3** | 3 or more, **seven days** after the flip | Edition 06's last two ships, **1 each** |
| `china-seven-penalties-one-clause-later` | **1** | 3 or more | the same 1 |

**Hong Kong met the target on the day it shipped, where the comparable needed seven days to reach a third
of it.** The other came in at the comparable's own figure.

**And the split is NOT a difference in diligence. Cell 8 spent every slot it was permitted in both cases.**

- Hong Kong had **four** permissible reciprocal targets and spent **three** — Australia 3→4, Chile 2→3,
  Ghana 3→4 — and **deliberately declined the fourth**: the single remaining slot on
  `gcc-three-ministries-none-of-eleven-tables`, left unspent for `china-pisa-2025-three-scores`, which is
  the one held row with no other route to a second inbound rail. *That slot was named as contested by the
  12-06 review two days before a flip reached it, and the flip honoured the note.*
- `china-seven-penalties` had **exactly one** permissible target, England Ofsted at room 3, and spent it.

**So a row's inbound ceiling is fixed at cell 1, when its rail targets are chosen, and cell 8 can only
spend what cell 1 left reciprocable.** The bet's hypothesis is right — the cap throttles — and its lever is
one cell earlier than the bet put it. *A rail pointing at a target already at six is a rail the piece gives
away and cannot get back.*

## The pressure, re-measured on the live board

The review measured **13 of 20 rails pointing at capped targets, 65%**, over four held rows. Over the six
held rows on the board tonight:

| held row | rails | pointing at a capped target |
|---|---|---|
| `china-pisa-2025-three-scores-three-systems` | 5 | **3** |
| `hunan-affordable-kindergartens-fourteen-then-eighty` | 5 | **2** |
| `hunan-idle-campuses-eight-afterlives` | 4 | **1** |
| `china-preschool-records-thirteen-grounds` | 3 | **0** |
| `china-ai-literacy-framework-two-warnings` | 6 | **0** |
| `china-rural-admissions-three-proofs-four-fakes` | 6 | **0** |
| **total** | **29** | **6 — 21%, down from 65%** |

**The whole of the fall is in the three newest rows, and all three carry ZERO capped targets**, so every
rail they own is reciprocable and each can reach **three** inbound on its flip day. The two oldest China
rows carry five of the six capped rails between them. *Nobody set out to do this: the three newest rows
were commissioned on 12-07 and 12-08 under a frame that says pick the candidate whose sources are already
open, and the rails followed the subject matter. The improvement is real and it is luck, which is exactly
why it should become an instruction.*

## The action, and it costs nothing because it happens inside work already being done

**At cell 1, when a row's rails are chosen, prefer the editorially justified target that is under the cap.**
Two editorially justified targets, one at six and one at four — take the one at four. The choice is already
being made; what is added is a number that is one arithmetic step from `related:` and needs no gate, no
schema and no template. **This is the clause the 12-06 bet was missing**, and it is the same criterion the
review set for itself: *what can we do WHILE shipping, rather than instead of it.*

## Two contested slots, named before a flip meets one

The review's one contested slot was honoured today because it was written down. Three more are now in the
same position, measured from disk over all six held rows:

| target | room | claimants | consequence |
|---|---|---|---|
| `2026-09-27-rwanda-teacher-certification` | **1** | **2** — hunan-affordable, preschool-records | **one must decline at the cap** |
| `2026-05-26-bahrain-bqa-public-grades` | **2** | **3** — hunan-affordable, preschool-records, rural-admissions | **one must decline at the cap** |
| `2026-07-07-india-parakh-hpc` | 3 | 3 — preschool-records, ai-literacy, rural-admissions | **exactly enough; zero margin** |

**Nobody is stranded.** Every one of the six rows holds at least two permissible targets, so each can pay
`qa_body_links`'s inbound limb whatever order the board flips in. But the row that flips second onto Rwanda
and third onto Bahrain must write *declined at the cap, slot taken by the earlier flip* rather than
discovering it at the gate — and the Parakh slot has **no margin at all**: if any of its three claimants
spends a slot nobody has counted, the third row finds one fewer than this table promises.

## The corpus figure, measured and not targeted

**65 approved pieces, 302 outbound edges.** Inbound: **minimum 1, maximum 14, median 4, mean 4.65.**
**Zero** pieces are unreachable, **four** are reachable from exactly one page — Morocco (Ed 02), Palestine
and Malaysia (Ed 06's last two ships) and China-penalties (today's). **31 pieces now sit at the cap**, up
from 29 at the review four days ago.

*The back catalogue's reachability is not a week's work beside six pieces, and this figure is reported
rather than aimed at. What it does say is that the three least-reachable pieces in the publication are its
three most recent, which is the bet's whole subject arriving as a measurement for the second week running.*

## What this does not claim

Nothing about readers. The site carries **no third-party tracker by design**, so this operation cannot
measure whether a reader followed a rail, returned, or read a second piece. **Every number here is a
property of the published graph and not of anybody's behaviour**, and the causal half — that more rails
produce returning readers — is unmeasurable here and is not asserted.

## One defect in this note's own instrument, recorded because the record is what caught it

**The first run of this measurement returned 64 approved pieces against a true 65**, because the parser
took the frontmatter as `text.split('---')[1]` and a body containing `---` ends the block early. That is
**the exact trap in yesterday's own commit subject** — *a frontmatter parser that read a served piece as
held because a dutch URL carries three hyphens* — met one day later by a different desk writing a
throwaway script. Repaired to read line-wise from the opening fence to the first closing one, and every
figure above is from the repaired run. *A throwaway script is not exempt from the operation's own rulings,
and the reason this one was caught in two minutes is that somebody wrote the trap down in a place a run
reads.*
