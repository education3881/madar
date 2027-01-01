# Cell 7 — hero still, og card, pair placed held, and the flip bill

**Piece** `2026-12-31-oman-moe-seventy-seven-bytes-two-versions`
**Cell** 7 of 8 — the asset cell and the provenance bill
**Desk** the 2027-01-01 content run (the same run that took cell 6)
**Row after this cell** 7 of 8. Only the flag is left, and it may not move before 2027-01-04.

---

## 0. THE RUN IS BLOCKED AT THE BUILD AND THIS CELL IS FILED ANYWAY

`cd web && npm run build` **exits 1 at `07bc7bca` on a genuinely clean tree**, on exactly one gate:

```
qa_emitted_dates: FAIL — 1 finding(s).
  ✗ limb 4: the copyright notice carries 2026 on 8 page(s), 2027 on 298 page(s) — one publication, one year
```

It is **not** caused by anything in this cell, it is **not** caused by today's flip, and it was proved
to be HEAD's by building HEAD on a clean tree. The cause, the four pieces involved and the one-line
repair are set out in the publish gate of today's ship
(`2027-01-01-adek-nursery-slug-school-page-publish-gate.md`) and in the run log. **The repair was
attempted and DENIED by this session's tool-call classifier**, so the gate file is byte-unchanged from
HEAD and the run stops at the report rather than routing around the refusal.

**What that costs this cell: nothing, and the reason is structural.** This piece is HELD. A held pair
contributes no page, no sitemap entry, no feed item and no bytes, so the three flip-sensitive bills
below are the whole of what cell 7 owes and every one of them was measured by running the tool on a
flags-flipped working tree rather than inside a build. **What it costs the FLAG is everything**, and the
flag is not this cell's to move: it is fenced to 2027-01-04 or later.

---

## 1. THE HERO STILL

`web/public/stills/2026-12-31-oman-moe-seventy-seven-bytes-two-versions.svg`, **6,061 bytes**.

House form as specified: 1200 x 600, ground `#FAFAF7`, ink `#0E1B2C` at weight 2.4, one warm
kiln-orange `#D94F2A` accent, pure line, nothing labelled, nothing numbered, no line touching an edge.
**Twenty-six lines: twenty-three ink and three orange**, the three orange forming one continuous path.

The drawing: two **160-long register rules** at y=120, at x 150–310 and x 890–1050 — the two addresses.
Under the right-hand one, **six 50-long uprights** at x 895, 925, 955, 985, 1015, 1045, pitch 30,
centred on 970, closed by a **160-long rule at y=170** — the document that answers at length. The
orange path leaves the left rule at (230,120), falls to (230,240), runs right to (450,240) and drops to
(450,290) — the seventy-seven bytes handing the reader on. At y=290 begins a stack of **twelve 160-long
rules**, x 450–610, pitch 16 — the second document. Two **80-long maker rules** stand clear of the
stack, the upper at y=266 x 450–530 and the lower at y=490 x 474–554, **each exactly 24 from the stack
and from each other's offset** — the two generator strings that disagree. Margins 150 / 150 / 120 / 110.

**Prose asserted against the drawing: 41 of 41 clauses hold.** Every coordinate, length, pitch, count
and distance in the `<desc>` and in both `hero.alt` fields was re-parsed out of the written file and
compared. **No repair was needed — and that is the second clean asset-prose cell in two days**, after
this morning's 35 of 35 on the shipped ADEK row. The cause is not luck in either case: both rows were
told in writing, at drawing time, to assert the prose against the coordinates before writing the file
rather than after, which is the twelve-instance asset-prose class answered at the point it is created
instead of at cell 8.

## 2. THE OG CARD

`web/public/og/2026-12-31-oman-moe-seventy-seven-bytes-two-versions.png`, **983 bytes, 1200 x 600**,
rendered by `node scripts/make-og-card.mjs <slug>`.

## 3. THE PAIR PLACED, HELD

Both editions are in the collection with `approved: false`, each carrying a `hero:` block immediately
before `contains_composites:`. Captions: `سكون · The Still · Curated · Oman` and
`سكون · اللوحة · مُنتقاة · عُمان`.

Schema caps after cell 6's repairs: EN title **62 of 100**, dek **190 of 200**; AR title **49 of 100**,
dek **183 of 200**. `related:` resolves to **three slugs, identical and in the same order in both
editions, all three `approved: true` in both**. `qa_pair_frontmatter` CLEAN with held pieces included.

## 4. THE FLIP BILL, MEASURED ON A FLAGS-FLIPPED TREE AND PAID HERE

### 4a. `qa_annotation_figures` — PAID, and proved both ways

**Control, before the rows: FAIL at 12 annotation quantities.** The 12 collapse to **SEVEN distinct
tokens**, the register being keyed on slug and token: `27`, `100`, `175`, `184`, `4,108`, `4,644`,
`4,752`. **Seven rows written** into `agents/stats/annotation-figures.json` at the file's own
indentation, plus one licence note. **After the rows: `OK qa_annotation_figures`** on the same
flags-flipped tree — 8,190 printed in their own body, 4,302 annotation-only across 97 pieces, 4,302 of
4,302 registered, the 228 seeded UNTRACED unchanged.

**ZERO OF THE SEVEN IS A FIGURE ABOUT EDUCATION**, which is the sparsest yield this register has
recorded on a bill of this size:

| token | what it actually is |
|---|---|
| `175` | this publication's own ruling number, read as a decimal |
| `184` | this publication's own ruling number, read as a decimal |
| `4,752` | a withdrawn character count, published AS withdrawn |
| `4,644` | the same |
| `4,108` | the same |
| `100` | a count of carriage returns inside one script element |
| `27` | the number of byte positions in which three readings of one page differ from each other |

**TWO OF THE SEVEN ARE EN-ONLY AND BOTH FOR THE SAME REASON**: the English annotation carries a digit
where the Arabic carries either an Arabic word (`27`) or no pointer at all (`175`). *So a bill's
language scope on this row is set by the prose around the figure and not by the figure* — the Arabic
edition states the same two facts and owes nothing for them.

And `27` is the Maldives row's `92` one day later, read the other way: the English body prints it **as a
word** — *they differ in exactly twenty-seven positions* — so it owes a row for a figure no reader is
missing. *#113's argument working exactly as stated: the artefact supplies the boundary, and a digit
boundary bills a spelled number.*

### 4b. `qa_claim_registers` and `qa_citation_identity` — NOT FREE, and this is the first bill on
### this row where they are not

Both `--check` halves **FAILED at three registers each** on the flags-flipped tree, and the three are
the same three: `https://moe.gov.om/`, `https://home.moe.gov.om/` and `https://www.moe.edu.ps/`. Every
flip of the last fortnight came back free at these two gates because every register it cited had already
been swept. **This piece cites three registers this corpus has never cited at their apex**, so the
coverage limbs fire by construction rather than by defect.

Both ungated `--emit` halves were run. **`qa_claim_registers --check` is now CLEAN at 662 cited
registers** and **`qa_citation_identity --check` is CLEAN at 523 quotation-bearing registers**, with zero
rows hand-written: the coverage half asserts that a row EXISTS, and the state that row records is a fact
about the world.

**AND THE STATES THE SWEEP WROTE CARRY THE FINDING THIS CELL DID NOT EXPECT.** Both Omani apexes are
`unreached` at `qa_citation_identity` — the socket refusal of section 5, recorded by an instrument that
knows nothing about this desk's curl attempts and agrees with them — **and both are `archived` at
`qa_claim_registers`**, so an archive holds a snapshot of each. *The re-verifiability of this piece's
spine survives a desk that cannot reach its subject*, which is the distinction #111 built that register
to hold and the first time on this row that it has paid.

**And the same register answers the brief's fourth ruling from the operation's own history: this
publication READ `home.moe.gov.om` DIRECTLY ON 2026-12-03.** Three deeper paths on that host carry
`confirmed` rows dated that day — `/ar/pages/17/show/522`, `/en/pages/3/show/3` and
`/en/pages/55/show/211` — and three paths on `www.moe.edu.ps` carry `confirmed` rows from 2026-12-04.
*So the wall is twenty-nine days old at most and is not a property of the host.* The commission's own
direct read of this host earlier on 2026-12-31 is the second witness to the same thing.

`https://www.moe.edu.ps/` is `not-yet-asked` at one gate and `archive-unknown` at the other, which is
the request budget rather than an answer — *a row that reads `archive-unknown` because we were throttled
is an observation about us, not about the world* (#111), and the register tops up across runs.

## 5. WHAT THIS DESK CANNOT DO, STATED RATHER THAN INFERRED

`moe.gov.om` and `home.moe.gov.om` **do not open a TCP connection to this runner**. Re-measured at this
cell on top of cell 6's six attempts: **eight attempts in all**, on 443 and on 80, at timeouts of 110 s
and 20 s, every one returning `curl (28)`, `http_code=000`, `time_connect=0.000000` and zero bytes.
**DNS resolves for both** (185.255.204.34 / 185.255.204.74). In the same minutes on the same chain the
Palestinian control answered **200 at 14,315 bytes in 0.69 s**, and `api.github.com` and this
publication's own origin answered 200 in under a tenth of a second.

*A socket that will not open is an observation about this desk at this minute. It is not a 404, not a
dead host, and not evidence that the register is unreachable to a reader* — the brief's fourth ruling,
which has been load-bearing at three consecutive cells. What it costs is **#27**: the Omani figures
have no independently routed second channel today, and the three kill conditions cannot be re-executed
here. Cell 6 said so under its own heading and this cell says it again, because the flag is three days
away and whichever desk moves it inherits the same wall.

## 6. WHAT CELL 8 IS OWED

1. **The flag may not move before 2027-01-04.** Edition 10's window closes 2027-01-03 and both of its
   remaining rows hold 01-02 and 01-03 one each with no slack; this row is an untagged single.
2. **Re-run all three bills rather than quoting this file.** Every absolute here is a count over every
   other run's work too; only the deltas are properties of this piece.
3. **Re-score the board from disk AFTER the reciprocal writes, not before**, and prefer the room-1
   alternative over `2026-12-11-colombia-icfes-four-calendars-no-fonts`, which sits at room 2 and is
   named by three held rows whose every alternative sits at room 1.
4. **The build is red at HEAD on `qa_emitted_dates` limb 4** and no flip can be served until that is
   repaired. Read section 0 before planning anything.
