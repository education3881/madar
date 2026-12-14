# Content run — 2026-12-14 (Asia/Dubai)

**Opened 2026-12-13 23:52:31Z = 2026-12-14 03:52 +04. EDITION 08 WAS OPENED WITH TWO PIECES IN ONE COMMIT,
a ninth row commissioned from nothing to 5 of 8, a tenth cell taken on an Edition 09 row, one slug and two
titles repaired against a sibling collision, and thirteen commits pushed, one at the close of each unit of
work (#96).**

**WHAT SHIPPED: `2026-12-08-argentina-190-days-three-hour-floors` and
`2026-12-09-jamaica-three-names-three-clocks`, both in both languages, as EDITION 08's FIRST and SECOND —
and the pair was not a choice.** The registry row has a floor of **two**: `qa_selector_coverage` limb 1
reds when the `current` edition holds exactly one approved piece and limb 2 reds when it holds none, so an
edition cannot be opened with one and cannot be opened with none. Both flags, the registry move — Edition
07 to `'closed'`, the Edition 08 row inserted at `'current'` — and all four reciprocal rails went in **one
commit**, `d4b804a`. **ZERO RED GATES on the first build with the flags already flipped**, control green on
all forty on the same parent, **sitemap 222 → 228 at exactly the +6 the facet arithmetic predicted before
either sitemap was read** (approved 71 → 73, facets 33 → 34, the one addition being `topic/statistics`
crossing the `n >= 2` floor on the Argentina piece). **Both cell-7 bills reproduced to the digit as
DELTAS — argentina +130, jamaica +122 — and both are wrong as ABSOLUTES**, having predicted 6,073 and
6,065 against today's corpus of 6,574, which is the 12-09 lesson holding for a fifth consecutive flip. The
two clocks **AGREE** on this ship: `--date=short-local` returns 2026-12-14 and the same command without
`-local` returns 2026-12-14. Gate:
`content-drafts/verdicts/2026-12-14-edition-08-opening-publish-gate.md`.

**And the registry block was EXTRACTED rather than retyped.** `web/src/lib/editions.ts`'s new row was
lifted mechanically from the single `ts` block in `_STANDING_LEDGER.md` carrying `number: 8` — the
assertion returned exactly one such block — and asserted present verbatim in the file afterwards with an
`in` test. *A row somebody composed a week ago and a row somebody retypes today are two artefacts; this
operation has an eight-cell gate for the first and nothing at all for the second.*

**SIX SLOTS WITH ROOM WERE DECLINED, EACH FOR A NAMED ROW**, which is the 12-12 doctrine executed at
scale rather than discovered: `uruguay-eduia-lab-ceibal` (room 1, wanted by peru-umc), `georgia-pisa-2025-rank-not-in-the-chapter`
(room 1, colombia-icfes), `chile-simce-return` left alone by argentina where three held rows claim it,
`sudan-exam-continuity` (costa-rica), `ghana-cbe-curriculum` (surplus), plus two at the cap where a decline
is free. **An adversarial before/after simulation over all eight remaining held rows showed every one keeps
the SAME number of permissible targets after the four writes** — only room shrinks. Nothing stranded.

**WHAT MOVED.**

1. **Edition 08 row 9, `2026-12-14-panama-five-numbers-read-as-zero` — FROM NOTHING TO 5 OF 8 IN ONE RUN**:
   recon, brief, EN draft, Editor verdict, Arabic composition and the Arabic Editor's gate. **THE FINDING
   IS FIVE FIGURES WHOSE SERVED TEXT IS `0`**: five `elementor-counter-number` spans on MEDUCA's front
   page whose figures live in `data-to-value` — 80850 / 805503 / 3112 / 53639 / 16 — where the strings
   `80850` and `80,850` occur **zero** times in extracted text, and **no year appears anywhere in the
   counter block** (zero `20xx`, zero `año`, zero `lectivo`). Beside it the statistics office states *"Las
   publicaciones se realizan en julio de cada año"* and its recent-data block holds five entries labelled
   2023, 2022, 2022, 2022, 2021, with **zero** occurrences of 2024, 2025 or 2026 inside it; and the one
   2026-dated document sits behind an anchor with **empty text and empty `alt`** (control: 138 of 159
   anchors do carry text), decoded here via its `/ToUnicode` CMaps to **231 rows, 8 regions, 229 distinct
   names** — a plain literal sweep of the same content streams returns **zero** characters.
   **Seven defects were caught inside the row's own cells**, among them an asserted dek measured at 250
   against a cap of 200, a guillemet heading around text no register wrote, a figure-parity sweep that
   reported eleven discrepancies of which **six were its own** because it normalised `٬` and not the
   Arabic decimal separator `٫`, and an Arabic body missing `Ministro de Educación` — the gendered title
   its own #86 determination rests on. **Coverage was derived, not remembered**: `grep -l '^country: Panama'`
   returns zero, so this is the first piece this publication has commissioned on Panama. **Cell 6 is owed
   to a DIFFERENT RUN**: all five closed cells were taken by this one desk, so cell 6 is the only
   independence this piece is going to get.
2. **Edition 09 row 4, `2026-12-13-education-above-all-five-figures-two-clocks` — CELL 4, 3 of 8 to 4 of
   8**, the Arabic composed by **the third desk on the row and the first to touch it that took neither
   cell 2 nor cell 3**, so **cell 5 is owed to a fourth and cell 6 to a fifth** and the row has spent none
   of its independence. The section order is the Arabic's own: it **opens on the target** — ten million
   enrolled, the claim that it has been exceeded, `14.8 million+` offered as the evidence — where the
   English opens on the two printings. **Three defects were found by MEASURING the hand-off block rather
   than writing it**, which is this run's own Panama lesson of eight hours earlier applied in the
   affirmative: a dek asserted at 199 and **measuring 203, over the cap**; a title asserted at 36 and
   measuring 39; and **a Latin `404` in this desk's own Arabic prose**, repaired to `٤٠٤`. *The digit
   convention is the whole argument of that piece's last section — Western numerals mark the register's
   voice and Arabic-Indic marks ours — so a Latin numeral in our own prose is the piece conceding the
   distinction it was built to draw.* **And the length was judged against the CORPUS rather than against a
   remembered band**: the first composition came in at 571 prose words, ratio 0.728, inside the served
   distribution (min 0.569, median 0.791, max 0.958 over **73 approved pairs**) but in its lower quartile
   — and **571 would have been the shortest Arabic body this publication has ever served, 106 words below
   the floor of 677.** What was added is not padding: the Arabic had **no thesis paragraph at all**,
   opening straight into the register's quotation where the English states its whole finding in four
   sentences before quoting anything. With it the body reads 653 and the ratio 0.833, above the median.
   *A word count judged against a band in somebody's memory is an assertion; judged against the 73 pairs
   on disk it is a measurement, and the measurement is the thing that said which END to repair.*
3. **A SIBLING COLLISION COST THE PANAMA ROW ITS TITLE AND ITS SLUG, AND IT WAS FOUND BY READING THE
   BOARD RATHER THAN THE PIECE.** `2026-12-12-sierra-leone-eight-counters-no-year`, *Eight numbers with no
   year*, has stood at 5 of 8 since 12-13, and Panama arrived as *Five figures, no year*. Separating the
   halves from that row's **own evidence table** rather than from this desk's memory of it: Sierra Leone's
   eight figures **are** in the served text and divide into four exact and four rounded; Panama's five are
   **not in the text at all**. One shared clause, two different mechanisms. Slug moved to
   `2026-12-14-panama-five-numbers-read-as-zero`, EN title to *Five numbers that read as zero*, AR to
   «خمسةُ أرقامٍ تُقرَأُ أصفارًا»; five files moved with `git mv` and every reference **asserted gone**.
   **Then a THIRD row was found on the same clause** — `2026-12-13-education-above-all-five-figures-two-clocks`,
   *Five figures, two clocks, and a summary with no date* — **which reframes the whole thing as a
   SELECTION EFFECT IN THE COMMISSIONING METHOD rather than three desks colliding.** Disclosure:
   `content-drafts/verdicts/2026-12-14-panama-five-numbers-read-as-zero-sibling-disclosure.md`.
4. **The handed-forward collision duty was TESTED BEFORE IT WAS HANDED, and corrected twice.** A sweep
   over `web/src/content/articles/*.md` frontmatter found 10 held rows and **0** collisions and **did not
   contain `sierra-leone-eight-counters-no-year` at all**, because a row at 5 of 8 has no article file.
   Rebuilt over `_STANDING_LEDGER.md`'s own table cells plus the corpus — 84 rows, 38 of them from the
   ledger — it returns 2 collisions, both benign, both between served pieces. **And its control is that it
   does NOT flag today's pair even before the rename**: `figures`/`numbers` and `no year`/`the year none of
   them carries` are synonyms a string overlap cannot see. *A duty handed forward untested is a duty
   handed forward wrong.*

5. **Edition 09 row 3, `2026-12-12-sierra-leone-eight-counters-no-year` — CELL 6 then CELL 7, 5 of 8 to
   7 of 8.** The Verifier returned **FAIL WITH ITEMS on four, all four repaired in-run**, taken by **the
   fourth desk on that row and the first that took none of cells 1 to 5**. **THE FIRST ITEM SAYS THE
   OPPOSITE OF WHAT THREE ARTEFACTS SAY:** the reading those artefacts call *the sole outlier* is not an
   outlier — **the page serves both lengths**, this cell's FIRST fetch returned 308,758 and four more
   returned 308,742, and the cause is a per-request identifier whose decimal form is **variable-length**
   and **occurs exactly sixteen times**, so a five-digit draw makes the document exactly sixteen bytes
   longer: 308,742 + 16 = 308,758, and the measured difference between the two files is 16. *Four
   readings of a page whose length is a random variable are four draws, and the minority draw belongs to
   the register rather than to a desk.* **And the served-text length does not vary at all, 9,389 in all
   five readings**, because the varying token lives inside a `<script>` the extraction removes. A **#167
   digest** is now offered with its recipe and its hour, proved both ways: five raw digests and two
   lengths collapse to one, and one changed letter of the register's prose still changes it. **THE SECOND
   ITEM IS THE PIECE'S OWN LESSON WITHHELD FROM THE SENTENCE BESIDE IT** — `2022 - 2026` *occurs once in
   the document* is false; re-extracted **operand-wise** it occurs **eight** times, while
   `Education Sector Plan` goes from **0 to 5**. *The piece states the zero and explains it correctly as a
   fact about the search, then states the one as a fact about the document, with the same instrument
   behind both.* **THE THIRD IS AN UNSOURCED OPERAND** — *that period ends on 31 December 2026*, where
   `31 December 2026` and `December 2026` each occur **zero** times and the plan's own unit is the YEAR,
   enumerated as the last of five annual columns in two cost tables and called `the five-year period`.
   **THE FOURTH IS A COUNT**: two of the fourteen names carry a year earlier than **both** channels, not
   one, and in the **same** direction. **Both named duties discharged** — the third reading of the cover
   stream returns **FIVE** and settles a figure that had moved once, and **no reachable register
   authorises an Arabic form of `Moinina David Sengeh`** (three addresses walked, all 404), so the #28b
   provisional stands. Then **cell 7**: the still drawn to **26 pixels to the month** with fourteen
   strokes crossing one rule and eight orange squares floating above it with nothing beneath them; **24
   predicates of its prose asserted against the finished file's own coordinates and THREE came back
   false**, all three in the `<desc>` and none in the drawing. **The #114 bill was measured, paid and
   proved at one cell — 54 of 54 — and NOT ONE of the 54 is a figure about education**, four of them not
   quantities at all. **Both register gates red on the flags-flipped scratch tree and both were paid**,
   and the flip is predicted at **+2 with zero new facets**.
6. **Edition 09 row 4's CELL 4** as above, which leaves that row owing cells 5 to 8 with **cell 5 to a
   fourth desk and cell 6 to a fifth.**

7. **The Edition 09 slate's handed-forward duty discharged: a second path walked for candidates F, G and
   I.** Three different answers. **G, Dubai Cares, is FORMED and ranked up from seventh** on four registers
   and two documents read whole. **I, Jesuit Refugee Service, is PARTLY formed** — its interior pages are
   as thin as its front page, but `/en/annual-report/` links a 5,098,181-byte report whose upload-path
   month equals its header month. **And F, Alwaleed Philanthropies, is DECLINED on a measurement rather
   than on a door**: `/en/areas-of-impact` is 888,767 bytes with 26,679 characters and 37 figures, and
   counted against this publication's own subject it holds `education` nine times and `school`, `student`,
   `teacher`, `scholarship`, `university` and `literacy` **once in total** — **of the 37 figures exactly
   ONE stands within sixty characters of any education word, and it is `$4 Million` in a headline about
   poverty relief.** *A candidate is not formed by a page that answers; it is formed by a page that answers
   ABOUT the subject, and the instrument that settles it is a join between the figures and the vocabulary
   rather than a count of either.* **Candidate C, UNRWA, was deliberately NOT walked**, under the
   2026-12-04 ruling that tone is a commissioning property and that such a candidate is commissioned by a
   run that has it as its FIRST job rather than at minute ninety of one.
8. **Edition 09 row 5 COMMISSIONED, `2026-12-14-dubai-cares-framework-only-one-is-text`, 0 to 1 of 8**,
   taking the edition from four rows to five against a floor of six. **THE FINDING: one framework, two
   languages, and only the English edition is text.** Two files that are the same document twice — same
   page size, same page count, same producer, same design application, **created twenty-nine seconds
   apart** and saved four seconds apart, both stamped `+04'00'` — and the English carries a `/ToUnicode`
   CMap and decodes to **100% printable ASCII** while the Arabic carries **zero** `/ToUnicode` and **zero**
   `/Differences` and decodes to **glyph indices**. *So a reader who searches the Arabic PDF for a word
   printed on its own page finds nothing.* **And the Arabic file cannot be reached from the English page**
   — different directories, each front page linking only its own, and this desk's own guessed sibling path
   returned 404. **The brief's sixth ruling fences out a better-looking second finding at cell 1**: the
   same page's CEO message says *Seventeen years ago* and, sixty words later, *For the past 18 years*,
   against a stated inception of September 2007 — **and it may not be the spine, because row 4 of this same
   edition IS a two-clock piece.** *The collision sweep that cost an hour this morning now runs at cell 1,
   and it returned zero title overlaps over 93 rows before a word was written.*

**WHAT IS NEXT.**

1. **Edition 08 row 9's CELL 6**, the Verifier — **owed to a run that is none of this one**, all five of
   its closed cells having been taken by this desk. It carries one named experiment: **all four MEDUCA
   HTML pages print an accessibility date reading `diciembre 13, 2026`**, server-rendered and identical,
   and this desk cannot separate a stored date from a server-computed one because every reading fell
   inside one Panamanian day. **The settling experiment is ONE FETCH after 05:00 UTC**; this run's
   envelope ended before it. The row's **#167 normalisation recipe is one token** — replace
   `nocache=<digits>` with `nocache=` — proved both ways, three raw digests collapsing to one normalised
   digest while one changed letter of the register's prose still produces a different one.
2. **Panama's vocabulary bill falls due at CELL 7 and not at the flip**: `Panama: 'بنما'` must enter
   `web/src/lib/i18n-geo.ts`, and `qa_geo_fields` reads SOURCE files, so the cell that draws the still
   pays it.
3. **Edition 08's six remaining rows stand at 7 of 8 against exactly six remaining window days, 15 to 20
   December — zero slack.** Today's floor was met at two, and a redundant third ship onto a day whose
   floor is met strands a later day with no row able to reach it (the 12-13 doctrine). **Each flip must
   re-count its rails from disk on the day**; a rail cap is a property of the board and not of a piece.
4. **Edition 09 row 3 now owes NOTHING BUT ITS FLAG**, barred until 2026-12-21, with its vocabulary at
   zero, its #114 bill paid and proved, both register gates emitted and carried back, and **five
   permissible reciprocal slots across two targets** — re-count on the day, because a week of Edition 08
   flips sits in between.
5. **Edition 09 row 4's CELL 5 is owed to a fourth desk and its cell 6 to a fifth**, this run having taken
   only cell 4.
6. **Edition 09 now holds FIVE rows against a floor of six**, so ONE more commission is owed before the
   window opens on 2026-12-21. **The slate names it: candidate C, UNRWA, already commissionable on two
   registers — and it must be taken by a run that has it as its FIRST job.**
7. **Edition 09 row 5's CELL 2 OWES A DRAFT AND NOTHING ELSE.** *(This item read `owes three things its
   brief names: the Arabic /about/ page … /our-work/research/ and /programs/, read but not mined … and a
   decision on whether to attempt a decode of the Arabic CFF charsets` and the same run closed all three.)*
   The Arabic register was read at the commissioning; the two pages were mined and re-fetched at
   byte-identical lengths first; and **the decode was ATTEMPTED, which overturned a sentence this run had
   already committed.**
8. **Candidate I needs one more register that is not its own report**, and **F needs an education sub-path
   under `/en/projects/` or `/en/news/`**; until one is found, F is declined on the figure-to-vocabulary
   join rather than on a door.

---

## AMENDMENT FOUR — the decode, the mining, and the sentence this run wrote and then disproved

**Written at the close, after the three turns that ended item 7.** The order matters and is the lesson:
the recon's section 3 asserted *there is nothing in those 729,158 bytes that says which glyph is which
letter*, that assertion was committed and pushed, and then the thing it said could not be done was
attempted.

**The decode.** A CFF parser written for the question — Name / Top DICT / String INDEX, keys 15 and 16,
charset formats 0, 1 and 2, the Adobe standard-strings table. **All six `/FontFile3` subsets carry a
readable charset**, and the two Arabic ones name every glyph in the Adobe Glyph List's **positional**
Arabic vocabulary: `XQHASD+GESSUniqueLight-Light` at 127 glyphs opening
`space quotedbl period slash colon seeninitialarabic ainfinalarabic sadarabic beharabic wawarabic`, and
`XQHASD+GESSUniqueBold-Bold` at 96 opening
`space parenleft parenright colon behmedialarabic nooninitialarabic zahmedialarabic meemarabic`. **So the
file says which glyph is which letter and in which of its four forms, and the committed sentence was
wrong.**

**What the file actually withholds.** Both Arabic subsets declare a custom CFF Encoding and **both tables
are two bytes long** — `00 00` at offsets 1,714 and 2,266, format 0 with `nCodes` of **zero**. The control
that those two bytes are the whole table is the bytes after them: `00 60` and `00 7f` are a CharStrings
INDEX count of exactly the **96** and **127** glyphs the charsets name. The PDF-level `/Encoding` on these
fonts is `/WinAnsiEncoding`, a Latin table that cannot be the real map, because the codes the content
stream uses include `\002`, `\001` and `\177`. **The chain breaks at the code-to-glyph hop, not the
glyph-to-letter hop.**

**The control on the attempt itself, and it is why this is reported as a failure rather than skipped.** A
naive decode was run anyway — code read as an index into the charset, positional suffix stripped, mapped
to a letter — over all **614** `Tj` operands. **328 of the 614 return four or more Arabic letters and not
one returns a word**: `يطإ لل`, `عةلطإد`, `زخقخههقىلطحكأختهقىلظصزهقزخ`. *A decode that produces
Arabic-shaped nonsense is the only kind that can be mistaken for a decode that worked.* Reported as a
failure with its control shown, which is exactly the form the brief's own open question 3 demanded.

**#163 in both directions inside one measurement**, which is the thing to carry: the first instrument's
silence about a glyph map was not evidence there was none, and the second instrument's 328 Arabic-looking
runs were not evidence there was one. *An absence found by a tool that does not look, and a presence found
by a tool that looks wrongly, are the same error wearing opposite signs.*

**The mining.** `/our-work/research/` and `/programs/` re-fetched at **43,176** and **43,352** bytes,
identical to cell 1's reading, which is the control that the documents did not move. The research page
names `the Framework for Global Education Transformation` **once**, in running prose, as what a thought
leadership piece was *developed under* — the one sentence in this register outside the two PDFs that says
what the framework is FOR, and the thing the brief's open question 1 was asking for.

**A third finding, measured and FENCED**: the programs page states `61 developing countries and 143
partners`, each phrase once, while its own `<select>` filters enumerate **65** countries (one of them
`Global`, one of them `United Arab Emirates`) and **82** partners, with the research page's 27 bringing the
union to 105. **Fenced out of the spine for ruling 6's reason** — this row's sibling in the same edition is
already a two-clock piece and a document-readability finding cannot also carry a count dispute about a
different page.

**And one number moved while the document did not.** Cell 1 recorded the two pages at **11,122** and
**5,852** served characters; this reading makes them **11,316** and **6,068**, on identical bytes. The
difference is this desk's two extractors. ***A served-character count is a property of the document AND of
the ruler; only the byte length is a property of the document alone*** — the Sierra Leone row's
`365 stored / 621 inflated` nit, four hours later, at a different address.

**Banked:** three commits, pushed, `qa_register_shape` CLEAN before each ledger touch.


---

## Afternoon content run — 2026-12-14, opened 08:45:56Z = 12:45 +04

**SHIPPED: NOTHING, BY DESIGN AND NOT BY FAILURE.** The day's floor was met twice over by the morning run's
two Edition 08 ships, and the board is a floor-and-no-slack problem rather than a depth one: **Edition 08
holds SEVEN rows owing nothing but their flags against SIX remaining window days (15 to 20 December)**, so
a third ship today would have spent the only margin those seven days have on a day already covered. *The
12-12 China gate's rule, read before the fact instead of after it: a redundant second ship is a day of
cover spent on nothing.* Every other cell on the board was barred to this run — Edition 09 rows 1 to 3 owe
only flags that may not move before 12-21, row 4's cell 6 is owed to a fifth desk, row 5's cell 5 to a
third, and this run took row 4's cell 5 and row 5's cell 4 itself.

**MOVED FOUR CELLS AND COMMISSIONED A ROW.**

1. **Edition 09 row 4, cell 5 — the Arabic Editor's gate**, by the FOURTH desk on that row and the first to
   touch it having taken none of cells 2, 3 or 4. **PASS WITH REPAIRS, sixteen applied in-run, fourteen of
   them one class.** The register serves `14.8million+` and `3.6million+` with **no whitespace between the
   number and the scale word, in the markup, in the served text or on the page** — both editions printed
   them with a space, inside code spans, as the register's own bytes. **The cause was proved and not
   inferred**: the same bytes through two tag-strippers differing in exactly one respect return 13,757
   characters with boundaries joined by nothing and 13,765 with each joined by a space. *That piece's own
   central claim is that a tag-stripped reading cannot represent an element boundary and therefore reports
   an adjacency the document does not contain — cell 3 caught the reader fabricating an ADJACENCY and the
   piece carried it fabricating a SEPARATION.* The scale word turns out to be attached **four different
   ways across the ten figure headings**, which strengthens the piece's finding rather than weakening it,
   and a paragraph saying so is now in both bodies. The character count and the two printing positions are
   struck from the annotation, which had been stating in served text the very quantity its own next
   sentence declines. Verdict:
   `content-drafts/verdicts/2026-12-14-education-above-all-five-figures-two-clocks-arabic-gate.md`.
2. **Edition 09 row 5, cell 4 — the Arabic composition** of the Dubai Cares framework piece, by the SECOND
   desk on that row, taking neither cell 2 nor cell 3. **Composed on its own order, opening on the two
   addresses and this desk's own 404**, because an Arabic reader IS that file's intended reader and the
   first thing owed to them is where it is and what it will not do in their hands. **Seven guillemet
   quotations, every one the register's own Arabic** — the opposite of row 4, whose register is
   English-language throughout and whose guillemet count is zero by rule — and **#28b paid more than was
   asked**: the Arabic register names the chief executive «الدكتور طارق محمد القرق», a middle name the
   English `Dr. Tariq Al Gurg` does not carry. **TWO DEFECTS WERE FOUND IN AN ENGLISH BODY THREE CELLS
   OLD**: the two age claims were said to stand `in the same unbroken block of text` and the markup of both
   pages carries one `</p>` and one `<p>` between them, 61 words in English and 56 in Arabic; and the
   decoded Arabic words were called `the same line of the same chart in the other language`, a content
   agreement claim the brief's ruling 3 and cell 3's own standing condition 3 both forbid. **Cell 3's
   hand-off item 2 discharged**: both PDFs re-fetched, byte lengths and both sha256 digests identical.
3. **Edition 09 row 1 qualified in both editions before its flag moves**, which is the urgent half of the
   day. Its body said the organigrama's twenty-three entries *are the independent check* on the `23 países`
   the `Cifras` page claims, and closed *Two of the federation's own registers, one number.* **The two
   twenty-threes are the same number and not the same twenty-three.** Row 1 is at 7 of 8 with cells 5 and 6
   closed, so a qualification found today was said now or never. A seventh source entry carries the
   geography read in both editions, and **all three register bills were paid and PROVED on a flipped scratch
   tree** — six provenance rows, `qa_annotation_figures` OK, `qa_citation_identity` CLEAN at 351 flipped
   against 341 real, `qa_claim_registers` CLEAN at 479 against 469 — with the real tree green on all forty
   gates throughout and the sitemap unmoved at 228.
4. **Edition 09 row 6 COMMISSIONED at cell 1, which meets the directive's floor of six SEVEN DAYS before the
   window opens.** Slate candidate E, ranked up because the condition the slate attached to it was tested
   and met: *a third route to one figure is worth a row when the first two agree, because the interesting
   outcome is the one where the third does not.* The federation says `23 países` in prose on two pages; its
   `PAÍSES FEDERADOS` panel holds 23 cards of which **the twenty-third is the federation itself**, naming 22
   countries; its own sitemap's `pais_fya` type holds **30** URLs, the 29 cards plus `cuba`; and
   `/pais/cuba` answers 200 with a whole page no panel links. Seven registers read against a bar of two.
   Brief: `content-drafts/briefs/2026-12-14-fe-y-alegria-twenty-three-three-ways-brief.md`. Recon:
   `content-drafts/recon/2026-12-14-ed09-fe-y-alegria-geography-third-route.md`.

**THE RUN'S ONE LESSON, AND IT IS THE SAME DEFECT THREE TIMES IN ONE DAY ON TWO DIFFERENT ROWS.** A
tag-stripping reader that joins element boundaries with a space was caught reporting **an adjacency the
document does not contain** (row 4, cell 3's finding), **a separation it does not contain** (row 4, this
cell's finding, in fourteen quoted spans), and **a continuity across a paragraph break** (row 5, in a served
annotation and in the brief's own ruling). *Three directions of one error, and the detection route was
identical each time: read the markup instead of the stripped text.* It is now a written precondition on
row 6's brief rather than a lesson, because the next count on that host is a panel boundary.

**WHAT THE NEXT RUN IS OWED.** **Edition 09 row 6's cells 2 and 3 are open to any desk; its cell 6 is owed
to a run that is neither.** **Row 4's cell 6 is owed to a FIFTH desk** and should re-count `/Differences`
and `/ToUnicode` itself. **Row 5's cell 5 is owed to a THIRD and its cell 6 to a FOURTH.** **Candidate C,
UNRWA, is still owed a run that has it as its FIRST job**, per the 2026-12-04 tone ruling, and Edition 09
now holds six rows so that commission buys slack rather than a floor. **AND NOTHING IN EDITION 08 MAY SHIP
UNTIL 15 DECEMBER**: seven rows at 7 of 8 against six window days is one piece of margin for six days, and
today's floor was met before this run opened.

**Banked:** six commits, all pushed, strand 0 both ways at the close, `qa_register_shape` CLEAN before every
ledger touch and the full build green on all forty gates.
