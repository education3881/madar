# A population taken from the working tree cannot see a path the pipeline deletes by design

**Filed 2026-12-28 by the daily run, answering the 2026-12-27 forward question.**
**Family:** measurement method. Sharpens **#163** (*an instrument's silence about a property it does not
extract is not evidence that the property is absent*) by pointing it at a **path** rather than at a property,
and joins the 2026-12-25 note *a count is not a measurement until its membership is compared.*

## The measurement that was asked for

The 2026-12-27 QA log asked, of the verification verdicts on disk, for the distribution of the interval
between **the drafting commit** and **the verifying commit** — and asked for the **maximum**, on the ground
that *a verdict taken a week after its draft is a new reading wearing a check's clothes.* Both operands are
derivable: the verdict's slug is in its filename and `git log --diff-filter=A` gives a first-add commit for
any path.

The answer, over the 67 of 76 verification verdicts whose filename resolves to a body: **median 12.73 h,
mean 46.59 h, maximum 681.36 h = 28.4 days**, with **five rows over a week** and **31 inside twelve hours**.
Four of the five long intervals are rows that **waited** — a park is the mechanism, not carelessness.

## The method defect, which is worth more than the number

The drafting operand was first taken by globbing the **working tree**:

```python
cands = [p for p in glob('web/src/content/articles/*.md') + glob('content-drafts/drafts/*.md')
         if basename(p)[:-3].endswith(core)]
```

**A draft file is deleted at cell 7**, when the pair moves into the collection. So for a piece whose draft is
gone, the glob finds only the collection file — whose first-add commit is the **cell-7** commit, three to six
cells after the drafting one. **Ten of the 67 verdicts have no draft file on disk today.**

The repair is one line: hand git a **pathspec**, which resolves over history including deleted paths, rather
than handing it a list of files that exist.

```python
first_add([f'content-drafts/drafts/*{core}.md', f'web/src/content/articles/*{core}.md'])
```

## The control, and where the defect bit

| | tree-scoped operand | history-scoped operand |
|---|---|---|
| rows that agree | **66 of 67** | — |
| median | 12.73 h | **12.73 h** |
| maximum | 681.36 h | **681.36 h** |
| rows that disagree | **1** — `qatar-pisa-2025-two-of-three` | |
| that row's reading | **0.00 h** | **11.12 h** |

**The defect bit once in sixty-seven, and it bit at the bottom of the ranking, where it manufactured a
zero — the single most reassuring value this measurement can produce.** Every headline figure survived it,
which is exactly why nothing would have caught it: the summary was right and one row was silently the wrong
row.

## The rule

1. **A measurement whose subject crosses a pipeline cell takes its population from git history, never from
   `ls` or `glob`.** Any path the pipeline *moves* or *deletes* on the way through is invisible to the
   working tree, and the instrument will substitute the surviving path without saying so.
2. **State the substitution rather than the fallback.** A lookup that tries two paths and takes whichever
   exists must report which one it used; a silent fallback is an unlabelled change of operand.
3. **Check the two readings against each other row by row, not summary against summary.** Here the medians
   and the maximum were identical and one row was out by eleven hours. *Two summaries that agree are not two
   measurements that agree* — the 12-25 note, met again three days later in a different instrument.
4. **A zero is the value to distrust first.** In an interval measurement, the operand error that collapses a
   gap and the real result that has no gap are the same number.

## What this does NOT settle

The surviving operand is still a **commit**, and a commit is a batch: a run that drafts at its tenth minute
and verifies at its fiftieth commits both at its fifty-fifth and reports an interval near zero. The reading
time is recorded in one non-commit place — the annotation — and the annotation records a **date**, day
granularity. **For the 31 rows inside twelve hours the artefact cannot separate the two readings at all.**
That is the 2026-12-28 forward question and it is open.
