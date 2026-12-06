# The level the masthead promises, and has never published

**2026-12-06, daily run, growth function.** One measurement, derived, with one action
already taken and one prediction written down so the next run checks it rather than hopes.

## The finding

Every served page of this publication describes it, in its own `<meta description>`, as
*an editorial publication on early childhood and K-12 education*. The Arabic side says the
same thing in its own words — «في مرحلتَي الطفولة المبكّرة والتعليم العام». It is on the
about page, the home page, the map page, every browse facet page, the editions index and
**both feeds**, and it is the default in `web/src/layouts/Base.astro` lines 134–135.

**Counted in `dist`: 40 of 197 served documents carry that sentence.** The other 157 are
article pages, which pass their own dek as the description — so the promise is on every
page that speaks for the publication rather than for a piece.

**The corpus, counted off the rows rather than off a memory of them:**

| | `ECE` | `K-12` | `Both` |
|---|---|---|---|
| EN served (`approved: true`, 62 files) | **0** | 53 | 9 |
| EN held (4 files) | **0** | 4 | 0 |
| AR collection (66 files) | **0** | 57 | 9 |

And the stronger form, because a snapshot cannot tell you whether something was once true:

```
git log --oneline -S'level: ECE' -- web/src/content/     →  no commits
```

**No `level: ECE` piece has ever existed in either collection, in the publication's whole
history — 196 days, 66 pieces, three vocabulary values and two of them used.**

## What is fair about it, and what is not

The promise is **not broken**, and the table is the reason: nine pieces are `Both`, which
is the schema's way of saying a piece covers early childhood *and* school, so early
childhood has been written about. What has never happened is a piece whose subject is
early childhood **and nothing else** — the thing a reader arriving on that sentence would
expect to find, and the thing a `level` facet would list if the site had one. It does not:
`ECE` appears nowhere in `web/src/pages`, `web/src/components` or `web/src/layouts`, so
there is no dead link and no empty listing page. The gap is in the corpus, not in the
markup, which is why no gate has ever had anything to say about it.

## The action, which is already taken

**Today's commission is the first `level: ECE` piece this publication has ever had:**
`2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty`, at 5 of 8 when this note
was written. It was commissioned on its own merits — a provincial accreditation measure
that refuses on any one of fourteen items and then scores the rest out of a hundred — and
the level is a property of the subject rather than a reason for it. The growth function's
contribution is to have **measured what it costs and what it unlocks**, not to have chosen it.

## The prediction, for the run that closes cells 7 and 8

`LEVEL_AR` holds three entries (`web/src/lib/i18n-geo.ts:130`). Two of them have painted
on every Arabic page since 2026-08-23. **`ECE: 'الطفولة المبكّرة'` has never once rendered**,
because no piece has ever carried the key that reaches it. This piece's Arabic page will be
the first, which makes the flip the first exercise of a third of that map — so the flip run
checks that string **in `dist`**, in the marginalia block and the byline meta, rather than
trusting that a map entry is correct because it is present.

*This is the Iraq flip's lesson with the sign reversed.* On 2026-12-02 a new theme red
`qa_ar_language` because `THEME_AR` held **no** Arabic term for it, and one row closed it.
Here the term exists and has been sitting unexercised for 105 days. A vocabulary entry that
has never rendered is not a tested entry; it is an untested one with a green check pointing
at it.

## And one thing found while looking, which is NOT a defect

`i18n-geo.ts`'s own header says, in capitals, *FAIL-LOUD, NOT FAIL-QUIET* and promises that
`missingArabicGeoKeys()` *reports every key that fell through, and the QA sweep fails on a
non-empty result … so it is never allowed to be silent.* **That function has zero callers.**
`grep -rln missingArabicGeoKeys web/src agents/tools` returns the file that defines it and
nothing else. The sweep the header names does not exist.

**It is not a DEFECT and no served page is wrong, because the class is covered from the
other side:** `qa_ar_language` gates the build, reads the Arabic chrome fields in `dist` and
fails on Latin script inside them, which is where a silent English fallback would surface.
An unmapped key would red the build on the artefact instead of on the map.

So the exposure is zero and the **prose** is wrong — a module promising an instrument that
was never built, protected for 105 days by an instrument it does not mention. That is
ruling #125 read backwards: #125 is a decline that names a sibling which does not cover it,
and this is a promise that names nothing while a sibling covers it anyway. Queued as OPEN,
not raised as a DEFECT, because the directive's bar is a served page that is wrong now and
no reader has ever seen an English level on an Arabic page.
