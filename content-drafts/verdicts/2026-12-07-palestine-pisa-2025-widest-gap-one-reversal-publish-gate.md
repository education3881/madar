# Publish gate — `2026-12-04-palestine-pisa-2025-widest-gap-one-reversal`

**2026-12-07 (Asia/Dubai), morning content run. Cell 8. VERDICT: SHIP.**
*The widest gap, and the one reversal* / «أوسعُ فجوة، والانعكاسُ الوحيد» — Edition 06's **SEVENTEENTH**,
and the first piece this publication has served on a day outside its own edition's window.

The 2026-12-05 morning content run recorded this flag as held to cover today and wrote the decision into
`_STANDING_LEDGER.md` so it would not be re-litigated. This run executed that decision rather than
re-deciding it.

## 1. State before the flip, verified rather than assumed

| Check | Reading |
|---|---|
| Both editions on disk | EN 28,303 bytes, AR 37,668 bytes, `approved: false` in both |
| `edition:` tag | `6` in both — a tag is not a deadline (directive of 2026-11-26) |
| Assets on disk | still 11,170 bytes, og card 2,211 bytes, `hero:` block in both editions |
| `alt` fields | composed, derived from the drawing's coordinates at cell 7; no `PENDING` anywhere |
| `qa_pair_frontmatter` | **CLEAN** over source files, held pieces included |
| Control build | **exit 0**, all forty gates green, sitemap **196** URLs, 124 article pages, 62 approved |

## 2. The archive bill, checked before it was quoted

Cell 5 declared this row *must not be flipped until four rows exist in `claim-registers.json`*, and cell 7
reported paying them on a flags-flipped tree. **This run asked the register rather than reading the
sentence that said so** — the standing lesson of the 2026-12-02 Brunei flip, where a measurement was
recorded in one artefact and read as a payment in another.

- `claim-registers.json`: all four — `stat.link/xgs41b`, `moe.edu.ps/homemoe`, `moe.edu.ps/c/30862`,
  `moe.edu.ps/category/content/202265` — present.
- `citation-identity.json`: **three**, which is the correct count, not four: the ministers page carries no
  countable identity token because its quotations are Arabic (#112 — 128 of 134 declined tokens are).

Post-flip the two gates read **CLEAN at 435 registers** and **CLEAN at 308 quotation-bearing registers**,
against the 427 and 302 the cell-7 scratch tree predicted on 2026-12-05. The deltas are other pieces'
ships in between, not this one's.

## 3. The reciprocal rail: one permissible, one written, margin zero and it held

Cell 6 measured all six of this piece's rail targets from disk over both editions. Re-measured here today
and unchanged: `2026-12-01-iraq-pisa-2025-one-table-of-fourteen`, `2026-12-01-kurdistan-region-three-registers-one-ministry`,
`2026-11-26-jordan-pisa-2025-counts-from-2022`, `2026-11-28-mongolia-pisa-2025-second-cycle` and
`2026-11-26-pisa-2025-three-lists-of-risers` are **all at the cap of six**, and
`2026-07-07-gaza-education-continuity` stands at **2**.

`qa_body_links`'s inbound limb sets the minimum at one and the cap sets the maximum at one, so the only
legal commit was the one written: **`2026-07-07-gaza-education-continuity` 2 → 3, in both editions, in the
flip commit.** The slot survived because the three gates that could have spent it — Lebanon 12-05,
Malaysia 12-06, Hunan's cell 7 — each wrote down in their own verdicts that they did not touch it.
*A rail cap is a property of the board on the day, and the only thing that has ever protected a
zero-margin row is a prior run's written restraint.*

## 4. The flip, and a URL cost two higher than cell 7 predicted — for a reason no cell could have seen

`npm run build` **exit 0 on the first attempt with the flags already flipped and the rail written — the
SEVENTH CONSECUTIVE FLIP TO COST NOTHING AT THE GATE**, all forty gates green, all twelve build-job gates
green.

| Measure | Before | After |
|---|---|---|
| Sitemap URLs | 196 | **202** |
| Approved pieces | 62 | 63 |
| Approved article pages | 124 | 126 |
| Each feed | 62 items | 63 items |
| Held slugs contributing bytes | 0 of 5 | 0 of 4 |

**Cell 7 predicted +4 and the flip cost +6.** The two sitemap sets were diffed rather than compared by
count, and the six new URLs are:

1. `/articles/2026-12-04-palestine-.../` and its `/ar/` twin — the piece.
2. `/browse/country/palestine/` and its `/ar/` twin — Palestine goes from one approved piece to two and
   clears `facetsFor`'s `>= 2` country bar. Predictable, and predicted.
3. **`/browse/topic/value-of-teachers/` and its `/ar/` twin — a facet page this piece has nothing to do
   with.** The Palestine piece does not carry that theme. `web/src/lib/taxonomy.ts:113` keeps a topic page
   only while `n >= 2 && n < total / 2`, and `value of teachers` sits on **exactly 31** approved pieces.
   At 62 approved the bar was `31 < 31`, false, and the page did not exist; at 63 it is `31 < 31.5`, true,
   and the page is served in both languages for the first time. **The theme did not grow. The denominator
   did.**

So the cell-7 prediction was exact for the tree it was measured on — 61 approved pieces, bar 31 — and
wrong by two for the tree it was applied to, because another piece shipped in between and moved the
corpus across a strict inequality. *This is the rail-cap lesson in a second register: a flip's cost is a
property of the board on the day and not of the piece, and the one instrument that can tell you is a set
difference rather than a subtraction.* The two restored facet pages passed `qa_reachability`, `qa_jsonld`,
`qa_lastmod`, `qa_emitted_dates`, `qa_hreflang_clusters` and `qa_composition` like any other page.

## 5. What this commit does NOT do

**It does not touch `web/src/lib/editions.ts`**, and that is a rule rather than an omission. The piece
that ships on Edition 07's opening Monday is an **Edition 06** piece, so the registry move waits for
Edition 07's own first piece. The 2026-12-06 weekly review proved by building that an edition row
committed ahead of a piece in that edition reds the build twice over — `qa_composition` limb 2 on the
accent, then `qa_selector_coverage` limb 2 on five revived `.placeholder` selectors. *A date is not an
edition, and the registry is the one artefact in this operation that conflates them.*

Nor does it add a vocabulary row: `Palestine`, `MENA`, `K-12` and all three themes already resolve in
`web/src/lib/i18n-geo.ts`, which is why `qa_ar_language` and `qa_geo_fields` are green.

## 6. Disposition

**SHIP.** Edition 06 closes at **seventeen** against a floor of six, every one of its eleven window days
served, and this seventeenth served on the twelfth. The directive's hard floor — one piece every day,
which has no edition in it — is met for 2026-12-07.
