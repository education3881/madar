# Growth, 2026-12-27 — the region family's floor of two is an accident, and the eighth value is a loaded dead end

**One measurement, no change made, and it answers the question the 2026-12-25 growth read carried forward in
its own last paragraph.** That note ended: *the region family is the only one that reaches 86 of 86, and it
does so with seven buckets, the largest holding 30% and the smallest **one piece** (`region/N-America`). A
facet page listing one article is the exact dead end the country floor of two exists to prevent — and the
region family has no floor at all.*

Everything below is read from this repository's own files and from this build's own `dist`. No third-party
tracker was involved and none exists.

## The question closed itself in two days, by the cadence

| `region` | approved pieces, 2026-12-27 | share |
|---|---|---|
| MENA | **27** | 30.7% |
| Asia | 21 | 23.9% |
| LatAm-Caribbean | 15 | 17.0% |
| Africa | 12 | 13.6% |
| Europe | 9 | 10.2% |
| **Oceania** | **2** | 2.3% |
| **N-America** | **2** | 2.3% |
| | **88** | |

**`region/N-America` held one piece on 2026-12-25 and holds two today**, because
`2026-12-19-luminos-sixty-two-counters-none-in-the-text` — Edition 09's eighth and last — was served at
03:01 +04 this morning carrying `country: united-states`. **So there is no region page listing exactly one
article in either edition at this commit**, and the dead end the 12-25 note named was closed by a ship that
had nothing to do with it.

*That is the second consecutive growth read in which a coverage gap closed with no growth work done. The
12-25 note found the country floor had gone from 9.5% to 28.6% reachable in 68 days by the cadence alone;
this one finds the region family's worst page fixed in two days by the same mechanism. A directive that
ships a piece a day is a density machine, and density is what every one of these floors is a function of.*

**The two readings agree across the pair**: both editions tally 7 buckets with identical counts, and the
build serves exactly seven `region` directories under `dist/browse/region` and seven under
`dist/ar/browse/region` — fourteen pages, no eighth.

## But the floor is a property of the CORPUS and not of the build

`web/src/lib/taxonomy.ts:109` gives a `region` page at **`n >= 1`**. The country family's bar is `n >= 2`
and its header says why — *an index listing one article is a dead end.* **The region family's minimum of
two is therefore not a rule being honoured; it is an arithmetic coincidence of today's corpus**, and it can
be undone by one piece.

**Measured over all fifteen held rows: none of them can undo it.** Thirteen carry `region: MENA`, one
`Africa`, one `Asia` — buckets of 27, 12 and 21 — so every flip on the board lands in a bucket already more
than an order of magnitude above the dead-end threshold. **And Edition 10 opens tomorrow on the UAE and Abu
Dhabi, which is MENA, the largest bucket of the seven.** So the one-article region page cannot return from
anything this operation currently holds, nor from the edition it is about to publish.

## The one way it CAN return, and it is a single word

`web/src/content.config.ts:27` declares `region` as a closed enum of **eight** values:

> `z.enum(['MENA', 'Africa', 'Asia', 'LatAm-Caribbean', 'Europe', 'N-America', 'Oceania', 'Other'])`

**`Other` is used zero times across all 206 article documents — both editions, held rows included.** It is
the only member of the vocabulary the corpus has never taken.

**So the first piece ever tagged `Other` gets a region page listing exactly one article, in both editions,
and nothing in the forty gates will say a word about it.** `region`'s bar passes it at `n >= 1`,
`qa_selector_coverage` asks whether the stylesheet's selectors reach an output and this page has the same
markup as the other seven, and `qa_census` counts routed pages against the sitemap's own `<loc>` set, which
will contain it. **Every instrument will be right and the reader will land on a page headed with the one
label in the vocabulary that tells them nothing about what is on it.**

**The action is at cell 1 and it costs nothing: do not take `Other` for a single piece.** A piece whose
geography does not fit the seven is a piece that needs a second piece beside it before it ships, or a piece
whose `region` should be argued rather than defaulted. **This is the kind of thing a commissioning Editor
can only know if somebody has counted**, which is why it is written here and not left in a tool's header.

*It is also the cheapest instance this operation has met of a general shape: **a closed vocabulary's unused
member is a loaded surface.** Every other value in that enum has been exercised by dozens of pieces and
every consequence of taking it is known; the eighth has been exercised by none, so its consequences arrive
on the day a writer first reaches for it, which is the worst day to discover them.*

## Method, and the correction this reading needed first

**The first tally returned 87 approved and 16 held and was wrong**, and it was caught because
`qa_pair_frontmatter` counts the same population and prints **103 pairs — 88 approved, 15 held**. The
disagreement was exactly one file, `2026-07-07-netherlands-doorstroomtoets`.

**The cause: the parser split each document on `---` to take its frontmatter, and that file's `sources[]`
carries a Dutch ministry URL ending `schooljaar-2025---2026-vastgesteld`.** The split cut at character
3,337, inside that URL; `approved: true` sits at character 4,787, outside the slice, so the piece read as
held. Repaired by taking the frontmatter as the lines between the first `---` **line** and the next, after
which the tally agrees with the gate to the digit and across both editions.

*A triple hyphen inside somebody else's slug is a document separator to a naive reader, and the only reason
this reading is trustworthy is that a gate counting the same population printed a different number.* **That
is the same control structure this run's QUALITY function used earlier in this same run** — a method census whose
denominator had to equal `qa_citation_identity`'s own count of source entries before any ratio was
published. **Two measurements in one run, both validated against an existing gate's population rather than
against their own arithmetic.**

## What was deliberately NOT done

**No bar was moved, no page was added and the enum was not touched.** All three are served-byte changes; the
founder directive forbids work that is not a DEFECT on a served page; and **nothing here is wrong** — every
one of the fourteen region pages the build emits lists two or more articles and is correct. The cost is a
future dead end, not a present defect, and a gate asserting `n >= 2` on `region` would orphan any piece in a
one-piece region, which is the one thing `region`'s bar of one exists to prevent (#93's reasoning, fifth
application).

**Carried to the next growth read:** `Other` is an unused member of a closed vocabulary with a reader-facing
consequence. **How many other closed vocabularies does this repository declare, and does any of them have an
unused member whose first use changes what a reader sees?** The candidates are the `region` enum beside it
in `content.config.ts`, the controlled-vocabulary maps in `web/src/lib/i18n-geo.ts` — where a missing
Arabic term red the build on the Iraq flip, which is the same shape found from the other end — and the facet
kinds in `taxonomy.ts`. It is derivable offline in one pass over three files, and the useful output is not a
count but a **list**, because an unused member is only interesting when somebody is about to reach for it.
