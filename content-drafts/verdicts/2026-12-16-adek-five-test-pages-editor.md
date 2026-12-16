# Editor's verdict — cell 3

**Piece:** `2026-12-16-adek-five-test-pages` · Edition 10, row 2
**Title:** *Five pages named Test, and the site map that sends you there* — **unchanged at this cell**, see the
note under item 5.
**Draft:** `content-drafts/drafts/2026-12-16-adek-five-test-pages.md`
**Brief:** `content-drafts/briefs/2026-12-16-adek-five-test-pages-brief.md`
**Drafted:** 2026-12-16 by the morning content run (cells 1 and 2, one run)
**This cell:** 2026-12-16 by the **afternoon content run**, a second desk. Cell 6 is owed to a run
that is neither of these two (2026-09-06).

## VERDICT: PASS — RETURNED WITH NOTES. FIVE ITEMS, ALL REPAIRED IN-RUN.

**Both of the draft's own still-open items were closed at this cell by fetching eleven more documents,
and the second one inverted a sentence the body had already settled on.**

---

## Before the tests: the spine, re-derived from bytes fetched at this desk

Seventeen documents were fetched fresh into `/tmp/adek-r2` and `/tmp/adek-cell3`, uncompressed, every
length measured with `wc -c` against `curl`'s own `size_download`.

**Every byte length and every served-character count in the draft reproduced exactly.** Nurseries-About
128,192 / 2,318 · Private-Nurseries 127,907 / 1,970 · Public-Nurseries 129,862 / 3,430 ·
Early-Education-Policies 128,655 / 2,073 · Open-a-Nursery 128,825 / 2,398 · `/Nurseries` 132,990 / 5,225 ·
`/en/Sitemap` 128,447 / 2,013 · `/en/404` 125,266 / 1,688 · `/en/stlvchkr` 218 / **17** ·
`Licensing-and-Accreditation-test` 130,935 / 4,035 · `Registration-Requirements` 127,155 / 3,681.

The 302 reproduced to the byte: **194 bytes**, `<title>Object moved`, moving to
`https://www.adek.gov.ae:443/en/Education-System/NurseriesTest/Nurseries-About` with the register's own
explicit `:443`. The index reproduced on every figure the draft prints: **347** `<url>` entries, **343**
distinct `<loc>`, **0** without a `<lastmod>`, **80** distinct `<lastmod>` values, **2** apex entries, **4**
`<loc>` values occurring twice, **170** paths in both editions of which **55** declare a different date in
each, and `2026-08-06` on exactly **16** entries — the ten test pages plus `/en/Education-System`,
`/en/Education-System/Education-Policies` and three real policy pages in both editions, enumerated and
matching the body's account.

**One figure did not reconcile, and it is item 1.**

---

## The five items

### ITEM 1 — the opening sentence takes its total from one population and its parts from another. *(repaired)*

The body read: *it declared **347 addresses** — 171 in English, 170 in Arabic, and two for the two front
pages.* **171 + 170 + 2 = 343.** The 347 is the count of `<url>` **entries**; the breakdown is the count of
**distinct addresses**; the four-entry difference is two news items declared twice each, once per edition.

**The reconciling fact was already in this piece's own first source entry** — *Four `<loc>` values occur
twice, being two news slugs in both editions* — so the annotation knew what the body had mixed. Repaired to
name both populations in the sentence that uses them. *#57 inside one sentence, with the correction sitting
in the annotation underneath it: a total from one population and its parts from another is arithmetically
invisible until somebody adds the parts up.*

### ITEM 2 — still-open A is ANSWERED: no figure differs, and exactly one sentence does. *(repaired)*

The draft refused to claim a comparison it had not made — *looks identical is not a measurement* — and it
is now a measurement in both directions.

- **Figures: no difference.** Every numeral run on all five English test pages appears on the real page and
  none disagrees. The real page carries **eighteen** the test tree does not, being the sizes and dates of
  the policy documents it links. The test tree carries **none** the real page lacks.
- **Prose: one difference.** Of the **nineteen** sentences longer than forty characters across the five,
  **eighteen are verbatim on the real page.** The nineteenth is `Nurseries-About`'s *ADEK's main role is to
  develop the education system in Abu Dhabi…*, which is **not** on `/en/Education-System/Nurseries`.
  Whether it is elsewhere in the register was not measured and the body says so.

So the test tree is a strict **figure** subset of the page it shadows and is **not** a strict prose subset.

### ITEM 3 — still-open B is ANSWERED, and it is this cell's finding. *(repaired, and it is the biggest thing in the piece)*

The draft said the index declares five `/ar-AE/` twins at the same dates and claimed nothing about what they
serve. All five were fetched here. **They are not the same pages, and the difference runs against the
piece's central device rather than with it.**

| | English | Arabic |
|---|---|---|
| `<title>` on all five | **`Nurseries`**, five times | **five different titles**, each the page's own name |
| Nursery prose | the real page's own, split four ways | **three of five serve none at all** |
| `Private` vs `Public` | 1,970 and 3,430 characters, different pages | **1,671 and 1,671, differing in three characters** |

The Arabic titles are `معلومات عنا`, `دور الحضانة الخاصة`, `دور الحضانة العامة`, `سياسات التعليم المبكر` and
`افتتاح حضانة`; the real Arabic nursery page is `الحضانات`. **An Arabic reader is told where they are and an
English reader is not** — which is the exact reverse of the sentence the English half of this piece rests on.

The emptiness was proved and not inferred: **ten probes drawn from the real Arabic nursery page were searched
for in each of the five twins. The real page answers to seven of the ten. Not one of the five answers to
any.** `Private-Nurseries` and `Public-Nurseries` serve 1,671 characters each and differ from one another in
exactly three characters — `خاص` for `عام`, in the title, the heading and the breadcrumb — everything else
identical. The two that do carry a paragraph carry one each, and their only figure, **60 %** of the UAE's GDP
on `Open-a-Nursery`, agrees with its English twin and with the real page.

**The Arabic site map routes the same way**: `/ar-AE/Sitemap` at 130,914 bytes and 1,972 served characters,
`NurseriesTest` zero times in its served text and once in its markup behind `دور الحضانة`, answering **302**
in **197 bytes** into `/ar-AE/.../Nurseries-About` — **one of the three pages with no nursery prose in it.**

So the two editions fail in opposite directions: one reader gets the right answer from the wrong place, the
other gets no answer and is told plainly where they are. The body now closes on that.

### ITEM 4 — the site map has TWO nursery links, and the body implied one. *(repaired)*

Both site maps carry a **second** nursery link, in the **global footer** under *Useful Links → Education*,
pointing at the real `/Education-System/Nurseries` in each language. It is not in the site map's own body and
it appears on every page of the register. On the English page the two `href`s sit **6,887 bytes apart** and
the test one comes first; the visible text of both is the same word.

This is a precision and not a defect — the draft never claimed the real address was absent from the document,
and its annotation correctly recorded `NurseriesTest` occurring once in the markup. But *it sends a reader
into the test tree* reads as *the only door it offers is the test tree*, and the truthful version is
stronger: **the page offers two doors with labels a reader cannot tell apart, and the one in its own body is
the test one.**

### ITEM 5 — the title was reconsidered and KEPT. *(no change)*

Item 3 is a bigger finding than the title names, and the title changed twice already at cell 2. It was
re-read against the repaired body and it is exactly true of both editions: there are five pages named Test,
and **both** site maps send you there. *A title that is exact does not get changed because something larger
turned up under it; a third change in one piece would be churn, and the dek carries the redirect.* Cell 6
may revisit this with the whole body in front of it.

---

## The five tests

**1 · Sourcing reality — PASS.** Twelve source entries over sixteen documents, every one read in served text
at this desk, three Arabic registers added at this cell for the claims it introduced. Two quoted English
spans were already declared literal-in-served-text-not-in-bytes because the register writes `&rsquo;`; that
declaration holds and was re-checked.

**2 · Specificity — PASS, and it is the piece's method.** 347, 343, 171, 170, 80, 55, 16, 194, 197, 218, 17,
6,887, 1,671, three characters, ten probes, seven answered, zero answered. Every one is a count with its
population named, and item 1 was the single place that was not.

**3 · Why-now — PASS.** Everything in the body is the state of a served register on 16 December 2026. The
flag may not move before 2026-12-28 and the row records it; the piece's dates are the register's own, so the
only thing that can stale it is the department changing a page, which is the subject.

**4 · Dignity — PASS.** The subject is a department's index and its own prose. **Nothing here says why the
five pages are published, or why the site map points at them**, and the body says that in its own voice. No
individual is named, no competence is characterised, and the one evaluative sentence — that the test was not
finished in both languages — is a statement about two documents' contents and is sourced to both.

**5 · Long arc — PASS.** The finding is a register that declares scaffolding and real pages as one kind of
thing, and a human index that routes into the scaffolding in both languages. The Arabic asymmetry makes it
durable: a piece that merely counted five addresses would be answered by one deployment, and a piece that
shows the two editions of one tree diverging is about how the register is maintained.

---

## Measurements at the close of this cell

| | At cell 2 | At cell 3 |
|---|---|---|
| Title / dek | 60/100 · 188/200 | **unchanged** |
| Body prose words | 1,310 | **2,282** |
| Source entries | 9 | **12** |
| Documents read | 11 | **16** |
| Guillemets in the English body | 0 | **0** |
| Frontmatter parses as YAML | yes | **yes, 13 keys** |

**Rails: not re-priced at this cell and deliberately so.** Cell 2 measured all four this morning and recorded
that the brief's own four stood at margin 0 and were replaced. Nothing in this cell touched `related:`, the
board moved under row 3's cell 3 in the same run, and **cell 8 re-prices from disk** on a day twelve days from
now. *Re-pricing a rail list eleven days before it can be spent measures a board that will not exist.*

---

## What cell 4 is owed

1. **The five Arabic titles are the register's own and must be carried as it writes them**, with the real
   page's `الحضانات` beside them. The finding does not survive a rendering.
2. **The three-character difference between `دور الحضانة الخاصة` and `دور الحضانة العامة` is the whole of
   item 3's sharpest measurement.** It must be stated as a count of characters, not as a likeness.
3. **It must not let the asymmetry read as a point in Arabic's favour.** The Arabic pages are correctly
   labelled *and empty*; the English are mislabelled *and complete*. A composed Arabic edition writing for an
   Arabic reader has a standing temptation to make the first half of that sentence the finding, and the
   finding is both halves.

## What cell 6 is owed

- **A run that is neither cell 2's nor cell 3's.** Cells 1 and 2 were the morning content run; cell 3 was the
  afternoon content run of the same day.
- **The ten-probe test is this cell's own instrument and nothing has checked it.** It is the evidence for
  *three of five serve no nursery prose at all*, and a probe list is a population choice. Re-derive it, or
  test the claim another way.
- **Still open and named:** whether `Nurseries-About`'s role sentence appears anywhere else in the register
  (one sweep of the declared `/About` paths); whether `/en/500` and `/en/502` answer 200 like `/en/404` does,
  still unfetched from cell 2; and whether the five Arabic twins were ever complete — nothing read here can
  date the emptiness, and the index gives all ten the same 2026-08-06.
