# Publish gate — `2026-12-19-luminos-sixty-two-counters-none-in-the-text`

**Cell 8 of 8. Edition 09, row 8. 2026-12-27 (Asia/Dubai), by the FIRST CONTENT RUN of the Dubai day.**
The run opened **2026-12-26 23:01Z = 2026-12-27 03:01 +04** and is killed **06:01 +04**, so the whole of it
sits inside one Dubai day and **there is no midnight judgment to make** — the four flips of this operation
that held a flag across midnight had a choice this run does not have.

**2026-12-27 is the LAST DAY of Edition 09's window.** This row was assigned to it on 2026-12-22 by the
first content run, in writing, and three runs since have left that assignment alone. This run executed it
rather than re-deciding it.

---

## 1. What this run inherited, and what it re-measured anyway

The 2026-12-26 daily run pre-flighted this exact flip on a detached worktree at `ec2d9ed` and recorded it
green on all forty gates. **A pre-flight is not a licence to skip the measurement; it is a prediction with
a date on it.** Everything below was re-derived on today's tree.

| the pre-flight said | this run measured, 2026-12-27 | verdict |
|---|---|---|
| ghana room 1, brazil room 1, lebanon room 0 | **identical, and identical in EN and AR** as the twin limb requires | reproduces |
| sitemap 266 → 272, **+6** | control 266; model predicts **+6** | reproduces |
| browse 41 → 43, gaining exactly `country/ghana` and `country/united-states` | **exactly those two, losing nothing** | reproduces |
| `qa_pair_frontmatter` 101 pairs at 88 approved / 13 held | **102 pairs at 88 approved / 14 held** | **MOVED** |
| three bills free, zero provenance rows | free, zero rows | reproduces |

**ONE ABSOLUTE MOVED AND THE DELTA DID NOT, WHICH IS THIS OPERATION'S OWN STANDING LESSON ARRIVING ON
SCHEDULE.** The pair count grew by one between the pre-flight and this run because the 2026-12-26 second
content run closed **S3**'s cell 7, which puts a pair in the collection. **A held pair contributes no page,
no sitemap entry and no bytes** — four standing assertions enforce it — so the *sitemap* absolutes survived
a change that moved the *pair* absolute. *A cell-7 bill's absolutes are counts over the whole corpus and
every other run's work is in them; its deltas are properties of the piece. The pre-flight was right about
this piece and stale about the corpus, in the same table, overnight.*

---

## 2. The facet model was validated before it was used, and it passed this time

The 12-26 pre-flight's own hardest-won finding is that **the model must be validated against the control
build's own `dist/browse` before it is asked about tomorrow** — its first model answered 39 against the
control's 41 and would have made every absolute beside a correct delta false.

This run rebuilt the model from `taxonomy.ts:109-114` and `facetSlug`/`collationKey` directly, including
both lessons the pre-flight paid for (`themes:` is a YAML **block** list in most files, and `facetSlug`
folds diacritics through `collationKey`), and then validated:

**41 of 41, name for name, zero in either direction, against the control build's own browse directories.**
Only then was it asked about the flip. It answers **43**, gaining `country/ghana` and
`country/united-states` and losing nothing.

So the page cost is **+6**: two article pages (EN + AR) plus two facet pages in each of the two editions.
`dist/ar/browse` carries the same 41 directories, which is why a facet costs two pages and not one.

---

## 3. THE PROHIBITION ADDED ON 2026-12-25 BINDS THE FLIP, AND THIS RUN IS THE FLIP

This is the one judgment the assignment could not make for this run, because the prohibition names
commissioning **and flipping** and this row was commissioned before it existed.

> *No piece is commissioned or flipped whose `country` is a geography `docs/10_geo_scope.md` places
> outside scope.*

This piece's `country` is **United States**. Read at this desk today, that document places it under
**`Reduced focus`**, whose own first clause is *"Not banned, but the default is don't publish"*, against
separate sections headed `In scope` and a single named exclusion elsewhere. **Reduced focus is a named
third state and it is not "outside scope", so the prohibition does not bite.** The list, the band and the
document's own wording are deliberately not reproduced here: that file's first line forbids publishing it
in whole or in part and this repository is public — the precedent item **219** set.

**The reduced-focus clause's own condition is met, and it is met by a test the document itself supplies
rather than by this desk's argument.** The clause asks that a piece *originating from* these geographies
run only where transferability to in-scope geographies is the editorial frame; the ambiguous-cases section
two headings below answers the same question for this shape directly — *"Cross-border initiatives: Fine if
at least one anchor country is in scope."* **Five of this piece's six `countries` are in scope and all five
were checked at this desk today**: the Africa section is an open list with no exclusions, which covers
Ethiopia, Ghana, Liberia and The Gambia, and Lebanon is named in the MENA closed list explicitly. The six
programmes this piece measures are in those five geographies and none is in the sixth.

**THE CONTESTABLE CLAUSE IS A DIFFERENT ONE AND IT IS NAMED HERE RATHER THAN LEFT SILENT.** The same
ambiguous-cases section says of international organisations that they are *"fine as a source, but the piece
must be about an in-scope geography, not about the institution"* — and this piece **is** about an
institution's register. That clause is a default, and **Edition 09's founder-set theme supersedes it for
this edition** (#41, a frame arriving later): the directive's own words commission *"programmes run or
funded by foundations, NGOs, faith networks, companies or donors"*, and **all seven pieces this edition has
already served are about funders and their programmes.** An edition whose subject is funders cannot be
delivered under a default that forbids writing about funders. *The clause is not overridden silently and it
is not overridden by this desk's preference; it is overridden by the founder's own frame, which is the only
thing that can override it.*

**AND THE FIELD ITSELF IS DOING TWO JOBS, WHICH IS ALREADY A QUEUE ROW.** `country: United States` records
where the Luminos Fund is **incorporated**, not what the piece measures — standing-queue item **218**, and
`country/united-states` is therefore a navigational assertion about a reduced-focus geography made by a
template bar rather than by an editor. **It ships as assigned**: the subject is the fund's own register,
holding it would strand the window's last day with no other row able to reach it, and **a facet page is
build-derived, so a later build withdraws it where an article URL is permanent.** *The asymmetry is the
reason this is a ship and not a park: the thing item 218 objects to is the one part of this flip that is
reversible at no cost.*

---

## 4. The rail bill: three targets, two permissible, the split cap not needed

Re-counted from disk today over both editions, in the only unit that matters — room under the cap of six:

| target | outbound | room | written |
|---|---|---|---|
| `2026-05-28-ghana-cbe-curriculum` | 5 | **1** | **5 → 6, both editions** |
| `2026-12-09-brazil-alfabetiza-four-dead-links` | 5 | **1** | **5 → 6, both editions** |
| `2026-07-07-lebanon-crisis-schooling` | 6 | **0** | **DECLINED at the cap — free bookkeeping, not a payment** |

Two is **twice `qa_body_links`'s inbound minimum of one**, so the 2026-12-20 split cap of eight had nothing
to do here and was not exercised. Inbound at the new slug **0 → 2**.

**STRANDING RE-SCORED FROM DISK OVER EVERY OTHER HELD ROW, BEFORE AND AFTER THE SPEND — AND OVER FOURTEEN
ROWS RATHER THAN THE PRE-FLIGHT'S THIRTEEN**, the board having gained S3 overnight:

**Feasible 14 of 14 before and 14 of 14 after; the minimum after is ONE; no row goes to zero.** The only
row the spend touches at all is `2026-12-16-adek-five-test-pages`, which shares **both** targets with this
one and goes **4 permissible → 2**, keeping `2026-05-31-indonesia-permen-13-coding-ai` and
`2026-07-06-morocco-ecoles-pionnieres`.

**The two rows that hold exactly ONE permissible target each are untouched by this flip, and they are
written down here because the mechanism requires it** — `2026-11-22-abu-dhabi-irtiqaa-biennial-yield` and
`2026-12-20-adek-eleven-nurseries-seven-names`, both reading 1 before and 1 after. Both are Edition 10 rows
whose window opens tomorrow. *A flip that spends a held row's only target strands its day and no gate warns
it beforehand: `qa_body_links`'s inbound limb reds at the FLIP, which is the one moment the day cannot
afford it.*

---

## 5. The five tests, and the piece's own finding

The Editor passed cell 3 on 2026-12-20 and the Verifier returned **FAIL WITH ITEMS — three items, all three
repaired in-run, two in both editions** on the same day, at the fourth desk and the fourth run on this row,
having re-fetched the register in full: **76 requests**, all 74 declared addresses, the Annual Report host
and the May 2026 blog control. Drafter ≠ verifier held (2026-09-06), and this row is the edition's
best-independenced: **four desks across four runs.**

**The finding.** The Luminos Fund's own `page-sitemap.xml` declares 74 addresses. Fourteen of the 65 live
pages carry a number counter — **62 counters in 44 distinct values** — and **the paint element is served
empty on 62 of 62**, confirmed by a third method at cell 6 (the enclosing Divi module located for each
counter and the `percent-value` span's own content read: 0 non-empty, 0 unmatched). Every digit a reader
sees is painted from an attribute beside an element that is served empty.

**What this gate keeps from cell 6 is the item, not the agreement.** The piece's comparison table called
one of four rows an exact agreement — *transition into government schools, 95% against 95%* — and the
Verifier enumerated every label that value carries, on every page that carries it: four distinct labels
across five pages plus the Annual Report, and on `/ethiopia/` **no label at all**, the counter's served
text being the single character `%`. *The digits agree and the population does not.* Repaired in both
editions before this gate opened.

---

## 6. The flip, and what the build said

Both flags moved in one commit with the two rails in four files, and the ledger row in the same commit.

**Build: exit 0. Zero FAIL and zero REFUSED of forty.** Control build on the same parent also exit 0 on all
forty.

| measurement | control | flipped | predicted |
|---|---|---|---|
| sitemap URLs | 266 | **272** | **272** |
| `dist/browse` | 41 | **43** | **43**, gaining exactly `country/ghana` and `country/united-states` |
| held slugs in `dist` | 0 | **0** | 0 |

**All three flip-sensitive bills came back FREE with ZERO provenance rows hand-written**, measured on the
flipped tree rather than discovered at the gate.

**The registry was NOT touched.** An `edition: 9` piece shipping inside Edition 09's own week moves no row
in `web/src/lib/editions.ts`. *A tag is not a deadline and a tag is not a registry row.*

---

## 7. What this ship means for the edition and for tomorrow

**Edition 09 closes its window at EIGHT pieces against a floor of six and a target of seven**, with **all
seven days of the window served**. The directive's target was reached on 2026-12-26 with one day of window
left; this is that day.

**Tomorrow, 2026-12-28, Edition 10 opens, and its registry row carries a floor of TWO pieces in one
commit** — a `current` edition holding exactly one approved piece reds `qa_selector_coverage` limb 1 and
holding none reds limb 2. Nine Edition 10 rows stand at 7 of 8 and its opening has been rehearsed green on
a real worktree twice. **This run touches none of it**: the opening commit is tomorrow's, and the two
Edition 10 rows holding exactly one permissible rail target each are recorded in §4 as untouched.

**Two Edition 09 rows remain on the board — row 5 (Dubai Cares) and row 10 (UNRWA) — and they are NOT
stranded.** The 2026-12-25 daily run wrote that down and this gate repeats it rather than letting the
window's end read as a deadline: an edition's window bounds when its days must be *served*, not when its
rows must be *spent*, and a row that does not ship by its Sunday keeps its tag and ships later.
