# Verifier's verdict — `2026-12-17-adek-nursery-slug-school-page`

**Cell 6. 2026-12-18 (Asia/Dubai), by the DAILY run.** Edition 10, row 4. **The widest independence any row
of this edition has had, and it was available rather than arranged:** cells 1 and 2 were the 12-17 daily
run's, cells 3 and 4 the 12-17 second content run's, cell 5 the 12-18 content run's, and this run is none of
the three. (2026-09-06 satisfied with two desks to spare.)

**FAIL WITH ITEMS — FOUR ITEMS, ALL FOUR REPAIRED IN-RUN ACROSS BOTH EDITIONS; ONE QUESTION HANDED UP FROM
CELL 5 DECIDED, AND THE DECISION NEEDED A FIFTH READING NOBODY HAD TAKEN.**

Every register was fetched again at this desk, into a directory no earlier cell used, with a browser-shaped
user agent: **eight documents, eight 200s, and every one of the eight byte counts reproduces the drafting
cell's reading to the digit** — `sitemap.xml` 193,378 · `en_short` 128,845 · `en_long` 129,911 · `ar_short`
132,543 · `ar_long` 134,210 · `en_camps` 130,768 · `en_sitemap` 128,447 · `ar_sitemap` 130,914. *A byte count
is instrument-free, which is why this is a control and not a courtesy: eight of eight identical at a second
desk two days later says the documents did not move under the piece.*

---

## The spine, re-derived from this desk's own fetches with an HTML parser

| claim | this desk's reading | verdict |
|---|---|---|
| `en_short` `<title>` and `<h1>` | *Abu Dhabi Private Schools Demonstrate Steady Improvement…* | **confirmed** |
| `en_short` `og:title` **and** `twitter:title` | *Al Saff Al Emirati: A New Provision … Across Abu Dhabi’s Private Nurseries*, **identical to each other character for character** | **confirmed** |
| `ar_short` all four title channels | its own subject, one identity | **confirmed** |
| index: entries / distinct addresses / undated | **347 / 343 / 0** | **confirmed** |
| index `<lastmod>`: short slug EN / AR | **2025-12-04 / 2025-11-04**, thirty days | **confirmed** |
| index `<lastmod>`: long slug EN / AR | **2025-12-17 / 2025-12-17** | **confirmed** |
| bilingual paths / differing dates | **170 / 55** | **confirmed** |
| the two near-identical pairs, counted over the news slugs | **exactly two**, at 2 tokens removed and 7 | **confirmed** |
| twelve tokens against ten | 12 / 10 | **confirmed** |
| the shared paragraph | **identical, 279 characters**, one occurrence in `en_short` and one in `en_camps` | **confirmed** |
| datelines | `01 Oct 2025, 12:00 PM` · `01/10/2025 12:30:00 م` · `22 Oct 2025, 12:00 PM` · `22/10/2025 12:00:00 م` | **confirmed** |
| `«معايير»` in `ar_short` | **6**, with `«المدارس»` 14 as the control that had to succeed | **confirmed** |
| `«مخيم» «صيف» «عطلة»` in `ar_short` | **0 / 0 / 0** | **confirmed** |
| `Al-Saff` in both human-readable site maps | **0 served, 0 raw**, and **0 hrefs into `/News`** | **confirmed** |
| every quoted register span, whitespace-normalised | **9 of 9 literal** in the documents they are attributed to | **confirmed** |
| ruling 1's fence | **zero** band counts, zero advancing-school counts, no total, no rate, in both editions | **holds** |
| caps | EN title 66/100 dek 194/200 · AR title 56/100 dek 182/200 | **within** |
| `related:` | 4 rails, every one `approved: true` in **both** editions on disk | **resolves** |
| flag state (#18) | `approved: false` in both; **neither file is in `web/src/content/**`**, so nothing can leak | **correct for cell 6** |

**Two channels, not two people (#27).** The drafting desk read these documents on 17 December with its own
stripper; this desk re-fetched them on 18 December and read them with an HTML parser and a
whitespace-normalising matcher. Where the two instruments disagree the disagreement is itself reported below
rather than averaged.

---

## ITEM 1 — the register writes a curly apostrophe in the very title this piece quotes, and cell 5's repair of that exact class did not reach it

Cell 5 found seven register quotations written with a straight apostrophe where the register writes a curly
one, repaired them, and recorded *straight forms now 0 / 0*. That is true of the two strings it enumerated.
**It is not true of the third, which is the piece's central quotation.** The register serves
`Abu Dhabi’s` — U+2019, literal in the bytes — **three times in `en_short` and six times in `en_long`, and
the straight form zero times in either**; the drafts wrote `Abu Dhabi's Private` **four times in the English
and once in the Arabic**, and every one of the five sits inside a quotation of the register's own title:
two inside `sources[]` spans, two in the body, one in the Arabic annotation.

**Repaired in all five.** Straight `Abu Dhabi's Private` now **0 / 0** and curly **4 / 1**.

**Why the cell-5 sweep could not see it, and it is not carelessness.** That sweep started from the forms it
had already found wrong — `Irtiqa'a` and `Students'` — and verified them against the register. The
population it needed was the other one: **every apostrophe-bearing span the draft attributes to a register.**
And there is a second mechanism underneath, which is worth more than the repair: **the register reaches an
apostrophe by two routes.** `Irtiqa&rsquo;a` and `Students&rsquo;` are character entities and `Abu Dhabi’s`
is a literal U+2019, so **a grep over the raw markup finds the literal and misses the entities, and a grep
over unescaped text finds all three** — the two instruments return 4 / 2 / 3 and 0 / 0 / 3 on the same bytes.
*#57 on a glyph: count against the population the draft QUOTES, not against the instances already found —
and state which of the two channels the count was taken in.*

---

## ITEM 2 — the population is stated in addresses and the count is taken over articles, in a piece about the difference between an address and the document it serves

Both editions read: *over all 343 addresses the index declares, **224 of them are news articles**, and under
that one parent exactly **two** pairs stand in this relation.*

Counted at this desk from the index's own entries: **112 EN news paths and 112 AR news paths, 224 news
ADDRESSES, and the union of the two sets is 112** — so every news article is declared once in each language
and **there are 112 articles, not 224.** The two-pair count is correct **over the 112 slugs**; taken over the
224 addresses the same relation holds **eight** times, because each slug pair exists in both languages and
across them.

So the sentence states its population in one unit and its count in another, **in the one piece this
publication has written about an address not being the document it serves.** Repaired in both editions to
*224 news addresses — which is 112 articles, every one of them declared once in English and once in Arabic —
and among those 112 slugs exactly two pairs*. *No figure changed; the unit did.*

---

## ITEM 3 — `nothing below it` is false, and the load-bearing half of the same sentence is exactly right

Both editions read: *neither of those two pages carries a single link into `/News`: four references to
`/Media-Centre` each, **and nothing below it**.*

Enumerated here from the raw markup of both site maps, every occurrence printed in context: **four
references in each, and they are `/Media-Centre` twice, the locale-prefixed `/en/Media-Centre` (or
`/ar-AE/Media-Centre`) once, and `/Media-Centre/Public-Holidays` once.** The fourth is a path below
`/Media-Centre`, in both languages. The `/News` claim — which is the one the argument rests on — is
**confirmed: zero hrefs into `/News` in either document, out of 213 hrefs each.**

Repaired in the body of both editions and in both site-map annotations of both editions, six places, to say
four references of which exactly one goes below, named. *The measured claim beside it was right; what was
wrong was the absolute thrown in after the colon — which is where this operation keeps finding them.*

---

## ITEM 4 — an ordinal produced by a text-run splitter is a property of the splitter, and the finding is the equality

Both editions said the shared paragraph is **the sixth run of text in each document**, the first five being
furniture and the headline. Under this desk's stripper — which breaks a run at every tag — it is the
**eighty-seventh** in each. **Both readings agree on the only thing the piece needs:** the paragraph stands
at the *same* position in both documents, and it is each document's own first body paragraph.

Repaired in both bodies and in the `en_camps` annotation of both editions to carry the position as a
measurement with its instrument named — sixth by the drafting desk's reading, eighty-seventh by the
verifying desk's, **equal in both documents on either** — which is also what the brief demands of any figure
produced by a served-text instrument. *The absolute was never load-bearing and the equality always was; this
is the 2026-12-15 Chile class in the other direction, where the right repair is to state the method and keep
the figure.*

---

## THE QUESTION CELL 5 HANDED UP — `og:url` — DECIDED, AND A FIFTH READING SETTLED IT

Cell 5 parsed `og:url` on `en_short` and `ar_short`, found the **identical** string on both — spaces for
hyphens, no locale segment, an address the index does not declare — and asked cell 6 whether that belongs in
the body or in a stated scope.

**This cell read all four documents and the answer changes with the fourth.** `en_long` and `ar_long` also
carry one `og:url` **identical to each other**, in the same shape. So the shared, locale-free, space-written
`og:url` is a property of **all four of these documents' heads** — it is what this register's head template
does — **and it is not a property of the document that answers to the wrong name.** Cell 5's reading was
right and its two-document scope made the finding look like evidence about the defective pair.

**Decided: a stated scope, not a body claim, and the scope is written in.** The Arabic section of both
editions now carries one short paragraph: that the Arabic twin's head holds one channel that is not its own
and is not a title, that the longer pair does the same, that **this is a property of all four heads**, and
that the one-identity claim made there is about the four title channels and counts nothing else. *The
alternative — reporting it as a disagreement in the Arabic twin — would have been true of the bytes and
false about what the bytes mean.*

**`twitter:title` read a third time, as cell 5 permitted but did not require:** all four documents, parsed
here, agree with the cell-4 and cell-5 readings. No third reading was owed and none disagrees.

---

## Examined and PASSED, recorded so the next cell does not re-open it

- **The Arabic's italic rendering of the English first paragraph** (`تُفتتح مادّةُ التفتيش الإنجليزيّةُ بأنّ
  *…*`) is **indirect speech in its own grammar** — `بأنّ` governs it — so the italics mark a rendering and
  not a quotation. It is not the class cell 5 repaired in the two blockquotes, where the markup promised the
  register's own characters. **No change, and the reason is the grammar and not the typography.**
- **Cell 5's repair 2 is present and literal**: both English blockquotes carry `6-point scale` and
  `six core standards and 17 performance indicators` verbatim, with the Arabic rendering beneath each under
  `أي:`, and both verified against `en_short` at this desk.
- **The guardrail in the sentence (#19):** the register's own hedge — *with more set to join this initiative
  later this academic year* — is carried in both bodies at the figure, not dropped.
- **Rulings 2, 3, 6, 8 and 10:** no claim about why, none about misplacement, `og:title` named as a head
  element a reader does not see, no inference from the thirty-minute gap, and the index counted on the day
  **twice now**.

---

## WHAT THE REPAIRS COST, MEASURED AGAINST `HEAD` RATHER THAN ESTIMATED

**EN body 1,900 → 2,067 words (+167); AR body 1,538 → 1,651 (+113)**, one instrument both sides, the delta
being the claim. Every added word is evidence or a stated scope: the `og:url` paragraph, the unit repair,
the named `/Media-Centre/Public-Holidays`, and two instrument names. **The English is 517 words over the
house range and that is accepted rather than trimmed**, on the 2026-11-29 Brunei precedent — a correction is
not cut to fit an envelope — and because three of the four items are *narrowings*, which cost words by
construction.

## HANDED TO CELL 7

1. **The still and the og card.** Nothing of this row is in `web/src/content/**` yet, so cell 7 is the first
   cell whose output the build can see, and `heldAssets.mjs` must keep both assets out of `dist`.
2. **The `<desc>` and both `hero.alt` fields are the only served prose no editorial cell is pointed at** —
   six asset-prose defects in eleven days say so. **Every measurable claim in that prose is checked against
   the drawing's own coordinates in the cell that writes it**, which is where the Edition 09 cover paid it
   at drawing time for nothing.
3. **The #114 provenance bill is measured at cell 7 and PROVED on a flags-flipped scratch tree before the
   flag moves** — and this row's annotation has now been edited at cells 3, 5 **and 6**, so the 2026-12-16
   rule applies in its own words: a bill is paid against the annotation as it stood when it was measured.
4. **The flag may not move before 2026-12-28.**
