# A register cannot tell a repair from a defect by its size

**Filed 2026-12-21 by the daily run.** Earned by making the error and catching it with the question's own
prescribed control, before a word of it was written down.

---

## The question, and whose it was

The 2026-12-20 daily run closed its QA log with a named forward question, as the binding rule requires:

> The register `agents/stats/annotation-figures.json` now holds 1,640 rows, and 38 of them were measured
> today as rows the gate's own licences would have struck if they read Arabic. Nobody has asked the same
> question of the register's other 1,602: **how many rows exist because a licence did not fire, rather than
> because a figure genuinely needs provenance?**

It prescribed its own method in three parts: **reproduce the gate's own number first**; **read the gate's
satisfaction test back rather than re-implementing it** (#176); and **classify by what WOULD have struck the
token, not by what the token looks like.** The third part is the one that mattered, and it was nearly not
executed.

## What the first reading said, and why it was wrong

The gate's numbers reproduced exactly — **9,240 annotation quantities over 82 approved pieces (164 files),
3,168 annotation-only, 1,729 register entries, zero unsatisfied**, matching `qa_annotation_figures`'s own
`OK`. The population was then classified by what stands immediately beside each token's digits, and it
returned **586 of 3,168 — 18.5%** as rows a licence should have struck, **dominated by a bucket of 543 rows
reading *a numeral touching an Arabic letter*.**

That bucket is #175's exact class. #175 was filed on **2026-12-16** precisely because
`qa_annotation_figures`'s identifier boundary read the Arabic joining prefix `و` as a word boundary and
dropped the numeral behind it; the repair narrowed licence (b) so it no longer does. So a reading taken five
days later found 543 rows looking exactly like the defect that was fixed — *and a run that wrote that number
down would have proposed re-breaking the repair.*

**The control the question's own third clause demands:** ask, of each of the 543, whether **any licence
covers its span today**.

> **Of the 543, exactly ONE is struck by any licence. The other 542 are in the population BECAUSE the repair
> worked.**

Licence (b) was narrowed on purpose; narrowing it put those 542 tokens into the population that owes
provenance, where they belong, and they are now satisfied by hand-written rows as the discipline intends.
**They are the repair's output, and they are shaped exactly like the defect's output.**

## The general form

A hand-maintained register of this kind grows for two opposite reasons and records neither:

| cause | effect on the register |
|---|---|
| a licence **fails** — the pattern cannot see a quantity it was written to strike | the quantity enters the population and needs a hand-written row → **register grows** |
| a licence is **repaired** — the pattern stops striking quantities it should never have struck | those quantities enter the population and need hand-written rows → **register grows** |

***So the register's size is not evidence of either. A narrowing that classifies its rows by their own
appearance will always find the repair, because a repair and a defect leave the identical residue, and the
residue is the only thing the rows carry.***

The key that separates them exists and there is exactly one of it: **whether a licence covers the span
today.** That key is not inferable from the token, not inferable from the row, and not inferable from the
register's history. It can only be read **off the gate**, which is #176 arriving for the second time and from
a different direction — #176 said *price a bill by running the instrument that collects it*, and this says
*classify a population by running the instrument that bounds it.* One is about cost and one is about cause;
both fail the same way when the instrument is paraphrased instead of executed.

## The answer the question actually wanted

After the withdrawal: **42 of 3,168 — 1.3%.** Every one is a number named by an **Arabic identifier word**
where licences (c), (d) and the `p.` licence enumerate Latin vocabulary only — `القرار` / `المرسوم` /
`القانون` (10), `الجدول` / `جدول` (9), `المادة` (7), `الصفحة` / `صفحة` (7), `البند` (5), `فصل` and one bare
page reference (4). **41 of the 42 are Arabic-edition rows, across 17 pieces, and 0 of the 42 are struck by
any licence today.**

Proved both ways against the licence list itself, which is the control the first reading skipped:

```
Table 3      struck        الجدول 3       BLIND
Article 24   struck        المادة 24      BLIND
p. 35        struck        صفحة 35        BLIND
Decree 2356  struck        المرسوم 2356   BLIND
```

**And the two blindnesses repaired in the preceding week both return ZERO**, which is the same control used
in the affirmative: #178's widened year boundary strikes `و2005`, `ب2024`, `ال2019`, `وفي 2026` and
`و2024-2026`, and #175's narrowed identifier boundary declines all 542 above. *The repairs are verified
rather than remembered, by the instrument rather than by the changelog.*

## What this costs if it is not carried

The 1.3% is a small and honest answer about an instrument. The 18.5% was a large and dishonest one, and it
was **four minutes of work away from being published in a QA log, raised as a queue row and handed to the
Assertions Engineer as a licence to widen.** Widening licence (b) back is the one change to this gate that
would silently re-admit the class #175 was filed to close — *so the failure mode of this measurement is not
a wrong number, it is a correct repair reversed by the measurement of its own success.*

**Scope, stated so this file is not over-read: the lesson is about a register whose rows are the RESIDUE of a
filter**, which in this operation means `annotation-figures.json` and any register like it. A register whose
rows are *observations* — `claim-registers.json`, `citation-identity.json`, `publication-observations.jsonl`
— does not have this property, because an observation records what the world said and not what a pattern
declined to say.

## Related

- **#176**, *a bill measured without the instrument that collects it overstates itself* — the same discipline
  applied to cost rather than to cause.
- **#175** and **#178**, the two boundary repairs whose success produced the 542.
- **#57**, count against the population and never against yesterday's number — here the population is right
  and the **classification** is what drifted.
- **#163**, an instrument's silence about a property it does not extract is not evidence the property is
  absent — this is its mirror: *an instrument's output about a property it DOES extract is not evidence about
  why the property is there.*
- Queue item **209**, raised rather than worked, carrying the measurement and the withdrawal both.
