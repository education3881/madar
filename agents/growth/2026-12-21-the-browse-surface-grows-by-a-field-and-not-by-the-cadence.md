# The browse surface grows by a field, not by the cadence

**2026-12-21, daily run. Measured over the 82 approved pieces, the 13 held rows, the built hub in both
editions and the live origin — and it started as a cell-7 arithmetic check rather than as a growth
question.**

## Why the question was asked today

Row 9's cell 7 had to promise a sitemap delta before cell 8 could be planned, and the 2026-12-11 gate's
finding is that the promise is arithmetic and not a guess: `web/src/lib/taxonomy.ts:109-114` gives a
`region` page at `n >= 1`, a `topic` page at `n >= 2 && n < total / 2`, and a `country` page at `n >= 2`,
so a flip's page cost is its own two article pages plus **two browse URLs per facet it creates** — both
editions — **minus two for every facet it destroys by crossing the ceiling.**

Building that model for one row meant building it for the whole corpus, and the whole corpus is a growth
question: **the browse hub is this publication's only discoverability surface, and nothing had ever asked
what the next thirteen pieces do to it.**

## 1. The model is validated, at three independent instruments, and they agree exactly

| instrument | region | topic | country | total |
|---|---|---|---|---|
| the bars in `taxonomy.ts`, tallied over the approved corpus **before any build** | 7 | 14 | 18 | **39** |
| `browse/` facet pages the **live origin** serves today | — | — | — | **39** |
| facet links on the **built hub**, counted in `dist`, **identically in EN and AR** | 7 | 14 | 18 | **39** |

**It took two repairs to get there and both were the same defect in two costumes.** The frontmatter reader
split on the **string** `---` and one approved file carries `---` inside a source title, so
`2026-07-07-netherlands-doorstroomtoets` fell out and the model read 81 approved pieces against 82; and
six approved files write `themes:` as a YAML block list where the reader saw only the inline form, hiding
`national identity` and `sustainability` and reading 37 facets against 39. *A string search cannot tell a
delimiter from the prose containing it, and a pattern written for one YAML spelling is blind to the other —
both of which this operation already knows and neither of which it had met in a measuring script.*

**So the quantity the 12-10 and 12-11 gates argued about is settled: a flip's page cost is predictable to
the URL, with no build, in about a second.** Row 9's pre-flight then predicted **252 → 254** and the flipped
build delivered 254.

## 2. What the whole board does to the surface — and the answer is almost nothing

**All thirteen held rows flipped at once: 39 facets → 43.** Four gained, none lost. Measured per row, as the
marginal cost of being the next and only flip:

| held rows | facet delta each |
|---|---|
| **eleven** of thirteen — every Abu Dhabi row, both Fe y Alegría rows, Sierra Leone, EAA, Dubai Cares, ECW | **+0** |
| `2026-12-15-alwaleed-mustaqbal-four-totals` | **+2 pages** (`country/Saudi Arabia`, `country/Yemen`) |
| `2026-12-19-luminos-sixty-two-counters-none-in-the-text` | **+2 pages** (`country/Ghana`, `country/United States`) |

**The two that pay are the two multi-country pieces, and they pay through `countries[]` rather than through
`country`.** Every facet the board banks is a country reaching its second piece by being *named in a list*,
not by being the subject of one.

***So the browse surface does not grow with the cadence. It grows with one frontmatter field, and that field
is filled at cell 7 by whoever is placing the piece.*** **Edition 10's entire board — six Abu Dhabi rows —
adds ZERO browse pages**, because the UAE cleared the bar long ago. A geography-concentrated edition buys
depth and buys no discoverability at all, which is a fact worth having in hand while **issue #19, what
Edition 11 is an edition of, is open and unanswered.**

## 3. The 2026-10-18 bet, read — it held and it scaled

That day's growth note found **38 of 42 countries — 90% — appearing nowhere on the browse surface**, because
`>= 2` is a bar a publication that moves country-by-country will almost never clear. The answer shipped was
`soloCountries`: a one-piece country gets **no index page and no route**, and a **direct link to its piece**
on the hub.

Read today, over a corpus that has since almost doubled: **44 countries carry exactly one approved piece**
against the 18 with a page, and the built hub prints the whole list — **45 names on the flipped tree, in
both editions, resolving to 40 distinct article URLs, at zero new pages and zero sitemap movement.** The bet
promised 38 names for nothing and now delivers 45 for nothing. *A mechanism that adds no route cannot decay
as the corpus grows; it is the only growth lever this publication owns whose cost does not scale.*

## 4. And measuring it found a grammatical defect waiting in both editions

The hub's solo note is one `<p>` in each of two templates, and **neither edition's is written the way its own
sibling sentence thirty lines above is written.**

| | the facet-page intro | the solo note |
|---|---|---|
| **EN** | `${n} ${n === 1 ? 'piece' : 'pieces'} in the archive.` — **agreement handled** | `{g.solo.length} further countries carry a single piece.` — **no agreement**; at n = 1 it serves *1 further countries* |
| **AR** | `${n} من المقالات في الأرشيف.` — **agreement-free by construction**, the `عدد + من + جمع` shape, which carries the number and needs no concord | «وبلدانٌ أخرى تحمل كلٌّ منها قطعةً واحدة» — **the count is dropped entirely** |

**The Arabic facet intro is the better piece of work in the building and should be read as the model**: Arabic
number–noun concord changes with the value, so English solves it with a ternary and the Arabic solves it by
choosing a construction in which the question does not arise. *That is what composed rather than translated
means, and it is sitting thirty lines from a sentence that gave up and dropped the number.*

**Neither template carries a comment saying the drop is deliberate**, in two files where every other decision
does — the `.facet--solo` rule immediately below it is dated, reasoned and points at `taxonomy.ts`.

Raised as queue item **210**, not fixed. **Nothing is served wrong today**: the Arabic sentence is true, and
the English is true at every value the corpus can currently produce. *The English half is a defect the corpus
state is hiding — 44 countries today, and the sentence is ungrammatical at one — which is the 2026-09-13 shape
again: a template that is correct because of the data rather than because of the template.*

## What this is worth

- **A flip's page cost is now answerable before the flip**, which every remaining cell 7 of Edition 09 and 10
  needs and which two gates this month concluded was unknowable.
- **A commissioning lever was found where a publishing lever was being looked for.** The surface moves on
  `countries[]`, so the cheapest discoverability this operation can buy is a correctly-filled list on a piece
  it is writing anyway — and the most expensive is a seventh piece about a geography that already has a page.
- **One latent grammatical defect, in the edition that has the agreement problem solved thirty lines away.**
