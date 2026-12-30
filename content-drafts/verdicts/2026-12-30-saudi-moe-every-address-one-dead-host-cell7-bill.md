# Cell 7 bill — `2026-12-30-saudi-moe-every-address-one-dead-host`

**2026-12-30 (Asia/Dubai), by the FIRST CONTENT RUN of the Dubai day. TAKEN OUT OF ORDER, BEFORE CELL 6.**

**The 2026-09-06 rule binds cell 6 alone**, so a cell 7 may be closed by a run that drafted the piece; the
2026-11-28 Mongolia row and the 2026-12-29 row both did exactly this. **The whole of this row's independence
is reserved for cell 6**, and both earlier verdicts say so and between them name **nine first checks** for it.
*What cell 7 buys by going first is that the row will owe nothing but cell 6 and its flag.*

## The still

`web/public/stills/2026-12-30-saudi-moe-every-address-one-dead-host.svg` — **3,762 bytes, 1200 × 600, and NO
`<text>` element anywhere.**

**Sixteen lines: eleven in ink and five in kiln-orange.** Ten horizontal rules at y = 140 to 464 on a pitch of
36, **every one of them identical** — 600 pixels from x = 300 to x = 900, so all ten begin on one vertical and
end on one vertical, none differing in length, in either end, or in weight. **Two uprights stand at the two
ends of the band and both cover exactly the same stretch, y = 120 to 484, 364 pixels**, standing 20 clear
above the first rule and 20 clear below the last. **The left one, in ink at x = 300, is one unbroken line of
all 364.** **The right one, at x = 900, is the only orange in the file and it is not one line but five** —
lengths of 44 at y = 120–164, 200–244, 280–324, 360–404 and 440–484, **with four gaps of 36**. So the two
uprights cover the same 364 pixels and **220 of the right one is drawn while 144 is not, 60.44 per cent
present.** **Each of the four gaps is 36 pixels, exactly the pitch of the ten rules**, so the absent parts of
the upright the rules all reach measure the same as the spacing of the rules themselves.

**The two uprights differ in TWO properties and not one** — ink at weight 2 against orange at 3.2, and
continuous against five lengths — and in nothing else: not in the position of either end, not in total
extent, not in the vertical they stand on relative to the rules. *That clause is in the `<desc>` because the
12-30 flip earlier today found a `<desc>` claiming one distinguishing property where the drawing had two, and
the repair was to name both. This drawing was described that way from the first write.*

**Fifty-nine prose clauses were asserted against coordinates re-parsed out of the written file, and the first
run returned 59 of 59** — including the per-gap equality with the pitch, the 60.44 per cent, the two-property
clause, the line counts, and that no line touches an edge of the frame. **This is the first still of this run
of editions whose prose passed on the first attempt**; the 12-29 drawing returned 33 of 34 and this morning's
flip found 32 of 33. *Ten asset-prose defects have been found in this run of editions and the cheapest place
to not have an eleventh is before the drawing is finished.*

## The og card

`web/public/og/2026-12-30-saudi-moe-every-address-one-dead-host.png` — **1,597 bytes, read back out of its own
IHDR header at 1200 × 600, colour type 3, bit depth 8, three-entry palette.**

**It was rendered FROM THE SVG'S OWN COORDINATES, parsed out of the file rather than restated**, so the card
and the still cannot disagree about the drawing: sixteen segments read, sixteen drawn. **And it was decoded
again after writing and its pixels counted by palette index: 900 orange pixels, which is exactly the five
lengths at 45 rows by 4 pixels of stroke width that the geometry predicts, and 12,686 ink against a predicted
12,750**, the 64-pixel shortfall being the eleven places where the left upright crosses a rule. *A card
asserted to carry the drawing, rather than assumed to.*

## The pair, placed held

Both files are in the collection with `approved: false`, each carrying a `hero:` block naming the still, and
**both assets remain in `web/public/` while ZERO files anywhere in `dist` carry this slug as a filename
stem** — the `madar:withhold-held-assets` integration doing its work and `qa_held_assets` asserting it
independently. **Zero occurrences of the slug in the sitemap.** `qa_pair_frontmatter` CLEAN with no asymmetry
declared.

**Both `hero.alt` fields were written from the drawing's own coordinates and asserted against them: 46 of 46
clauses on the first run.** The English alt is the still's own `aria-label`, **character for character**. The
Arabic alt is **composed and not translated** — and it carries **zero Western numerals and zero Arabic-Indic
numerals**, every count in it written in words, which matches the drawing's own claim to carry no numerals.
Neither is still a placeholder.

**The house numeral convention was MEASURED rather than taken from the brief.** The brief's ruling 13 said
*Arabic numerals in the Arabic body per house rule*; the served corpus says the opposite — the 12-27 Arabic
body carries **104 Western-digit runs and zero Arabic-Indic** — so the Arabic BODY uses Western digits and the
Arabic **alt** uses none at all. *A house rule quoted from memory in a brief is a claim like any other.*

**No controlled-vocabulary row is owed and that was checked here**, because the 12-02 Iraq flip red
`qa_ar_language` on exactly this at cell 8: `country: Saudi Arabia`, `region: MENA`, `level: Both` and both
themes — `government-led programs` and `access` — are all present in their maps in `web/src/lib/i18n-geo.ts`.

## The facet arithmetic, and the model was validated before it predicted anything

**The model was VALIDATED at 43 of 43 name for name against this build's own `dist/browse` directories
before being used**, and **its first run FAILED at 40 against 43** — missing `country/ghana`, `country/oman`
and `country/yemen`.

**The cause is a parser that knew one YAML form and not the other.** `countries:` appears both as a block list
and as an **inline array**, and the script handled only the block form, so every piece declaring
`countries: [a, b, c]` contributed nothing — which took Ghana, Oman and Yemen from 2 to 1 and dropped all
three below the `n >= 2` bar. **The same script already had the inline/block fix for `themes:`, folded in from
the 12-26 pre-flight, and had never had it for the field beside it.** *A correction applied to one field is
not applied to its neighbour, and the only thing that caught it is that a validated model is validated before
it is believed.*

Corrected and re-validated at **43 of 43, zero in either direction**. Tallied twice over the approved corpus,
with and without this piece:

- **No facet gained and none lost. Net facet change ZERO.** Saudi Arabia already stands at 2 approved pieces,
  so a third crosses no bar; `access` and `government-led programs` likewise.
- **Predicted sitemap: 290 → 292, exactly +2** — the piece's own two article pages and nothing else.
- **Predicted `dist/browse`: 43 → 43.**

## The three flip-sensitive bills, measured AND PAID AND PROVED at this cell

Measured on a flags-flipped tree, with the flags restored in the same call every time:

| gate | with the flags down | with them flipped, before payment | after payment |
|---|---|---|---|
| `qa_annotation_figures` | OK at 11,652 | **FAIL, 24 quantities** | **OK** |
| `qa_claim_registers --check` | CLEAN at 630 | **FAIL, 5 registers with no row** | **CLEAN at 639** |
| `qa_citation_identity --check` | CLEAN at 491 | **FAIL** | **CLEAN at 497** |

**The annotation bill was paid by hand: NINE rows for 24 reported quantities**, because the register is keyed
on slug and token and a slug is shared by both editions — one `60` row discharges ten occurrences across five
English and five Arabic annotation fields. **Written back at the file's own indentation and checked by the
diff before committing: 65 insertions and 1 deletion for nine rows**, which is the 12-29 lesson applied rather
than re-learned (that run's first write reported 14,000 insertions for 40 rows because it serialised at the
wrong indentation, and no gate would ever have said so).

**ZERO of the nine is a figure about education.** They are **two random seeds** (the two sampler integers,
recorded so both draws can be repeated), **four measurements of served bytes made at this desk**, **two
served-text character counts under two different chains** — including the 29,987 the cell-3 repair demoted —
and **one count of markup elements**, the 60 `hreflang` alternates. *Every education-bearing figure this piece
carries is a count over a register's own elements and is printed in its own body, which is why none of them is
in this bill.* #114's yield on this piece is **0 of 9**.

**Both citation bills were paid by their own `--emit` halves, run with the flags flipped** — the only way to
reach a held piece's registers, since both emits are scoped to the approved corpus exactly as the check halves
are. Both wrote their registers and both check halves then returned CLEAN. **The deltas are +9 claim registers
and +6 citation registers.**

## What cell 8 inherits

1. **Nothing is owed at the gate.** All three flip-sensitive bills are clear on a flags-flipped tree, and the
   predicted deltas are sitemap **+2** and browse **0**.
2. **The reciprocal rails are NOT pre-payable** and must be written in the flip commit or after it. Four rails,
   all at shipped slugs: `saudi-pisa-2025-two-clocks-disagree` (**room 0**),
   `alwaleed-mustaqbal-four-totals` (**room 1**), `brazil-alfabetiza-four-dead-links` (**room 0**) and
   `dubai-cares-framework-only-one-is-searchable` (**room 1**). **Two targets with room, against an inbound
   limb whose minimum is one** — but **a rail cap is a property of the board on the day**, so cell 8 must
   re-count from disk rather than quote this paragraph, and if both have been spent by then the split cap of
   eight is the remaining route.
3. **Cell 6 first, and it must be a different run.** This row stands at **6 of 8** and owes cell 6 and its
   flag. **Cells 1 through 5 and 7 are one desk** and the two verdicts name nine checks between them.
4. **Every figure in both editions is fenced to 2026-12-30 and this register is a platform.** Expect movement
   and report it as movement.
