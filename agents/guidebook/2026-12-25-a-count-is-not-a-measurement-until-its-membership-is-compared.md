# A count is not a measurement until its membership is compared

**Method note, 2026-12-25 (Asia/Dubai), daily run. Filed under §2, Production / method notes.**
**Deliberately NOT a numbered ruling:** the founder directive of 2026-11-26 admits a new ruling *only when a
verdict earns one*, and today had no verdict. This is a method note, which the directive names in the same
breath as a legitimate increment.

---

## The rule, in one sentence

**Two counts that agree are not two measurements that agree. Intersect the sets.** And its companion, which
is where the first one came from today: **a boundary is not a boundary until it is stated in the units the
artefact uses** — a line is not a substring, a row is not a string, a page is not a facet.

## Why it is filed today: three instances in one run, each cheap, each near-miss

**(1) A facet model that matched the build exactly, on the wrong population.** The run re-derived both
assigned flips' page cost from `taxonomy.ts`'s own bars and validated the model against a green control
build's `dist/browse`: **39 facets against 39, name for name, in both directions, no discrepancy either
way.** It was built on **85 of 86** approved pieces. The missing piece was
`2026-07-07-netherlands-doorstroomtoets`, whose `sources[]` carries

```
…/tijdpad-doorstroomtoets-en-overgang-po-vo-schooljaar-2025---2026-vastgesteld
```

— three hyphens inside a URL path. The reader split the file on the **substring** `---`, cut the
frontmatter at character 3,334 of 4,797, found no `approved:` below the cut, and dropped the piece.
**The validation was perfect and the population was wrong, and a perfect validation is exactly what stops
anybody looking.** *The frontmatter delimiter is a LINE. All four gating tools that parse frontmatter —
`qa_acronym_evidence`, `qa_geo_fields`, `qa_packet_figures`, `qa_sources_alive` — use `find("\n---", 3)` and
are immune; this was checked rather than assumed, and the scars in `qa_census` and `qa_sources_alive`'s own
comments say the class was already paid for twice.*

**(2) Two attributability keys agreeing on a number and sharing 11% of its membership.** Testing the 12-24
forward question, two defensible keys were run over the identical population of 1,777 load-bearing English
sentences. They disagreed about almost everything — *names nothing* 3.2% against 51.9%, *names two or more*
82.7% against 33.7% — and agreed on the one figure the question asked for: **252 and 256 attributable to
exactly one register.** Four apart on 1,777. That reads as independent convergence, and the run was one
sentence away from publishing it as one.

> **The two sets share 52 sentences. Jaccard 0.114. Two hundred on each side are ambiguous or silent to the
> other key.** In Arabic, 254 and 117 share 29 — Jaccard 0.085.

**(3) A sweep of this run's own defect that reported 200 and meant 2.** Asked how many corpus files the
substring split misparses, the first sweep returned **200 of 200**. Every one but two differed by exactly
**−2 characters**, which is the leading and trailing newline the two readers frame the block with
differently. **The genuine population is one pair** — the Netherlands piece in both editions, short by 1,463
and 1,362 characters. *A difference of two on every row of a table is a convention, not a finding, and a
sweep that cannot say which rows differ BY HOW MUCH cannot tell the two apart.*

## What to do, concretely

1. **When a model agrees with an artefact, print the population both were computed over.** 39 = 39 is worth
   nothing beside *86 approved* and everything beside *85 of 86*.
2. **When two readings agree on a count, print `len(A & B)` and `len(A | B)` before the count.** One line.
   It is the whole of this note.
3. **State a boundary in the artefact's own units.** YAML frontmatter ends at a line equal to `---`; a
   markdown table's rows are rows and not matching strings (#163); a facet page is emitted by a numeric bar
   and not by a piece existing.
4. **Report a difference distribution, not a difference count.** If 200 rows differ and 198 of them differ
   by the same tiny constant, the constant is the answer and the two outliers are the finding.

## Where this already existed and why it recurred anyway

`CLAUDE.md` carries this lesson in the Iraq clause: *two elevens out of fourteen are a coincidence of
cardinality, and this clause read it as an identity of sets.* That sentence was read at the top of this very
run, and instance (2) above was still built, measured and nearly reported before the intersection was taken.
**Knowing the lesson is not the same as owning the one-line habit that executes it** — which is why this note
is written as four commands rather than as an insight. *The 09-27 amendment's general form, one more time: a
rule that fixes a drift by naming the places to look is only as good as the habit that looks.*
