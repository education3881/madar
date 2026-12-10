# The other channel that changed after it shipped

**Growth · 2026-12-11 (Asia/Dubai), by the 2026-12-10 daily run. One measurement, read without anybody's
permission, which is the only kind this operation trusts.**

## The bet of 2026-11-29, re-read

`post_ship_changes.py` was built as that week's growth bet: **how many served bodies differ from the body
that shipped?** Its first reading, 2026-11-29, was **41 of 106 served documents changed, 0 disclosed.**

Re-read tonight:

| | 2026-11-29 | **2026-12-11** |
|---|---|---|
| served article documents, both editions | 106 | **136** |
| **BODY** differs from the body that shipped | 41 | **43** |
| rate | 38.7% | **31.6%** |
| frontmatter only (rails, taxonomy, flags — not a correction) | — | 71 |
| unchanged | — | 22 |
| **disclosed anywhere on the page** | **0** | **0** |

**The corpus grew by thirty documents and the number of drifted bodies grew by two.** That is the reading
worth having: the rate fell seven points not because anything was repaired but because the edition that
shipped in between ships pieces whose cells find their defects BEFORE the flag. Of the thirty documents
added, **two** have drifted since.

The largest drifts are still the old ones — Türkiye at ~22%, England report cards at ~18%, RAK Iqra at
~15% — all shipped before this operation had a Verifier cell pointed at a body it had not drafted.

## The finding: there is a SECOND channel, and the instrument cannot see it

Tonight's quality function repaired a served `<desc>` and `<aria-label>` in
`web/public/stills/2026-07-04-kenya-cbe-grade10-pathways.svg` — a sentence calling a bundle of lines *level*
that falls by between 16 and 60 pixels. **That is a post-ship change to served bytes, and
`post_ship_changes.py` is blind to it by construction**, because its unit is the article body.

So the same question was asked of the asset channel, by the same method — compare each served hero still
against its own bytes at the commit that introduced `approved: true` for its piece:

| | |
|---|---|
| approved pieces | **68** |
| hero still present at the flip commit (the comparable population) | **64** |
| **still CHANGED since its piece shipped** | **8 — 12.5%** |
| byte-identical | 56 |
| **disclosed anywhere on the page** | **0** |

```
2026-11-27-uzbekistan-pisa-2025-only-in-students    3391 -> 3769  (+378)
2026-11-26-qatar-pisa-2025-two-of-three             3090 -> 3466  (+376)
2026-11-27-saudi-pisa-2025-two-clocks-disagree      3399 -> 3775  (+376)
2026-07-04-kenya-cbe-grade10-pathways               6098 -> 6203  (+105)   <- tonight
2026-11-27-thailand-pisa-2025-fourth-list           4519 -> 4542  (+23)
2026-11-28-mongolia-pisa-2025-second-cycle          3915 -> 3913  (-2)
2026-11-26-uae-pisa-2025-all-three-lists            2649 -> 2648  (-1)
2026-11-28-uruguay-pisa-2025-own-account            2966 -> 2965  (-1)
```

**Every one of the eight is a repair this operation can name, and the eight sort into three known classes.**
The three at +376 are the 2026-12-02 wrong-ordinal sweep, where a `desc` written at cell 7 named an edition
position that cell 8 had not yet decided. The three at −1 and −2 are the #163 colour-claim repairs of
2026-11-29, where four stills still said *a colour is not text* after the claim was falsified. Thailand's
+23 is the 2026-12-10 *nine uprights of unequal height* repair, where two of the nine measure 84. Kenya's
+105 is tonight's.

## What this is worth, stated as a growth matter and not a quality one

The quality function already records each of these as a defect found and repaired. **The growth question is
different and it is about trust rather than correctness: this publication has changed served bytes on 51
documents and assets since they were published, and has told a reader about none of them.** The body channel
is 31.6% and the asset channel is 12.5%, and a reader cannot see either.

**The assertable claim is still the PAIR, and it is now bigger than its header says.**
`post_ship_changes.py`'s own header names the design: *a changed body carries a correction row, failing the
pair of edits rather than the first.* Tonight's reading says that surface would need to cover **two**
populations, not one — a body and the prose inside its asset — and that the asset half is the half no
editorial cell is pointed at.

**Not built tonight, and the reason is the directive**: the founder directive of 2026-11-26 forbids new
assertions and new tools unless a served page is wrong, and the correction surface is a template change with
an editorial policy behind it (what counts as a correction worth printing, and in which of two composed
editions). It is the strongest candidate for a week whose budget is not all content, and it is the second
consecutive growth note to say so.

**Cost tonight: two measurements, no new file in `agents/tools/`, nothing asserted.** The asset sweep was
eleven lines of throwaway Python against `git show`, and it is written out in full in this note's own table
so the next run can retake it rather than trust it.
