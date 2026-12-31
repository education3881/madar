# Arabic Editor's gate — `2026-12-31-kuwait-moe-forty-two-routes-no-dates`

**Cell 5 of 8. Edition 11, row 1. Verdict: APPROVE, with one form normalisation applied and NOT dressed up as
a defect.** Written by the first content run of the Dubai day 2026-12-31. The Arabic edition is 1,383 words,
title 65 of 100, dek **198 of 200**, seven sections.

---

## Test 1 — Source fidelity: **PASS, and the quotations were re-fetched rather than re-read**

**The Arabic body carries exactly two guillemet quotations**, both of them the register's own Arabic, and both
were checked against **bytes fetched in this cell** rather than against the draft that printed them:

| Quoted in the body | Register | Result |
|---|---|---|
| «وزارة التربية - الصفحة غير موجودة» | `/Pages/Library`, 404 at 68,530 bytes | **matches the served `<title>`** |
| «وزارة التربية - الرئيسية» | `https://www.moe.edu.kw/`, 200 at 248,785 bytes | **matches the served `<title>` after whitespace collapse** |

**The second one carries a difference this gate examined rather than passed over.** The front page's served
`<title>`, entity-decoded, is `وزارة التربية -  الرئيسية` with **two** spaces after the dash; the body prints
one. The 404 title has one space in the bytes and one in the body. **Permitted, with the reason stated here
rather than left to habit:** a run of whitespace in HTML is collapsed to a single space by every renderer, so
the one-space form is what the register *displays*, and the quotation is of the displayed title. *This is not
the 2026-12-02 class — a quotation mark around text no register wrote — because no character of the text
differs; and it is recorded because the way that class arrives is a small permitted difference nobody wrote
down.*

Every other quoted span in the Arabic body is machine text and travels as machine text, unchanged across the
two editions by necessity: the four-line header comment, the five-line commented entry, the section heading
quoted whole with its own rules of equals signs, `Allow: /Diagram/`, `# Sitemap location`,
`Sitemap: https://www.moe.edu.kw/sitemap.xml`, and `lang="ar"`.

**Every figure in the Arabic body is in the English body's verified set**, and there is no Arabic-only figure
(#42 is not engaged on a number here). The Arabic carries the cell-3 repair as a repair: the struck *exactly
128 positions* appears nowhere, and the distribution — 124, 126, 127, 127, 127, 128 inside a window of 128 or
129 — travels as a distribution, with the sentence that says the count is not a property of the server
composed for an Arabic reader rather than carried across.

**The one new measurement in this edition is total and was taken in this cell too**: zero characters in
U+0600–U+06FF across all 6,648 bytes of `sitemap.xml` and all 536 of `robots.txt`, and all 43 declared
addresses Latin-only.

## Test 2 — Register fit: **PASS**

A Kuwaiti ministry register, read in Gulf administrative Arabic, with the ministry's own honorific used where
the register uses it and the officer's name printed nowhere. No Levantine register imported, no
chamber-of-commerce register, and no flattening: the piece's subject is a machine-readable file and the prose
is the plainest fusha this desk writes, which is the register the subject asks for.

## Test 3 — The "originally written" test: **PASS**

Read aloud, the three structural paragraphs — the instrument paragraph, the `changefreq` against `lastmod`
paragraph, and the crawler-file paragraph — carry Arabic nominal structure rather than English syntactic
shadows. **The strongest evidence is that the Arabic edition is not the English edition's shape**: it carries
a seventh section the English does not have, its refusal paragraph contains a clause that only exists in this
language — *«وهذه جملةٌ لا تحتاج في هذه النسخةِ إلى ترجمة: القارئُ العربيُّ يقرأ رفضَ الخادمِ بالكلماتِ التي
كتبها الخادم»* — and the section headings are not translations of the English ones.

*An edition that could be recovered from the other by substitution is a translation however good its Arabic
is. The test this gate actually applies is whether the two editions would both have to be rewritten to merge
them, and here they would.*

## Test 4 — The Arabic dignity check: **PASS**

A senior Kuwaiti educator reading only this edition would find it accurate and fair. It does not call the
register broken, reports that 36 of 42 addresses answer, credits the ministry with naming the officer
answerable for the site, quotes *temporarily* as the register's word without testing it, and makes no claim
about search engines.

**And the Arabic-only section was written with the 2026-12-02 lesson already applied, which is the finding of
this cell.** That gate found an Arabic-only section resting on occurrence counts whose population had not been
separated from its furniture. This one rests on a **total** count rather than a frequency — zero of a range
across two whole files — and the body **refuses the easy version of its own observation in its own words**:
the vocabulary the sitemap standard imposes is English on every site in the world, so the observation is
confined to the comments and the section headings, which are the only part of the file the file says in its
own voice. *A lesson applied before the gate costs a clause; applied at the gate it costs a section.*

## Test 5 — Bilingual identity: **PASS**

This edition is stronger than the English on one axis and equal on the rest: it has a finding of its own,
measured rather than asserted, which the English edition cannot carry without explaining what an Arabic
character is. That is the case for the Arabic side being a publication.

---

## The one thing changed in this cell, and it is NOT a defect

The English draft wrote `themes:` as a YAML block list; the Arabic wrote it inline, and **the corpus's own
convention is inline at 191 of 212 served files.** Normalised the English to inline so the pair agrees with
itself.

**This gate declines to call that a saved build**, because it was measured rather than assumed: **three served
pairs already disagree on this form across their two editions** — `2026-12-16-abu-dhabi-nursery-seats-two-announcements`,
`2026-12-16-adek-five-test-pages` and `2026-12-17-adek-nursery-slug-school-page`, all three `approved: true`
and serving, all three the same drafting hand in one Edition 10 week. **So the divergence provably reds
nothing**, both forms are valid YAML, and 21 served files use the block form. The change is cosmetic and is
reported as cosmetic.

*The first instinct was that the whole corpus uses inline, and the count says 191 of 212. That is the third
time in this run that a recollection has failed a count — after the slate's page-cost sentence and the
`countriesOf` union — and all three were caught the same way, by counting before writing rather than after.*

## Flip costs this gate cleared in advance

- **`qa_ar_language` is free.** `web/src/lib/i18n-geo.ts` already holds `Kuwait: 'الكويت'` (line 64),
  `'government-led programs': 'برامج تقودها الحكومات'` (line 159) and `statistics: 'الإحصاءات'` (line 166), so
  no controlled-vocabulary row is owed. *The 2026-12-02 Iraq flip red this gate on a theme the corpus had used
  exactly once, and it is invisible to every cell before cell 8 because nothing before cell 8 builds the Arabic
  page — which is the reason to ask it here.*
- **`qa_pair_frontmatter` on the rail lists:** both editions name the same four slugs in the same order,
  checked after the normalisation. *The 2026-12-04 probe red this exact limb on two editions whose rail lists
  disagreed.*

## What this hands up

**Cell 6, the Verifier, is the only independence this piece is guaranteed** (2026-09-06), cells 1 to 5 all
being this one run's, and the Arabic gate says so in writing as the 2026-12-02 Kurdistan gate did. **Point it
at the three claims cell 3 repaired first** — the `Sitemap:` line, the struck 128, and the heading's rules —
and then at the Arabic-only measurement, which no desk but this one has yet read.
