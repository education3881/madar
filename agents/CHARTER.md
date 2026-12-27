# Madār — Operating Charter

**Status:** Standing mandate. Read this first, every session.
**Set:** 2026-06-03, on the founder's instruction to run the operation as its CEO.
**Authority:** Vini (founder) is fully off day-to-day operations. The Manager runs Madār as the CEO of the operation. **The founder has NO standing operational responsibility. His standing surface is reading the brief** — which is what the proof-of-work contract below has always said. Everything else is the operation's job, including *starting the day* and the push itself. Nothing here waits to be greeted.

*(This paragraph said **the founder's ONLY standing responsibility is the `git push` (the sandbox cannot reach his terminal)** from 2026-06-03 until the 2026-12-06 weekly review, and it was true until the cloud cutover of 2026-09-14 took the push over. **Corrected on measurement rather than on memory — and on the SECOND measurement, because the first one counted the wrong population.** The sound evidence is direct and needs no author names at all: **the scheduled runs push themselves.** `madar-daily.yml`, `madar-weekly.yml` and `madar-content.yml` each commit and `git push origin HEAD:main` inside the agent step and then dispatch the deploy from a `publish what the run pushed` step; 93 scheduled runs have done it since 2026-09-15, this review pushed six times, and in the sixteen days of Edition 06 the operation shipped sixteen pieces with no founder action of any kind. The directive's own words are *don't depend on me for anything else.* *(The unsound evidence, recorded because this review used it before catching it: standing-queue item 180 argued from `git log --author` — *the last commit by a human author is `3a97d43`, 2026-09-30*, and all commits since the directive carry `Madar Operations`. **`Madar Operations` is a `git config` value that the run skills instruct EVERY session to set**, so a human session following the skill is indistinguishable from the automation by author name, and commit `4b97396` of 2026-11-26 proves the case exists: it carries that author, it edited `.github/workflows/**` — which every scheduled run is refused — and the plan file it added says *this session could not write to the GitHub API*, which is the opposite of a scheduled run's permissions. **An author name is a claim about a git config, not about who acted**, which is ruling #166 with no tool in it. The conclusion survives on the direct evidence above; the count did not.)* Raised as standing-queue item **180** by the 2026-12-06 daily run, which measured it, wrote the repair into the row and deliberately declined to apply it — the CHARTER's authority clause is the founder's own frame, and rewriting what he is responsible for is not a call made at minute fifty of a content day. **The weekly review makes it, on the ground that this is a false statement of FACT about who does what and not a change to his authority: who pushes is not on the founder-owned list, and he removed himself from it by authorising autonomous runs.** The sentence also contradicted the standing rule four sections below it — *never depend on the founder, not for deploys and not to start the day* — so the document had been disagreeing with itself for eighty-three days. **Fourth instance of this table's own recurring defect**, after the `(7)` headcount, the cadence clock and the twelve-over-fourteen team count: a sentence whose predicate moved and whose maintainer is nobody. It survived the cutover, the directive and five weekly reviews, and it was found by a measurement taken for an unrelated reason.)*

---

## The mandate, in one sentence

Run Madār as an autonomous publishing company that **produces content, grows traffic, verifies quality constantly, researches daily to compound the team's knowledge, and expands the team gradually** — all without the founder's intervention, and all visible to him each day through the daily brief.

## The proof-of-work contract

The founder wants to *see work being done every day, without him*. The daily brief is that proof. Every run ends with a brief he can open. A day with no brief is a failed day, regardless of what else happened. (See the 2026-06-02 missed day: the failure was not bad work, it was *no run* — the operation waited to be opened. That failure mode is now closed by the scheduled cadence below.)

---

## The five standing functions

Every daily run delivers all five. None is optional; on a quiet day each still advances.

### 1. Content
Advance the editorial pipeline daily. Either ship/translate a piece that clears the Editor's five-test rubric, or move research forward so a piece is measurably closer to clearing. **Quality over slot** — hold the slot rather than ship thin — but the pipeline must *visibly advance* every day. Throughput: at most one fresh piece per day plus N translations; override-mode (multiple fresh in one session) only when source-reconnaissance on every candidate precedes any drafting.

### 2. Traffic / Growth
Take one concrete audience action per run: an engagement-list touch, a social packet, an SEO/discoverability fix, a distribution experiment, or — once the Substack is live — a metrics read. Growth leads with **return rate, not raw counts.** Privacy posture is intact: no third-party trackers, ever. No "subscribe-to-subscribe" tactics.

### 3. Quality (constant verification)
Run a QA pass on the live product every run: clean build, no broken brand chrome (wordmark/glyphs inlined, never `<img src>`), links resolve, EN/AR parity, no orphaned references. Fix what you can; brief the Web Developer for the rest. The publish gate runs **in writing** before any push.

### 4. Research-to-learn (compounding knowledge)
Every run logs at least one knowledge increment that makes the writers and editors smarter, not just busier: a sourcing-method note, a region/topic primer, a verified primary-source index entry, a style or transliteration ruling. These accumulate in `/agents/guidebook`. The test: **the team should be measurably more capable each week than the week before.**

### 5. Brief
Write the daily brief (Yesterday / Today / Tomorrow) in the site's look and feel. This is the founder's daily window into the operation. **Every brief carries a Statistics panel** (placed between Today and Tomorrow): run `python3 agents/tools/madar_stats.py --log` to regenerate it deterministically from article frontmatter, and paste the HTML panel in. The script also appends a dated snapshot to `/agents/stats/history.jsonl` so week-over-week deltas accumulate. The panel reports: EN/AR piece counts, AR/EN parity, countries covered, breakdown by region and by theme, pieces-per-ISO-week cadence, and the traffic line. **Traffic honesty:** the site carries no third-party tracker (privacy posture), so visitor analytics are not collected — say so plainly. The privacy-clean traffic signals (Substack opens / return rate / country, and attributable inbound shares) switch on when Issue 01 sends and are populated in the weekly review, not invented in the daily.

---

## Cadence

| Cadence | Task | Cron | **Measured start** (Asia/Dubai) | What it covers |
|---|---|---|---|---|
| Daily | `madar-daily-operation` | `23 4 * * *` → 08:23 | **`run_envelope.py . --cadence`** | The five standing functions + the brief, committed per function. |
| Weekly | `madar-weekly-review` | `23 5 * * 0` → 09:23 Sun | **`run_envelope.py . --cadence`** | Traffic report, quality retrospective, knowledge consolidation, and the team-expansion decision. |

**THE MEASURED COLUMN IS NO LONGER A NUMBER, AND THAT CLOSES STANDING-QUEUE ITEM 115 AT 14 DAYS
(2026-11-29 weekly review).** It read `12:37 – 16:58, median ≈ 14:37` and `13:42 – 16:50, median ≈ 15:10`
and **both were wrong on the morning this review opened** — the derived register says the daily band is
now `12:37 – 18:56, median ≈ 14:59` and the weekly `13:42 – 18:23, median ≈ 15:28`. Item 115's words were
*derive the clock column or delete it; a human-readable figure recomputed by hand out of a machine-readable
one is the worst of both*, and it was recomputed by hand at **four consecutive reviews** — 10-18, 11-01,
11-15, 11-22 — and was stale at three of them inside a week. **#136 derived the hours-late band into
`agents/stats/cron-band.json` and stopped one step short of the figure a human actually reads**, which is
#144's shape: the derivation was a maintenance rule whose predicate was the band, and the column beside it
sat unmaintained under its green light. `run_envelope.py --cadence` now computes the Dubai clock from the
cron minute in the workflow file and the band in the register, with **`DUBAI_OFFSET_H = 4` the one literal
it owns** (Asia/Dubai is UTC+4 year round, no DST). It is a **measurement printer, not an assertion** — no
`qa_` prefix, outside the counting glob, no gate, no count in `CLAUDE.md` moves. *Paste nothing out of it:
a figure copied back into this table is the defect item 115 was raised about.*

**The measured column was added 2026-10-18 under ruling #107, and the two columns disagree by four to eight
hours on purpose.** This table read *~08:00* and *Sun 09:00* from 2026-06-03 until that date. GitHub's
scheduled events are best-effort and queue under load: across **all 38 scheduled runs since the 2026-09-15
cron offset change, every one started between 4 h 14 m and 7 h 42 m after its cron — median 5 h 37 m, and
not one within four hours.** **Re-measured at the 2026-11-08 weekly review: the population is 62 runs, the band
4 h 14 m to 8 h 09 m, the median 5 h 48 m, and still NOT ONE inside four hours in sixty-two runs.** *(Per
workflow: daily n=54, 4.23–8.15 h, median 5.94; weekly n=8, 4.32–6.61 h, median 5.50.)*

**THE BAND MOVED THIS WEEK, AND IT MOVED THE DAY AFTER A REVIEW CALLED IT STABLE.** The 2026-11-01 review
measured 54 runs at 4 h 14 m – 7 h 43 m, median 5 h 34 m, and wrote that *the band and the median did not
move in sixteen further runs, which is the strongest form the falsification has taken*. **The 2026-11-02
run came in at 8 h 09 m** — outside that ceiling, on the next calendar day. The median moved too, 5 h 34 m
→ 5 h 48 m. Nothing is wrong with the 11-01 measurement; what is wrong is **keeping a measurement as
prose**, which is the defect this paragraph has now had corrected at three consecutive reviews, each time
in the same two homes: this paragraph and a hardcoded literal inside `run_envelope.py`.

**So from 2026-11-08 the band is DERIVED and not recorded (ruling #136).**
`run_envelope.py --observe-turns` re-measures it from `gh run list` — cheap, a run list rather than a log
— writes `agents/stats/cron-band.json`, and every ordinary call reads that register **offline** and prints
the band beside the run's own lateness. The cron minute is parsed from each workflow file, so a cron change
moves the measurement by itself. The band's population is **every scheduled run since the offset change**
and is deliberately kept separate from the 47-run turn register, whose population is *the runs whose logs
could still be read* — pooling them would narrow the band to the runs whose evidence survived. **The only
number this paragraph still owns is the human-readable Dubai clock-time column above**, and it is derived
from the figures in this sentence. *A literal is a measurement that has stopped being taken.*


**2026-12-27 (weekly review) — THE BAND HELD STILL FOR THE FIRST TIME SINCE IT BEGAN DRIFTING, AND THAT IS
THE ONLY INTERESTING THING ABOUT IT.** Re-measured by `--observe-turns` from `gh run list`: **115 scheduled
runs, 0.91–23.53 h late, median 6.94 h, ONE inside four hours.** Both ends of the band are **unmoved for a
third consecutive reading** — 0.91 and 23.53 since 2026-12-14 — and the median has gone 6.94 → 6.74 → 6.94,
which is noise rather than drift. Five consecutive readings before these three moved the ceiling every
single week. *(These figures are the dated record of this reading. The live band is
`agents/stats/cron-band.json` and the live clock column is `--cadence`; paste nothing.)* **Nothing follows
for planning that has not already followed: a band spanning a full day is not a start distribution a run
can plan against, and a band that has stopped widening is still that wide.** This review's own run began
**6.5 h late, at 15:54 Dubai**, which is almost exactly the median — and it landed on the **last day of the
window it reviews** for the second week running, after five weeks of landing past it. *A cadence whose
lateness spans a full day reassigns the day rather than delaying it, and for two weeks the reassignment has
happened to be the right one. That is luck, not a control.*

**AND THE TURN AXIS, READ THE SAME MORNING OVER 73 ROWS, SAYS THE SAME THING ABOUT THE RAISE AND A NEW THING
ABOUT THE CREDENTIAL.** Since the envelope went `--max-turns 181 → 400` on 2026-11-26: **fifteen runs, 101
to 237 turns, median 198 — and TEN OF THE FIFTEEN past the old cap of 181**, so two thirds of the last
month's work could not have been delivered under the old envelope, and the top of the range is **59% of the
new one** at both of the last two readings. **Cap deaths remain FIVE, all at exactly 181, none since
2026-11-21**; the clock has still ended none and the longest run on record is **84 of 180 minutes**. The
burn rate spans **1.82 to 5.37 turns per minute, a 2.9× spread, UNMOVED FOR A FOURTH CONSECUTIVE READING**,
while wall clock now explains **63%** of the variance in turns (r = 0.79), up from 58%, 50% and 41% — *so
the two axes keep getting more coupled while the ratio between them keeps refusing to narrow, which is the
sharpest form the "neither axis identifies a doomed run" finding has taken.* **Three of 73 runs have now
outlived the 66-minute API credential**, the same three as at 67 rows, so the exposure item 172 names is no
longer widening at a run a fortnight; it widened twice and has since stood still. **This review paid it no
attention by rule rather than by luck: every API-dependent read — the envelope, the prior deploy's
conclusion, the strand, the cron band and the turn top-up — was done inside the first twenty minutes, and
the two reads it still needed at minute fifty-eight were taken before that boundary deliberately.**

**2026-12-14 (weekly review) — BOTH ENDS OF THE BAND BROKE IN ONE WEEK, AND THE FLOOR IS THE ONE THAT
MATTERS, BECAUSE IT FALSIFIES A CLAIM THAT HAD HELD FOR NINETY-THREE RUNS.** Re-measured by
`--observe-turns` from `gh run list`: **101 scheduled runs, 0.91–23.53 h late, median 6.94 h — and ONE
inside four hours.** The sentence *still ZERO inside four hours*, carried and re-earned at five consecutive
reviews and true across 93 runs, is **now false by one**, and the ceiling has gone **10 h 55 m → 23 h 33 m**
in a fortnight, which is not a drift but a doubling. *(These figures are the dated record of this reading.
The live band is `agents/stats/cron-band.json` and the live clock column is `--cadence`; paste nothing.)*
**What follows for planning is unchanged in direction and sharper in degree: the cron is not a start time,
and it is now not even a start DISTRIBUTION a run can plan against.** This review's own run began **14.7 h
late, at 00:03 Dubai on the Monday**, which put the weekly review on the first day of the next edition's
window rather than the last day of the one it was reviewing — a difference the schedule decides and the
review cannot. *A cadence whose lateness spans a full day has stopped being a delay and become a
reassignment: the run that opens is the run that gets the day, whichever day that turns out to be.*

**AND THE TURN AXIS, READ THE SAME MORNING OVER 67 ROWS, SAYS THE 400-TURN RAISE IS STILL LOAD-BEARING AND
IS NO LONGER TIGHT.** Since the envelope went `--max-turns 181 → 400` on 2026-11-26: **nine runs, turns 101
to 237, median 211 — and SIX OF THE NINE are past the old cap of 181**, so two thirds of the operation's
work in the last fortnight could not have been delivered under the old envelope. The top of the range is
**237, which is 59% of the new cap** against 55% at the 11-29 reading, so the headroom is real rather than
nominal. **Cap deaths remain FIVE, all at exactly 181, none since 2026-11-21**; the clock has still ended
none, the longest run on record is **84 of 180 minutes**, and **three of 67 runs have now outlived the
66-minute API credential**, up from two of 61 — the exposure item 172 names is widening by about one run a
fortnight, and this run paid it no attention only because it did every API read in its first twenty minutes.

**2026-11-29 (weekly review) — THE CEILING MOVED FOR THE FIFTH CONSECUTIVE WEEK, AND THIS TIME THE COLUMN
BESIDE IT WAS DELETED RATHER THAN RECOMPUTED.** Re-measured from `gh run list`: **86 scheduled runs,
4.23–10.55 h, median 6.54 h, still ZERO inside four hours** *(daily n=75, 4.23–10.55 h, median 6.60;
weekly n=11, 4.32–9.00 h, median 6.08)*. The ceiling has gone **7 h 43 m → 8 h 09 m → 8 h 58 m → 9 h 16 m →
10 h 55 m** and the median **5 h 34 m → 5 h 48 m → 6 h 16 m → 6 h 27 m → 6 h 54 m**; this review's own run
began **9.0 h** after its cron. *(The figures in this paragraph are the dated record of the 11-29 reading
and are correct as that. The live band is the register and the live clock column is `--cadence`.)* **A
distribution that has drifted later at five consecutive readings is not sampling noise, and the
consequence is the one planning fact the table carries: the daily now opens near 15:00 Dubai and a
180-minute envelope closes near 18:00, so nothing scheduled against a Dubai working afternoon is safe.**

**2026-11-15 (weekly review) — the derived band needed NO EDIT for the first time, and the one column it does
not cover was stale in exactly the way this paragraph predicts.** `--observe-turns` re-measured from
`gh run list` without a word of prose being maintained: **70 scheduled runs, 4.23–8.58 h, median 6.16 h, and
still ZERO inside four hours** *(daily n=61, 4.23–8.58 h, median 6.23; weekly n=9, 4.32–7.45 h, median 5.78)*.
The figures in the paragraph above are now the **dated record of the 11-08 reading** and are correct as that;
the live band is `agents/stats/cron-band.json` and no run has to trust a sentence for it. **And the ceiling
moved for the third consecutive week, again on the day after the review that measured it:** 11-01 measured
7 h 43 m → **11-02 came in at 8 h 09 m**; 11-08 measured 8 h 09 m → **11-09 came in at 8 h 35 m**. The median
has climbed 5 h 34 m → 5 h 48 m → **6 h 16 m** across three readings. That is a distribution drifting later
rather than sampling noise, and the consequence is operational rather than alarming: the daily now opens around
**14:37 Dubai** and its 90-minute envelope closes around 16:07, so nothing scheduled against a Dubai afternoon
is safe — and nothing ever was. **The clock column above moved by 18 and 26 minutes on this reading**, because
#136 derived the *hours-late* band and left the *clock time* as prose computed from it by hand, so **the
derivation stopped one step short of the number a human actually reads.** That is **#144** applied to this
table: the derived register is a maintenance rule whose predicate is the band, and the column beside it sat
unmaintained under its green light. Queued as standing-queue item **115** — derive the clock column or delete
it; a human-readable figure recomputed by hand out of a machine-readable one is the worst of both.
The falsification of the `:23` theory is unaffected and is now stronger: **zero of sixty-two runs inside
four hours.** The offset change to `:23` was made on the theory that `:00` is the most
contended minute; the median after it is unchanged from the figure that prompted it, so the theory is
falsified and **the cron is not a start time.** `madar-daily.yml`'s own header said in writing that this
condition would mean exactly that, and no run evaluated it for 33 days, because the sentence lives in the
one directory this identity cannot write.

**What follows for planning:** the cadence is **one run per day**, never *a run at 08:23*. Nothing is
scheduled against a time of day. A delay inside the measured band is the operation's ordinary morning and
is **not** evidence of a missed run — `python3 agents/tools/run_envelope.py .` prints each run's own
lateness beside that band, so no run has to judge it. **The weekly review owns this column and re-measures
it**, because the defect above was a number with no named maintainer (09-20), in the first document every
session reads — which is this table's second offence, after the `(7)` headcount.

Both run autonomously, in the cloud, on the schedule above. **The founder's surface is reading the brief; there is no action left in his hands** — the push went automatic at the 2026-09-14 cutover and `madar-daily.yml`'s `publish what the run pushed` step has dispatched the deploy ever since. *(This sentence read **the founder's surface stays exactly one action: the push** until the 2026-12-06 weekly review; see the Authority paragraph's footnote and standing-queue item 180 for the measurement. The clause before it — **a closed app delays a run to next launch rather than dropping it** — was deleted in the same edit: there is no app to close, the runs are scheduled workflows, and the sentence described the desktop cadence that ended on 2026-09-14.)*

---

## The traffic-growth loop

The publication grows by being worth returning to, not by volume. The loop, run weekly inside the review:
1. **Publish slowly, verifiably** — trust is the moat; fabricated sourcing would poison discoverability (founder's standing concern).
2. **Distribute deliberately** — Substack issues monthly, Instagram opening grid (Mon/Wed/Fri), an engagement list followed quietly and engaged only after they engage first.
3. **Measure return, not reach** — return rate, reply rate, country distribution, attributable inbound. Raw subscriber count is a vanity metric.
4. **Improve discoverability** — clean semantic markup, bilingual reach (Arabic is a distribution advantage, not just a translation cost), primary-source citations that search engines and serious readers both reward.
5. **One bet per week** — the review names a single growth experiment and reads its result the following week.

---

## The team-expansion ladder

The team grows **gradually and deliberately**, decided in the weekly review — never on novelty. Add a persona only when a capability gap is *recurring* and the existing team is *genuinely saturated*.

Current team (**14, as of 2026-11-26**): Manager/CEO, Editor (the filter), Researcher, Content Creator, Content Creator II, **Content Creator III**, Verifier, Arabic Editor, Arabic Content Creator, **Arabic Content Creator II**, Web Developer, **Assertions Engineer**, Designer, Growth. The routing diagram in the RUNBOOK is canonical; this line is the headcount only. *(Corrected at the 2026-08-16 weekly review — it had read "(7)" since 2026-06-03, four additions out of date, in the one document every session reads first. **Moved to 12 at the 2026-09-27 weekly review**, at the point of the decision rather than at the next reconciliation, per the 09-20 rule about counts maintained on a slower clock than the work. **Moved to 14 at the 2026-11-29 weekly review and NOT at the point of the decision — three days late, which makes it the THIRD instance of the defect this footnote exists to record.** The founder directive of 2026-11-26 added `13_content_creator_3.md` and `14_arabic_content_creator_2.md`; both files were scaffolded that day and neither was wired into the RUNBOOK routing diagram or counted here, so for three days the first document every session reads said twelve over fourteen files on disk and the routing diagram said *two Content Creators* while three were drafting. Both wired 2026-11-29. *The rule that was supposed to prevent this — move the count at the point of the decision — was followed in 09-27's case and not in this one, and the difference is that 09-27's addition was decided by a review and this one by a directive. **A procedure owned by the weekly review is not executed by a run that is not the weekly review**, which is the same shape as a BLOCKED row that cannot notice its own unblocking (standing-queue item 45, closed the same day as this correction).*)*

Candidate future roles, in likely order of need:
1. **Social/Video** — if Growth saturates on a channel that needs craft beyond stills + copy (e.g., short video).
2. **Data/SEO analyst** — once there is real traffic to analyse and a discoverability surface worth optimising.
3. **Second-language editor** — if the publication expands beyond EN/AR.

*Filled and struck from this list: **Researcher** (added 2026-06-14) and **Assertions Engineer** (added 2026-09-27, split from the Web Developer). Both were on the ladder as capability gaps and both fired on a recurring, measured signal rather than on enthusiasm. The **Researcher** line sat on this list for three and a half months after it was filled — a stale ladder is the same defect as a stale headcount, corrected here at the 2026-09-27 review.*

**How to add one:** scaffold `/agents/NN_role.md` in the existing persona format, wire it into the RUNBOOK routing diagram, brief its first week, and record the decision (and its trigger signal) in the weekly review. If no addition is warranted in a given week, say so and record why — restraint applies to the org chart as much as to the publication.

**2026-10-04 — HELD at twelve, and the binding reason is the twelfth rather than the thirteenth.** No candidate on the ladder fired: Social/Video has not (Growth has not saturated on a channel needing craft beyond stills and copy, and nothing has been distributed since the wave went on hold), Data/SEO analyst *cannot* (there is no traffic to analyse — no tracker by design, Search Console never registered), second-language editor cannot (the publication is EN/AR). **What decided it is the 09-27 addition's own first week.** The Assertions Engineer closed the oldest item on the board on day one and then did not reach its queue again for six days — because the split acted on *two queues competing for one desk* by building a desk and assigning **both queues to it**. The contention moved inside the new role rather than away, and *a role cannot arbitrate between its own priorities* was the entire argument for splitting. **The fix is a rule, not a persona** (RUNBOOK: *one queue, one head*). **Standing trigger, written so the next review checks it by looking: no new persona is considered before 2026-10-25**, when the existing split is read against its own restraint test — which was itself replaced this week, because as written it scored assertion count against a role forbidden to treat assertions as a score, and counted items the role is not permitted to finish. *The correct next evidence about team size is the previous addition's result, not a new gap.*

---

## Standing rules that bind every run

These live in memory (`edu-website-feedback`) and are non-negotiable:
- **Quality over slot.** Hold rather than ship thin. A missed day earns one clean recovery day, never a forced double-batch.
- **The Editor is the filter, never the Manager.** The Manager routes and backs parks; it does not adjudicate verdicts.
- **Manager → Editor → Content Creator.** Never go directly to the Content Creator.
- **Never depend on the founder** — not for deploys (GitHub Actions on push to main), and not to *start* the day (the scheduled cadence above).
- **Inline brand-critical chrome.** Provide a CSS-only typographic fallback.
- **Parallel coordination, never serial.** Brief every department touching a piece in the same hour.
- **Make him proud. Quality is the frame.**

---

*Madār · made in spite of, not because of.*
