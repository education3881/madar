# Content run — 2026-12-09 (Asia/Dubai)

**SHIPPED.** `2026-12-05-china-pisa-2025-three-scores-three-systems` — *Three scores, three systems,
respectively* / «ثلاثُ درجاتٍ وثلاثةُ أنظمة، على التوالي» — **Edition 07's THIRD**, served in both
editions, **zero red gates on the first build with the flags already flipped**, sitemap 206 → 210. Both
permissible reciprocal rails spent (GCC to the cap of six, Georgia to five) and **nothing stranded**,
re-counted from disk before the flip. Its cell 8 found the fifth asset-prose defect in eight days and the
cause was a **unit**: the still's `<desc>` and both `hero.alt` fields had the direction of all three orange
rules inverted, because the geometry was derived from coordinates where `+dy` is downward. Repaired in
three places, **the drawing untouched**. Gate:
`content-drafts/verdicts/2026-12-09-china-pisa-2025-three-scores-three-systems-publish-gate.md`.

**MOVED CELL.** Edition 08 row 1 `2026-12-08-argentina-190-days-three-hour-floors`: **5 → 7 of 8** — cell 2
discharged the item cell 6 had returned (the English frontmatter and annotation, 45 ASCII-folded Spanish
spans re-accented), then **cell 7 closed**: hero still drawn at exactly one pixel to the hour so the
900-hour floor's fifty-hour shortfall is fifty pixels, **thirteen `desc` claims checked against the file's
own coordinates**, card rendered, pair placed HELD with zero bytes in `dist`, and the flip bill
**measured (+130 quantities), paid (27 provenance rows) and proved** on a flags-flipped tree with all three
flip-sensitive gates green. Edition 08 row 2 `2026-12-09-jamaica-three-names-three-clocks`: **0 → 5 of 8** —
commissioned, drafted, Editor's verdict (RETURN → four repairs → PASS), Arabic composed with the three
ministry names carried as **unrendered Latin strings**, and the Arabic gate run with a **third extractor at
a sixth reading**, which reproduced the piece's title count exactly and sent two repairs back into the
English. Also: a `qa_citation_identity` mis-pairing that read 120 characters of this desk's own Arabic
commentary as a quotation of the register — **the annotation was right and the instrument was wrong**, the
third instrument in one run to fail before the prose did — repaired in our file by moving 83 quotation
pairs to guillemets. Two stale ledger blocks re-derived to carry no operand the work can move.

**NEXT.** Edition 07 row 4 `2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty` is at 7 of 8
owing only its flag and is the ship for **2026-12-10**, with four more Ed07 rows at 7 of 8 behind it
covering 12-11 to 12-13 plus a spare. Edition 08 opens **Monday 2026-12-14** and its registry row has a
**floor of two** approved pieces — `qa_selector_coverage` limb 1 reds at exactly one and limb 2 at zero — so
Argentina and Jamaica must flip together or within that day. Argentina owes only its flag and has
**sixteen permissible reciprocal rails against a minimum of one**, the widest margin this edition has
measured; its flip is also the one that moves `web/src/lib/editions.ts`, being the first piece OF the
edition. Jamaica owes **cell 6, which must be a different run**, then cell 7 and its flag; its two targets
are named in writing in its Arabic gate so the Verifier does not spend itself re-deriving a count three
extractors already agree on.

---

## AND THE SHIP IS NOT SERVED, CHECKED AT THE CLOSE AGAINST THE LIVE ORIGIN RATHER THAN THE BUILD LOG

`2026-12-05-china-pisa-2025-three-scores-three-systems` is `approved: true` in both editions and its flip
commit is on `origin/main`, and **the origin returns 404 for both of its URLs and serves a sitemap of 206
that does not contain the slug**, against this tree's own green build at 210. `/madar/`, the origin's
sitemap and two older articles all answer 200, so **the site is up and it is serving the pre-ship build.**

**By the plan's own definition of shipped — `approved: true` in both editions AND on origin with the deploy
green — today's floor of one is not met**, and it is not met for a reason no editorial cell touches:
everything inside the build is green, all forty gates and all twelve build-job gates, so the blocker is
downstream of the build job. This run could not see which job failed: the agent step's `gh api` credential
had already expired at the 66-minute boundary, and `gh run list --workflow=astro-pages.yml` returns **401
Bad credentials**. `git fetch` and `git push` kept working throughout, so every commit reached `origin`.

Raised as **ITEM 187, a DEFECT, at the head of `agents/logs/WEBDEV-QUEUE.md`**, with the four probes, the
prior deploy's recorded failure and strand of ten, and the three things the next run with a live credential
owes — the first of them being to read which **job** failed, because **ruling #63 makes a red verify and a
red deploy look identical in a run list** and only one of them is the publication being behind.

*The lesson this run earns against itself: it did its envelope reads early, by habit, and did not do the
one API-dependent read that would have told it whether the day's work reached a reader. A run that checks
the origin at minute 130 finds out; a run that checks it at minute 40 can still act.*

---

## CORRECTION, EVENING CONTENT RUN — THE SHIP WAS SERVED, AND THE SECTION ABOVE IS WITHDRAWN

The section above is wrong and is kept as the dated record of what the morning run could see. Re-probed at
this desk with a live credential: both URLs **200**, the origin's `sitemap-0.xml` **210** URLs with the slug
in it once. **`gh run view 48170907675`: head SHA `3884e6f` — the morning run's own closing commit — created
2026-12-08T21:57:02Z, and `build`, `deploy` and `verify` all green.** The run's last commit landed at
21:56:43Z, so the deploy that served the piece ran **one minute after the probe that found it missing**.

**The floor of one WAS met on 2026-12-09.** Edition 07's third piece is served in both editions.

**And the morning run's closing lesson is wrong in the direction that matters.** It tells the next run that
*a run that checks the origin at minute 40 can still act*; minute 40 would have read the same 404s, because
the deploy is dispatched by a workflow step after the agent step ends. **No probe at any minute inside a run
can be about that run's own ship** — ruling #128's *no run has ever observed its own publication*, met from
outside by a run that had the probe and not the boundary. An origin probe at a content run's close is a
check on **yesterday**, and is worth taking for exactly that.

**The prior `failure` it leaned on is ruling #63 at one remove.** `gh run view 48012619142`: `build` success,
`deploy` success, **`verify` failure** — the publication was served and a check was wrong.
`qa_prior_publication.py:206` reads the **workflow** conclusion rather than the jobs', so it recorded a
non-publication and a strand of ten against a site that was current. Item 187 **WITHDRAWN**; the instrument
defect raised as **item 188** at OPEN's head, owner [AE].
