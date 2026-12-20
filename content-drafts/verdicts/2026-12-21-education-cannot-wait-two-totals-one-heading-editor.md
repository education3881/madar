# Editor's verdict — `2026-12-21-education-cannot-wait-two-totals-one-heading`

**Cell 3. 2026-12-21 (Asia/Dubai), the FIRST content run of the Dubai day — the same run that opened
Edition 09, commissioned this row and drafted it.** Brief:
`content-drafts/briefs/2026-12-21-education-cannot-wait-two-totals-one-heading-brief.md`. Draft:
`content-drafts/drafts/2026-12-21-education-cannot-wait-two-totals-one-heading.md`.

## Verdict

**RETURN WITH ITEMS → SIXTEEN CORRECTIONS APPLIED IN-RUN → RE-VERIFIED PASS.**

**Test 1 failed on fifteen spans at once and the failure is four causes in one class.** FIFTEEN of the
draft's twenty-six single-quoted spans were **absent from the register each was attributed to**, measured by
extracting them with `qa_citation_identity`'s own `straight-single` pattern (`qa_citation_identity.py:135`)
and searching each one in that URL's served text, fetched fresh. **After the repairs: 19 of 19 present,
ZERO absent.**

*This cell is not a formality on this row. The drafting desk and this one are the same run, and the
gate that would have caught the citation class never runs on a draft at all — `qa_citation_identity`'s
comparing half gates nothing by design, and its population is the approved corpus, so a held piece's
quotations are outside it in both directions. Fifteen misquotations would have reached cell 4 intact.*

*(This verdict first said **fourteen**, in three places, and the count was taken from a glance at its own
evidence table rather than from the measurement beside it. Re-counted off the run's own output: eleven
present, fifteen absent, twenty-six in all. **A verdict about a miscount that miscounts is the third
instance of this class in this edition** — and the repair is the same one every time, which is to count
rather than to read back.)*

## Test 1 — sourcing reality

**Every one of the nine cited URLs was re-resolved at this cell, independently of the draft.** All nine
answer **http 200** and serve the document the annotation claims. No citation is stale and none is
fabricated, so nothing here is a park.

**The fifteen absent spans, with their causes, which are four:**

| # | span, as drafted | cause | repair |
|---|---|---|---|
| 1 | `'To date, ECW investments have reached N crisis-affected children and adolescents'` | **a placeholder no register wrote** — the letter `N` standing where each page's own figure stands | the invariant opening is quoted as an opening; the full sentence is quoted with **Chad's own 1,114,587**, that entry's URL being Chad's; the pattern across the forty-three is now *described* and not quoted |
| 2 | `'ECW is reaching around N'` | the same | the same, with the register's full sentence including *including 0.3% of children with disabilities* |
| 3 | `'… between 2023 and 2025 - 51% of them girls.'` | **ASCII-folded punctuation**: the register serves an em dash | `—` restored |
| 4 | `'Children Reached: -'` (Venezuela) | the same — and this one is **the piece's own subject**, an em dash standing where a figure belongs | `—` restored |
| 5 | `'To date, ECW investments have reached - in Venezuela, with total funding of $10.0M'` | the same, plus a dropped full stop | `—` restored and the sentence closed as the register closes it |
| 6 | `'… administered under UNICEF's financial …'` | **a straight apostrophe for the register's curly one** | `UNICEF’s` restored |
| 7 | `'ECW Headquarters Rue de Varembe 7 CH-1202 Geneva Switzerland'` | **a diacritic folded out of a quotation** | `Varembé` restored |
| 8 | `'Meet Education Cannot Wait's Director and the Secretariat's team …'` | two straight apostrophes for two curly ones | both restored |
| 9 | `'ECW Director Maysa Jalbout, Director of Education Cannot Wait'` | **a comma the register does not serve** — it sets the name and the post as adjacent elements with nothing between them | comma removed, and the annotation now says in its own words that the register has none |
| 10 | `'Impact and Results'` | **a page title rewritten** — the register serves `Impact & Results` | ampersand restored |
| 11–15 | `'sitemap.xml'`, `'our-investments/where-we-work/'` (the Chad entry's copy), `'ecw-annual-report-2025.pdf'`, `'ecw-executive-summary-2025.pdf'`, `'Programmes Overview'` | **filenames, paths and a searched-for string wearing quotation marks** — none is served prose, and an href is not served text | taken OUT of quotation marks; the PDFs are now given as the full paths the register's own hrefs carry. *The sitemap entry's own copy of the same path verified and the Chad entry's did not, which is the whole argument for taking a path out of quotes: whether it matches is an accident of which page happens to print it.* |

**Items 3 to 8 are ONE defect with one cause and it has a name in this operation: the Uruguay class of
2026-11-30**, where the English annotation folded the diacritics out of its Spanish quotations while the
body carried every accent. **This draft did it again, in the same direction, twenty-one days later** — the
body carries **ten em dashes**, including the one in the blockquote that this annotation had folded to a
hyphen. *(The first version of this sentence also said the body carried `Varembé` correctly against a folded
annotation. It DID, in the lead's street address — and one of this cell's own envelope trims then cut the
address out of the body entirely, so the claim was true when written and false by the time the verdict was
saved. Corrected by counting the served body rather than remembering it: `Varembé` now occurs **zero** times
in the body and once, correctly, in the annotation. **An editor's own trim can falsify its own verdict's
evidence, and the only defence is to count after the last edit and not before it.**)*
*A quotation discipline that holds in the body and lapses in the annotation is the same rule with one
channel exempted by habit, and the habit is the ASCII commit-message rule applied where it does not belong.*

**Items 1 and 2 are the sharper defect, and they are the GCC class of 2026-12-02: a quotation mark around
text no register wrote.** A placeholder is worse than a fold, because a fold is a wrong rendering of a real
sentence and a placeholder is a sentence nobody published. *That it was done to describe a pattern across
forty-three pages is an explanation and not a defence: the pattern is describable in plain words and now is.*

**The figures were read at the axis and not only at the number.** Every load-bearing figure carries its
population and its date in the sentence or beside it: 1,208 declared addresses and 46 of them, both from one
reading of one sitemap; 43 of 46 with a figure; the sum of the 43 labelled as this desk's addition in three
separate places; *thirty-five of the forty-three* for the tense finding, with its denominator; the two
totals quoted with the spans the register attaches, *since inception* and *between 2023 and 2025*, to the
figures the register attaches them to. **The sum's agreement control was run before the sum** and is
reported as the control it is.

## Test 2 — specificity

**PASS, and the named human was pressed rather than waved through.** The piece names a specific place
(Geneva; forty-three countries by name or by figure), a specific time (21 December 2026 for every reading;
*between 2023 and 2025*; 18 September 2026 for the report), and a named human, **Maysa Jalbout, Director of
Education Cannot Wait**.

*The question this cell asked is whether she is decorative, because she is named once in the lead and the
piece is about a register.* **She is not, and the reason is the second place her name appears**: the
control query that proves the fund's search endpoint refuses this desk for reasons of its own rather than
because of what was asked is **her name, printed on the fund's own team page**. The piece's bound on an
absence rests on that control. *A named officer used as the thing that makes an instrument's refusal
legible is load-bearing; the same name in a lead and nowhere else would not have been.*

The piece could not be relocated by find-and-replace: the forty-six, the forty-three, the three, the two
totals and the em dash are this register's and no other's.

## Test 3 — the why-now

**FAILED as drafted and REPAIRED IN-RUN, and the repair improved the piece rather than patching it.** The
draft reached paragraph three with no date on anything but its own reading: it said *On the landing page for
its 2025 annual results report* and never said when that page appeared. **A reader could not tell whether
the report was a week old or three years old**, and the whole force of *forty-six against thirty-three*
depends on the sentence being current.

**The repair is a new second paragraph, and it had to solve a provenance problem to exist.** That landing
page **prints no date in its served text at all** — checked, zero visible dates, the only years in its text
being 2023, 2025 and 2026 inside the two quoted sentences. Its JSON-LD gives **2026-09-18**, and the two
PDFs it links sit in a directory named `2026-09`. So the paragraph states the age, names both machine
sources, and says in its own words that they are read from the markup. *The brief's ruling 7 required a date
from a machine field to be labelled as one; this is the first place in the piece where that had to be
exercised, and it turns the why-now into a second small finding: the only date on a page about a year's
results is the one a reader cannot see.*

## Test 4 — dignity

**PASS.** The subject is a register and the people in the piece are two: a named officer, described by her
post, and the children the figures count. **The draft carries three guards and this cell kept all three**:
the three figureless pages are reported as pages without a block and never as countries credited with none,
with *zero is a number the register does not print* standing behind it; Venezuela is reported as a page that
*is not silent* about its funding, so the absence is located precisely and not generalised into
indifference; and the situation figures — Lebanon's out-of-school estimate, Chad's refugee arrivals — are
named and explicitly kept out of every total.

The fund is not accused of anything. **The closing move is that it states both spans and reconciles
neither, and the piece says plainly that the difference in span may account for all of it.**

## Test 5 — the long arc

**PASS, and it is a sequel rather than a repetition.** The brief's ruling 6 fenced the Arabic
executive-summary series out of this piece, and this cell **verified the fence by counting**: the words
*executive summary* occur in the body **ZERO** times, no year of that series appears, and no `lang` claim
appears. The fence holds. *(This cell first wrote **once**, on the strength of a sentence naming the 2025
PDF — and an earlier envelope trim had already replaced that sentence. Counted, not remembered.)*

**The nearer risk was row 8 and it is handled.** Luminos is a figure living in an attribute with the served
element empty; Venezuela is a value absent from markup and text alike with the template's punctuation served
in its place. **The word *attribute* occurs nowhere in this body**, counted, and row 8 is neither named nor
railed. *One is a reader not being shown what a page holds; the other is a page holding nothing, and this
edition now owns both without conflating them.*

**And against row 2, which this edition shipped this morning, the relation is a real one**: both ask what a
funder publishes, where, and when. Row 2's answer is two language editions on two clocks; this one's is two
totals under one heading. The rail from this piece to row 2's sibling, row 1, is in the `related:` block and
is eligible because row 1 shipped hours earlier.

## The envelope, and what the count cost

**1,149 words of body against the hard envelope of 1,150** this edition's own cell 3 asserts
(`2026-12-12-fe-y-alegria-thirteen-years-ten-entries-editor.md`). **Counted at this cell, not carried from
the hand-off.**

*The hand-off's first version asserted 1,118 and the body was 1,379 — the drafting desk estimating its own
figure in a piece whose whole subject is a figure read against a register. It was counted, then cut by 230
words in five passes, and this cell's own Test 3 repair then put 55 back and forced four more passes.* **The
three items the hand-off had flagged for this cell to press are the three the envelope removed**, and the
hand-off says so in writing: the unsupported claim about this corpus, the 64.7% ratio joining a quoted
operand to a derived one, and the 46 − 33 arithmetic. *This cell agrees with all three removals and records
that it did not have to make them — which is the difference between a cut and a judgment, and the reason the
hand-off was required to name which was which.*

**One flagged item survives and this cell ruled on it.** The lead's last sentence — *Those forty-three add
up to 16,066,331 — the larger of the two totals, not the smaller* — is the one place a reader could take the
sum to be the register's own. **Kept, because the attribution now arrives in the same section rather than
two later**, and because the sum is labelled as derived in three places: the body, the annotation (*AND IT IS
THIS DESK'S ADDITION, NOT A FIGURE THE REGISTER PRINTS*) and the closing section.

## Cell 3 closed. 3 of 8.

**Cell 4 (Arabic composition) is the next cell and it is composed, not translated.** Two things are owed to
it in writing. First, **`Switzerland` must be added to `COUNTRY_AR` in `web/src/lib/i18n-geo.ts`**, and this
corpus has no Switzerland piece, so the entry does not exist — *a controlled-vocabulary entry is invisible to
every cell before cell 8, because nothing before cell 8 builds the Arabic page, which is the Iraq flip's
2026-12-02 red gate and an argument for paying it at cell 7 at the latest.* Second, **the em dash and the
curly apostrophe are now load-bearing in six quoted spans**, and the Arabic annotation must carry the
register's own characters in the Latin spans it quotes — the Uruguay class ran in the other direction once
already, with the Arabic annotation correct and the English folded.
