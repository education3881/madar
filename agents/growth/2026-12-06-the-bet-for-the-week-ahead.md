# The bet, read — and the next one, shaped so the directive can actually execute it

**2026-12-06 weekly review.** Covers 2026-11-30 → 2026-12-06.

---

## 1. Last week's bet, read on the two numbers it named

The 2026-11-29 bet was **a correction surface**: a `corrections:` list in frontmatter, rendered on the
article page in both editions, plus the back catalogue's drift disclosed where the record is still fresh.
It named two numbers for today.

| | What the bet said | What it came back as |
|---|---|---|
| **1** | Silent post-ship body changes among Edition 06 and 07 served documents. **11-29: 8 of 14. Target: ZERO.** | **Edition 06: 10 of 32. Edition 07: 0 of 0.** |
| **2** | The corpus-wide figure. **11-29: 41 of 106. Measured, not targeted.** | **43 of 124** (34.7%) |
| — | The surface itself | **0 disclosed on the page. There is no correction surface in either edition.** |

Read with the instrument the bet named, `agents/tools/post_ship_changes.py`, over its own population.

**THE BET LOST, and it lost on the mechanism rather than on the hypothesis.** Nothing was built. Number 1
rose in absolute terms, 8 → 10, and fell as a rate, 57% → 31%, **only because the denominator grew faster
than the numerator** — nine pieces shipped, each adding two served documents. A rate that improves because
the population grew is #57 exactly: it is not a measurement of the thing.

### Why it lost, and why that is the finding rather than an excuse

**This is the THIRD consecutive bet to lose to the same cause, and the cause is a prohibition rather than
evidence.** The founder directive of 2026-11-26 gives content 70% of every run and says quality **fixes
only what blocks a ship or breaks a served page**. A correction surface breaks no served page. So every
daily and content run this week correctly declined it, and the nine pieces they shipped instead are the
directive working exactly as written.

The 2026-11-29 review had already watched the 11-22 bet lose this way and wrote it down — *the repair never
ran, and that is the directive working as written* — and then set another bet with the same shape. The
CHARTER's rule is *a bet whose outcome the operation does not own is a request, not a bet.* **Its sibling
is now earned: a bet whose EXECUTION the operation is prohibited from scheduling is also a request.** The
hypothesis was good, the ownership test genuinely passed, and none of that mattered, because the one thing
the bet needed was a run with spare attention and the directive has abolished spare attention until
2027-01-03.

**So the correction surface is not re-set.** It is scheduled, with its reason, for the Edition 10 lead-in or
2027-01-04, whichever a run reaches first — the same disposition the 11-29 review gave item 151, and for
the same reason. Its measurement continues weekly, because the backlog should be a number and not a mood:
**43 of 124 today.**

---

## 2. The new bet: the cap of six is throttling the discoverability of the newest work

**Hypothesis.** The `related:` rail is the **only** path a reader has from one Madār piece to another. There
is no tracker, no recommendation engine and no tag index that surfaces a specific piece; the rail is the
whole internal graph. And the graph is structurally biased against the freshest work: **a piece gains an
inbound rail only from a piece that ships later, or from a reciprocal rail written into one of its own
targets at cell 8.** When those targets are already carrying six rails, cell 8 **declines** — the
Kurdistan precedent, one written and four declined — and the new piece ships with `qa_body_links`'s bare
minimum of one inbound.

**Measured today, over all 62 served pieces:**

| Inbound rails | Pieces |
|---|---|
| 1 | **3** — `morocco-ecoles-pionnieres`, `gcc-three-ministries-none-of-eleven-tables`, `malaysia-pisa-2025-twelve-points-a-year` |
| 2 | 8 |
| 3 | 18 |
| 4 | 5 |
| 5 | 8 |
| 6 | 6 |
| 7 | 5 |
| 8 | 7 |
| 10 | 1 |
| 12 | 1 |

**Two of the three least reachable pieces in the publication are the two most recent ships of Edition 06**
— the GCC piece of 12-04 and Malaysia of 12-06, the edition's sixteenth and the only piece served on the
window's last day. Malaysia's cell 8 wrote **one** reciprocal rail and **declined five at the cap.** And
the pressure tightens weekly: pieces at the cap went **17 → 29** in seven days, so the share of a new
piece's targets that must decline rises every week for the rest of the directive.

**The cap has no basis anywhere except prose.** Checked rather than assumed:

- `web/src/content.config.ts` declares `related: z.array(z.string()).optional()` — **no `max`**.
- **None of the 43 standing assertions enforces a ceiling.** `qa_body_links` asserts the rails *resolve*,
  that they name approved articles, that the twin rails agree, and that inbound is **not zero** — it has no
  upper bound at all.
- `web/src/components/RelatedReading.astro` has **no `slice` and no limit** — it renders what it is given.

So a convention with no schema, no gate and no template behind it is costing the publication the
reachability of its newest pieces. *A cap nobody enforces is still obeyed, and this one is being obeyed
against the publication's own interest.*

**Mechanism — content-shaped, which is the whole point.** At cell 8 the cap stops being a reason to decline.
A flip writes a reciprocal rail into **every editorially justified target**; where a target already carries
six, the verdict either writes the seventh or **names the rail it displaced and why**. Nothing else changes:
no schema edit, no new assertion, no workflow write, no template change. **The change is to the sentence a
flip's verdict writes, and cell 8 is already writing that sentence.**

### The two numbers this bet will be read on, 2026-12-13

1. **Inbound rails on each Edition 07 piece, seven days after its flip. Today's comparable figure is the
   last two Edition 06 ships at ONE each. Target: THREE or more.**
2. **The inbound distribution over the whole served corpus. Today: minimum 1, maximum 12, median 3, with 3
   pieces at 1 and 8 at 2, over 282 edges and 62 pieces. MEASURED, NOT TARGETED** — the back catalogue's
   reachability is not a week's work beside six pieces, and a target the operation cannot reach is a request
   dressed as a bet.

### The ownership test, run rather than inherited

No credential, no purchase, no third party, no founder word, nothing in `.github/workflows/**`. The
mechanism is editorial prose in a verdict plus two frontmatter lines per flip. The measurement is a count
over `web/src/content/**` that runs offline in under a second. **Passes.**

### Why this one can be executed where the last three could not

**Its mechanism IS part of shipping a piece.** Cell 8 already writes reciprocal rails in the flip commit —
Lebanon wrote three, Malaysia wrote one and declined five. This bet changes *what cell 8 writes*, not
*whether a run finds spare time*. The last three bets each needed a run to do something **in addition to**
shipping, and that is precisely the thing the directive's quality clause forbids until 2027-01-03.

*That is the criterion the weekly skill asks for — what can we build, ship and read entirely by ourselves —
with one clause added by three weeks of losing: and what can we do while shipping, rather than instead of
it.*

### What this bet does NOT claim

It does not claim that more inbound rails produce returning readers. **This publication carries no tracker
by design and cannot measure a reader's return**, so the causal half is unmeasurable here and is not
asserted. What is asserted is narrower and entirely ours: **the rail is the only internal path that exists,
and a piece reachable from one page of sixty-two is less reachable than one reachable from eight.** The bet
is read on reachability, which we own, and not on traffic, which we do not.

---

## 3. The bet's first reading is available before the week starts, and it is a PRE-reading of the mechanism

**Added at the close of the same review, after the edition ledger's gate-dependency duty was discharged.**
Reconciling the in-flight board turned up the four held rows and their twenty rails, and that arithmetic is
the same arithmetic this bet is read on. So the bet can state, today, what each Edition 07 piece's
**reciprocal** inbound ceiling is before any of them flips:

| Held row | Permissible reciprocal rails under the cap | Against the bet's target of **3** |
|---|---|---|
| `2026-12-05-hong-kong-enrolment-one-level-crosses` | **4** | reachable on reciprocals alone |
| `2026-12-05-china-pisa-2025-three-scores-three-systems` | **2** | **short by one** |
| `2026-12-04-palestine-pisa-2025-widest-gap-one-reversal` | **1** | **short by two** |
| `2026-12-05-china-seven-penalties-one-clause-later` | **1** | **short by two** |

**Three of the four cannot reach three inbound rails from reciprocals while the cap is obeyed.** They can
reach it from *later* pieces railing at them — which is the other half of the mechanism and is free, because
a new commission's own rails cost nothing at the cap. So the bet resolves into two distinguishable paths,
and that is better than it was an hour ago:

1. **The cap path.** Cell 8 writes the seventh rail into a target that editorially deserves it, naming the
   displacement. Available immediately, costs one frontmatter line per edition.
2. **The sequence path.** Later Edition 07 commissions rail at the earlier ones. Free, but it only helps the
   pieces that ship early in the week and does nothing for the last piece of the edition — **which is
   exactly where the defect was found**: the two least reachable pieces in the publication are Edition 06's
   last two ships.

*So the bet's own pre-reading predicts that the sequence path alone leaves the week's final piece at one
inbound rail, which is the thing the bet was set to stop. If the cap is obeyed and the distribution still
comes back at 3 or more on 12-13, the hypothesis is wrong and that is a clean result.*

**One number to add to the two already named.** Of the twenty rails the four held rows carry, **thirteen
targets are at the cap of six** — 65%. On 11-29 the corpus-wide figure was 17 pieces at the cap and today it
is 29. *The pressure this bet is about is not a forecast; it is 65% of the rails of the work in flight right
now.*
