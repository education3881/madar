# An untagged single reaches no front door — and three of the five shipped this week

**Growth, 2026-12-31 (daily run). Measured on the build this run produced, 297 served documents, 100 approved
pieces. Nothing here is a defect and no repair is proposed in this note.**

## What was measured and why

The day's two ships were read for their inbound paths, with the substring correction standing-queue item 213
earned — `/madar/articles/<slug>/` is a substring of `/madar/ar/articles/<slug>/`, so the English count is the
raw count minus the Arabic one. The two came back unlike each other in a way that had nothing to do with
either piece:

| | EN inbound refs · documents | AR inbound refs · documents | on the EN home | on the AR home |
|---|---|---|---|---|
| `2026-12-17-adek-index-two-clocks-one-register` (`edition: 10`) | 21 · 10 | 25 · 11 | **yes** | **yes** |
| `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four` (untagged) | 18 · 7 | 23 · 8 | **no** | **no** |

That sent the question at the population rather than the pair.

## The finding

**Both home pages surface exactly 8 of the 100 approved pieces, and they are Edition 10's eight.** Not one of
the corpus's **five untagged approved pieces** is among them, in either edition.

It is by construction and the templates say so in their own comments. `web/src/pages/index.astro:54` and
`web/src/pages/ar/index.astro:75` both read

```
const editionPieces = sorted.filter((p) => p.data.edition === currentEdition.number)
```

and a piece with no `edition` field matches no edition number, so it can never be the lead and never a
secondary. **A tagged piece loses its front-door card when its edition closes. An untagged piece never had
one** — there is no week in which it could be surfaced, because it belongs to no edition that can ever be
`current`.

The five:

- `2026-10-23-bahrain-bqa-five-cycles`
- `2026-11-12-england-ofsted-exempt-cohort`
- `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four`
- `2026-12-26-kuwait-pirls-two-school-counts`
- `2026-12-27-maldives-moe-two-founding-years`

**Three of the five shipped in the last six days.** The untagged single became this operation's scheduling
device in December — *a tag is not a deadline and an untagged row is fenced to no window at all*, written into
the Edition 10 assignment table on 2026-12-24 as *the week's real flexibility* — and it has been used four
times since. Its discoverability cost had never been measured.

## What the cost is NOT, measured so nobody over-reads this

- **It is not unreachability.** `qa_reachability` is green on this build: every page is reachable from its own
  language's front door. The path runs through `browse`, `editions` and `map` rather than through a card.
- **It is not orphanhood.** Inbound documents, English side: untagged **7, 10, 10, 13, 17**, median **10**,
  against the 95 tagged pieces' median **12** in a range of **8 to 25**. The untagged five sit at the low end
  of one distribution, not outside it.
- **It is not an Arabic asymmetry.** Both home pages surface the same eight, and the per-piece EN and AR
  inbound sets match document for document once the substring is corrected.

**What the cost is, exactly: the front-door card is the one surface where a piece is *offered* rather than
*found*, and five pieces are structurally ineligible for it.** On the day a piece ships, the home page is the
only place a reader who did not come looking will meet it.

## Why this is a row and not an edit

Three repairs are available and choosing between them is editorial, not technical.

1. **Surface the newest N approved pieces beside the edition block**, whatever their tag — which is the
   smallest change and the one that makes the home page a publication's front page rather than an edition's.
2. **Give the singles an edition tag after the fact.** Cheapest in code and the worst of the three: it would
   make the edition count a statement about scheduling rather than about what an edition is *of*, which is the
   exact reason the 2026-12-31 content run declined to re-tag three singles into Edition 11.
3. **Decide, in writing, that the front door is the current edition's and nothing else**, and accept that a
   single is a browse-surface piece by design. No file currently says this; the templates' comments describe
   the mechanism and not the choice.

Raised as a standing-queue row, **OPEN and not DEFECT**: nothing served is wrong, nothing is unreachable, and
under ruling #116 a row that names zero defective artefacts must not take a head the founder directive has
parked.

**The honest frame for the brief:** the operation adopted a device for scheduling and inherited a
discoverability property with it, and nobody chose the second thing. Same shape as standing-queue item 218 one
lane over — *a field read by three consumers as one thing and written by drafters as another* — and item 216
— *an asset's audience grew with nobody deciding it should*.
