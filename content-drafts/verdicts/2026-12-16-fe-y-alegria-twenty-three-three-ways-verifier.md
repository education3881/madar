# Verifier verdict — `2026-12-14-fe-y-alegria-twenty-three-three-ways`

**Cell 6. Edition 09, row 6. 2026-12-16 (Asia/Dubai), by the DAILY RUN — the SIXTH desk on this row and
a run that is none of the five before it** (2026-09-06 satisfied with the widest independence any row of
this edition has carried into its Verifier: cell 1 the 12-14 afternoon content run, cell 2 and cell 3 the
12-15 content run at two desks, cell 4 the 12-16 morning content run, cell 5 the 12-16 afternoon content
run).

**VERDICT: PASS — RETURNED WITH NOTES. FOUR ITEMS, ALL REPAIRED IN-RUN, ACROSS BOTH EDITIONS.**
**ITEM 1 IS A FALSE SENTENCE IN BOTH BODIES AND IN BOTH ANNOTATIONS, CARRIED BY FOUR CELLS.**

---

## ITEM 1 — THE TWENTY-NINE CARDS **ARE** IN THE SERVED TEXT, AND FOUR CELLS SAID THEY ARE NOT

Both bodies read *the page's whole served text is 4,875 characters and the twenty-nine cards do not appear
in it at all*; both annotations' source 1 read *the page's whole served text is 4,875 characters, in which
the 29 cards do not appear at all*. The second half is **false**, and it is false of the first half's own
operand.

Measured here from a fresh fetch, by taking each panel container and stripping its tags:

| | markup | served text | what the text names |
|---|---|---|---|
| `#federados` | 27,411 chars | **479 chars** | all twenty-three card names, each followed by `CONOCE MÁS` |
| `#emergentes` | 7,257 chars | **124 chars** | all six |

The federated container's served text is, in full: `Fe y Alegría Internacional CONOCE MÁS Argentina
CONOCE MÁS Bolivia CONOCE MÁS …` through to `Venezuela CONOCE MÁS`. Every card name stands in the
4,875-character served text of the whole page, at character offsets 2,255 to 2,860.

**The method the piece rests on survives and the sentence defending it did not.** What a tag-stripped
reading cannot carry is the **boundary** — where one panel ends and the next begins — and two membership
facts: that `Fe y Alegría Internacional` is one of the *cards* rather than the page's own name (the string
occurs **three** times in the served text, **twice** as the site title), and that `Burundi y Ruanda` is
**one** card. What the text layer drops is each card's **path**, and a path is what this piece counted.

**The likeliest cause is #163's family again, and it is a substitution of one noun for another:** the
cards' `/pais/` **paths** are genuinely absent from the served text — `grep` for them returns nothing —
and the absence of the paths was written down as the absence of the cards. An instrument that was asked
about paths answered about paths, and four cells read its silence as silence about something else.

**AND THE REPAIR PAID A DIVIDEND THE PIECE KEEPS: the labels are not the paths either.** The panel prints
`R.D. del Congo` and `Guinea Conacky` where the sitemap writes `republica-democratica-del-congo` and
`guinea-conacky`, and row 1's organisational chart writes `República Democrática del Congo`. **Three
spellings of one member.** Both bodies now say so and both say in the same sentence that it is **not a
fourth member and that nothing in the table moves** — ruling #19 carried in the sentence that makes the
claim, because a piece whose subject is *three populations* cannot print a fourth rendering without
fencing it.

Repaired in all four artefacts: EN body, AR body, EN source 1, AR source 1.

---

## ITEM 2 — THE 4,875 HAD NO RULER, WHICH IS THIS ROW'S OWN CELL-5 FINDING ONE LAYER DOWN

**Duty 2 of this cell was: read no figure out of an annotation without asking in which UNIT it was
measured.** Executed, and it bit on the first figure it was pointed at.

The page's served text measures, on one unchanged document fetched at this desk:

- **4,875** characters with every run of whitespace collapsed to a single space;
- **54,309** characters with the register's own indentation left in place;
- **4,163** characters with all whitespace removed.

An order of magnitude between the first and the second. Neither body nor annotation named which. **The
4,875 is correct and it was unsafe**, in precisely the way the +204 and +314 were: cell 5's correction 1
found two readings of one page in two units subtracted from each other and published as growth, and this
is a third reading of the same page whose value depends on a convention nobody wrote down. Both bodies now
print the figure **with its ruler and with the other reading beside it**, and both annotations name the
convention.

*The row has now produced three figures whose value is a property of the ruler and not of the document —
bytes against characters, collapsed against uncollapsed, and (below) a word count. The lesson is no longer
a cell's finding; it is a property of this piece's subject.*

---

## ITEM 3 — A FIGURE IN THE BODY WITH NO ENTRY BEHIND IT

The body read *56,471 bytes on 15 December and 56,479 on 16 December* for `/pais/cuba`. **Source 6 stopped
at 56,471.** So the one figure in this piece that moved between readings was published with no annotation
entry carrying it — #114's subject in the direction no gate looks, because `qa_annotation_figures` asks
whether an annotation figure reaches a body and never whether a body figure reaches an annotation.

Re-read here: **http 200, 56,479 bytes, 56,384 characters, difference 95.** The claim is TRUE and was
unevidenced. Source 6 now carries the 12-16 reading in both editions, with its byte-minus-character
difference stated so the next cell cannot repeat item 2 on it.

---

## ITEM 4 — THE CELL-2 RAIL PRICING IS ONE SLOT STALE, AND NO FENCE IS BREACHED

Re-counted from disk at this cell, both editions, identical in each:

| target | cell-2 room | room today |
|---|---|---|
| `2026-07-07-nz-ncea-corequisite` | 4 | **3** |
| `2026-07-07-poland-ukrainian-students` | 3 | 3 |
| `2026-05-28-ghana-cbe-curriculum` | 2 | 2 |
| `2026-05-27-uae-madrasa-tiktok` | 2 | 2 |

One slot of the four was spent between 12-15 and now, by a flip this row had no sight of. All four
targets still hold room ≥ 2 and all four are `approved: true` in both editions, so **nothing is fenced and
nothing is stranded**; the correction is to the record, not to the piece. *A rail cap is a property of the
board on the day — re-counted at cell 8 as this row's own cell-2 line already requires, and this is the
second consecutive re-count to find it moved.*

---

## DUTY 1 — THE SET DIFFERENCE, DERIVED A THIRD TIME FROM ROW 1's OWN SERVED FILE

The cell's first named duty was to re-derive the set difference **from row 1's own served file** rather
than from this row's copy of its list, cells 3 and 5 having each done it once and *twice is not three*.

Executed by parsing the twenty-three territories out of
`web/src/content/articles/2026-12-12-fe-y-alegria-thirteen-years-ten-entries.md` itself, normalising both
sides to the register's own slug form, and differencing in both directions:

```
chart(23) − federated panel countries(22)  =  ['cuba']
federated panel countries(22) − chart(23)  =  []
panel's 23 cards minus the federation      ==  chart's 23 minus cuba     →  True
pais_fya sitemap(30) − all panel cards(29) =  ['cuba']
all panel cards(29) − pais_fya(30)         =  []
chart(23) − pais_fya(30)                   =  []
```

**Exactly one member in each direction, no exception either way, at a third desk from a third source.**
The table in the body stands as written.

---

## FIGURE TRACE — EVERY COUNT RE-DERIVED FROM FRESH BYTES

Six documents re-fetched at this desk on 2026-12-16. **Every byte length reproduced exactly**, which is now
the fourth consecutive day for five of the six:

`donde-estamos` **273,535 B / 273,331 ch** · `cifras` **101,215 / 100,901** · `wp-sitemap.xml` **913** ·
`pais_fya` **3,412** · `pais_federado` **424** · `/pais/cuba` **56,479 / 56,384**

| claim | re-derived here | verdict |
|---|---|---|
| federated panel: 23 cards, 46 anchor occurrences | 23 distinct `/pais/` paths over 46 occurrences | ✅ |
| emergent panel: 6 cards, 12 anchor occurrences | 6 over 12 | ✅ |
| first card is the federation | first path in document order is `fe-y-alegria-internacional` | ✅ |
| `burundi-y-ruanda` is one path | one path, in the emergent panel | ✅ |
| comment boundary == container boundary | 46/23 and 12/6 under both | ✅ |
| `pais_fya` holds 30 URLs | 30 `<loc>`, 30 distinct slugs, `cuba` among them | ✅ |
| `pais_federado` holds 2 | `/pais_federado/argentina`, `/pais_federado/bolivia` | ✅ |
| sitemap index names 8 members, 2 country post types | 8 members, `pais_fya` and `pais_federado` | ✅ |
| `23 países` stated four times on two pages | each of the four literals occurs exactly once in raw markup | ✅ |
| eleven numeral runs, nine of them in the footer | `23 23 35 21 19 110311 57 601 771 2362 2026` | ✅ |
| zero digits in the 1,500 chars after the emergent heading | zero | ✅ |
| `Cuba` zero in the served text of both pages | 0 and 0, case-insensitive | ✅ |
| `/cifras` carries zero `/pais/` anchors | 0 | ✅ |
| `PAÍSES FEDERADOS` occurs exactly once, inside a build comment | 1, in `<!-- LOOP PAÍSES FEDERADOS -->` | ✅ |
| offsets 37,773 / 37,840 and 65,273 / 65,382 are one position in two units | comment at char 37,763 / byte 37,830, string ten ASCII bytes later | ✅ |
| 204 and 314 are byte-minus-character, not growth | 273,535 − 273,331 = 204; 101,215 − 100,901 = 314 | ✅ |
| **the 29 cards do not appear in the served text** | **FALSE — see item 1** | ❌ repaired |
| **4,875 characters, ruler unnamed** | **three rulers, 4,163 / 4,875 / 54,309** | ⚠ repaired |

**DUTY 3 — would any count move if the host rebuilt the page?** Still unanswered in principle and now
carrying a **fourth** day of evidence rather than a third: five of the six documents are byte-identical
across 14, 15 and 16 December and the sixth moved by 8 bytes while every count on it held. *Evidence, not
a guarantee* — and the body says exactly that and no more.

---

## SCHEMA, FLAGS AND PARITY

```
EN  title 39/100 · dek 192/200          re-measured after every repair, code points
AR  title 41/100 · dek 195/200          re-measured after every repair, code points
approved: false in BOTH editions        ruling #18, checked
edition: 9 in both · country: Colombia · themes [statistics, access] in both
arabicVersion / englishVersion cross-references present and correct
sources[]: 7 entries in both, 7 URLs, every URL identical across the pair
YAML parses with yaml.safe_load in both editions, after every repair (item 194's class)
guillemets in AR sources[]: 0 · HTML tags in AR sources[]: 0  (row 1's Arabic gate, met at composition)
figure parity: EN-only {12}, the month segment of 2026-12-15 — AR writes 15 كانون الأوّل 2026. AR-only {}
```

**AR/EN body ratio 0.791** (1,195 to 1,511 whitespace-separated tokens including inline markup, the ruler
named because item 2 is about exactly this). Against the corpus measurement cell 4 took over all 85
approved pairs — range 0.592 to 0.977, median 0.809 — this sits where cell 5 left it.

**Tashkeel 53.1 per hundred words over the whole Arabic body**, below the corpus p75 of 54.3 that cell 5
measured. **The three paragraphs this cell composed in Arabic measure 48.9 on their own**, which is below
the composition's own 51.2 — recorded because cell 5 found its own repair paragraphs at **74.8** against the
composition's 51.2 and wrote that the desk judging another's density wrote the densest prose on the row.
*This cell measured its own before committing it, which is the only way that finding stops recurring.*

---

## THE #114 BILL FOR CELL 7, MEASURED HERE RATHER THAN LEFT TO THE GATE

Measured by importing `qa_annotation_figures` and running its own `quantities()` over the seven annotation
entries of each edition:

| | quantities | distinct tokens | owing provenance |
|---|---|---|---|
| EN | 76 | 45 | **15** |
| AR | 39 | 25 | **11** |

EN owing: `29 46 57 95 200 601 655 771 2362 1,500 21-19 110311 55,816 56,384 800.000`.
**Not one is a figure about education** — footer address, telephone, postcode, byte lengths, a window
length and a card count the body spells in words — which is what cell 1 predicted and what #114's measured
yield of about one row in nine would expect.

**TWO WARNINGS FOR CELL 7, AND THE FIRST IS THIS CELL'S OWN DOING.** The repairs above **added two tokens
to the EN bill** (`95` and `56,384`) and one to the AR. That is the 2026-12-15 Chile class — *a cell-8
repair to a served annotation is a new provenance bill* — arriving at **cell 6**, which is the cheap place
for it: the bill has not been paid yet, so the increase costs a measurement rather than a red gate. *The
rule was written for cell 8 because that is where it was first met; it is a rule about any cell that edits
`sources[]`.*

**And the AR figure is understated by a known amount.** Ruling #175 and standing-queue item 199 record that
licence (b) reads the prefixed `و` as an identifier boundary, so an Arabic quantity opening a clause is
dropped. The 25-against-45 split is not an asymmetry between the two annotations; part of it is the
instrument. **Cell 7 prices the Arabic bill with the narrow recogniser beside the gate's own, and reports
both** — pricing it off the gate alone will under-pay, and the gate will say `OK`.

---

## WHAT CELL 7 OWES

1. The hero still and the og card, to the standing bar — pure line, one orange accent.
2. **The still's `<desc>` and both `hero.alt` fields are served prose no editorial cell is pointed at**
   (the asset-prose class, found six times in eleven days). Any count in them is measured against the
   drawing's own coordinates before it is written, and **any count about the register is measured against
   the register** — standing-queue item 196 names exactly that half.
3. The #114 bill above, **paid and proved on a flags-flipped scratch tree**, with the Arabic priced twice.
4. `hero.src` written non-empty in **both** editions — standing-queue item 195 was raised on a row that
   reached cell 8 with `src: ""` in both.

## WHAT CELL 8 OWES, UNCHANGED AND RE-STATED

- **The flag may not move before 2026-12-21**, the edition's window.
- **It may not move before row 1 is served.** Source 7 cites row 1's own URL, which 404s today. If row 1
  is served first, its slug joins `related:` in both editions; if it is not, the rail is forbidden.
- **Re-count the rails from disk on the day.** They have moved once already between cell 2 and cell 6.

---

## THE ONE THING THIS CELL WOULD CARRY FORWARD

**A claim that an instrument found nothing names the thing the instrument was looking for.** The cards'
paths are absent from the served text; the cards are not. One noun was substituted for the other, and the
substituted sentence then survived an Editor's five tests, an Arabic composition that re-derived the whole
spine from fresh bytes, and an Arabic gate that re-counted the panels from a different boundary — because
all three were checking the **counts**, which were right, and none was checking the **negative claim**,
which was free. *A negative claim is the cheapest sentence in a piece to write and the only one no count
can audit.*
