# Content run — 2027-01-01 (Asia/Dubai), first run of the Dubai day

Opened **00:55:55Z = 04:55:55 +04**, killed 03:55:55 +04 = 07:55 +04, so the whole run sits inside one
Dubai day and **no flag in it is a two-clock ship** — stated from the control rather than from the habit.
Observation done early, per the 66-minute rule: `qa_prior_publication --observe` at **minute two** returned
`astro-pages.yml` run **53065521685** conclusion **success**, the origin serving the tip of `origin/main`,
**strand 0**.

**AND THE CREDENTIAL DIED INSIDE THIS RUN, WITH A TIGHTER BRACKET THAN ANY ON RECORD:** `run_envelope.py`
read the full envelope at **54.4 minutes** and returned `CANNOT MEASURE — gh: Bad credentials (HTTP 401)` at
**65.0 minutes**. The brackets now on record do not intersect — dead by 64.3 (12-04), **alive at 54.4 and
dead by 65.0 (today)**, alive at 69.1 and dead by ~88 (12-27). *A lifetime measured once on one run is a
measurement of that run.* `git push` authenticated after the 401, as the 12-04 observation says it does.

## What shipped

- **`2026-12-17-adek-nursery-slug-school-page`**, both editions, at `aa0e4745` — **EDITION 10's NINTH**,
  executing the 2026-12-27 weekly review's assignment for this exact day rather than re-deciding it. Zero
  FAIL and zero REFUSED of forty on the FIRST flipped build, control green on all forty on the same parent,
  all twelve build-job gates CLEAN against the same `dist`, sitemap **296 → 298** at exactly the +2 derived
  from `taxonomy.ts`'s own facet bars before any flipped sitemap was read, browse 43 → 43 at the derived net
  facet change of zero with the facet model validated at 43 of 43 name for name first, all seven remaining
  held slugs absent from `dist` and from all three sitemap files, and all three bills free at 659 and 520
  with zero provenance rows hand-written. **Three reciprocal rails written in both editions and one declined
  at the cap**, inbound 0 → 3 in each edition; the board re-scored from disk after the writes is a maximum
  matching, feasible 7 of 7 under the cap of six and under the split cap of eight, board minimum **two**,
  with no held row losing a target. Its cell 8 asserted the still's prose against the drawing at **35 of 35**
  and needed no repair. Gate:
  `content-drafts/verdicts/2027-01-01-adek-nursery-slug-school-page-publish-gate.md`.

**The day's floor is met once and was deliberately not exceeded.** Edition 10 now stands at **9 against a
floor of 6 and a target of 7**, its window closes 2027-01-03, and its two remaining rows hold 01-02 and 01-03
one each with no slack — so a second ship out of that set would have stranded one of those days, and a
surplus row would have spent the rail capacity the 2027-01-04 opening pair needs.

## What moved cell

| row | from | to | cells closed in this run |
|---|---|---|---|
| `2026-12-17-adek-nursery-slug-school-page` | 7 of 8 | **SHIPPED** | 8, the flag |
| `2026-12-31-oman-moe-seventy-seven-bytes-two-versions` | 5 of 8 | **7 of 8** | 6 the Verifier, 7 the assets and the bill |

## What is next

1. **THE BUILD IS RED AND NOTHING CAN BE SERVED UNTIL IT IS GREEN.** See the section below. Today's ship is
   on `origin` and will not reach a reader.
2. **2027-01-02 and 2027-01-03** are each covered by exactly one Edition 10 row at 7 of 8, assigned by the
   2026-12-27 review. Neither day has an alternative.
3. **The Edition 11 opening pair must reach 8 of 8 TOGETHER on 2027-01-04** — the registry floor is two — and
   each half must write at least one reciprocal rail for the other, because the two do not rail at each other.
4. The Oman row owes **nothing but its flag**, fenced to 2027-01-04 or later, and cell 8 inherits #27's
   undischarged second channel on the two generator strings.
5. **Prefer the room-1 alternative over `2026-12-11-colombia-icfes-four-calendars-no-fonts`** at every flip
   from here: it sits at room 2 and is named by three held rows whose every alternative sits at room 1.

## BLOCKED — `npm run build` exits 1 at HEAD and the repair was refused

`cd web && npm run build` **exits 1 on a genuinely clean tree**, on exactly one gate, confirmed three times
today — on HEAD `07bc7bca` before this run's cell 7 and again on `6ca4dea8` after it, at the identical
counts, so **nothing this run wrote caused it or changed it**:

```
qa_emitted_dates: FAIL — 1 finding(s).
  ✗ limb 4: the copyright notice carries 2026 on 8 page(s), 2027 on 298 page(s) — one publication, one year
```

**The cause is the gate's OPERAND and not the publication.** `COPYRIGHT_RE = re.compile(r"©\s*(\d{4})")`
(`agents/tools/qa_emitted_dates.py:100`) counts **every** `©` in a served document, including the copyright
lines this publication **quotes out of the registers it examines**. The eight pages are the two editions each
of `2026-12-12-fe-y-alegria-thirteen-years-ten-entries`, `2026-12-17-adek-index-two-clocks-one-register`,
`2026-12-17-adek-parent-survey-no-figure` and `2026-12-21-education-cannot-wait-two-totals-one-heading`, and
**every `© 2026` on them is inside quotation marks, as evidence, and is the piece's subject**. Each of the
eight also carries this publication's own `© 2027 Madār` footer, which is consistent on **all 306 pages**.

**Why it was green until today, which is the lesson worth keeping:** until 2026-12-31 this publication's own
footer said 2026 too, so the year set held one key and the limb passed **while reading four pieces' worth of
somebody else's footers as our own.** The year boundary did not create the defect; it made it visible, on the
exact day standing-queue item 46 predicted something would go wrong and in the exact limb built to catch it.

**And two pre-flight builds earlier in this run were GREEN for a reason that is itself the 12-31 cell-7
lesson from the other side:** they ran on an **uncommitted** tree, where git returns 2026-12-31 dates and the
footer reads 2026. *A pre-flight on an uncommitted tree borrowed a date that HID a failure rather than
manufacturing one.*

**The repair was attempted and DENIED by this session's tool-call classifier.** The intended change is a
one-line **narrowing** of the gate's operand to the publication's own notice, anchored on the wordmark the
template itself supplies (#113 — take the boundary the artefact gives you):

```python
COPYRIGHT_RE = re.compile(r"©\s*(\d{4})\s+(?:Madār|مدار)")
```

It narrows the population and weakens no assertion: any genuine disagreement in **this** publication's own
footer year still reds the build. **The run did not route around the refusal** — `qa_emitted_dates.py` is
byte-unchanged from HEAD — and three alternatives were considered and rejected: editing four **served**
bodies to suit an instrument (wrong, and it damages the pieces whose subject is those strings); adding the
eight pages to `DECLARED_FOOTERLESS` (false — they do carry a footer, and it is the same gate edit); and
changing `copyrightYear.mjs` (a larger change to a value on every page, and it only masks the blindness).

**A SECOND, LATENT LIMB-4 FAILURE IS MASKED BY THE FIRST BRANCH SHORT-CIRCUITING:** the footer says 2027
while the sitemap's own `<lastmod>` for the site root is **2026-12-03T21:29:58.000Z**, taken from
`agents/stats/served-dates.json`, so `served_year != root_year` would fire next. `copyrightYear()` and the
sitemap disagree about the root's date. *That is a separate diagnosis and is not settled here.*
