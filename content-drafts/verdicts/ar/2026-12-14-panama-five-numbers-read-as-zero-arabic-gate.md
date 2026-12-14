# Arabic Editor's gate — `2026-12-14-panama-five-numbers-read-as-zero`

**Cell 5. 2026-12-14 (Asia/Dubai), the content run. APPROVED, with TWO corrections applied in-run and the
figure-parity limb REBUILT before it was believed.** All five tests cleared. Gate 4 cleared. Draft:
`content-drafts/drafts/2026-12-14-panama-five-numbers-read-as-zero-ar.md`.

---

## Test 1 — Source fidelity. **PASS**

Every Spanish span in the Arabic body is a **verbatim** quotation of bytes this desk holds, left in Latin
script with its diacritics, and each was counted against the register at cell 3's third reading. Nothing in
the Arabic is a back-translation of a Spanish original: the July sentence is quoted in Spanish and then
glossed, in that order, rather than paraphrased into Arabic and presented as the register's words.

**The one named human is rendered by route and not by ear.** `Ventura Vega Osorio` → **فينتورا فيغا
أوسوريو**, CONFIRMED-by-convention: three Spanish name-parts, all three routed by Spanish convention, with
the initial `V` to **ف** on the pattern this corpus already carries (فنزويلا, فالنسيا, لاس فيغاس). Not
PROVISIONAL, because every part clears a route. The Latin form is carried in parentheses on first mention.

**#28a holds.** `INEC` and `SEN` keep their Latin tags beside Arabic glosses — معهد الإحصاء والتعداد
(INEC), نظام الإحصاء الوطني (SEN) — and neither is transliterated into Arabic letters. Both are expanded by
the register's own sentence, quoted immediately above the gloss, which is #101 satisfied by the owner's
words in the owner's order.

## Test 2 — Register fit. **PASS**

The prose is the fusha of a careful education desk reporting a public register, not of a ministry
communiqué and not of a technology note. The subject is Latin American and the register is Spanish, and the
Arabic neither Arabises the institution's name into something the register does not carry nor leaves the
reader holding untranslated Spanish: every Spanish span that bears a claim is glossed on the spot.

## Test 3 — The "originally written" test. **PASS**

Three paragraphs were read aloud. **The section order is the strongest evidence here and it is the Arabic's
own**: the English opens on the markup and reaches the register's calendar fourth; the Arabic opens on the
calendar — one document dated 14 October 2026, a statistics office whose newest label is 2023, five figures
with no date at all — and reaches the markup in its second section. *An Arabic reader meeting
`data-to-value` in a first paragraph is being asked to care about an attribute before being told why the
register matters.* That is a composition decision, not a reordering of an English draft.

No English syntactic shadows found: no sentence-final prepositions in English order, no calqued nominal
chains. The markup block is a code span in both editions and is neither transliterated nor reflowed —
it is bytes somebody else serves, and an Arabic reader needs the same bytes.

## Test 4 — The Arabic dignity check. **PASS**

Neither the Gulf-paternal nor the Levantine-cultural register appears, and the geography is neither. The
Arabic names the ministry's statistics office, its telephone extension, its legal basis and its stated July
cadence, and declines — in its own closing section, in its own words — to say whether the five figures are
accurate, why they carry no year, or what the eight-against-sixteen gap means.

## Test 5 — The bilingual identity. **PASS, and this one is argued rather than asserted**

**1,066 words of Arabic prose against the English's 1,288 — an AR/EN ratio of 0.828**, inside the band this
corpus runs at. The Arabic is not a shorter English: it carries one thing the English does not, the
register's own Spanish post title beside the minister's name (see correction 1), and it orders its evidence
differently for a stated reason.

**Two digit conventions sit in one table on purpose, and that is an Arabic-side editorial decision the
English never had to make:** Arabic-Indic digits for every figure this publication states and for the year
labels it reports, Western digits for the Spanish document titles it quotes — `Indicadores Educativos
2017–2022` keeps the register's own numerals. *The left column is this publication speaking and the right
column is the register speaking, and the two scripts mark which is which without a word of explanation.*

---

## The two corrections applied in-run

**1. THE ARABIC BODY OMITTED THE SPANISH POST TITLE ITS OWN #86 DETERMINATION RESTS ON.** Found by a figure-
and-span parity sweep across the two bodies rather than by reading: `Educación` occurred **twice** in the
English body and **zero** times in the Arabic. The gender of the one named human is read off
`Ministro de Educación` — a gendered title the register prints — and the Arabic hand-off cited it while the
Arabic **body** did not carry it, so an Arabic-only reader could not see the evidence for a determination
made in their edition. Repaired: the body now reads **وزيرُ التربية، فينتورا فيغا أوسوريو**
(`Ministro de Educación` · Ventura Vega Osorio). *The #86 clause says the determination is read from a
register-printed gendered title; it does not say the title may live in a hand-off.*

**2. A GUILLEMET HEADING WAS REMOVED RATHER THAN DEFENDED — and this one was caught by the composer, in
its own file, and is recorded here because the argument is the lesson.** The first composition headed the
July section «تُنشَرُ في تمّوزَ من كلِّ عام» and its hand-off wrote a paragraph justifying the guillemets
on the ground that the heading is marked as a translation. **The justification was wrong.** That Arabic
sentence is this desk's rendering; no register wrote it; and a quotation mark around text no register wrote
is the defect class caught **four times in this desk's own Arabic in one week**, once in this edition's own
GCC row on precisely this shape — a quotation mark around this desk's Arabic rendering of an English table
label. The heading is now plain Arabic prose and the body carries **zero** guillemets, counted.

*A rule you can state and then argue yourself out of in the same file is a rule you have not applied, and
the tell is that the defence was longer than the heading.*

## The figure-parity limb, rebuilt before it was believed

**The first parity run reported SEVEN figures in the English and not in the Arabic and FOUR the other way,
and six of the eleven were instrument artefacts.** The sweep normalised Arabic-Indic digits and the Arabic
thousands separator but **not** the Arabic decimal separator `٫` (U+066B), so `١٠٫٤` — the transparency
index's item number — split into `10` and `4` and was reported as a figure the Arabic lacks and two it
invents. Three more were trailing commas and full stops caught inside the numeral pattern.

**Re-read with the artefacts named, the real residue is THREE and all three are correct Arabic practice:**
`14`, `29` and the second `14` are dates the Arabic writes in words — *الرابعَ عشرَ من تشرينَ الأوّل*,
*التاسعِ والعشرينَ من تشرينَ الثاني* — with the year in digits, which is this corpus's convention and
`qa_date_identity`'s expectation. **No figure that carries a claim is in one edition and not the other.**

*A parity limb that does not know its own script's separators reports a defect in every piece it reads. The
GCC row's gate rebuilt the same limb nine days ago for a different reason; this is the second rebuild and
the first caused by a code point rather than by a population.*

## What cell 6 inherits — and ONE EXPERIMENT IT MAY BE ABLE TO RUN THAT THIS CELL COULD NOT

The Editor left one question open at cell 3: all four HTML pages carry an accessibility statement reading
`diciembre 13, 2026`, and no reading taken by this run can separate a stored date from one the server
computed when it answered, because every reading fell inside a single Panamanian day.

**The settling experiment is one request after 05:00 UTC**, which is Panamanian midnight. **This run cannot
reach that hour** — its envelope ends at 02:52 UTC — so the question is passed forward intact rather than
guessed at. If the date moves, the register is printing a clock; if it holds, it is printing a date. The
piece currently reads it, declines to use it, and says why, which is correct in either outcome.

**The vocabulary cost is named and falls due at CELL 7, not at the flip:** `Panama: 'بنما'` must enter
`web/src/lib/i18n-geo.ts`, because `qa_geo_fields` reads SOURCE files and a held piece counts. The Jamaica
row of this edition paid exactly this two cells early and said so; the Iraq row discovered its twin at the
flip and red a gate.
