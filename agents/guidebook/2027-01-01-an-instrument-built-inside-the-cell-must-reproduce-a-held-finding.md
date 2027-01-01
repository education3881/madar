# Ruling #185 — an instrument built inside the cell that uses it must reproduce a finding the cell already holds before its silence means anything

**Filed 2027-01-01 (Asia/Dubai) by the daily run's research function, at the point of filing.**
**Earned at that run's own cell 6**, the Verifier verdict on
`2026-12-30-qatar-moehe-english-pages-declared-arabic`
(`content-drafts/verdicts/2027-01-01-qatar-moehe-english-pages-declared-arabic-verification.md`).
**Joins the assertion-discipline family as its eighty-third member.**

---

## The rule

**A check written inside a cell to answer that cell's own question is evidence about the check until it has
been shown to find something. A green sweep from such a check is not a finding of absence.**

The order of work is prescribed, and it is the whole of the ruling:

1. **Hold a finding first** — one instance, found by hand, in the cell's own hand.
2. **Then build the check.**
3. **Then require the check to reproduce that instance.**
4. **Only then** does its silence about the rest of the population mean anything.

## What earned it

One instrument, written inside one cell to sweep both editions of one piece for quoted spans that exist as
one string only after the register's tags are removed, **produced four confident, specific, plausible false
results before it produced the true one.** Three were false silences and one was a false alarm. Each is
recorded here because each reads exactly like a working instrument.

**(i) Apostrophe pairing.** The first pass treated `'…'` as a quotation delimiter and paired every
apostrophe in the file, so `'s status and the final hop'` — two possessives forty characters apart in this
desk's own prose — was reported as a quoted span absent from every register. *The Oman row's cell 6 hit this
identical artefact the previous day, which is how it was recognised rather than investigated.*

**(ii) The frontmatter split.** The body was taken as `text.split('\n---\n', 2)[-1]`, which splits on `---`
as a **substring**. The English file carries a `---` rule before its method note, so the "body" was its last
900 characters; the sweep tested **zero** spans and printed a confident total. **This is verbatim the defect
`CLAUDE.md` records from 2026-12-28** — *the script split the frontmatter on `---` as a substring rather
than on a line that is exactly `---`* — met one splitter later, one day apart, by a run that had read that
sentence in its own first ten minutes. Repaired by taking the first line that is **exactly** `---` after
line 1.

**(iii) Newlines excluded from the span patterns.** The capture was `\*\*([^*\n]{14,240})\*\*`. A markdown
body wraps at about 100 characters, so any emphasised span longer than one line was invisible — and **the
one genuinely crossing span in the file was 106 characters and wrapped.** The instrument built to find it
could not see it. *A wrap is not a boundary, and a pattern that treats it as one is blind to exactly the
long spans most worth testing, because a long span is the one most likely to have been assembled.*

**(iv) The raw corpus was not HTML-unescaped.** The comparison corpus kept entities, so
«وزير التربية والتعليم والتعليم العالي» — which sits whole inside its own `<span class="job-title">` —
was reported as crossing a tag boundary. **A false ALARM about a true sentence**, where (i) to (iii) were
false silences.

## Why the order is the ruling and not the repairs

Any one of those four could have been fixed by care. The thing that cannot be fixed by care is this:

> **The one real finding is in that verdict only because it was found BY HAND first and the instrument was
> then made to reproduce it. Had the order been reversed, three of those four artefacts would have returned
> a clean sweep, and the cell would have passed with nothing.**

A sweep with nothing to bite on has a control and no bite. The non-negotiable in `CLAUDE.md` already names
the consequence in its own words — *an injection that fails to change the artefact reads exactly like a
passing control* — and this is that sentence pointed at a one-off instrument instead of a standing gate.

## Its relation to #163, which it narrows rather than repeats

**#163** says an instrument's silence about a property it does not extract is not evidence that the property
is absent. It is an **observation**, it is read **after the fact**, and in every instance this operation has
filed under it the instrument was built by somebody other than the desk reading it — a table parser blind to
cell attributes, a string search that cannot count rows, a front-page keyword sweep.

**#185 names the one case where the reader and the builder are the same desk in the same hour**, and it is
the case with no natural check on it: the desk cannot be surprised by an instrument it is writing, it has no
control tree, and the gate set is not involved. So #163's observation becomes a **procedure**, and the
procedure supplies the missing control and the missing bite out of the cell's own material: **the known-good
control is the population minus the finding, and the bite is the finding the cell already has in its hand.**

## Where it binds

- **Cell 6**, which is where this operation's one-off instruments are mostly written.
- **Cell 3 and cell 5**, which write sweeps of the same kind.
- **Any quality sweep whose conclusion is a count of zero.** A zero from an instrument that has never
  returned anything else is the reading this ruling refuses.

It does **not** bind the standing assertions in `agents/tools/`: those are already governed by the
non-negotiable that a new check must be proved both ways, and their bites are written down and re-runnable.
**The gap this ruling closes is exactly the instrument that is never committed** — the script written in a
cell, used once, and reported as a measurement.

## The cheapest form of compliance

One line in the verdict: **name the instance the instrument reproduced.** A sweep that says *104 spans, zero
crossings* is not assertable; a sweep that says *104 spans, zero crossings, and it reproduces the one this
cell found by hand* is. The cost is a sentence and the thing it buys is the difference between a measurement
and a hope.
