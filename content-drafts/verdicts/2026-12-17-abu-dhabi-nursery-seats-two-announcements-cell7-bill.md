# Cell 7 bill — `2026-12-16-abu-dhabi-nursery-seats-two-announcements`

**Edition 10, row 3. Cell 7 of 8, closed 2026-12-17 by the first content run of 2026-12-17 UTC** — the same
run that closed cell 6, which 2026-09-06 permits because that rule binds the VERIFIER and not the cell that
draws an asset.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28.** Everything below is measured so that the flip commit, whenever
a run makes it, costs nothing at the gate.

---

## 1. The still

`web/public/stills/2026-12-16-abu-dhabi-nursery-seats-two-announcements.svg`, **4,070 bytes**, viewBox
`0 0 1200 600`, ground `#FAFAF7`, ink `#0E1B2C` at stroke-width 2 and kiln-orange `#D94F2A` at 3.2. **20 ink
lines and 2 orange, 22 in all, no `<text>` element and no third colour.**

Two long rules at `y = 180` — the two announcements, 370 pixels each, at `x 150→520` and `x 680→1050`, with
**160 pixels of clear page between them that nothing crosses**, which is the piece's own finding drawn
rather than captioned. Two uprights hang below each rule at offsets 40 and 120, four in all, every one 60
long; **the SECOND of each pair is orange** — the second, different date the department publishes for each
announcement in its own index. Below each rule a block of 150-pixel rules at an 18-pixel pitch, **one rule to
the thousand seats: four under the left announcement and twelve under the right.**

**27 prose clauses were asserted against coordinates re-parsed out of the written file, and the first run
failed one of them.** The `<desc>` said the right block is *exactly three times the left block's count and
exactly three times its height, 198 pixels against 54*. The count is three times; **the height is not**, and
cannot be: a stack of *n* rules spans *n − 1* gaps, so the spans are eleven pitches against three. Repaired
in the `desc` with the arithmetic stated — *the COUNT is the only quantity on this page and no height on it
encodes one* — and **the drawing was not touched**, because the drawing was right. Re-asserted: **27 clauses,
0 failed.**

*That is the seventh asset-prose defect this operation has caught in a fortnight and the first caught by an
assertion written BEFORE the file was read back rather than by a cell looking at a finished asset. The class
is stable and so is its cause: an asset's description is the only served prose in this pipeline that no
editorial cell is pointed at.*

## 2. The card

`web/public/og/2026-12-16-abu-dhabi-nursery-seats-two-announcements.png`, **719 bytes at 1200×600**, rendered
by `web/scripts/make-og-card.mjs` from the still and opened and looked at.

## 3. The pair, placed held

Both editions placed with `approved: false`, the `hero:` block carrying the still's own `aria-label` as the
English `alt` and a **composed** Arabic `alt` beside it, and the hand-off section cut from the English body
before placement. `qa_pair_frontmatter` **CLEAN**.

**One defect was caught by that gate and it is a frontmatter field, not prose:** the English draft carried no
`contains_composites` key and the Arabic carried `false`, so the pair disagreed about a fact that belongs to
the piece rather than to a language. Added to both the placed file and the draft.

## 4. The #114 bill — and the draft reading was one row short

| Operand | Quantities | In body | Owing | Distinct |
|---|---|---|---|---|
| the two DRAFTS (cell 6's reading) | 93 | 74 | 19 | 10 |
| **the two PLACED files** | **93** | **73** | **20** | **10** |

**The difference is `0640`, and it is the 2026-12-02 Brunei lesson reproduced exactly.** The English draft
carried that token inside its hand-off section, which is never served, so against the draft it read as
in-body and owed nothing; placed, it owes in both editions. *A provenance bill measured against a draft file
understates itself, and the operand is the served body.* The cell-6 verdict said this cell must re-measure
rather than carry the number, and re-measuring is what found it — **at a cell with slack rather than at a
gate.**

**Ten rows written, register 1,414 → 1,424, `qa_annotation_figures` OK.** The ten are five byte lengths
(128,649 · 128,914 · 132,331 · 132,339 · 193,378), four served-character counts (4,099 · 4,132 · 4,427 ·
4,862) and `0640`. **Yield: 0 of 10 is a figure about education** — the second consecutive piece to return
none, after the Alwaleed row's 0 of 21.

## 5. The citation gates, measured on a flags-flipped tree

A held piece is invisible to both of them, so the bill was read by building the whole flip commit on a
worktree rather than by reasoning about it.

- **`qa_claim_registers --check` FAILED at five registers with no row** — the two announcements in both
  languages and the XML sitemap, every one of them cited by this pair alone and by no approved piece.
- **`qa_citation_identity --check` followed.** Both were paid with their `--emit` halves on the worktree and
  the registers copied back.
- **Control, on the real tree with the flags still false: `CLEAN` at 487 and 359, both exit 0.**
- **Proof, on the flipped tree: `CLEAN` at 492 and 364, both exit 0** — so this piece adds exactly **five**
  registers to the first gate and **five** to the second.

## 6. The page cost, derived before any sitemap was read

Tallied over the approved corpus twice, with and without the piece, against the facet bars in
`web/src/lib/taxonomy.ts:109-114` — region at `n >= 1`, topic at `n >= 2 && n < total/2`, country at
`n >= 2`:

**38 facets before, 38 after. Nothing crosses a bar in either direction.** `country/United Arab Emirates`
already exists because **the approved corpus holds four UAE pieces**, and the corpus total moving 77 → 78
does not move the topic ceiling, because `n < total/2` is `n ≤ 38` at both. **Predicted delta: +2, the
piece's own two article pages and nothing else.**

**Delivered: the flipped tree's sitemap holds 242 `<loc>` against the origin's 240.** Exactly +2.

*(A claim in the SIBLING row's hand-off is falsified by that tally and is recorded here rather than repaired,
because it is row 2's prose and is not served: `2026-12-16-adek-five-test-pages`'s cell-3 hand-off calls
`2026-05-27-uae-madrasa-tiktok` "the only approved UAE piece in the corpus", and there are four. A count of a
geography's coverage is derivable in one command and was asserted from memory — the Iraq lesson at a second
desk, five weeks on.)*

## 7. The build — the whole flip commit, exit 0 on all forty

Built on a detached worktree at `HEAD` with both flags flipped **and the four reciprocal rails written in
both editions**:

- **`npm run build` exit 0**, 26 green assertions printed in the postbuild block;
- **`npm run gates` CLEAN — all 12 build-job gates green**, `qa_body_links` among them with
  *every related slug and every source URL an approved article declares is rendered*;
- sitemap **242**.

## 8. The rail bill — measured, NOT paid, and it cannot be

`qa_body_links`'s inbound limb fails any approved piece with `inbound == 0`, and it is payable **only in the
flip commit**: a rail written from an approved piece at a held slug reds the same gate from the other side.
So this cell measures and the flip pays.

**Inbound at this slug today: 0, in both editions.** Four rail targets, all approved in both editions, with
room measured from disk and demand measured over the eleven held rows:

| Target | Room | Demand from other held rows | May this flip spend it? |
|---|---|---|---|
| `2026-12-10-chile-categoria-desempeno-seven-years-two-counts` | 1 | 0 | **yes** |
| `2026-12-06-hunan-idle-campuses-eight-afterlives` | 2 | 1 (`2026-12-14-panama-five-numbers-rea…`) | **yes, ONE of the two** |
| `2026-12-10-peru-umc-named-and-refused` | 1 | 0 | **yes** |
| `2026-05-27-egypt-ekb-decade` | 1 | 0 | **yes** |

**So the flip may write at most FOUR reciprocal rails and must write at least one, and taking Hunan's second
slot would strand the Panama row.** The proof build above wrote exactly those four, one each, and the gate
was green — **the arithmetic is therefore not predicted but executed.** Identical in EN and AR, as the twin
limb requires.

**These rooms are a property of the board on 2026-12-17 and the flag may not move before 2026-12-28.
Re-count at cell 8.** Eleven days is long enough for every one of these four numbers to move.

## 9. What cell 8 owes

1. **Re-count the four rooms from disk** before writing anything — the table above expires.
2. **Write the rails in the flip commit**, both editions, and write down any slot declined and why.
3. **Do NOT touch `web/src/lib/editions.ts` unless this is the FIRST piece of Edition 10** — and if it is,
   the registry row has a floor of TWO, so this piece cannot open the edition alone.
4. The still's `desc` and both `hero.alt` fields **carry no edition ordinal**, by design, because an ordinal
   is decided at cell 8 by whatever flips in between (the 2026-12-02 Georgia lesson).
