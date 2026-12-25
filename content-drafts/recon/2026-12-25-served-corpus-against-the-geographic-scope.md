# The served corpus read against `docs/10_geo_scope.md` — the first time anybody has

**2026-12-25 (Asia/Dubai), daily run.** Raised out of the content function, found while re-deriving the
page cost of the two assigned flips and not while looking for it.

> **This file is internal and so is its subject. `docs/10_geo_scope.md`'s own first line forbids publishing
> the list in whole or in part, and `docs/40_voice_and_style.md:76` forbids addressing an excluded country
> head-on. Nothing in this document reaches a reader. The repair, whatever it turns out to be, is made in
> frontmatter and in commissioning, never in a sentence that names an exclusion.**

---

## 1 · Why it was looked at at all

Tomorrow's assigned flip, `2026-12-15-alwaleed-mustaqbal-four-totals`, was pre-flighted on 2026-12-24 as
**+6**, and that prediction names the two facet pages it creates: `country/saudi-arabia` and
**`country/yemen`**. Both cross `taxonomy.ts`'s `n >= 2` bar. The second of the two was read, not skimmed,
and **Yemen is on the excluded list** — with a dated founder note beside it:

> *When Iraq and Egypt were added, Yemen was explicitly considered and excluded by the founder. Editor
> should not propose Yemen-anchored pieces.* — `docs/10_geo_scope.md`, 2026-05-25

A facet page is emitted at **two or more** approved pieces naming a country. So the question *which other
piece names Yemen* answers itself: there is one, and it is served.

---

## 2 · The sweep, and the instrument defect it had to clear first

Every approved English source file was read and its `country` and `countries` fields compared against the
three bands the scope document defines: the **twelve in-scope MENA countries**, the **excluded MENA list**,
and the **reduced-focus geographies** (USA, Canada, Europe, Australia/NZ, where the default is *don't
publish* and an exception needs transferability as its editorial frame).

**The first run of the sweep was wrong and agreed with the artefact anyway, which is the method lesson.**
The frontmatter reader split each file on the **substring** `---`, and
`2026-07-07-netherlands-doorstroomtoets` carries this inside its own `sources[]`:

```
https://www.nieuwsbrievenminocw.nl/.../tijdpad-doorstroomtoets-en-overgang-po-vo-schooljaar-2025---2026-vastgesteld
```

Three hyphens in a URL path. The reader cut that file's frontmatter at character 3,334, found no
`approved:` field below the cut, and dropped the piece — so the sweep ran on **85 of 86** approved pieces.
It was caught because the same loader was validating the facet model against `dist/browse`, and **the model
returned 39 facets against the build's 39, name for name, in both directions, on the wrong population.**

*A validation that passes on a population short by one is a validation that passed for the wrong reason, and
it reads exactly like one that passed for the right one.* The delimiter is a **line**, not a substring.
Repaired, re-validated at 86 approved and 39 of 39, and every figure below is from the corrected reader.

---

## 3 · What the corpus says

### (a) Anchored on an outright-excluded MENA country — **four rows, of which THREE are editorial anchors**

| piece | `country` | edition | served since | reading |
|---|---|---|---|---|
| `2026-07-06-morocco-ecoles-pionnieres` | Morocco | 02 | 2026-07-06 | **ANCHOR.** *"Morocco scaled its pioneer schools from 626 to 4,626 in two years."* The subject is Morocco's own programme |
| `2026-07-07-turkiye-earthquake-school-recovery` | Türkiye | 03 | 2026-07-07 | **ANCHOR.** *"Türkiye counts 14,202 classrooms built against 9,799 lost."* The subject is Türkiye's own recovery |
| `2026-07-07-yemen-teacher-pay-continuity` | Yemen | 03 | 2026-07-07 | **ANCHOR.** *"Yemen counts 193,668 teachers receiving no salary."* The subject is Yemen's teacher payroll |
| `2026-11-26-pisa-2025-three-lists-of-risers` | Türkiye | 06 | 2026-11-26 | **NOT an anchor — a SORT KEY.** `countries: [Türkiye, United Arab Emirates, Montenegro, Qatar, Slovakia]`, and the subject is PISA 2025's three lists. `qa_geo_fields` requires `countries` to contain its own `country`, so a five-country piece must nominate one of the five, and the first was taken. **The founder's own directive names Türkiye inside that exact angle** (*the OECD names Türkiye, the UAE, Montenegro, Qatar and the Slovak Republic*), so this piece was commissioned under a frame that post-dates the scope file (#41) |

**So the breach is three pieces, all from Editions 02 and 03, all served since early July 2026 — 171 and
172 days — and none of them commissioned under the current directive.** All three are well sourced; nothing
in them is false. What is wrong is that they exist.

### (b) Anchored on a reduced-focus geography — **nine rows, and the field is doing two jobs**

Seven are pieces about that system's own policy: the Netherlands' `doorstroomtoets`, New Zealand's NCEA
co-requisite, Poland's provision for Ukrainian refugee children, the US NAEP state-bar study, Australia's
NAPLAN reset, and England twice. The scope document permits these **only on an explicit transferability
frame**, and whether each body carries one is a read this run did not take; it is recorded as measured and
unadjudicated rather than counted as a breach.

**Two are not about those geographies at all. They record an institution's domicile:**

| piece | `country` | what the piece is about |
|---|---|---|
| `2026-12-12-entreculturas-spanish-in-july-english-in-october` | Spain | Entreculturas' annual reports and the months its two language editions appear |
| `2026-12-21-education-cannot-wait-two-totals-one-heading` | Switzerland | a Geneva fund's two totals under one heading, and the forty-six country pages it declares |

**And the pattern is live on the board, not only in the archive.** `2026-12-19-luminos-sixty-two-counters-none-in-the-text`
— **assigned to ship 2026-12-27** — carries `country: United States` with
`countries: [United States, Ethiopia, Ghana, Liberia, Lebanon, Gambia]`, because the Luminos Fund is
incorporated in the United States and its programmes are not. Its pre-flighted **+6** names
`country/ghana` and **`country/united-states`**.

**This is a structural consequence of Edition 09's own founder-set theme and not a drafting lapse.** The
directive asked for *programmes run or funded by foundations, NGOs, faith networks, companies or donors* —
and a funder has a domicile. `country` is read by three consumers as *the geography this piece is about*:
the browse surface, the statistics panel's *countries covered*, and the scope rule. It is being written by
four Edition 09 drafters as *where the register's owner lives*. **Both readings are defensible and the
field cannot hold both.**

### (c) Held rows

**No held row is anchored on an excluded country.** Twelve of the fourteen are UAE or Saudi Arabia or
Palestine; the two exceptions are the domicile cases above. So nothing on the board widens band (a), and
the prospective half of this finding costs the pipeline nothing at all.

---

## 4 · Why no gate of ours could have caught it, and why none is being built

`qa_geo_fields` reads every `country` and `countries` value and asserts **that each resolves in the display
map** in `web/src/lib/i18n-geo.ts`. That map must carry Morocco, Türkiye and Yemen, because the three pieces
render — so the gate is green **because** the pieces are served, which is the opposite question from the one
the scope document asks. *A display map is a superset of a scope list by construction, and a check against
the superset cannot report the subset.*

Nothing in `agents/tools/` reads `docs/10_geo_scope.md`. Forty-three assertions compare a byte against a
byte, a figure against a register, or a specification against an artefact; **not one compares a served piece
against the publication's own editorial perimeter**, because that perimeter lives in a document whose first
line forbids publishing it, and every instrument here was built to check things that are published.

**And a gate is NOT being built, for the reason `qa_prior_publication` states in its own output:** an
assertion whose only repair path runs through a decision this operation does not own cannot be gated. Three
pieces are served; removing them is a founder call (§5); so a scope gate would red every build from the
moment it landed until he answers, which forbids the one action — a push — that could ever clear it. The
sweep is a **measurement**, its method is in §2, and it is re-runnable from this file.

---

## 5 · What is decided here, and what is not

**Not ours.** `docs/10_geo_scope.md` says it in the second sentence: *Any expansion or contraction is a
founder decision (escalate to Manager → Vini), not an editorial judgment call.* Un-publishing a served,
well-sourced piece is also a change to the publication's public identity, which the run skill reserves to
him. **Issue #20 asks him both halves**, with options, consequences, a recommendation and a dated default.

**Ours, and applied today:**

1. **No new commission is anchored on an excluded country.** Prospective, costs nothing — §3(c).
2. **Nothing is unpublished and nothing is retrospectively re-tagged.** Three slugs have been served in two
   editions for 171 days; `approved: false` on them would hand six URLs a 404 where readers and crawlers
   have had 200s since July, which is a harm this operation would own and a decision it does not.
3. **Both assigned flips ship as assigned** — 12-26 row 7, 12-27 row 8. Neither piece is anchored on an
   excluded country, both subjects are a funder's own register, and holding either would strand a day of the
   directive to pre-empt an answer that has not been asked yet. **What changes is that each flip now creates
   its facet page as a decision somebody took rather than as a default of `taxonomy.ts`:** `country/yemen`
   tomorrow, `country/united-states` on Sunday, both written into the assignment table.
4. **A commission whose `country` would be an institution's domicile says so in the brief**, in one line,
   so that the second reading of the field is declared rather than inferred. Written into the standing
   prohibitions.

---

## 6 · The forward question this leaves

A browse facet page is **build-derived and therefore reversible**: it exists exactly while two approved
pieces name its country, and it vanishes when one of them stops. An article URL is not. **So the publication
has two classes of geographic assertion with two different costs of retraction, and nothing anywhere
distinguishes them.** The question for a later run, and it is not today's: *of everything this publication
asserts about a geography — an article URL, a facet page, a `countries` entry, a stats-panel count, a
hreflang cluster — which assertions can be withdrawn by a build and which can only be withdrawn by breaking
a link somebody may already hold?*

---

## 7 · A second internal rule in the same document, also never checked — and this one is the Editor's, not the founder's

`docs/10_geo_scope.md` carries an internal editorial-calendar rule beside the perimeter: **GCC-anchored
pieces should outnumber non-GCC in-scope MENA pieces over any given calendar quarter.** It is explicitly not
a public framing and explicitly a cadence rule. **Nothing has ever measured it.**

Measured today over the served corpus, by **ship date** — the commit that introduced `approved: true`, read
in Asia/Dubai per the 2026-12-04 amendment, never from `date:`:

| quarter | GCC-anchored | non-GCC in-scope MENA | rule met? |
|---|---|---|---|
| **2026-Q2** | **6** | 3 | **YES** |
| **2026-Q3** | **0** | 3 | **NO — not one GCC-anchored piece in a whole quarter** |
| **2026-Q4** (incomplete, 6 days left) | **6** | 6 | **TIE, which is not *outnumber*** |

*(Q2: Bahrain, UAE ×2, Kuwait, Qatar, Oman against Egypt ×2 and Iraq. Q3: nothing, against Palestine,
Lebanon and Syria. Q4 so far: Bahrain ×2, Qatar ×2, UAE, Saudi Arabia against Egypt, Jordan, Iraq ×2,
Lebanon and Palestine.)*

**Q4 resolves itself and the founder's own directive is what resolves it.** Edition 10 is the UAE with the
focus on Abu Dhabi, its window opens 28 December, and **four of its days — 28, 29, 30 and 31 December — fall
inside Q4**, with the opening commit taking two pieces. So five or more GCC-anchored pieces land before the
quarter closes and Q4 ends at roughly **11 against 6**. *No action is needed and none is taken.*

**What is worth carrying is Q3.** A quarter with **zero** GCC-anchored pieces is not a near miss; it is the
rule inverted for three months, and it happened while the operation was shipping Editions 04 and 05 and then
almost nothing. **The failure mode is a run of consecutive non-GCC editions**, which is precisely what a
founder-set five-edition calendar produces when four of its five themes are PISA, China, Latin America and
special programmes. *A cadence rule stated per quarter cannot be honoured by a planning instrument that
works in weeks, unless somebody counts — and until today nobody had.*

**This is the Editor's to act on and not the founder's**, because the document assigns it to the Editor in
its own words (*the Editor should actively cultivate sources … in GCC ministries*) and it is a weighting
rule, not a perimeter. **The actionable form, for whoever builds Edition 11's slate:** Q1 2027 opens with
Edition 10's UAE pieces behind it, so the GCC balance starts strong and **Edition 11 does not need to be a
GCC edition** — but a *second* consecutive non-GCC edition after it would put Q1 on Q3's trajectory, and
that is the point at which the count has to be taken again rather than assumed. Recorded in
`content-drafts/recon/2026-12-25-ed11-door-probe-before-a-theme-exists.md`, which is where the theme
decision will be made from.
