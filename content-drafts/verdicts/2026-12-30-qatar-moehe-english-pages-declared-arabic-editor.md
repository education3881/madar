# Editor's five-test verdict — `2026-12-30-qatar-moehe-english-pages-declared-arabic`

**2026-12-30 (Asia/Dubai), SECOND CONTENT RUN of the Dubai day. Cell 3.**
**Draft:** `content-drafts/drafts/2026-12-30-qatar-moehe-english-pages-declared-arabic.md`
**Brief:** `content-drafts/briefs/2026-12-30-qatar-moehe-english-pages-declared-arabic-brief.md`

## Decision

**PASS WITH ITEMS. FOUR ITEMS, ALL APPLIED IN-RUN.** Three of the four are one class and they are the
reason this verdict is worth more than its decision: **every figure this draft got wrong, it got wrong
because an instrument followed a redirect**, and the fourth was a generalisation from two documents to
ninety-six. The central claim survives all four and is stronger after them.

**THE INDEPENDENCE PROBLEM IS STATED FIRST AND IN WRITING, BECAUSE IT IS THIS ROW'S LARGEST STRUCTURAL
WEAKNESS.** Cells 1, 2 and 3 were taken by one desk inside one run. The 2026-09-06 rule fences **cell 6**
to a run that is none of the desks before it, and **cell 6 is therefore the only independence this piece
is going to get.** Everything below was checked against bytes fetched at this desk, which is a control on
the draft's arithmetic and not a control on the desk. The Verifier is owed the register and not this file.

---

## Test 1 — Sourcing reality. **FAILED, REPAIRED, NOW PASSES.**

Every one of the nine cited addresses was re-resolved at this cell rather than quoted from the draft.
Eight answered as the annotation declares. **The ninth did not, and pulling that thread cost the draft
three of its figures.**

**Item 1. `https://edu.gov.qa/en/Content/Scholarship` returns 302, not 200.** The annotation claimed 200.
The cause is the one the sibling Saudi draft wrote a method note about twelve hours earlier: the fetch
followed the redirect, and **a followed redirect reports the final hop's status and the final hop's byte
count, identical in every field to a direct answer.** Re-probing all 102 declared addresses without
following anything returns **96 direct 200s and SIX 302s with zero-byte bodies** — the same three paths
under both language prefixes, each pointing at its own edition's home page. So the draft's population was
96 and it had been counted as 102, and **six of its "pages" were signposts.**

**Item 2, which is item 1's consequence and is larger.** The draft said *four of the 51 English pages carry
the Arabic ministry name as their title*, named them, and then — correctly — declined to call three of
them a scholarship pattern. **Three of those four were the English home page, read again under three
addresses that redirect to it.** The true count is **ONE**, and it is the home page. *The draft's own
caution about the pattern was right and insufficient: it doubted the interpretation of a figure that was
itself an artefact.*

**Item 3, the same artefact a third time.** The annotation claimed an `og:title` on *4 of 51 in each
edition*. Re-measured over the 96 direct answers: **1 of 48 in each edition, the home page, and absent on
47.** Every one of the three wrong figures in this draft is the number four, and in all three cases the
four is one page counted four times.

**Item 4. A claim true of two documents, stated of ninety-six.** The draft said *each document carries
exactly one `lang` attribute in the whole file*. Enumerated over the population: **33 of the 48 English
documents do; fifteen carry between two and twenty-eight**, and across those fifteen the additional values
include **`EN` fifty-eight times and `EN-US` six times**. The claim as written was measured on the two home
pages at cell 1 and generalised without being re-measured — **#57 exactly: count against the population.**

**The repair made the piece better rather than smaller.** `EN` is in these files. The register *does* mark
English inside its own content, on individual elements, in documents whose root element says Arabic — which
is a sharper statement than *this register never says English*, and it also kills the lazy version of the
enumeration argument: a search for `lang="en"` returning nothing would not merely have been uninformative
here, it would have been **false**.

**All four repaired in the draft, and the body now carries a method note naming all of them**, because a
piece that is a count of pages and whose counts moved owes a reader the reason. The four corrected figures
were then asserted against the measured population, **29 checks, 29 passing.**

**Nothing was fabricated and nothing was stale**, so no clause of the park rule is engaged: nine addresses,
nine real documents of one named institution, every one re-resolved today.

## Test 2 — Specificity. **FAILED, REPAIRED, NOW PASSES.**

**The draft as submitted named no human being at all** — the Editor's standing condition unmet in 1,164
words, which is the shape this desk failed on the Saudi row the same morning and repaired the same way.
**A piece whose subject is a register and which names nobody is the encyclopedia entry Test 3 exists to
refuse, arriving one test early.**

**Repaired in-run, and the repair does double duty.** The body now carries, in a section of its own,
**Her Excellency Lolwah bint Rashid bin Mohammed Al Khater, Minister of Education and Higher Education**,
*appointed Minister of Education and Higher Education in November 2024*, read from the ministry's own
`/en/leaders` page — **which is one of the forty-eight English documents that declares itself Arabic.** So
the named human is not decorative: the page on which the ministry introduces its own minister to an English
reader is an instance of the finding. **Asserted, not assumed:** the name string occurs 3 times in the raw
bytes and 2 times in the served text of the English page, the appointment sentence once in each, and the
Arabic edition's "عُيِّنت سعادة السيدة لولوة بنت راشد الخاطر وزيرًا للتربية والتعليم والتعليم العالي في
نوفمبر 2024م" was read from the Arabic page's own served text.

**The two editions render the name differently** — the English carries *bin Mohammed* and the Arabic does
not — and that is recorded in the annotation rather than in the body, each edition quoted from its own
bytes with neither rendering carried across (#101).

Place, time and institution were never in doubt: one named ministry, one state, two address families, a
date on every reading and a clock on every sweep. **This piece cannot be relocated by find-and-replace**,
because the 48, the 33, the 58 and the one are properties of these documents.

## Test 3 — The "why now" test. **FAILED, REPAIRED, NOW PASSES.**

**The draft reached its last section without telling a reader why it was being shown this today**, and the
problem is sharper here than usual: the one date in the whole measurement is `2024-03-02`, repeated 102
times, so a reader's first reasonable inference is that the piece is about something nearly three years
old.

**Repaired in-run**, with a paragraph in the second position. It makes the argument the ADEK three-names
piece made in the same position: **what is current is the register.** These are bytes served on 30 December
2026, at the addresses a parent reads for compulsory education, private school licences and nurseries, and
an applicant reads for government scholarships and the equivalency of a foreign degree; the leadership page
presents a minister appointed in November 2024 in the present tense. **The documents are of now and it is
their index that is of 2024** — which is the piece's own subject restated as its news hook rather than
bolted on.

**Every page that paragraph names was verified to answer 200 directly at this cell** — `Compulsory
Education Platform`, `About Nurseries`, `Private school licenses`, `About the equivalency of certificates`,
`University Degree Equivalency` and four scholarship pages. *The paragraph names the scholarship route in
general and not the `Content/Scholarship` address, which is one of the six that redirect; a "why now" that
sent a reader to a signpost would have failed Test 1 in the clause written to satisfy Test 3.*

## Test 4 — The dignity check. **PASSES.**

The subject is a markup declaration, and the risk this piece carries is not condescension toward a person
but contempt toward an institution. **Five of the brief's ten rulings exist to hold that line and the draft
keeps all five.** It names no cause, draws no inference from the server software or the repeated date, and
reports the index's uniform dating as *more than most education registers this publication has read manage*
in the same sentence as the observation that it therefore distinguishes nothing. It states plainly that the
English edition is **not** hard to find and that **no reader's experience is described** — *who that
reaches, and what it costs them, is not something these bytes can say, and this piece does not say it.*

**And the legacy-path section is the dignity test's best evidence.** A 404 on `/en/Pages/default.aspx`
would read as an English edition shut out; the draft reports that the Arabic path returns the **same
document by sha256** and says so in its own voice, so the one fact that would have flattered a thesis is
the one it spends a section refusing. A senior Qatari educator reading this would find an account of two
address families, with the register's own strongest feature — a complete, symmetric, fully dated index —
reported as such.

## Test 5 — Fit with the publication's long arc. **PASSES.**

This is the fifth piece of this run of editions whose subject is how an education register addresses its own
second language edition, and the first outside the UAE. It is not a repetition of
`2026-12-19-adek-two-editions-one-address`, which is **two editions at one address with no canonical**;
this is **two editions at two addresses, declared symmetrically in an index and declared as one language in
the documents.** The two findings are opposite halves of the same question and the corpus is better for
holding both.

It also carries forward the thing this operation has been learning all month about its own instruments. The
Saudi row found an index whose 6,013 addresses name a host with no DNS record; **this one found an index
that is right about its host, its scheme and its dates and tells a machine nothing anyway**, and it found
it by re-reading a population the way the gate reads it. *A register's machine-readable half can fail by
being wrong and it can fail by being uniform, and only counting tells them apart.*

---

## What cell 4 inherits

1. **Compose the Arabic, do not translate it.** The spine is an attribute value and a direction, and both
   are Latin strings inside a quotation — they are quoted identically in both editions, and the prose
   around them is composed.
2. **The source set must be symmetric.** `qa_pair_frontmatter` compares the two editions' annotation URL
   sets; the ten entries above are the set, and the Arabic twin carries the same ten addresses. The
   self-citation convention of 2026-11-27 does not arise here: this piece cites no piece of ours.
3. **Quote the minister's name and post from the ARABIC page's own bytes**, never by rendering the English
   string into Arabic. The Arabic sentence is in the annotation, from the Arabic page's served text.
4. **The one Arabic title is quoted as Arabic in both editions**, because it is the register's own string
   and the finding is that it appears where English belongs.
5. **No figure in the Arabic body may be a figure the English body does not carry**, and none may be
   recomputed: all of them are in the annotation, which both editions share.

## What would still park this row

- Any of the four corrected figures failing to reproduce at cell 6 against a fresh reading.
- `<html lang>` reading `en` anywhere in the English 48 — which would make the central sentence false.
- **Nothing else.** Rulings 1, 3 and 4 were the brief's named park risks and the draft clears all three;
  the body's closing section is written as the argument that it does.
