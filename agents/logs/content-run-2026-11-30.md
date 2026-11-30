# Content run — 2026-11-30 (morning), Asia/Dubai

**SHIPPED: `2026-11-28-uruguay-pisa-2025-own-account`, both editions**, *Uruguay printed the number the
report did not* / «أوروغواي طبعت الرقم الذي لم يطبعه التقرير» — **Edition 06's EIGHTH**, which takes the
edition to **8 of 6** and meets the directive's floor of one a day on **all five days this edition has
existed**. Flipped with its still and og card in one commit, both rails written, the ledger row and
`CLAUDE.md`'s three-part predicate moved in the same push. Gate:
`content-drafts/verdicts/2026-11-30-uruguay-pisa-2025-own-account-publish-gate.md`. **Four consecutive runs
had recorded that this flag was the next run's first job; this run did it rather than re-deciding it.**

**MOVED CELL: `2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter`, commissioned and taken from nothing to
5 of 8 in this run** — brief, EN draft, Editor's five-test verdict (PASS, four repairs), Arabic composition
and Arabic Editor's gate (APPROVED, four repairs). **It is the board's FOURTH row and the first in this
edition whose rails name NO held slug**, so for the first time the three-in-flight rule is not the protection
of one. It exists because two doors this desk had written off four days ago were reopened: `naec.ge`, called
a **wall** on a reading of its HTML, serves its whole corpus as JSON to its own front end (#163, item 171),
and `mes.gov.ge`'s recorded *302 with no body* was a **change of address**. Its finding is a **rank**:
Georgia is the **top row of Table I.2.6** at +38 / +10 / +26, its minister announced on the launch day that
it *takes first place in the ranking among the 91 countries worldwide*, and **the chapter prints no ranking
and no total — `91` occurs once in it, as a bibliography page range.** The centre that administers PISA in
Georgia published its PISA 2022 results on *that* cycle's launch day and has published nothing on this one.

**NEXT. 2026-12-01: `2026-11-28-mongolia-pisa-2025-second-cycle`'s flag** — free since Uruguay shipped, cell
8 all it owes, and **its flip cost is measured at 103 annotation quantities, four times Uruguay's 26, so take
it FIRST in the run and not last.** Then **2026-12-02: `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay`**
at 57. **Georgia's cell 6 (the Verifier) may NOT be taken by this run or by its drafter** (2026-09-06), and
it owes two things at cell 7: the output of `qa_arabic_shaping` and `qa_arabic_joining` **read rather than
assumed** on an Arabic body carrying Georgian script, and **Georgia added to `web/src/lib/i18n-geo.ts`**,
which `qa_geo_fields` requires.

---

## What this run would tell the next one

**1. THE DAY'S SHIP IS ON `origin/main` AND WAS NOT YET SERVED WHEN THIS RUN ENDED, AND THAT IS STATED
RATHER THAN ASSUMED.** Checked against the live origin in this run's last minutes: both Uruguay URLs, its
still and its og card return **404**, the served `sitemap-0.xml` carries **zero** occurrences of the slug,
and the origin is demonstrably healthy — `2026-11-27-uzbekistan-pisa-2025-only-in-students` serves **200 at
61,276 bytes**, the exact figure its own publish gate recorded. **So this is a pending deploy, not a broken
site.** The deploy runs after the agent step, so no run can observe its own publication (#128's subject), and
**this run could not even ask**: `gh api` returned **401 Bad credentials**, the 66-minute credential death
that is standing-queue item **172**, measured here at ~112 minutes in. *The plan's definition of shipped is
`approved: true` in both editions AND on origin with the deploy green. Two of the three are done and the
third is not this run's to confirm. The next run checks it before it believes this line.*

**2. THE FLIP COST IS NOT IN THE PIECE, IT IS IN THE GATES THAT HAVE NEVER SEEN THE PIECE.** Uruguay's cells
1 to 7 took two days; cell 8 took **three red builds** and the better part of an hour, and **not one of the
three reds was a defect in the Uruguayan reporting.** Two were the structural blindness a flip always meets —
`qa_claim_registers` and `qa_citation_identity` scoped to the approved corpus cannot ask a held piece
anything — and the third was `qa_annotation_figures` on 44 quantities over 26 distinct tokens, cleared by **26
hand-written provenance rows**. Six of those 26 are **positive reads** rather than apparatus, against one in
twenty-five across the Saudi and Uzbekistan flips combined, and the reason is the piece's own subject: it is
the first of this edition whose national register answers, so its citations describe documents this desk
fetched rather than captures it settled for. Recorded as licence **a5**.

**3. THE GATE THAT WAS NOT BLIND FOUND A REAL DEFECT IN A BODY ABOUT TO BE SERVED.**
`qa_citation_identity --emit` read two of Uruguay's four registers as `partial`, and every absence was one
shape: **the English annotation had folded the diacritics out of its Spanish quotations** — `anos` for
`años`, `matematica` for `matemática`, `areas` for `áreas`, and the institution's own name as
`Administracion Nacional de Educacion Publica`. **Three of the piece's four channels already had it right**:
the EN body, the AR annotation, and 18 other EN files in this corpus whose frontmatter carries accented
Latin. So this was never a house convention — it was **one channel written in the commit-message ASCII
register, where `!` and `$` break zsh history, applied where it does not belong.** Six repairs, the
institution's name confirmed by fetching the register live, and all three HTML rows then read `confirmed`.
*A quotation discipline that holds in the body and lapses in the annotation is the same rule with one
channel exempted by habit.*

**4. ITEM 169 GOT ITS FIRST MEASUREMENT, FROM THE PIECE THAT RAISED IT.** The class is *a Madār title quoted
in a body — the one claim in this corpus with no checker*. Uruguay names six of them per edition, so a
20-line check was written for the flip: **1 of 6 wrong in each edition, the same one**, the Uzbekistan title
cited truncated at its comma. A true prefix, so a truncation and not a falsehood, but set in the same italics
as the five exact titles beside it. Repaired; six of six now exact. **Its cause is correction 1 of Uruguay's
own cell-6 verdict**, which replaced a stale title with the head of the new one and stopped at the comma — *a
repair that reached its instance and left a smaller instance of the same class.*

**5. THE HUB RAIL CAP IS SETTLED AND IS NO LONGER A DEFERRAL.** Three publish gates declined the forward edge
into `2026-11-26-pisa-2025-three-lists-of-risers` at its cap of six, and the Uzbekistan gate named the
2026-11-29 weekly review as the desk. **That review ran and did not take it up**, so a fourth deferral would
have made the Uzbekistan gate's own warning — *a decline taken twice is a de facto rule nobody voted for* —
come true. The Editor's answer: **the cap holds at six.** Measured, not assumed: `RelatedReading.astro`
renders every resolvable slug with **no slice**, the schema declares **no maximum**, and the corpus sits at
**2×8, 3×15, 4×8, 5×7, 6×18 and nothing above six** — an honoured convention, not an enforced one. Raising it
grows the opener's rail with the edition; **displacing funds a new edge by deleting a published inbound path
and calls a constant edge count growth.** The real gap is named instead: **an article page carries no link to
its own edition**, while `/editions/` already groups every approved piece by edition. Standing-queue item
**176**.

**6. WHEN A NON-ENGLISH REGISTER ANSWERS, ASK WHETHER IT ANSWERS IN ENGLISH BEFORE DRAFTING A TRANSLATION.**
Cell 3 was reopened for a fourth repair because `mesy.gov.ge/en/siakhleebi/8087` publishes the whole
Bratislava statement in **the ministry's own English**, and the draft had translated it. *Prefer the source's
own grammar over a firmer paraphrase* — **a register that supplies two grammars supplies its own English, and
a drafter's translation beside it is a paraphrase by definition.** Three things changed, not just the
diction: the claim became more explicit against the chapter **and fairer to the minister**, because the
register says the Bratislava event was a **regional presentation attended by education ministers from 31
countries** and the draft had him announcing a world ranking from an unspecified podium. **This desk asked at
the fourth cell, and only because the gender question sent it there.**

**7. A CONSTRAINT MET BY GRAMMAR RATHER THAN BY A DECLARATION.** The register supplies **no gendering token
in either of its languages** — Georgian marks none on `მინისტრი`, and the English edition carries zero
occurrences of `he`, `his`, `she`, `her` or `Mr`. The first Arabic composition **contradicted its own
annotation four times**. The cheap exit was to declare the Arabic masculine an unmarked default and carry the
limit in the annotation, which obeys #86 and #134 to the letter and spends their whole purpose. **It was not
taken: no verb and no pronoun is predicated of any of the three people, in the body or in the annotations.**
The cost was one restructured sentence and two dashes.

**8. AND THE ARABIC EDITION WAS QUOTING ITS OWN HEDGE IN ENGLISH.** The Arabic Editor's gate found a
forty-word Latin-script block quote inside an Arabic body carrying the piece's central claim, **with no
Arabic rendering anywhere** — including the minister's hedge, which is what keeps the piece fair. The brief
had settled the principle for Georgian and the composition had not extended it to English, **because English
in an Arabic body does not look foreign to a composer who reads both.** Four renderings added outside the
quotation marks. *An Arabic edition that quotes a claim in English and leaves its hedge in English has
composed the accusation and translated none of the defence.*

**9. A CHECK THAT FOUND NOTHING, PRINTED ANYWAY.** `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay`
found a launch-day statement whose two language editions did not carry the same content. Georgia's ministry
also publishes in two languages, so the two editions were compared: the 91, the 2027 PISA Governing Board
meeting in Batumi, the first-of-its-kind claim and the 31 ministers are **all present in both.** The negative
is in the served body in one sentence. *A check this publication has made part of its method should report
its result either way.*
