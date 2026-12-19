# Editor's five-test verdict — `2026-12-19-luminos-sixty-two-counters-none-in-the-text`

**Cell 3 of 8. Edition 09, row 8. 2026-12-20 (Asia/Dubai), by the first content run of the Dubai day, at a
SECOND DESK and in a DIFFERENT RUN from the one that wrote cells 1 and 2.**

**VERDICT: PASS — FAIL WITH ITEMS, SEVEN ITEMS, ALL SEVEN REPAIRED IN-RUN.**

The draft named its own structural weakness and it was the right one: cells 1 and 2 were one desk on one
morning, so this is the piece's first independent reading. **It is also the only independent reading the
piece will get before cell 6**, and the draft handed this desk a specific instruction about where to spend
it. That instruction was followed, and it is why five of the seven items exist.

---

## Test 1 — Sourcing reality. PASS, with four items.

**Every cited address was re-fetched at this desk on 2026-12-20 with a different user agent**, no archive
in the loop, and **the whole declared population was swept again from scratch** rather than the draft's
sweep accepted.

### What reproduced, and some of it to the digit

| claim | at this desk |
|---|---|
| `sitemap_index.xml`, 1,308 bytes, eight children | **exact**, and the eight named children match |
| `page-sitemap.xml`, 218,948 bytes, 74 addresses, all distinct | **exact** |
| 74 requested once each: **65 at http 200, 9 at http 301, none 404** | **exact** |
| eight of the nine 301 Location targets | **exact** (the ninth is item 2) |
| home page 418,958 bytes | **exact**, on each of **five** readings |
| served-text character counts: home 5,013 · `/our-impact/` 7,714 · `/who-we-are/` 4,196 · `/our-program/` 13,864 | **all four exact**, measured with a ruler written independently at this desk from the annotation's own stated method |
| `630439` occurs **once** in the home page and `630,439` **zero** times | **exact** |
| **62 counters on 14 pages** | **exact** |
| `/our-impact/`: twelve counters in eight distinct values, the last four twice each | **exact** |
| the five-country arithmetic: students **630,439**, teachers **19,835** against a global **19,840** | **exact**, re-added from the attributes at this desk — the children sum closes and the teacher sum is **five** short |
| the Annual Report at 1,095,284 bytes and 9,612 characters | **exact** |
| all eight Annual Report figures, **including `481, 149` with the space inside the thousands group** | each occurs **exactly once** in served text |
| the Ethiopia scope note, verbatim | **exact**, once |
| Mesfin Yacob with his post as the page gives it | **exact** |
| the May 2026 control: `3,844` and `13,000` on the blog page | **both present** |

**AND THE CLAIM THE DRAFT ASKED THIS DESK TO BREAK DID NOT BREAK.** The draft wrote: *the piece asserts
that the counter element is served empty on all sixty-two … a value that the register printed with a
different separator, or spelled out, or split across tags, would have been missed. The Editor should
re-read at least the home page and `/our-impact/` by hand against that claim.*

It was re-read, on **all sixty-five live pages** rather than two, and **by a different method**: instead of
searching the served text for the value, this desk located the `<span>` the counter paints into and read
**that element's own content**. *The paint element is served empty on 62 of 62.* A second limb then ran the
draft's own method **more strictly** than the draft did — commas, points, spaces, non-breaking spaces,
apostrophes as thousands separators, and a tag-stripped join with no space inserted, which is where a
digit split across tags would surface. **No counter value appears in its own page's served text except the
ones the draft already declares as prose elsewhere on the page** (`11,213` and `4,555`) **and values of one
or two digits, which the draft already refuses to rest anything on.**

*A claim measured one way and confirmed by a second way that could have refuted it is the strongest thing
this gate produces, and it is the piece's spine.*

### ITEM 1 — the distinct-value count is wrong by twenty-nine, and it is in four artefacts

The brief, the body **twice** and the hand-off all say the 62 counters hold **fifteen distinct values**.
Swept at this desk over all 65 live pages: **FORTY-FOUR.**

**The cause is diagnosable rather than merely contradicted.** Of the 44, exactly **fifteen** are values of
two digits or fewer together with the two multipliers — `1, 2, 3, 4, 6, 11, 41, 49, 77, 89, 90, 92, 95, 2x,
9x`. *A subset was counted and carried as the whole*, and the subset is reconstructable to the member,
which is #57 pointed at a register's own values: count against the population, not against the family the
instrument happened to collect.

**Repaired** in the body (both occurrences) and in the `/our-impact/` annotation, which now states the 44,
the date it was re-counted, and the subset the fifteen turns out to be.

### ITEM 2 — the one host name the piece gets wrong is a third host

The body: *`/donate/` leaves the Fund's own host altogether for `luminos.donorsupport.co`.* The Location
header says **`luminosfund.donorsupport.co`.** The annotation carried the same string.

The piece's own brief, ruling 9, is *name both hosts, every time, and never write "the register" where two
are in play.* **The piece honours that ruling for the two hosts it is about and misnames the third.**
Repaired in both places, with the correction recorded in the annotation rather than smoothed away.

### ITEM 3 — "under a heading that reads *Our results*" is wrong twice over, and the method is the reason

The body's third sentence places the home page's counters under *a heading that reads Our results*.
Located in the markup by **byte offset** rather than by proximity:

- **The heading occurs TWICE**, at offsets 310,648 and 319,409.
- The six counters stand at 303,372 · 311,900 · 312,426 · 319,782 · 320,283 · 320,848 — so **one is above
  both headings** and the other five split **two and three** between them.
- The one above both is `92`, whose own heading reads *of children in low-income countries cannot read by
  age 10*.
- The body's enumeration lists four labels and **omits `95`, *of graduates transition to government
  school*, which IS under the first heading.**

**This is the 2026-12-15 Chile lesson at a different register and it was found the same way it was there:
by locating the occurrences instead of pairing each with its nearest heading.** *A page that prints one
heading twice will give a proximity reader a tidy, wrong answer both times.* Repaired: the body now says
the heading appears twice, lists five labels, and the home-page annotation carries the offsets.

### ITEM 4 — four of the sixty-two counters are not counts of the Fund's work, and three sit on pages the piece never names

The body reads *it lists what it counts*, and then counts sixty-two. **Four of the sixty-two hold figures
about the world, and the two largest values in the whole register are among them:**

| value | label, in the register's own words | page |
|---|---|---|
| **262,000,000** | *children will reach the final grade of primary school without gaining basic reading skills* | `/luminos-method/teacher-led-assessment/` |
| **69,000,000** | *teachers are needed worldwide* | `/luminos-method/community-teachers/` |
| **89** | *% of school-aged students in Sub-Saharan Africa are unable to read and understand a simple story* | `/luminos-method/identity-self-belief/` |
| **92** | *% of children in low-income countries cannot read by age 10* | the home page, above both *Our results* headings |

**Five of the fourteen counter-carrying pages are unreported by the draft** — those three, plus
`/luminos-method/phonics-for-first-generation-readers/` (the value `77` twice, *% of our students' parents
in Ghana never attended school themselves*, which **is** a figure about the Fund's own population) and
`/kristof-holiday-impact-prize/` (four counters, 4,794 characters, the shortest of the fourteen, every
value a repeat of one carried elsewhere).

Repaired: a new paragraph in *Seventy-four addresses* and **two new source entries**, so the fourteen pages
the piece counts are no longer nine pages in the apparatus and fourteen in the arithmetic.

**AND THIS DESK NEARLY PUBLISHED AN ABSENCE IT HAD NOT MEASURED.** The first draft of the new annotation
said *the pages print them beside no citation*. A keyword read of the same bytes, run in the minute after
writing it, found **UNESCO named twice and the World Bank once in the home page's served text and UNESCO
once on `/luminos-method/community-teachers/`.** Whether any of those mentions attributes any of these four
counters was **not** established. The sentence was struck and replaced with what was measured. *#163 at this
desk's own expense, in a verdict written to catch exactly that: an instrument's silence is not evidence, and
neither is an editor's.*

---

## Test 2 — Specificity. FAIL on the named-human limb as drafted; REPAIRED rather than accepted.

The draft put this question to this desk in writing: *no named human appears in the BODY, only in the
annotation. That is a deliberate choice — the piece is about figures, not people — and it is the Editor's to
overturn.*

**It is overturned, and the reason is that the right human was already on the register and is saying the
one thing the counters cannot.** `/ethiopia/` quotes **Mesfin Yacob**, whom the page names with his post —
*Sodo Zuria Woreda School Improvement and Supervision Directorate Team Leader* — and describes as an
Ethiopian government district-level official. His quotation is about the classrooms the counters count:
*"I have been able to see closely how the lessons are given and how the teachers are committed … The
classrooms are lively and have a lot of learning resources. I am now a champion of the program."*

**ITEM 5, repaired:** the quotation is now in the body, beside the scope note, and the paragraph ends on the
piece's own subject — *his sentences are in the text of the page; the number of classrooms he is describing,
2,792 on the same page, is not.* That is the opposite of decorative: it is the finding stated in a person's
voice. He is a **government** official rather than a Fund employee, and his words were re-read verbatim from
the served bytes at this desk.

*The Dominican Republic row of 2026-12-11 had its Test 2 named-human limb FAIL and accepted in writing,
because that register named its minister only at ceremonies. This register names a district official who
watched the lessons. The two cases look identical from the ledger and are opposite on the page, which is
why this one is repaired and that one was not.*

Place, time and specificity otherwise pass without comment: five named countries, a named host, dated
school years quoted as the register gives them, and every figure carrying its own label.

---

## Test 3 — Why now. PASS.

The reader knows by the fourth paragraph: a register that declares seventy-four pages about itself, swept
on 19 and 20 December 2026, whose five country pages add to its global figure exactly while the only place
the same labels sit beside digits in text is a host the Fund does not own. The piece is a reading of bytes
served this week, not an encyclopedia entry, and the May 2026 control dates the publication's own prior
contact with the register.

---

## Test 4 — The dignity check. PASS.

Nothing here is framed as rescue and nothing is framed as failure. The draft's discipline is exactly right
and survives the items above: *three of the four disagree, the fourth agrees exactly*; the 149,290 stated as
arithmetic between two published figures with the report's own *biggest annual reach* placed beside it; the
register's scope note quoted in full and explicitly **not** used to close the gap; *nothing here is broken*
written into the redirect section. **No figure is called wrong, inflated or overstated anywhere in the
piece**, checked by reading for the words.

The repair at item 5 strengthens this test rather than threatening it: the one voice in the piece is a local
government official describing what he saw, not an outsider describing him.

---

## Test 5 — Long arc. PASS, and it is the reason this row was worth commissioning at all.

Edition 09 already carries three pieces whose finding is a register disagreeing with itself. **What no
other row has is a register whose digits are not in its text**, and the brief's ruling 1 put that first.
The body opens on the channel, returns to it at the sweep, and the disagreement table is the **sixth**
section — read by position, which is how item 3 was found and is the same discipline applied to this
publication's own artefact.

---

## The two smaller items

### ITEM 6 — the dek was over the schema cap

**238 of 200 code points.** The drafter left it over deliberately, measured a one-clause cut at **186**,
and this desk verified that measurement and **took it** rather than writing a new dek: the three-clause
version's first two clauses carry the channel finding, which is what ruling 1 requires, and the cut sentence
is the one the body's own fourth section states at length. Dek now **186**, title **51 of 100**.

### ITEM 7 — the closing section's denominator, and a set stated as closed

*Five of the fifteen distinct counter values also occur as digits somewhere in the prose of their own page
(`92`, `77`, `89`, `90`, `95`)*. The denominator is item 1's, and the **set is not five**: the stricter
sweep at this desk finds those five and every value of one or two digits besides. Restated on the correct
denominator and as the open set it is, with the no-substring-match undertaking kept.

---

## What this cell did NOT test, named so the Verifier knows where to go

1. **Whether a reader with script sees the number the attribute holds.** Still not tested, and the piece
   still does not claim it. No browser was run at this desk either.
2. **The other six sitemap children.** Not opened, here or at cell 2. The body declares the bound.
3. **Whether the four world figures are attributed anywhere on their pages.** Opened and **not settled** —
   see the item 4 note. The piece now says so in the annotation rather than guessing in either direction.
4. **The Annual Report's own internal arithmetic.** Its eight figures were each confirmed present and
   once; nothing was added up.
5. **A second day's reading.** The counters are undated and the brief forbids a staleness claim without one.
   The register was read on two consecutive days by two desks and nothing moved except the digests.

**One thing the Verifier should carry forward rather than re-derive: the home page is 418,958 bytes on each
of five readings and carries FIVE DISTINCT sha256 digests.** That is #172's class at a fourth host. The
annotation states the length and claims no digest identity, so there is nothing to repair — but a cell that
quotes a digest for any page of this register would be quoting a reading.

---

## Measured at this cell, after the repairs

| | |
|---|---|
| body | **1,976 words**, up from 1,670 — the 75th percentile of this corpus, inside the range (Panama shipped at 1,981), and **no correction was cut to fit an envelope** |
| title | 51 of 100 |
| dek | **186** of 200 |
| source annotations | **eleven**, up from nine |
| `related:` | three, all `approved: true` in both editions, re-checked at this cell |
| addresses re-fetched at this desk | **75** — the 74 declared plus the Annual Report host |

**APPROVED FOR PRODUCTION. Cell 4 next: the Arabic composition.** The Arabic owes the Mesfin Yacob
quotation as a composed rendering of a quoted English translation the register itself publishes in English,
and it owes the four world-figure labels. **The flip cost the draft pre-paid still holds and one line of it
is now larger**: `Liberia` and `Gambia` went into `i18n-geo.ts` at cell 2, and the two new source entries
add annotation quantities cell 7 must re-price rather than inherit.
