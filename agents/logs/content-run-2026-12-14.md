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
4. **Edition 09 row 3's CELL 6 is available to this run and to any run that is neither cell 2's nor cell
   3's**, and row 4's **CELL 5 is now owed to a fourth desk** and its cell 6 to a fifth.
