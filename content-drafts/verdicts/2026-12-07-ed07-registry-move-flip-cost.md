# The Edition 07 registry move, priced on a scratch tree — 2026-12-07 morning content run

**The registry move reds the build on its own, and the gate it reds is NOT the one anybody was watching.**

Edition 07's registry row has sat composed in `content-drafts/_STANDING_LEDGER.md` since the lead-in, with
the note that it is *composed and build-tested in that section so the flip commit composes nothing*. This
run read that sentence rather than quoting it — the 2026-12-02 Brunei lesson — and **built it**. It is
composed correctly and it is not green.

---

## THE FOUR TREES, EACH BUILT, EACH REVERTED

Control first and control last, with the working tree clean either side.

| tree | `npm run build` | red gates |
|---|---|---|
| **control** — Ed06 `current`, Hong Kong held | **exit 0**, 202 sitemap URLs | none, 40 of 40 green |
| **Hong Kong flipped**, registry untouched | **exit 1**, 204 sitemap URLs | **1** — `qa_body_links` inbound: *no piece points at it*, `[en]` and `[ar]` |
| **registry moved**, Hong Kong held | **exit 1** | **1** — `qa_font_payload` **limb 2** |
| **registry moved + Hong Kong flipped** | **exit 1** | **2** — both of the above |

**So the two costs are independent, and only one of them was known.** The `qa_body_links` row is the
un-pre-payable bill every first-of-an-edition flip owes and is paid by writing the reciprocal rail in the
flip commit. The `qa_font_payload` row is new, is caused by the registry move **alone**, and nothing in
this operation's artefacts had named it.

---

## WHAT LIMB 2 SAYS, AND WHAT IT MEASURES

```
FAIL (limb 2) — 1 fetched font file(s) nothing on the page justifies:
    AR home   33,820  cairo-normal-400-700var-latin.woff2   fetched, and no painted run on this page can justify it
```

**The cause is the Arabic home page's contents, not the registry row's fields.** Its ten fields were read
against the cover for the two that are gated (`accent` `#6B5B3E` appears 18 times in `edition-07.svg`;
`ground` `#F0EBE1` is its ground rect) and `qa_composition` limb 2 is green on them.

What changes is the page. With Ed07 `current`, **all seventeen Edition 06 cards leave the Arabic home
page**, and the page renders its empty-edition state — «لم يَصدُر من هذا الإصدار مقالٌ بعد.» — or, with
Hong Kong flipped, exactly one card. Diffed line by line between the two builds' served text.

**And the measurement that matters is in the CONTROL, where this gate prints and does not assert:**

```
  MEASURED, NOT ASSERTED — 3 fetch(es) justified by punctuation, digits or symbols alone,
  with not one LETTER painted.
      AR home   33,820  cairo-normal-400-700var-latin.woff2   4 non-letter char(s)
```

**The Arabic home page has been fetching 33,820 bytes of Latin Cairo to paint FOUR punctuation marks and
not one letter — today, and on every build before the registry row was ever composed.** The registry move
does not create the waste. It takes those four characters to **zero**, which moves the row out of the
paragraph the gate prints and into the limb the gate asserts.

*That is the 2026-10-17 defect's exact shape, and the reason it has been invisible is written into the
gate's own output: a floor above today's reality would red every build, so a fetch justified by punctuation
alone is measured and not asserted (#93). A measured inefficiency becomes a red gate the day its last
justifying character leaves the page — and nothing warns beforehand, because the printed row reads the same
at 4 as at 400.*

**Hong Kong's own card does not rescue it.** Its Arabic dek carries `51` and `14` in Western digits, both
inside the Latin subset's `unicode-range`, and the combined build still reds — so the digits are painted in
a run whose declared stack does not name Cairo, and `getComputedStyle` returning the DECLARED stack is a
limit the tool's own header states.

---

## WHAT THIS MEANS FOR 2026-12-08, STATED AS A CHOICE AND NOT AS A RECOMMENDATION

Hong Kong is due tomorrow as Edition 07's first piece, and the ledger's rule is that the registry row goes
to `status: 'current'` in the flip commit of whichever piece ships first.

- **Flipping Hong Kong WITHOUT the registry move is green but for the rail bill**, which that commit pays
  anyway. The cost is that Edition 06 stays `current` while an Edition 07 piece is served.
- **Flipping both reds a gate that gates the deploy**, so the day is stranded unless the repair lands in
  the same commit.
- **The repair is a web-developer change and this is a content run.** The Arabic home page should not pull
  a Latin Cairo subset to paint four punctuation marks; whichever Cairo-stack element holds them wants a
  different stack, or the page wants no Latin Cairo face. It is one rule, on the 10-25 precedent — one rule
  took the Arabic home page from 426,728 to 295,628 bytes that day.

**Raised on the standing queue rather than fixed here.** It is not a DEFECT today: nothing served is wrong,
and the row the gate prints is a measurement. It becomes a DEFECT the moment the registry moves.

*The cheap half of this finding is the isolation table. The expensive half would have been discovering it
at cell 8 tomorrow, on Edition 07's opening day, with the registry row in the commit and the ledger saying
it had been build-tested.*
