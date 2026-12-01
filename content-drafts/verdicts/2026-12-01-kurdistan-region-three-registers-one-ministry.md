# Editor's five-test verdict — `2026-12-01-kurdistan-region-three-registers-one-ministry` · cell 3 · 2026-12-01

**PASS, with ONE repair applied in-run and ONE claim demoted.** Draft:
`content-drafts/drafts/2026-12-01-kurdistan-region-three-registers-one-ministry.md`. Brief:
`content-drafts/briefs/2026-12-01-kurdistan-region-three-registers-one-ministry-brief.md`.

## Test 1 — Sourcing reality. PASS, with the repair and the demotion.

**Five registers, all five opened in the drafting run itself, all five direct from this runner with no
archive in the loop.** `gov.krd/moe/` 200 / 52,434 B, `gov.krd/moe-ar/` 200 / 42,427 B, `gov.krd/moe-en/`
200 / 43,825 B over four fetches, `gov.krd/moe-en/publications/` 200 / 36,444 B over three, and the search
endpoint 200 / 26,059 B over four queries. **Twenty-four quoted spans were re-tested against the
compose-time bytes and all twenty-four are present verbatim, each in the register the body attributes it
to** — 13 Kurdish, 11 Arabic (one of them also on the publications page), 4 English and the search
endpoint's own sentence. No placeholder, no institution that is not real, no URL that fails to resolve.

**No `sha256` is declared for any `gov.krd` URL and the reason is measured, not asserted.** Four fetches of
the English page returned four different byte hashes at an identical 43,825 bytes; a diff puts the entire
difference in Cloudflare's per-request `__CF$cv$params` and its email-protection cipher, which re-keys at
constant length. The extracted text is stable and is what the annotations declare. **This is the Brunei rule
of 2026-11-29 reaching a second cause, and the brief pre-paid it at cell 1** rather than leaving a gate to
find it.

**REPAIR 1, APPLIED — THE KURDISH IS A ONE-CHANNEL READING AND THE DRAFT NOW SAYS SO.** Finding 2 is that
the Arabic and the Kurdish mandate sentences agree with each other and the English does not agree with
either. **This publication edits in English and in Arabic. It does not edit in Kurdish.** So the
Arabic-against-English divergence is checkable at two desks and the Kurdish agreement is this desk's reading
of a verbatim quotation, which is a weaker thing and was being presented as the same thing. A paragraph has
been added saying exactly that, and **the load-bearing claim is restated as the Arabic-against-English
pair**, with the Kurdish corroborating. *The quotation is verbatim either way; what was missing was the
distinction between a span this publication can be held to and a reading it cannot have audited.* **#28b's
logic moved off a name and onto a sentence:** a rendering that clears no second route is flagged, not
shipped as confirmed.

**DEMOTED, NOT REPAIRED:** the body's gloss of the Kurdish mandate (*civilised*, *learning*) stays, because
it sits **outside** the quotation marks and is labelled as this publication's own in the hand-off. It is a
gloss, not a translation offered as the register's words, and the brief's ruling 3 requires exactly that
shape.

## Test 2 — Specificity. PASS.

**Place:** the Kurdistan Region, named in the Region's own Arabic spelling `كوردستان` and in the OECD's and
the register's English form, with Iraq as `country:`. **Time:** nine dated items, every date quoted as the
page prints it — `10 نیسان 2026`, `22 کانونی یەکەم 2025`, `08 ئەیلوول 2025`, `23 تشرين الأول 2022`,
`18 تشرين الأول 2022`, `11 نيسان 2022`, and `16 May 2022` three times — with the gloss beside each and never
instead of it. **A named human:** `Alan Hama-Saeed Salih` / `Alan Hama Saeed Salih`, Minister of Education,
in both of the spellings the one English page carries, neither normalised and no `[sic]`. **And a second
named human nobody commissioned:** `مامۆستا ئامەد`, a teacher, in the Kurdish item about the Kirkuk school
visit — the only person either non-English tree names, which is the finding's own shape arriving as a
detail.

**One arithmetic error was found and fixed at this cell and it is recorded in the hand-off rather than
quietly corrected.** The first draft said the oldest and newest of the nine items were *three years and
seven months* apart. They are **1,460 days apart — 11 April 2022 to 10 April 2026, a day short of four
years** — so the first figure was wrong by nearly five months. **It was wrong because it was estimated from
the years rather than subtracted.** *This publication's rule is that a figure is cited as read; a figure
this publication computes itself is cited as computed, and the computation has to actually be run.*

## Test 3 — The "why now" test. PASS.

The why-now is a pair of clocks and it is in the second paragraph: the OECD published PISA 2025 on
**8 September 2026** and named this system in five passages of its performance chapter, and the newest of
the nine items on this ministry's three landing pages is dated **10 April 2026**, five months earlier, with
two of the three trees stopped in 2022. **The reader knows in two sentences why they are being shown this
today.** It is also the second piece in two days to earn its why-now from dates read in the same run rather
than from a press release nobody opened (#101).

## Test 4 — The dignity check. PASS, and this is the test the piece was commissioned to be careful about.

**The brief made supplying a reason for the two stalled trees a parking condition and the draft does not
supply one.** It says, in the open: *why two of the three trees stopped publishing is not in anything this
desk read, and no sentence in this piece supplies a reason*, and then names a dozen ordinary reasons as
possible without choosing. **There is no sentence anywhere in the piece that attributes the asymmetry to
negligence, to capacity, to politics or to anyone's intent.**

**It takes no position on the political arrangement of the Region**, does not imply that this ministry
covers Iraq as a whole, and does not treat any language's mandate as the authentic one — the sentence *this
piece does not treat any one of them as the real version* is load-bearing and it is honoured throughout.
**The closing section is the test's hardest moment and it passes**: three readers are given three
ministries, stated as a fact about pages, with no adjective about the institution. A senior educator in
Erbil reading either edition would recognise every fact and find no judgment passed on anyone.

**And the piece refuses its most quotable sentence for the second time in one day.** *The ministry has said
nothing about PISA 2025* is unavailable on a search box that answers four different queries with one
identical 26,059-byte page, and the draft says so and names the four queries. **A piece about what a
register does and does not carry must be exact about the instrument** — ruling #163, which this edition has
now met seven times in a week.

## Test 5 — Fit with the publication's long arc. PASS, strongly.

**It is the Brunei finding one level up.** `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` found a
paragraph present in one language of a bilingual page and absent from the other; this is three publication
schedules and two statements of purpose inside one institution. **The unit moved from a sentence to a
register**, and the method — read every language tree of a register as its own document rather than as a
translation of the main one — is reusable on every ministry this publication will ever cover. That is a
compounding asset of the same kind as the table parser.

It is also **Madār's second Iraq piece and the first in 187 days**, after `2026-05-28-iraq-mosul-library`
(Edition 01) — a fact this operation asserted the opposite of in five artefacts until earlier in this same
run, and the correction is what made the Mosul rail available here.

## What the Editor is NOT passing, and what cell 6 must take

1. **The Kurdish channel.** Cell 6 re-fetches `gov.krd/moe/` and confirms the thirteen Kurdish spans
   verbatim **as strings**, which is a check this operation can perform. It does **not** attempt to confirm
   the gloss, and it must say in writing that it did not. **If a Kurdish-reading verifier is ever available,
   this piece is the first thing to hand them.**
2. **The mandate comparison, clause by clause.** Re-derive that *preparing a generation* and *at every stage
   of life* are absent from the English page and that *people of all backgrounds* and *social progress* are
   absent from the Arabic. **Parking condition 2 fires if a closer reading finds either pair on the other
   page.**
3. **The nine-item count and the 1,460 days**, both recomputed rather than re-read. The second one has
   already been wrong once in this piece's short life.
4. **The spelling counts** — `حكومة إقليم كوردستان` 4, `حكومة اقليم كوردستان` 2 including the title
   element, `حکومەتی هەرێمی کوردستان` 3, `حکومەتی هەرێمی كوردستان` 1 — are exact counts over served text and
   must reproduce exactly. They are the closing paragraph's whole content.
5. **No `sha256` anywhere.** If a later desk adds one for a `gov.krd` URL, it is a defect, not an
   improvement.

## Decision

**PASS to cell 4, the Arabic composition.** One repair applied, one arithmetic error fixed and recorded, one
claim demoted from *checked* to *read*. **The Arabic composer is told here in writing that this piece's
Arabic edition carries the same structural advantage the Iraq piece's did and one more besides**: the
mandate sentence it must quote is a first-party Arabic source, and the three *spellings* finding is about
Arabic orthography on an Arabic page, which only the Arabic edition can show the reader directly rather than
describe. **The body is 1,440 words against the brief's 1,100 to 1,400** — 40 over, and the 40 are the Test 1
repair, which is not trimmed.
