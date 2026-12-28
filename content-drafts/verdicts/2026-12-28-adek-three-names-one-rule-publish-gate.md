# Publish gate — `2026-12-24-adek-three-names-one-rule`

*One rule in two languages, and three names for one page* / «قاعدةٌ واحدةٌ بلغتَين، وثلاثةُ أسماءٍ لصفحةٍ
واحدة»

**Shipped 2026-12-28 (Asia/Dubai)** at `b5716e7`, by the **DAILY run** — **Edition 10's THIRD**, and the
**third ship of this Dubai day** after the opening pair at 03:15 +04 and the Maldives single later the same
morning. It carries `edition: 10` and ships inside Edition 10's own week, so **`web/src/lib/editions.ts` is
NOT touched** and no registry row moves.

**NOT a two-clock ship, and the control says so rather than the habit.** `TZ=Asia/Dubai git log
-S'approved: true' --diff-filter=AM --date=short-local` returns **2026-12-28** and the same command
**without** `-local` returns **2026-12-28** as well — this run opened 2026-12-28 13:16:28Z = **17:16 +04**
and is killed 16:16Z = **20:16 +04**, so its whole window sits inside one Dubai day and neither clock had a
boundary to cross. **The tally of nineteen two-clock ships, derived at this morning's Edition 10 gate, is
unmoved.** *A two-clock ship is a judgment only for a run whose window contains the boundary; this run had
no boundary to hold a flag across, so the date was fixed before it took a turn.*

---

## 1. Why today, and why the row is this one

**2026-12-28's floor was met at 03:15 +04 and met again before this run opened.** This is a deliberate
**third** ship on a twice-covered day, and the arithmetic that licenses it is the morning run's, re-measured
from disk here rather than inherited:

- **Eleven rows stand at 7 of 8** after this one leaves the board — eight `edition: 10`, two `edition: 9`
  spares and two untagged singles, less the row shipped here.
- **Edition 10's window has six days left** (29, 30, 31 December and 1, 2, 3 January) and needs **three more
  pieces** for its floor of six after this ship.
- So the board still holds **five rows of surplus against the window's remaining days**, and **eight of the
  eleven are fenced to 3 January.**

*A floor already met is not a licence to spend the board — and on a board of eleven against six days that
sentence is answering a question nobody is asking. The binding risk here is a row stranded past its window,
not a day left uncovered.*

**WHICH row is arithmetic and not taste.** The 2026-12-27 weekly review assigned one row per day for all
seven days of the window and left seven in reserve; this ship takes a **reserve** row, so **no assigned day
moves.** Of the two reserve rows inside the edition, measured from disk this afternoon:

| reserve row | permissible reciprocal targets (room under the cap of six) |
|---|---|
| **`2026-12-24-adek-three-names-one-rule`** | **2** — `education-above-all-five-figures-two-clocks` room 2, `fe-y-alegria-twenty-three-three-ways` room 2 |
| `2026-12-17-adek-parent-survey-no-figure` | **3** — `syria-certificate-recognition` room 1, `turkiye-earthquake-school-recovery` room 1, `rohingya-myanmar-curriculum` room 2 |

**The thinner row goes first**, because a rail cap is a property of the board on the day and a row with two
targets loses its margin to somebody else's flip faster than a row with three. Its flag also could not move
before today, by its own cell-8 note, and it is the edition's last commissionable candidate — slate
candidate G — so nothing stands behind it.

**Neither of its targets is the contested slot.** `2026-05-27-uae-madrasa-tiktok` carries **room 1** and is
the **only** permissible target of `2026-12-20-adek-eleven-nurseries-seven-names`, which the review assigned
to **Tue 29 Dec**. **This commit does not touch it, and that is written down here** rather than left to be
re-derived, because the write-down mechanism is the only thing that has ever protected a one-slot row.

## 2. The build

`npm run build` — **exit 0, ZERO FAIL and ZERO REFUSED of forty, on the FIRST build with the flags already
flipped and the rails already written.** `build_job_gates` **CLEAN on all twelve** build-job gates against
the same `dist`, so the local gate set is the deploy's. A control build of the same parent, run before any
edit, was also **exit 0 with zero FAIL and zero REFUSED of forty** at sitemap 280 and `dist/browse` 43.

| quantity | control | flipped | predicted before any sitemap was read |
|---|---|---|---|
| sitemap `<loc>` | **280** | **282** | **+2** |
| `dist/browse` facet dirs | **43** | **43** | net facet change **ZERO** |
| approved EN files | 92 | **93** | +1 |
| held EN files | 12 | **11** | −1 |
| `qa_claim_registers --check` | CLEAN at 609 | **CLEAN at 613** | free |
| `qa_citation_identity --check` | CLEAN at 472 | **CLEAN at 476** | free |
| `qa_annotation_figures` | OK | **OK** | free |

**THE FACET MODEL WAS VALIDATED BEFORE IT PREDICTED ANYTHING** — rebuilt from `web/src/lib/taxonomy.ts`'s own
bars (region at `n >= 1`, topic at `n >= 2 && n < total / 2`, country at `n >= 2`, with `facetSlug` folding
diacritics through `collationKey`) and checked at **43 of 43 name for name** against the control build's own
`dist/browse` directories, zero in either direction. The piece carries `region: MENA`, `country: United Arab
Emirates`, no `countries:` list and the themes `access` and `government-led programs`, and **no facet crosses
a bar in either direction**, so the whole page cost is the piece's own two article pages.

**ALL THREE FLIP-SENSITIVE BILLS CAME BACK FREE WITH ZERO PROVENANCE ROWS HAND-WRITTEN AT THE GATE**, because
all **13** were written and proved on a tracked flags-flipped tree at cell 7 on 2026-12-25. The two absolutes
moved by **+4 registers each** and neither gate had anything to say about them. *A bill measured at cell 6,
paid at cell 7 and proved both ways there costs nothing on the day it falls due; this is the fourth
consecutive flip for which that has been true.*

## 3. Held-slug leak, and the assets

**ZERO.** All **eleven** remaining held slugs are absent from `dist` and absent from the sitemap, enumerated
by filename stem over the whole tree and by substring over `sitemap-0.xml`. The new slug's four served
artefacts all exist: `articles/<slug>/index.html`, `ar/articles/<slug>/index.html`, `stills/<slug>.svg` and
`og/<slug>.png`, and the sitemap carries **exactly two** `<loc>` entries naming it, one per edition.

## 4. Cell 8 — the rails

**BOTH permissible reciprocal rails written in BOTH editions; TWO declined at the cap of six.**

| target | before | after | in both editions |
|---|---|---|---|
| `2026-12-13-education-above-all-five-figures-two-clocks` | 4 | **5** | yes |
| `2026-12-14-fe-y-alegria-twenty-three-three-ways` | 4 | **5** | yes |
| `2026-06-10-rak-iqra-arabic-diglossia` | 6 | **6 — DECLINED at the cap** | — |
| `2026-12-02-gcc-three-ministries-none-of-eleven-tables` | 6 | **6 — DECLINED at the cap** | — |

**A decline at the cap is free bookkeeping and is not a defect** (the Kurdistan precedent); neither decline
had room in it, so neither is the 2026-12-12 decline-with-room case.

**THE INJECTION WAS ASSERTED TO HAVE CHANGED THE ARTEFACT, not assumed.** Each of the **four** rendered twins
of the two targets names the new slug exactly once and serves **5** related links where it served 4.
`qa_body_links`'s inbound limb is paid at **twice its minimum**: inbound at the new slug goes **0 → 2 in each
edition**, read off the served pages and not off the frontmatter.

**THE BOARD WAS RE-SCORED FROM DISK AFTER THE WRITES, AS A MAXIMUM MATCHING AND NOT AS A TALLY.** Bipartite
feasibility over all eleven remaining held rows against their targets' remaining capacity: **FEASIBLE 11 of
11 under the cap of six AND 11 of 11 under the 2026-12-20 split cap of eight.** **No held row lost a target**
— both spent targets retain room 1, and the only held row naming either of them,
`2026-12-26-japan-mext-topics-archive-served-empty`, keeps all three of its own. **The board minimum is ONE,
at `2026-12-20-adek-eleven-nurseries-seven-names`, and this commit did not touch its single target.** One
target reads **seven** rails, `2026-08-28-sierra-leone-sleic-outcomes`, and that is the 2026-12-20 split and
not a defect.

*The morning run earned the distinction this gate used: a greedy pass gives each row the first target it
finds and never backs up, so one row taking a scarce slot reports the next as stranded when a swap would have
served both. The matching here augments.*

## 5. Service

The push went to `origin/main` at `b5716e7`. `madar-daily.yml`'s `publish what the run pushed` step
dispatches the deploy **after** the agent step ends, and a push made with the job's own token starts no
workflow, so **the strand is non-zero at this run's close by construction and the NEXT run owes this deploy's
conclusion** — answerable in one `qa_prior_publication --observe` call and only inside the API credential's
lifetime. At the **top** of this run that call returned the prior deploy green: run `52194126438`, conclusion
**success**, head `d2a5cc8`, **strand 0**, and the live origin served **280** sitemap URLs with all four URLs
of the day's two earlier ships returning **200** in both editions.

## 6. Verdict

**PASS.** Shipped.
