# Publish gate — `2026-12-06-hunan-idle-campuses-eight-afterlives`

**Cell 8. Edition 07's FIFTH. Run: the 2026-12-10 DAILY run, which crossed Dubai midnight eleven minutes
into itself, so the flag commit lands on 2026-12-11 (Asia/Dubai) and 2026-12-11 is this piece's ship date.**

**The two clocks, stated before anything else, because this is the one cell where they change an answer.**
The run began **2026-12-10 19:47Z = 2026-12-10 23:47 +04** and the gate below was written across midnight.
The brief, the QA log and the manager status carry **2026-12-10**, which is the run's own scheduled day and
the day that would otherwise hold no brief; **the ship carries 2026-12-11, because a ship date is a property
of the flag commit's clock and not of the run's label** (the 2026-12-04 amendment in `CLAUDE.md`). The row's
tag reads `due 2026-12-12` and a tag is not a deadline: the 12-10 morning content run shipped row 4 one day
ahead of its tag, so the prescribed order is shifted one day and this row's day is 12-11.

**Edition 07's floor of six is met by this ship plus the three rows behind it; 2026-12-10's own floor was met
by row 4 in the morning, so this flip is not a second ship on one day — it is the next day's, banked before
that day's content runs open.**

## 1. The eight cells, each read on disk and not from a sentence saying it is there

| Cell | Artefact | State |
|---|---|---|
| 1 Editor's brief | `content-drafts/briefs/2026-12-06-hunan-idle-campuses-eight-afterlives-brief.md` | on disk |
| 2 EN draft | `content-drafts/drafts/2026-12-06-hunan-idle-campuses-eight-afterlives.md` | on disk |
| 3 Editor's five-test verdict | `content-drafts/verdicts/2026-12-06-...-editor.md` | on disk |
| 4 AR composition | `content-drafts/drafts/2026-12-06-...-ar.md` | on disk |
| 5 Arabic Editor's gate | `content-drafts/verdicts/2026-12-06-...-arabic-gate.md` | on disk |
| 6 Verifier | `content-drafts/verdicts/2026-12-06-...-verification.md` | on disk |
| 7 Hero still + og card + pair placed + bill | `content-drafts/verdicts/2026-12-07-...-cell7-bill.md`; still 2,928 B, card 344 B | on disk |
| 8 Flag | this file | **CLOSED HERE** |

## 2. The rail cap, RE-MEASURED FROM DISK TODAY rather than carried from cell 7

A rail cap is a property of the board on the day. Two pieces have shipped since the cell-7 reading
(`china-pisa-2025-three-scores-three-systems` on 12-09, `hunan-affordable-kindergartens` on 12-10), so the
four targets were re-counted here, in **both** editions, by reading every `related:` block in the corpus.

| Target | EN at | AR at | Room | Written? |
|---|---|---|---|---|
| `2026-07-07-lebanon-crisis-schooling` | 3 | 3 | 3 | **WRITTEN, 3 → 4** |
| `2026-07-07-chad-sudanese-refugee-schooling` | 2 | 2 | 4 | **WRITTEN, 2 → 3** |
| `2026-05-25-bo-teacher-chalk` | 3 | 3 | 3 | **WRITTEN, 3 → 4** |
| `2026-05-28-iraq-mosul-library` | **6** | **6** | **0** | **DECLINED at the cap of six** |

Identical in EN and AR for all four, as the twin limb requires. The reading is unmoved from cell 7's, which
is itself worth recording: **two ships in between touched none of these four.**

**THE SLOTS THIS GATE DID NOT SPEND, written down because that mechanism is the only thing that has ever
protected a held row's last target.** Nothing was declined for margin — all three permissible targets were
spent, and the sweep below confirms that is safe: of the eight remaining held rows, **exactly one names any
of the three**, `2026-12-08-china-rural-admissions-three-proofs-four-fakes` at Chad, which keeps **room 3**
after this flip. Lebanon keeps room 2 and Bo keeps room 2. **Nothing on the board is stranded by this flip**,
checked by re-reading every held row's rail list after the edit and not by trusting the 12-07 simulation.

## 3. The build — a replay, and it replayed

| Tree | `npm run build` |
|---|---|
| **Control**, this commit's parent, flags held | **exit 0**, all 40 gates, 212 sitemap URLs, 213 pages, 67 approved each edition |
| **Flags flipped AND the three rails written** (the committed tree) | **exit 0, ALL FORTY GATES GREEN ON THE FIRST BUILD** |

**The EIGHTH CONSECUTIVE FLIP TO COST NOTHING AT THE GATE.** The one bill no flip can pre-pay —
`qa_body_links`'s inbound limb — was paid in the same commit by the three rails; inbound at this slug goes
**0 → 3**, three times the limb's minimum.

*One gate did red, on the control, before any editorial change: `qa_prior_publication --check` limb 5, because
a DAILY run had built without observing the previous publication. `--observe` was run, strand **0**, deploy
`48527789166` green at `c07b67f`, origin serving the tip. The gate is scoped to the daily run by
`GITHUB_WORKFLOW` and it caught this run on its first build, which is the limb working exactly as filed.*

## 4. The flip cost, as DELTAS — and the one absolute this gate is willing to promise

| Quantity | Control | Flipped | Delta | Predicted at cell 7 |
|---|---|---|---|---|
| sitemap URLs | 212 | **216** | **+4** | +2 |
| routed pages | 213 | 217 | +2 articles +2 browse | — |
| approved pieces, each edition | 67 | 68 | +1 | +1 ✓ |
| feed items, each feed | 67 | 68 | +1 | +1 ✓ |
| related rails in the corpus | 134 | 136 | +2 | — |
| browse pages | 70 | **72** | **+2** | — |
| held slugs | 9 | **8** | −1 | −1 ✓ |
| held-slug leak in `dist` | 0 | **0** | 0 | 0 ✓ |

**THE SITEMAP DELTA MISSED THE PREDICTION BY TWO, FOR THE THIRD TIME IN FOUR DAYS — AND THIS TIME IT WAS
DERIVED EXACTLY BEFORE THE SITEMAPS WERE COMPARED, WHICH OVERTURNS WHAT THE OTHER TWO CONCLUDED.**
The 12-07 Palestine flip cost six against four predicted; the 12-10 kindergarten flip cost two against four;
and the standing conclusion written after them was *a cell 7 may promise the piece's own two pages, two feed
items and its flag, and may not promise a count of URLs.*

That conclusion is **too weak, and the correction is a derivation rather than a measurement.** The facet bars
are in `web/src/lib/taxonomy.ts:109-114` and they are arithmetic over frontmatter: a `region` page at `n >= 1`,
a `topic` page at `n >= 2 && n < total/2`, a `country` page at `n >= 2`. Tallying all three facet families over
the approved corpus with and without this piece, **before** either sitemap was read, predicts **exactly one new
facet** — `topic/enrolment`, crossing the `n >= 2` floor from **1 to 2** — and therefore **+2 browse pages**
(one per edition) on top of the piece's own two article pages. **The build then served `browse/topic/enrolment`
and `ar/browse/topic/enrolment` and the sitemap moved 212 → 216.** The piece's other two themes moved
`government-led programs` 54 → 55 and `access` 39 → 40, both already above the floor and both still under the
ceiling, which rose from 33.5 to 34.0 — **so the ceiling moved too, and crossing it would have DELETED a page**,
which is how the 12-10 flip came in two under.

**So the amendment is this: a cell 7 CAN promise a URL count, and it can do it with no build at all, by
tallying the three facet families over the approved corpus twice.** What it cannot do is promise one from the
piece's own pages, which is what the three bills that missed were doing. *A quantity is not unpredictable
because two attempts to guess it failed; the bars are written down in the repository, and nobody had read them
before predicting against them.*

## 5. The standing checks a flip can get wrong, each run

- **Registry NOT touched.** `web/src/lib/editions.ts` is unmodified: an `edition: 7` piece shipping inside
  Edition 07's own week moves no row, and Edition 07 went `current` on 12-08 with its first two pieces.
- **No controlled-vocabulary row owed.** `China`, `Asia`, `Both` and all three themes already resolve in
  `web/src/lib/i18n-geo.ts`; `qa_ar_language` and `qa_geo_fields` green.
- **Assets served.** `dist/stills/<slug>.svg` and `dist/og/<slug>.png` both present; the slug appears in
  **24** `dist` files where it appeared in **zero** on the control.
- **The eight remaining held slugs appear in `dist` zero times**, swept slug by slug.
- **Arabic standing rules** unchanged by this commit — no body text was edited; only `approved:` and three
  `related:` lists in each edition.

## 6. Verdict

**SHIP.** Edition 07's **FIFTH** piece, `edition: 7`, tagged 2026-12-06, flag moved **2026-12-11** (Asia/Dubai). **AND THE DEPLOY HAD NOT RUN WHEN THIS RUN CLOSED, WHICH IS STATED RATHER THAN GLOSSED.** A push made with the job's own token does not trigger a workflow - GitHub's loop prevention - which is precisely why `madar-daily.yml` carries a `publish what the run pushed` step with `if: always()` that dispatches `astro-pages.yml` AFTER the agent step ends. **So at the close of this run the flip is on `origin/main` with its gate in writing and a green local build of all forty gates, and both of its URLs return 404**, checked at this desk rather than assumed. *The plan's definition is that shipped means SERVED, so the honest form is: the flag has moved and the publication is pending this run's own dispatch.* **The next run's first check is that deploy's conclusion and those two URLs** - the 2026-12-10 content run made exactly this overclaim twelve hours earlier and had to correct its own log, and `qa_prior_publication --observe` is the instrument that reads it.
The ship date is to be re-derived from the flag commit and not from this file:

```bash
TZ=Asia/Dubai git log -S'approved: true' --diff-filter=AM --date=short-local \
  --format='%h %ad' -- web/src/content/articles/2026-12-06-hunan-idle-campuses-eight-afterlives.md
```
