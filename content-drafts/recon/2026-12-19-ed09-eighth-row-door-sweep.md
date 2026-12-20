# Edition 09's eighth row — the slate's three unused candidates re-walked, and where the door now is

**Run at this desk on 2026-12-19 by the SECOND CONTENT RUN of the Dubai day, after the opening pre-flight,
because the window needs EIGHT pieces and this edition holds SEVEN rows.** The arithmetic is in the ledger's
Edition 09 section: seven days, one piece a day, and the opening day takes two because the registry row's
floor of two is a floor on the COMMIT.

**Nothing is commissioned in this file.** A candidate whose subject needs reading rather than counting is
commissioned by a run that has it as its FIRST job — the 2026-12-04 Palestinian Authority precedent, recorded
in `CLAUDE.md` in those terms — and this run had already spent its reading on row 7's prose and on three gate
bills before it reached this sweep. What the file delivers is the door state, measured today, so the next run
commissions in one step instead of sweeping first.

*(This paragraph first gave the reason as the clock — *not at minute seventy of one* — and `run_envelope.py`,
read minutes later, put the run at **minute 50**, the sweep having begun at about **46**. A claim about this
run's own position on the one envelope axis that is measurable from inside, asserted from the feel of the work
rather than read off the tool. Corrected here, and the correction removes the lateness argument entirely: what
is left is the only reason that was ever load-bearing, which is what reading the run has left.)*

## Candidate C, UNRWA education — RANKED THIRD OF NINE, THE ONLY UNUSED CANDIDATE THE SLATE CALLED COMMISSIONABLE, AND IT HAS CLOSED

| | slate, 2026-12-12 | this desk, 2026-12-19 |
|---|---|---|
| `unrwa.org/what-we-do/education` | **http 200, 111,993 bytes, 25,653 characters, 22.91% — the richest body of the nine** | **http 403, 5,031 bytes, 58 characters of served text**: *Just a moment… Enable JavaScript and cookies to continue* |
| `unrwa.org/` (apex) | not read | **http 403, 4,947 bytes** |

**It is the HOST and not the path.** No attempt was made to present this runner as anything other than what
it is, and none will be made. *A door is a property of the day, and the plan's own rule is that a register
which cannot be reached today is a reason to SWAP and not to wait.* The candidate is **not commissionable**
until that changes, and the next run should re-ask rather than assume either way.

## Candidate I, Jesuit Refugee Service — RANKED NINTH AND DECLARED ALREADY FAILED, AND THE DECLARATION IS HALF WRONG

The slate called `jrs.net/en/` a **SHELL** at 1,147 characters and did not walk a second path. Both halves of
that are now measured.

**The shell is real and it is stable: `jrs.net/en/` serves 47,778 bytes today carrying exactly 1,147
characters of served text — the slate's own figure, reproduced to the digit a week later.**

**AND THE INTERIOR PAGES ARE WHOLE, WHICH IS `eec.mn` AND `moe.gov.cn` A THIRD TIME:**

| declared address | bytes | characters of served text |
|---|---|---|
| `/en/programme/education/` | 62,350 | **6,124** |
| `/es/programa/educacion/` | 64,020 | **7,123** |
| `/fr/programme/education/` | 65,400 | **7,417** |

*A front page that is a shell is not a register that is empty, and the slate's ninth-ranked spare was ranked
on its front door. This operation has now met the inversion on a Mongolian agency, a Chinese ministry and a
Jesuit NGO.*

### The register has a real sitemap, and the population is clean

`jrs.net/sitemap_index.xml`, http 200, 2,309 bytes. **It declares 17 children naming 14 DISTINCT ones** —
`country-sitemap.xml`, `programme-sitemap.xml` and `jrs_offices-sitemap.xml` are each declared **twice**.
*(`jrs.net/sitemap.xml` 301s; the index is the citable address.)*

| child | declared | distinct | by path prefix |
|---|---|---|---|
| `programme-sitemap.xml` | 24 | 24 | **8 `en` / 8 `es` / 8 `fr` — a perfect trilingual set** |
| `country-sitemap.xml` | 168 | 168 | **56 / 56 / 56** |
| `page-sitemap.xml` | 166 | 166 | **59 `en` / 50 `es` / 49 `fr` / 8 `it`** — Italian exists in this child and in no other |
| `region-sitemap.xml` | 13 | 13 | **11 `en` / 2 `es` / 0 `fr`** |

### All 24 declared programme addresses were walked, one request each

**http 200 on 24 of 24, no redirect on any.** And they are internally correct on every channel this desk
checked: **`html lang` matches the path prefix on 24 of 24** (`en-GB`, `es-ES`, `fr-FR`), **`og:locale`
matches on 24 of 24**, and **`rel=canonical` equals the address it was fetched from on 24 of 24.**

**~~ZERO of the 24 serve a single `hreflang` alternate~~ — STRUCK 2026-12-21. THE CLAIM IS FALSE AND IT WAS
FALSE WHEN IT WAS WRITTEN. All 24 serve exactly THREE, `en`, `es` and `fr`, pointing at each other; 72
alternates across the set, re-walked at this desk on 2026-12-21, one request each.** The markup is the most
ordinary form there is — `<link rel="alternate" href="…" hreflang="en" />` — and **the cause of the zero is
proved two independent ways rather than guessed:**

1. **Instrument control, on bytes that demonstrably carry three.** Run against today's `/en/programme/education/`:
   a pattern requiring `rel="alternate"` *immediately followed by* `hreflang` returns **0**; the reverse order
   adjacent returns **0**; `rel="alternate"[^>]*hreflang` returns **3**; bare `hreflang="` returns **3**. The
   register writes `href` BETWEEN the two attributes, so an adjacency pattern reports zero on a page carrying
   three.
2. **Dated control, predating the sweep by twenty-five days.** The Wayback capture of that page at
   **2026-11-24 12:00:09** carries the same three `<link rel="alternate" … hreflang>` elements, with Wayback's
   ordinary URL rewrite applied to the three `href`s and the `hreflang` attributes untouched (75 such rewrites
   across the capture). **So the alternates were on the page before the sweep ran.**

*This is ruling #163 with the operation on the losing side, and in the most expensive direction: the sweep
read an absence off an instrument and the absence was the instrument's. The three channels the same sweep
reported CORRECT on 24 of 24 — `html lang`, `og:locale`, `rel=canonical` — all reproduce exactly today, which
is what makes a register silently adding hreflang to 24 pages over one weekend the less likely of the two
explanations before either control was run. An instrument's silence about a property it does not extract is
not evidence that the property is absent, and here it was published as the candidate's headline.*

**WHAT THIS COSTS IS THE CANDIDATE.** The zero was the whole of candidate I's structural spine — a register
publishing the same eight programmes in three languages and connecting them in no machine-readable way. **It
connects them correctly, on 24 of 24, on four channels out of four.** Candidate I is therefore **NOT
commissionable on that finding**, and the one true defect beside it (the undeclared legacy path, below, which
reproduces today) is one redirect, not a piece.

**AND THE OBVIOUS REPLACEMENT SPINE WAS TESTED HERE AND REFUSED.** Measured over all eight programmes in all
three languages, served text in characters: **French is the longest and English the shortest on 8 of 8**, a
perfectly monotone ordering — education 6,006 / 7,005 / 7,299, reconciliation 6,353 / 7,062 / 7,528,
livelihoods 5,762 / 6,666 / 6,968, and so on. *It looks exactly like a finding and it is not one.* The fr/en
ratios run **1.12 to 1.25**, which is the ordinary expansion band for English rendered into a Romance
language; the ordering is a property of the languages and not of the register, and a piece resting on it
would have reported translation arithmetic as editorial asymmetry. **Refused before it was written, which is
the only reason it is cheap.**

*(Three further errors were made at this desk inside the same hour and every one was the same shape — an
instrument reporting its own limits as the document's. A raw `id_` archive fetch returned gzip this desk did
not decompress and was read as a capture carrying no alternates; an `<html[^>]*lang=` probe matched the copy
inside an IE conditional comment and was read as the page serving raw PHP; and a case-sensitive search for
`headmaster` returned zero against a register that prints **Headmaster** with a capital H. All three were
caught by looking at the bytes. The lesson is not that the sweep was careless — it is that this class is the
default outcome of reading a document through a pattern, and the only defence is a control that must
succeed.)*

### The one defect found, and it is on an UNDECLARED path — which is why it is reported as what it is

`what-we-do/education/` is the path the slate's own front-page read pointed at, and it is **not declared in
any child sitemap.** Walked in all three languages:

| path | result |
|---|---|
| `/en/what-we-do/education/` | **http 301 → `https://jrs.net/fr/programme/education/`** |
| `/fr/what-we-do/education/` | http 301 → the same French address |
| `/es/what-we-do/education/` | **http 301 → the same French address** |

**So an English or Spanish reader following a legacy link to the education programme lands in French** — and
the first read of this register at this desk did exactly that, which is how the behaviour was found. *It is
a legacy path and not a declared one, and a piece resting on it would be resting on an address the register
no longer claims. The declared set is clean; the claim available here is about the redirect and not about
the register's own index, and saying which is which is the whole of the honesty.*

## Candidate H, Qatar Foundation — the sub-path the slate said was owed has been walked

`qf.org.qa/education`, http 200, **656,679 bytes carrying 16,538 characters of served text — the richest body
of the seven doors walked today**, against the slate's reading of the apex as *whole and empty of its
subject*. **But only four three-or-more-digit figures occur in all 16,538 characters**, so the page is prose
about a subject rather than a register of quantities. **It is a candidate now where it was a door**, and the
next run should price what a piece from it would rest on before committing to it.

## Four further doors walked today, none of them on the slate, all answering

| register | http | bytes | served text | ratio | 3+ digit figures | PDFs linked |
|---|---|---|---|---|---|---|
| `educationcannotwait.org/` | 200 | 152,376 | 4,641 | 3.05% | 9 | 0 |
| `theirworld.org/` | 200 | 86,571 | 3,924 | 4.53% | 9 | 0 |
| `luminosfund.org/` | 200 | 418,349 | 5,013 | 1.20% | 20 | 1 |
| `sawirisfoundation.org/` | 200 | 269,157 | 4,310 | 1.60% | 17 | 4 |
| `un.org/en/observances/day-of-persons-with-disabilities` | 200 | 82,381 | 6,376 | 7.74% | 9 | 1 |

**The last of those is the founder directive's own named example** — *special events (for example the
International Day of Persons with Disabilities on 3 December, read for what it produced)* — and it is the one
door here whose subject the directive names in writing. It is unwalked beyond its front page.

## What the next run inherits, in one line each

1. **Candidate C is closed at the host.** Re-ask; do not plan on it.
2. **Candidate I is rehabilitated from SHELL to a measured trilingual register** with a clean declared set, a
   real sitemap, ~~no hreflang anywhere~~ **THREE hreflang alternates on 24 of 24, struck 2026-12-21 and
   proved two ways above**, and one legacy path that sends two languages into a third. **NOT COMMISSIONABLE:
   the hreflang zero was the spine, the register is innocent, and the replacement spine this desk reached for
   was translation arithmetic and was refused.**
3. **Candidate H is now a candidate** rather than a door, at 16,538 characters and four figures.
4. **The directive's own named special event has a reachable register** and nobody has read past its front
   page.
5. **The window needs eight pieces and the edition holds seven rows.** Whichever of these is taken, it is
   taken FIRST in its run and not last.

---

## AND THE SWEEP PRODUCED THE ROW: LUMINOS, WALKED TO ITS OWN DECLARED POPULATION AND COMMISSIONED

The four off-slate doors above were walked in one pass and three of the four were left at their front pages.
The fourth was not, and this section is the reason. **It is the only part of this sweep that went past a
front page, and it went past it because the front page's own *Our results* block names what it counts and
serves no count beside it** — *teachers trained*, *government classrooms using our approach in the 2025-26
school year*, *parents and guardians engaged*, with nothing where the figure belongs.

**The figure is in the markup. It is in an attribute.** `data-number-value="630439"`, on a
`<div class="et_pb_number_counter">`, with the thousands separator in a second attribute,
`data-number-separator=","`, painting into a `<span class="percent-value"></span>` that is **served empty**.
On the front page the string `630439` occurs **exactly once in 418,958 bytes** and that once is the
attribute; the separated form `630,439` occurs **zero** times.

*This is ruling #163's family read in the direction that PAYS. A text extractor is blind to an attribute by
construction, exactly as a table parser is blind to a cell colour — and the first pass of this sweep
reported the front page as carrying no three-plus-digit figure at all, which was a true statement about the
instrument and a false one about the document. The second pass read the attributes.*

### The declared population, and the bound

| what | measured 2026-12-19 |
|---|---|
| `sitemap_index.xml` | http 200, 1,308 bytes, **eight** children declared |
| `page-sitemap.xml` | **74** addresses declared, 74 distinct |
| of the 74 | **65 answer http 200, nine answer 301, none 404** |
| two of the nine 301s | `/the-numbers/` and `/long-term-impact/`, **both to the same address, `/results/`**, which the same sitemap also declares and which answers |
| pages carrying a number counter | **14 of the 65** |
| counter attributes in all | **62**, in **15 distinct values** |
| the other six sitemap children | post, project, category, tag, team-filter, author — **NOT swept**, and the brief requires the body to say so |

### The arithmetic, which closes on one count and misses on another by five

| page | *students served* | *teachers trained* |
|---|---|---|
| `/ethiopia/` | 481,762 | 15,291 |
| `/ghana/` | 42,931 | 1,010 |
| `/liberia/` | 89,978 | 2,578 |
| `/lebanon/` | 11,213 | 565 |
| `/the-gambia/` | 4,555 | 391 |
| **sum of the five** | **630,439** | **19,835** |
| **the global counter** | **630,439** | **19,840** |

**Exact on the children and five short on the teachers.** The global children counter carries **two labels**
— *children given a second chance education* on the front page, *children reached with joyful foundational
learning* on `/our-impact/` — and appears a third time on `/who-we-are/`.

### The other host, which is where the labels meet digits in text

Every one of those pages links *2025 Annual Report*, in its own navigation, to
`https://luminos-2025-annual-report.shorthandstories.com/` — http 200, **1,095,284 bytes, 9,612 characters
of served text** — and that is the **only place the same labels appear beside digits in served text**:
**481,149** children reached, **277,904** in government schools, **16,143** teachers trained, **95%**
transition. **Three of the four disagree with the counters and the fourth agrees.** The report also prints
its own headline figure two ways in one document, `481,149` in the CEO letter and **`481, 149`** — with a
space inside the thousands group — in the *Decade in Numbers* display.

### What the register itself dates, and what it does not

Two of the 62 counters have their value printed as prose on the same page, and **the prose dates them**:
*"Since launching in 2022, the program has reached 4,555 children with joyful, foundational learning through
2025"* (`/the-gambia/`) and *"Since 2016, Luminos has provided high-quality education to 11,213 vulnerable
children in Lebanon"* (`/lebanon/`). The four global counters carry **no date at all**, while two of their
immediate neighbours do and the two disagree — *the 2025-26 school year* on the front page and *(2026-27
school year)* on `/our-impact/`. And `/ethiopia/` prints the one scope note the register carries:
**"These numbers include both Luminos direct delivery classrooms and government adoption classrooms."**

### Two things this desk checked before commissioning, because both could have killed the row

1. **Is the register already covered?** `grep -ril luminos web/src/content/` returns
   `2026-05-28-ghana-cbe-curriculum` in both editions. **It is the second piece to cite this register, 205
   days after the first** — and the first citation's two figures, 3,844 pages and a projected 13,000 a year,
   are restated by the 2025 report as *more than 3,800* and *around 13,000*. **The old citation HOLDS**,
   which makes it the control rather than a collision. *The Iraq lesson executed rather than quoted: a
   register's coverage is derivable from one grep and was nearly asserted from memory here too.*
2. **Is the Editor's standing condition met on the apex register and not only on the report host?** It is.
   `/ethiopia/` quotes **Mesfin Yacob, Sodo Zuria Woreda School Improvement and Supervision Directorate Team
   Leader**, described on the page as an Ethiopian government district-level official, and names staff with
   their posts in the present tense.

**COMMISSIONED** as Edition 09 row 8, `2026-12-19-luminos-sixty-two-counters-none-in-the-text`, brief at
`content-drafts/briefs/2026-12-19-luminos-sixty-two-counters-none-in-the-text-brief.md`, table line written
at cell 1. **Its first binding ruling forbids the obvious piece:** the spine is the CHANNEL and not the
disagreement, because rows 3, 4 and 7 of this same edition already carry a register's figures disagreeing
with themselves, and a fourth resting on that alone would be the edition repeating itself. *What no other
row of this edition has is a register whose digits are not in its text at all.*

**Candidate H is left where it was** — `qf.org.qa/education`, 200, 656,679 bytes, 16,538 characters, only
four three-plus-digit figures — and is now the ninth row's first door if a ninth is ever wanted. *It is
worth recording that H was read with the same blind instrument that misread Luminos, so its figure count is
a statement about served TEXT and not about its markup.*
