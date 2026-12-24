# An asset's prose is checked against the asset's own coordinates, not written beside them

**Filed 2026-12-24 by the daily run, on drawing `web/public/covers/edition-10.svg`.**
**Section 2 — production / method notes. Asserts nothing and gates nothing (#93).**

## The class this answers

Between 2026-12-02 and 2026-12-10 this operation found **six defects in served asset prose in nine days**,
every one of them a sentence about a drawing rather than a defect in the drawing:

| date | asset | the sentence | the drawing |
|---|---|---|---|
| 12-02 | Georgia still, plus five already served | *Edition 06's ninth piece* | it was the eleventh |
| 12-04 | Malaysia | a missing `hero:` block | — |
| 12-05 | Lebanon still + both `hero.alt` | *the gap between the third and the fourth is the narrowest* | uprights at x = 160, 424, 776, 1040, so the gaps are 264, 352, 264 and the third EQUALS the first |
| 12-06 | Malaysia still + both `hero.alt` | the two orange rules described identically | the right ends on the hairline at x = 700, the left stands 14 px clear at x = 286 |
| 12-09 | China still + both `hero.alt` | all three orange rules' direction | inverted; `+dy` is DOWNWARD |
| 12-10 | Hunan still, and separately the Thailand still | *five unequal categories*, *scattered blocks* | the five measure THREE widths; the blocks number six |

The cause is structural and was named on 12-05: **an asset's description is the only served prose in this
pipeline that no editorial cell is pointed at.** Cells 3, 5 and 6 test a BODY against its registers. Nothing
tests a `<desc>` against the drawing, and the `hero.alt` fields in both editions are copies of it. In five of
the six the drawing was RIGHT and the sentence was wrong, so believing the sentence would have bent a true
chart to fit a false description of itself.

## The method, in four lines

Write the drawing first. Then, **before the `<desc>` is believed, read the quantities back out of the file**:

1. Parse the SVG as XML and collect its `line`, `circle`, `rect` and `path` elements — not as text.
2. Bound the FIGURE by coordinate range, so the frame, the corner crosses and the bottom bracket are out of
   the population. (The chrome of a Madār cover is identical in all ten and is never what a `<desc>` is about.)
3. Derive each quantity the prose asserts — count, length, spacing, equality, direction, which end carries a
   terminal mark — **from the coordinates, in the prose's own words**, and print it.
4. Only then write or keep the sentence. A quantity the script did not print is a quantity the sentence may
   not assert.

Worked on `edition-10.svg`, the script printed: stem count 1 of length 300; levels
`[370, 420, 470, 520, 570, 620, 670]` with spacing `[50 × 6]`; 14 arms, 7 left and 7 right; left lengths
`[120 × 7]`; right lengths `[120, 120, 60, 120, 120, 85, 120]`; right arms equal to their partner **5**;
right arms shorter **[60, 85]**; arm ends carrying a circle **13**, bare **[(460, 570)]**; circles in the
file **13**. Every one of the eight claims in that cover's `<desc>` is one of those lines.

## Two traps, both met in the writing of it

- **Direction is a unit.** The 12-09 defect came from a script that reported geometry correctly and from a
  reader who assumed a `+dy` rises. In SVG it falls. State the axis in the printed line, or state the
  relation (*below*, *outward*) rather than the sign.
- **Ordinal is not a property of the asset.** The 12-02 defect was a `desc` naming an edition ordinal, which
  is decided at cell 8 by whatever flips in between. **An asset may not carry a fact that is not determined
  until after the asset is finished.** Nothing in this method can catch that, because the file has no
  coordinates for it; the rule is to not write it.

## What this cannot see

It checks the prose against the FILE and never against the RENDER. A description can be arithmetically exact
about coordinates that paint nothing a reader notices — an element behind another, a stroke the same colour
as its ground, a `viewBox` that crops. `qa_artefact_render` renders the artefacts and reads no `<desc>`;
this reads the `<desc>` and renders nothing. Between them sits *is the thing the sentence describes visible*,
which still has no instrument and is still answered by looking at the output (2026-08-18, clause 4).
