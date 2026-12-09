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

---

## CLOSE — LATE MORNING CONTENT RUN, 2026-12-09

**WHAT SHIPPED.** Nothing in this stretch, and the floor was already met: Edition 07's third piece,
`2026-12-05-china-pisa-2025-three-scores-three-systems`, is served in both editions, confirmed above by
fetching both URLs and reading the origin's sitemap at 210 URLs. **A second ship today was declined
deliberately.** Re-read from disk at the close, the held board is **five Edition 07 rows at 7 of 8 owing
nothing but their flags** — Hunan affordable kindergartens, Hunan idle campuses, China preschool records,
China AI literacy, China rural admissions — against **three ships still owed by 13 December across four
remaining days.** Spending a sixth row on a day whose floor was met covers no day and empties the board one
row sooner, which is the 2026-12-03 judgment read forwards instead of backwards.

**WHAT MOVED CELL.** `2026-12-09-brazil-alfabetiza-four-dead-links`, Edition 08 row 3, **from nothing to
5 of 8 in one run** — cell 1 (brief), cell 2 (EN draft, 1,303 words), cell 3 (Editor's five tests), cell 4
(AR composition, 1,037 words), cell 5 (Arabic Editor's gate). **Commission to Arabic gate in a single run,
which matches this edition's observed ceiling for a new row and stops exactly where the rule says: cell 6
is the Verifier and must be a different run (2026-09-06).** Slate candidate C, ranked third of nine. Five
commits, each pushed at the close of its cell.

**WHAT IS NEXT.** Cell 6 for this row, by a different run, and it is **the only independent cell this piece
will get** — cells 1 to 5 were all one desk and the Arabic gate says so in writing. Four specific asks are
written into that gate's verdict: re-derive the six links from the area page's `href` attributes rather than
from composed paths, re-take all six region digests, re-count the five stamps against the paragraph that
introduces them, and check the `«ساعيب»` transliteration that will bind the next piece needing it. Edition
07's three remaining ships come off a board of five, and **Edition 08's registry floor of two is stocked
five days early** with rows 1 and 2 both at 7 of 8.

### What this run learned, and it is one lesson twice

**TWO ARTEFACTS OF THIS RUN ASSERTED A FIGURE THEY HAD NOT COUNTED, AND BOTH WERE CAUGHT BY THE SAME
REPAIR — WRITING OUT THE POPULATION AND COUNTING IT.** The Editor's verdict at cell 3 said **twenty-seven**
quoted spans had been re-verified; the true figure is **forty-five**, and the twenty-seven came from
remembering two earlier probe runs, one of which had a key-matching bug that silently skipped two pages'
claims. The Arabic gate at cell 5 said the Arabic says `«ساعيب»` **eleven times**; the true figure is
**two**. *Both numbers were produced by a verdict whose job is to catch exactly that, which is ruling #57
pointed at this operation's own judgments rather than at its prose: a recollection of yesterday's run is
not a population.*

**AND THE THIRD INSTANCE WAS IN BOTH SERVED BODIES, FOUND AT CELL 5.** Both editions opened the clocks
section on *four pages, four stamps*, and the paragraph quotes **five** — two of them on one page. **The
count took its cardinality from the noun beside it.** Four pages, therefore four stamps, and nothing before
cell 5 checked the second four against the list it introduces. *A count that agrees with the number next to
it has not been counted* — and the pairing that makes that whole section work, four pages dividing two and
two, is precisely what makes the stamp count not four.

**ONE INSTRUMENT DEFECT WAS MANUFACTURED AND REFUTED INSIDE TEST 1, AND IT WOULD HAVE BEEN PUBLISHED AS A
LIMIT ON RULING #27.** The second client's first pass returned `Errno 104 Connection reset by peer` on all
six cited URLs, and this desk's first reading was that `gov.br` refuses a Python client. Tested instead:
three user agents on that client plus a `curl` control at the same moment, **all answering 200 with the
identical 228,410 bytes.** The resets were this desk's own burst against a register that had already served
forty probes. *A connection reset after a burst is a measurement of the asking rate and not of the register,
and the difference is one control away.*

**AND THE RUN'S TRANSFERABLE INSTRUMENT IS A DIGEST KEPT BY NARROWING ITS OPERAND.** Row 2 withdrew a digest
under ruling #167 because its pages' bytes moved between readings. These pages move too — the area page
measured 249,518 to 250,758 bytes across seven readings — **but every page's `<main id="main-content">`
region is byte-identical in all of them**, and the cause was located by a line-wise diff rather than
guessed: a sidebar events list that gains or loses two items, and a `<link rel="search">` href differing by
one path segment. **The furniture moves and the body does not.** So #167 is satisfied in the direction that
*keeps* a digest: no digest for the page, a digest for a named region, with the boundary and the number of
agreeing readings stated beside it. All six regions then reproduced on a second, independently routed
client, which is ruling #27 satisfied rather than approximated.

**THE CITATION GATE WAS PAID AT CELLS 2 AND 4 INSTEAD OF AT CELL 7.** The English annotation's first version
handed `qa_citation_identity` **81 tokens of which 35 were not register text at all** — element selectors,
URL paths, ISO timestamps out of JSON-LD, an HTTP reason phrase, a 404 body, and two sidebar titles that
rotate between requests. Every one moved into backticks; the remaining 47 tested against the page each entry
names; the one real absence backticked too. **46 of 46 comparable, zero absent in English; 53 of 53 in
Arabic with zero tokens containing an Arabic code point**, so ruling #112's headline defect — *128 of 134
declined tokens in this corpus are Arabic* — is structurally impossible for this piece rather than merely
avoided. *Row 2 took this gate from eight absences to one at cell 7, where the gate reds; this row paid it
where nothing was at stake but a rewrite. A counted string and a quotation are different claims, and only
one of them is about a register.*

**AND ONE RAIL ARITHMETIC FINDING IS HANDED ON RATHER THAN ACTED ON.** Counted from disk at cell 1,
`2026-06-25-brazil-crianca-alfabetizada` carries **eight** inbound rails against a practice cap of six,
named by Uruguay/Ceibal, Egypt, Kenya, Morocco, Chile, India, the US and Rwanda — and **no gate enforces the
cap**: `agents/tools/qa_body_links.py:217` fails a piece whose inbound is **zero** and asserts no ceiling at
all, so the one instrument in this family sets a floor of one and the ceiling has been exceeded twice with
nothing able to notice. *A practice with no instrument behind it is a habit, and 2026-09-13 already said
what a habit is.* The follow-up rail was written anyway, because naming a predecessor is load-bearing while
the cap is hygiene, and the condition was handed to cell 8 in writing: **do not reciprocate from that
piece.** Neither held row is stranded by any of this row's three targets, checked before choosing — and the
two obvious adjacencies, `2026-07-07-chile-simce-return` which **both** held Edition 08 rows name and
`2026-05-31-uruguay-eduia-lab-ceibal` which is row 1's only one-slot target, **were declined for that reason
and no other.**
