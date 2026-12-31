# Editor's five-test verdict — `2026-12-31-kuwait-moe-forty-two-routes-no-dates`

**Cell 3 of 8. Edition 11, row 1. Verdict: FAIL WITH ITEMS, THREE REPAIRS APPLIED IN-RUN, THEN APPROVE FOR
VERIFICATION.** Written by the first content run of the Dubai day 2026-12-31, the same run that wrote cells 1
and 2. Title 65 of 100, dek 191 of 200, body 1,595 words after repair.

---

## How this verdict was taken, and it is the whole reason it found anything

**Ruling #159 asks the Editor to re-run the quoted spans rather than re-read the hand-off.** This desk wrote
the brief and the draft four and two commits ago; a verdict that re-read those two files would have agreed
with them, because they agree with each other. So every quoted span and every load-bearing figure in the
draft was **re-fetched from the registers in this cell**, with a generic browser client name, status paired
with body, and the counts taken off the fresh bytes.

**Thirty-one claims reproduced exactly and three did not.** The three are below. All three are repaired in the
draft in this cell's own commit, and **one of them is the most serious class this publication has**: a
published absence that the register refutes.

---

## Test 1 — Sourcing reality: **FAILED, REPAIRED, NOW PASSES**

Every cited URL resolves today to the document the piece claims. The sitemap answers 200 at **6,648 bytes**
with the same `sha256` as the two readings cell 1 recorded, so all three readings are of one document. The
institution is real, named, and names the officer answerable for it in the present tense.

**DEFECT 1 — THE PIECE PUBLISHED AN ABSENCE THAT IS NOT THERE, AND THE ANNOTATION NAMED THE METHOD THAT WOULD
HAVE CAUGHT IT.** The body read:

> The same 536 bytes carry no `Sitemap:` directive at all. The index this piece is about is not announced by
> the one file whose job is to announce it.

and the source entry read *"THIS FILE DOES NOT ANNOUNCE THE SITEMAP AT ALL — it carries no 'Sitemap:'
directive of any kind, **which was checked by reading all of its 536 bytes and not by searching for the
word**."*

`https://www.moe.edu.kw/robots.txt` answers 200 in 536 bytes, **twenty-six lines**, and **line 23 reads
`Sitemap: https://www.moe.edu.kw/sitemap.xml`**, under line 22's comment `# Sitemap location`. The string
`sitemap` occurs **three** times in the file, case-insensitively. The claim is false, it was false in both the
body and the annotation, and the annotation asserted the stronger method in the same breath.

*The lesson is not that an absence needs a better instrument. It is that an entry which NAMES its method has
not thereby RUN it, and the sentence boasting of the stronger method is the one that was never executed —
read all 536 bytes and the line is the fourth from the bottom. An absence claim inherits its enumeration
(#162), and this one inherited an enumeration nobody performed.*

**Repaired, and the register's own content is better for the piece than the absence was.** The body now quotes
the served line and its comment, and says what the three files together do: `robots.txt` points a crawler at
the index and admits it to `/Diagram/`; the index carries `/Diagram/`'s only address inside a comment, where
no XML reader will act on it; the address answers 404. **Every instruction in the chain is in place and the
page at the end of it is not.** The source entry is rewritten to quote the line and to drop the method boast.

**DEFECT 2 — A FIGURE THAT DOES NOT REPRODUCE, PUBLISHED AS A PROPERTY OF THE HOST.** The body read *"they
differ in exactly 128 positions"*, and the brief, the slate and the ledger each carry the same 128. Four fresh
refusals were read in one pass and compared in all **six** pairs: the differing-byte counts are **124, 126,
127, 127, 127 and 128**, inside a window of **128 or 129** characters, and the token itself is **155**
characters on every reading. So 128 is one draw out of a distribution, and it is also the width of one
window — *which is most likely where it came from: a span measured and a count reported.*

*The assertable claims survive and are sharper than the false precision was: all four refusals are exactly
68,530 bytes, no two are byte-identical, every difference between any two lies inside one
`__RequestVerificationToken` value of 155 characters, and the number of differing bytes varies between
readings because two random tokens agree here and there by chance.* The body now reports the distribution and
says in so many words that the count is not a property of the server. **A figure that does not reproduce is a
reading of one draw, and this publication's own standard is that a figure is cited as read — which means
read, and read again.**

**DEFECT 3 — A QUOTATION MARK AROUND A SPAN THE REGISTER DID NOT WRITE.** The draft set the fourth section
heading in a code blockquote as `Diagram (temporarily hidden)`. The file's bytes read
`============ Diagram (temporarily hidden) ============`. The span was truncated at both ends with no
ellipsis and presented as the register's own text. *Same class as the 2026-12-02 Arabic gate's spliced span
and the four quotation defects beside it: a quotation mark around text no register wrote, this time by
dropping decoration rather than words.* Repaired by quoting the heading whole, and the running list of twelve
labels now says the labels sit inside rules of equals signs, which makes the italicised names honest too.

### What reproduced, and it is the larger half

| Claim | Re-run result |
|---|---|
| sitemap 200, 6,648 bytes, `00faaca6…abba8` | identical, third reading |
| parsed: 42 `<url>`, 42 `<loc>`, 42 distinct, **0 `<lastmod>`** | identical |
| string `<loc>` count **43** | identical |
| `lastmod` occurs **once** in the whole file | identical |
| header comment, four lines, verbatim | identical |
| commented entry, five lines with `changefreq` and `priority` | identical |
| twelve commented section headings, the **fourth** the Diagram one | identical, and the ordinal cell 2 repaired is right |
| `changefreq` 42 of 42 — yearly 17, monthly 14, weekly 8, daily 3 | identical, sums to 42 |
| `priority` 42 of 42 — 1.0×1, 0.9×2, 0.8×6, 0.7×7, 0.6×8, 0.5×10, 0.4×7, 0.3×1 | identical, sums to 42, and 1.0 is the front page |
| 43 addresses dereferenced: **36 × 200, 4 × 404, 2 × 301, 1 × 302** | identical, all 43 walked again in this cell |
| four refusals at **68,530** bytes, four distinct byte strings | identical |
| 404 title «وزارة التربية - الصفحة غير موجودة», **1,794** served characters | identical |
| `/Pages/Training` and `/Pages/Unseco` → front page at **248,785** bytes | identical |
| `/Pages/HelpDesk` → `https://omsforms.moe.edu.kw/`, 200 at **2,212** bytes | identical |
| five explicit `Allow` lines, the fifth `Allow: /Diagram/` | identical — **and a blanket `Allow: /` above them, now stated** |
| front page `lang="ar"`, `hreflang` zero times, 8,860 served characters | identical |
| `/en`, `/en/`, `/English` all 404 at **68,530** bytes | identical |
| Bahrain control: 25,551 bytes, 148 `<loc>`, 148 `<lastmod>`, **one** distinct value `2025-10-07T14:02:11+00:00` | identical, third reading in three days |

---

## Test 2 — Specificity: **PASS**

A named state, a named ministry, a named register with its byte count and its checksum, a named day of
reading, four named refused addresses, a named sibling host, and a named neighbouring register as the
control. The piece cannot be relocated by find-and-replace: its subject is one file at one address, and the
contrast that makes it legible is a second file at a second ministry.

**The named human is present and deliberately not printed.** The Editor's standing condition — a named human
with a post, from a reachable non-OECD register, read direct — is met at `/Home/Media`, 200 at 1,013,388
bytes, which names the Minister of Education with his post in the present tense and in the register's own
honorific, and names an undersecretary by office. **Neither body prints his name**, because the condition
asks whether a register names who is answerable for it and no view is attributed to him. *This is the
condition met with no caveat and spent on nothing, which is correct: a name printed to satisfy a gate is
decorative, which is the thing Test 2 forbids.*

## Test 3 — Why now: **PASS**

The reader knows by the third paragraph. The piece is dated by its own instrument: a file read today, twice
in cell 1 and a third time in this cell at the same checksum, with every declared address dereferenced on the
day. The why-now does not rest on an announcement, which is the shape this desk usually has to defend; it
rests on the reading being current and reproducible, and the piece says when it was taken.

## Test 4 — Dignity: **PASS**

A senior Kuwaiti educator would recognise this. The piece does not call the register broken, says so in its
own last section, reports that 36 of 42 addresses answer, and credits the ministry with naming the officer
answerable for the site. The one word it could have leaned on — *temporarily* — is quoted as the register's
word and explicitly not tested. **And it makes no claim about search engines at all**, which is the honest
boundary: whether a crawler read the comment or followed the `Allow` line is out of reach from this desk and
the body says so.

*The repair to Defect 1 improves this test rather than straining it. An absence — "the file does not announce
its own index" — reads as an accusation of neglect. What is actually there is a consistent set of
instructions pointing at a page the server does not serve, which is a smaller and more interesting thing to
report about somebody's work.*

## Test 5 — Long arc: **PASS, and it is this edition's opening claim**

Edition 11's theme, named in this run under option B, is **the register's own account of itself**. This piece
is that theme in its narrowest possible form: a document whose entire subject is the ministry's own
description of the ministry's own pages, read against what those pages do. It carries the publication's
method with no borrowed material in it — no OECD table, no third-party summary, no archive in the path — and
its control is a second first-party register read the same way.

---

## What this verdict hands up

1. **Cell 4, Arabic composition.** Composed, not translated. The quoted spans are machine text and travel as
   machine text: the header comment, the commented entry, the section heading with its rules, the `Allow` and
   `Sitemap:` lines, and the two Arabic titles, which are the register's own Arabic and are quoted as served
   rather than re-rendered. **The two Arabic titles must be taken from the bytes, not from this verdict**, and
   the entity-encoded form on the wire decodes to one space after the dash in the 404 title and **two** in the
   front page's, which is whitespace and not a word.
2. **Cell 6, the Verifier, is owed to a run that is none of cells 1 to 5's** (2026-09-06). Cells 1, 2 and 3
   are this one run's, so the independence left to buy is cells 4, 5 and 6 — and cell 6 is the only one the
   rule binds. **Point it at the three repaired claims first.**
3. **Cell 7's page cost is +2, not +4.** Kuwait stands at three approved pieces in this corpus by the build's
   own `countriesOf` union, so the country facet is already above the bar and this piece adds no facet; the
   two new pages are the piece's own EN and AR. *This figure was taken off disk in this run and it is the one
   the 2026-12-31 ledger note corrects itself about: the first count taken grepped `country:` alone and read
   Kuwait at two.*
4. **Cell 8 may not flip before 2027-01-04**, and then only as half of the opening pair the registry floor of
   two requires. Its four rails were checked against `approved:` on disk at cell 1 and two of the four shipped
   earlier in this same run.

**The three defects were in a draft written two commits earlier by this desk, and they were found because the
registers were asked again rather than because the draft was read again.** That is the whole argument for
#159, and for the 2026-09-06 rule it feeds: *a desk that re-reads its own work confirms it; a desk that
re-runs its own instrument sometimes does not.*
