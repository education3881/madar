# Editor's five-test verdict — `2027-01-02-lebanon-two-registers-three-home-pages`

**Cell 3 of 8. Run: the DAILY run of 2027-01-02 (Asia/Dubai), opened 11:33:38Z = 15:33:38 +04.**
**Verdict: FAIL WITH ITEMS — FOUR DEFECTS AND ONE MISSING CITATION, ALL FIVE REPAIRED IN-RUN. Then APPROVE
FOR ARABIC COMPOSITION.**

This is the **second desk** on this row: cells 1 and 2 were both the 2027-01-02 **first content** run's, and
this is a different run. Cell 6 remains bound to a further run by the 2026-09-06 rule, so the row's three
independent readings are intact.

**This cell re-FETCHED every load-bearing span rather than re-reading the hand-off (#159), which is the only
reason it found anything**, cells 1 and 2 being one run's and the brief and the draft therefore agreeing with
each other by construction. About 40 requests across both hosts plus five comparison registers.
**Thirty-one claims reproduced and five did not.** Every repair is applied in this cell's own commit; the
Arabic composition at cell 4 inherits the repaired body and not the handed-off one.

---

## WHY THIS IS NOT A PARK, STATED BEFORE THE ITEMS

Test 1's own wording is that *a single fabricated or stale citation kills the draft — it becomes a park.*
**Item 1 below is an address printed in the body as evidence that answers 404.** It is not a park, and the
distinction is not a courtesy:

- **All six `sources[]` urls resolve today**, checked one by one from this desk: `/ar` 200, `/en` 200,
  `/en/about-the-ministry/minister` 200, `/robots.txt` 200, `crdp.org/robots.txt` 200,
  `moe.edu.kw/robots.txt` 200. Nothing in the annotation is stale and nothing is fabricated.
- The failing address is **real, on the real host, and one slug short of the real page** — and the
  measurement attached to it (eight `hreflang`, a self-naming canonical) is **correct for the page the
  ministry itself declares**, which this cell then fetched and confirmed.

So the defect is a wrong address beside a right figure, which is a revision. *A park is for a piece whose
evidence does not exist; this piece's evidence exists at an address the piece did not print.*

---

## ITEM 1 — THE COUNTER-EXAMPLE THAT MAKES THE PIECE SPECIFIC RESTED HALF ON AN ERROR PAGE

The section headed *And it is not the whole register, which is what makes it specific* carried:

> `mehe.gov.lb/ar/about-the-ministry/` — the page naming the minister — carries one canonical, and its href
> is that page's own address. … eight on the Arabic page and seven on the English.

**`https://www.mehe.gov.lb/ar/about-the-ministry/` answers `404`.** At this desk today it returns 43,984
bytes, a `<title>` of `404 | وزارة التربية والتعليم العالي`, **zero `hreflang` attributes**, and a canonical
naming the address that was asked for.

**And that last property is the piece's own finding, read backwards.** Its §*No index at all* establishes that
every 404 on this host is a forty-to-forty-four-kilobyte chrome document. Diffed against the `/ar/sitemap.xml`
404 the piece already reports, the two are **519 lines each with 22 differing, and only two of the 22 mean
anything** — the canonical and a `<body class="path-…">`; the other twenty are per-request
`js-view-dom-id` hashes. *So the error template canonicalises to whatever you asked for, which is exactly the
sentence the piece wrote about this address and exactly the wrong reason for it.* **On this host an error page
and a page cannot be told apart by the shape of their markup. They can only be told apart by reading them —
which is the piece's own method, applied everywhere in it except here.**

**The real Arabic page exists, and the piece did not have to guess its address — the register declares it.**
One of the seven `hreflang` elements on the English minister page reads
`<link rel="alternate" hreflang="ar" href="https://www.mehe.gov.lb/ar/about-the-ministry/%D8%A7%D9%84%D9%88%D8%B2%D9%8A%D8%B1%D8%A9" />`.
Fetched: **200**, `<html lang="ar">`, one canonical naming its own percent-encoded address, and **exactly
eight `hreflang` attributes, composed ar×6, en×1, fr×1.**

| page | status | canonical | `hreflang` n | composition |
|---|---|---|---|---|
| `/en/about-the-ministry/minister` | 200 | itself | **7** | en 3 · ar 2 · fr 2 |
| `/ar/about-the-ministry/`**الوزيرة** | 200 | itself | **8** | ar 6 · en 1 · fr 1 |
| `/fr/about-the-ministry/ministre` | 200 | itself | **7** | fr 3 · en 2 · ar 2 |
| `/ar/about-the-ministry/` | **404** | the address asked for | **0** | — |

**So the piece's two figures, eight and seven, are both right, and its Arabic address was wrong.** Repaired:
the body now names the English page first, quotes the Arabic twin's address as *the string the English page
declares*, and records the 404 rather than deleting it — because the reason the wrong address was plausible
is the piece's own subject.

**No claim about any person, about who holds the post, or about the grammatical form of the noun inside the
address** is made in the body or the annotation, and the verdict notes deliberately that none may be added at
cell 4. The address is reported as a string the register declares.

---

## ITEM 2 — A COUNT THAT CONTRADICTED THE LIST PRINTED BESIDE IT, IN THE SAME SENTENCE

Body and annotation both said the two `robots.txt` files *differ in **eight lines** out of roughly
seventy-five* — **and the annotation then enumerated the differing lines: six of the ministry's and one of
the centre's.** Six plus one is seven.

Derived twice at this desk so the disagreement is not between two instruments: `diff` over both served files
returns **7** change lines, and a multiset comparison over the lines — which a reordering could not hide
inside — returns the same **6 + 1**, against **73 lines the two files share**. The six are
`Allow: /core/*.avif`, `Allow: /core/*.webp`, `Allow: /profiles/*.avif`, `Allow: /profiles/*.webp`,
`Disallow: /search?` and `Disallow: /index.php/search?`; the one is `Disallow: /web.config`. The stock
comment block is byte-identical in both, and `sitemap` occurs zero times in each.

*This is #57 in miniature and at its cheapest: the population was printed three inches from the count and
nobody subtracted.* The characterisation — *a version gap rather than an edit* — is exactly right and the
number was one too many. **Repaired in both the body and the annotation, and the annotation now states the
count AS the enumeration**, six plus one against seventy-three shared, so the two cannot disagree again.

---

## ITEM 3 — A QUOTED HEADER THAT THE STATED REQUEST DOES NOT RETURN

The body read: *Ask for `mehe.gov.lb` with nothing after it and the server answers **301**, with one
instruction: `Location: https://www.mehe.gov.lb/ar`.*

**The header mirrors the host it was asked for.** Four probes at this desk:

| asked | answer | `Location` |
|---|---|---|
| `https://mehe.gov.lb` | 301 | `https://mehe.gov.lb/ar` |
| `https://www.mehe.gov.lb` | 301 | `https://www.mehe.gov.lb/ar` |
| `https://mehe.gov.lb/` | 301 | `https://mehe.gov.lb/ar` |
| `https://www.mehe.gov.lb/` | 301 | `https://www.mehe.gov.lb/ar` |

So the body named one host and quoted the other host's header. **The annotation was right and the body was
wrong** — entry 2 records both host forms separately and always did. *That is the 2026-09-13 mechanism in its
pure form: the annotation is composed with the register open because it is a citation, and the body sentence
afterwards, where a `www.` is exactly what memory smooths.* Repaired by naming the host whose header is
quoted and stating the mirroring, which is the stronger sentence anyway; the annotation now prints the
non-`www` header verbatim too.

---

## ITEM 4 — A FULL STOP NO REGISTER WROTE, INSIDE A QUOTATION THAT WAS ALSO A SPLICE

The body read: *all three bodies carry an identical fifty-eight characters of served text: «Just a moment...
Enable JavaScript and cookies to continue.»*

The fifty-eight characters are right — all three refused bodies carry exactly 58 characters of served text at
this desk, which is the whole of their text. **But they are two elements, and neither carries a full stop.**
The register serves `<title>Just a moment...</title>` and
`<span id="challenge-error-text">Enable JavaScript and cookies to continue</span>`. The quoted string as
printed is **59 characters against the piece's own count of 58** — *the quotation disagreed with the number
standing next to it, which is item 2's shape on a different operand.*

**And the annotation was right here too**, quoting the same string with no full stop. Second item in this
verdict where the citation held and the prose did not. Repaired: the body now names it as two elements, a
title and one line, *with no full stop in either*.

---

## ITEM 5 — THE LOAD-BEARING CLAIM WITH NO CITATION, WHICH IS HOW ITEM 1 SURVIVED CELL 2

`annotation == sentence` was re-run per source, and it is **5 of 5 on the five entries that existed and 0 of
1 on the claim that had none.** Neither minister address appeared in any `sources[]` entry. Entry 1 knew the
two editions *slug the minister's page differently* and no entry named either slug, either status code or
either `hreflang` count.

**So the section the piece itself calls *what makes it specific* was the one section with nothing to check it
against** — and that is not a coincidence, it is the mechanism: every other figure in this piece sits beside
an entry that declares the reading it came from, and a cell-2 self-check compares the body to the annotation.
A claim with no annotation is invisible to that check by construction. *#57's defect moved off a count and
onto a citation: a source list claiming nothing about a page cannot be caught claiming the wrong thing about
it.*

**A sixth source entry was added at this cell** for the minister's page in its three editions, carrying every
status code, canonical, `hreflang` count and composition measured above, the Arabic address as the string the
English page declares, the explicit refusal to claim anything about a person, **and the corrected address
recorded rather than silently replaced** (the 2026-12-09 precedent: a corrected bill hides where the figure
entered). Cell 7 should know that this entry adds quantities to the #114 bill, which had not been measured
when it was written.

---

## WHAT REPRODUCED — THIRTY-ONE CLAIMS, AND THE SPINE IS INTACT

**The spine survives untouched.** Three home pages, read today at this desk with no redirect followed:

- **`/ar` canonicalises to `/en`. `/fr` canonicalises to `/en`. `/en` canonicalises to itself.** Identical
  to cell 2's third reading. **Kill condition 1 is discharged for a fourth time**, now across two runs and
  two desks.
- **`/ar` carries 38 `hreflang`, every one of them `ar` — one distinct value.** `/en` carries 8 at en×6,
  ar×1, fr×1. `/fr` carries 8 at fr×6, en×1, ar×1. Each page's own `<html lang>` and `<title>` are as quoted,
  **including the French pair, which brief ruling 7 forbade asserting unless cell 2 fetched them** — fetched
  again here.
- **The Arabic news page canonicalises to `/en/media-center/news` and carries zero `hreflang`; the French
  news page canonicalises to the same address and carries two, naming `en` and `ar`.**
- **Five sitemap paths, five 404s**, each a complete chrome document in the language of the request, **with
  the telephone number in the register's own numerals** — `٠١/٧٧٢٠٠٠` twice in each of the four Arabic ones
  and zero times in the English, `01/772000` twice in the English and zero times in the four Arabic. The
  claimed *forty to forty-four kilobytes* holds on the decimal convention (40,757 to 43,989 bytes) and the
  body prints a range rather than a length, which is #184 honoured.
- **`robots.txt` 200 at 2,141 bytes, and `sitemap` occurs zero times in it**, case-insensitively. The stock
  comment block is present and quoted correctly — *crawlers and spiders run by sites like Yahoo!* — and the
  three content-management source-tree paths are each present exactly once.
- **The centre: three of four refused.** `crdp.org/`, `pisa.crdp.org/en/` and the published PISA 2025 news
  item each answer **403**; `cloudflare` occurs **five times** in each of the three bodies. `crdp.org/robots.txt`
  **200 at 2,027 bytes** and `pisa.crdp.org/assets/en.js` **200 at 1,526 bytes**, whose content begins
  `Chart.defaults.font.family=`. **The control holds and it is the reason this is a reading rather than a
  complaint**: two addresses on the same two hosts answer 200 with the same client in the same minutes.
- **The comparison, all five registers, every figure:** Kuwait 200 at **536 bytes** naming one sitemap;
  Abu Dhabi's education department naming **three**; Abu Dhabi's statistics centre naming one in **1,676
  bytes**; the Palestinian ministry's **24 bytes** naming none; the Kyrgyz ministry's `robots.txt` answering
  **404**. **Zero of the five carry the stock comment block and zero carry a `/core/` path** — checked on all
  five, not inferred from two. *And the body does not print the Abu Dhabi education department's length,
  which is correct: this run's sibling withdrew that figure this morning for failing to reproduce, and the
  body carries the withdrawal by silence rather than by a number.*
- **The Arabic edition is longer than the English under both chains** — 7,119 against 4,979 with entities
  resolved, 26,590 against 22,072 without — *different numbers, same ordering*, which is why the body prints
  the ordering. Re-derived here with a chain written in this cell.

---

## THE FIVE TESTS

**Test 1 — Sourcing reality. PASS AFTER REPAIR.** Six of six `sources[]` urls resolve today to the documents
claimed. Items 1 and 5 are body defects beside a correct measurement, not a stale or fabricated citation;
the reasoning for not parking is written above rather than assumed.

**Test 2 — Specificity. PASS.** One country, two named institutions, one date, nine dereferenced addresses
plus three language paths, five sitemap paths, two machine files and one asset, with the population bounded
in the body per brief ruling 6. **And the named human is handled correctly by being absent**: the piece names
a post and an address and no person, which is the only honest form available when the register's two editions
never print the two renderings together — the 2027-01-01 Bahrain row's declined pair claim, met again one day
later and decided the same way without this desk prompting it.

**Test 3 — Why now. PASS.** Paragraph two dates the reading and paragraph three puts the front door against
the markup. The *why now* is not an event, and the piece does not pretend it is one: it is a register read on
a date, said as that.

**Test 4 — Dignity. PASS, and the brief's hardest ruling is honoured.** The piece says in terms that it does
not know why three home pages canonicalise to one, does not call the redirect a decision, **does not say the
centre's documents are gone** — the refusal is framed as what a third party reading served text can re-check,
which is ruling 3 in the body's own words — and names no version of any software, which is ruling 5. The
single hardest sentence in the draft is the one admitting that the obvious explanation *could not be tested
from this corpus*, stated rather than left as a silence, which is kill condition 4 answered in the direction
that costs the piece something.

**Test 5 — Long arc. PASS.** It is Edition 11's theme exactly — a register's own account of itself — and it
is the first piece of the edition whose finding is a **contradiction between two statements one register
makes about the same page**, one to a reader and one to a machine, rather than an absence. With item 1
repaired it is also the first to carry its own counter-example at an address the register declares rather
than one this publication constructed.

---

## WHAT CELL 4 AND CELL 6 INHERIT

**Cell 4 (Arabic composition) inherits a repaired body and three bindings.** (i) The Arabic address
`/ar/about-the-ministry/الوزيرة` is a **string the English register declares**, and the Arabic composition
may print it in the register's own script or percent-encoded but **may not make any claim about the noun's
grammatical form or about any person** — the guillemet convention applies, a guillemet meaning a register
wrote the span. (ii) The two refused-body strings are **two elements and carry no full stop**, and the
Arabic must not re-splice them. (iii) The `Location` header **mirrors the host asked**, so the Arabic must
name the host whose header it quotes. Vocabulary bill is **zero** — `Lebanon` and both themes already carry
Arabic terms.

**Cell 6 (Verifier) inherits a narrowed list, and three of its four first checks are now discharged.** The
canonicals have four readings across two runs and two desks; the `hreflang` counts, the five 404s, the two
machine files and the five comparison registers all have two. **What it should take instead is the thing
nobody has asked: whether `/en/about-the-ministry/` and the other bare section paths 404 the same way the
Arabic one does** — this cell found `/en/about-the-ministry/` answering **404**, at a length in the same band and not published here per #184, while
probing item 1, which suggests the bare-section 404 is a property of the register rather than of one
language, and the body asserts nothing about it. **And it should re-read `sources[]` entry 6, which no cell
but this one has seen.**

**The one thing to carry out of this cell:** four of the five items were defects in the **body** while the
**annotation was right about two of them in so many words**, and the fifth was a load-bearing claim with **no
annotation at all** — which is how the first one survived a cell-2 self-check. *The 2026-09-13 rule says a
load-bearing sentence is composed with its register open and not from the annotation; this piece shows the
other half of the same mechanism, which is that a sentence with no annotation behind it is not merely
unsourced — it is exempt from every check that compares the two.*
