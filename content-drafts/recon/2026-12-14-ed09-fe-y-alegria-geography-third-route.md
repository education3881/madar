# Recon — Fe y Alegría's own geography: the third route to one number

**2026-12-14 (Asia/Dubai), afternoon content run. Edition 09 slate candidate E, ranked FIFTH.** The slate
wrote the test into the candidate: *a third route to one figure is worth a row when the first two agree,
because the interesting outcome is the one where the third does not.*

**THE THIRD ROUTE DOES NOT AGREE, AND THE DISAGREEMENT IS NOT IN THE NUMBER. IT IS IN THE MEMBERSHIP.**

---

## 1. What the register says in prose

Both pages read today say the same figure twice each, in running prose, in the federation's own voice:

| register | http | bytes | served chars | the sentence |
|---|---|---|---|---|
| `https://www.feyalegria.org/donde-estamos` | 200 (301 from the trailing-slash form) | 273,331 | 4,871 | `HOY ESTAMOS PRESENTES EN 23 PAÍSES` and `Trabajamos en 23 países.` |
| `https://www.feyalegria.org/cifras` | 200 (301 from the trailing-slash form) | 100,901 | 13,981 | `una comunidad global de más de 800.000 personas en 23 países` and `la labor que hacemos en 23 países` |

**`Cuba` occurs ZERO times in the served text of either page**, counted.

## 2. What the same page enumerates, read in the markup and not in the stripped text

`/donde-estamos` carries two panels, `PAÍSES FEDERADOS` and `PAÍSES EMERGENTES`, and every card in both
links under the register's own `/pais/` path — *country*. Counted structurally by pairing each card's own
heading with its own `CONOCE MÁS` anchor and then splitting on the panel boundary:

| panel | cards | of those, countries |
|---|---:|---:|
| `PAÍSES FEDERADOS` | **23** | **22** |
| `PAÍSES EMERGENTES` | **6** | **7** |
| both | **29** | **29** |

**The federated panel's twenty-third card is `Fe y Alegría Internacional` itself**, at
`https://www.feyalegria.org/pais/fe-y-alegria-internacional` — the federation, in the `/pais/` namespace,
inside the panel headed *federated countries*. **So the prose figure of 23 equals the federated panel's
CARD count exactly and exceeds its COUNTRY count by one.**

And the emergent panel runs the other way: **`https://www.feyalegria.org/pais/burundi-y-ruanda` is one
card, one `/pais/` path and two countries.** *The register's own country namespace holds one entry that is
not a country and one that is two.*

The twenty-two federated countries, in the page's own order: Argentina, Bolivia, Brasil, Chad, Chile,
Colombia, Ecuador, El Salvador, España, Guatemala, Haití, Honduras, Italia, Madagascar, Nicaragua, Panamá,
Paraguay, Perú, R.D. del Congo, República Dominicana, Uruguay, Venezuela. The six emergent cards: Angola,
Burundi y Ruanda, Camboya, Guinea Conacky, Kenia, Nepal.

## 3. The register's own machine-readable enumeration, which is the control

`https://www.feyalegria.org/wp-sitemap.xml` answers 200 at 913 bytes and names eight member sitemaps,
two of them country post types.

| post type | URLs | what they are |
|---|---:|---|
| `pais_fya` | **30** | the 29 cards above **plus `cuba`** |
| `pais_federado` | **2** | `argentina` and `bolivia`, and nothing else |

**`https://www.feyalegria.org/pais/cuba` answers 200 with 55,816 bytes and 19,899 characters of served
text**, titled `Cuba | Fe y Alegría Internacional` — **a whole country page, four times the served text of
the page that is supposed to list where the federation is, and not linked from it.**

*The register's own sitemap is the instrument that settles this, and it is the one instrument on the host
that no reader consults. A count taken from the page a reader is given reaches 29; a count taken from the
page the machine is given reaches 30.*

## 4. The fourth route, which this publication already holds

**Edition 09's row 1, `2026-12-12-fe-y-alegria-thirteen-years-ten-entries`, enumerated the federation's
organisational chart at its cell 6 on 2026-12-13** and found **23 distinct territories with no duplicate**:
Argentina, Bolivia, Brasil, Chad, Chile, Colombia, **Cuba**, Ecuador, El Salvador, España, Guatemala,
Haití, Honduras, Italia, Madagascar, Nicaragua, Panamá, Paraguay, Perú, República Democrática del Congo,
República Dominicana, Uruguay, Venezuela — the twenty-three entries that are not the `Coordinador General`.

**SO THE TWO TWENTY-THREES ARE THE SAME NUMBER AND NOT THE SAME TWENTY-THREE.**

| | 23 on the organisational chart | 23 on `/donde-estamos` |
|---|---|---|
| Cuba | **present** | absent |
| `Fe y Alegría Internacional` | excluded by construction | **counted as one of the 23** |
| the other 22 | identical | identical |

**The set difference is exactly one member in each direction**, derived both ways with no exception: the
chart's 23 minus Cuba is the panel's 22, and the panel's 23 minus the federation is the chart's 23 minus
Cuba.

---

## 5. The candidate, and what it owes

**E IS FORMED AND IT IS COMMISSIONABLE. Ranked up from FIFTH.** Four registers are read today or held from
row 1 — `/donde-estamos`, `/cifras`, `/wp-sitemap.xml` with two of its members, and `/pais/cuba` — plus the
organigrama this publication enumerated eight days earlier. **The plan's two-register bar is met four times
over and the finding is a set identity rather than a count.**

**The why-now is the register's own**, and it is not a date: the federation states one figure in prose on
two pages, and its own country namespace, its own panels and its own sitemap give three different
populations behind it. *This is not a claim that the federation is wrong about where it is. It is a claim
about what a reader can count and what a machine can count, on one register, today.*

**WHAT A BRIEF ON THIS CANDIDATE MUST FORBID, written now so no cell has to rediscover it:**

1. **No claim that the federation is absent from Cuba, or present in it.** `/pais/cuba` answers 200 and
   this desk has not read it. **The piece is about the LISTING and not about the presence.** *A page that
   exists and is not linked is a fact about the listing; what the federation does in Cuba is a fact this
   recon did not read.*
2. **No claim about WHY Cuba is unlinked.** No haste, no policy, no politics, no omission alleged.
3. **No arithmetic that makes 23 into 22 and calls one of them right.** Both counts are the register's
   own, taken by the register's own instruments, and the piece reports the three populations and the one
   set difference.
4. **Every count must be taken in the MARKUP as well as the stripped text**, because the panel boundary is
   an element boundary and a tag-stripped reading cannot represent one. *This run met that class twice
   today on two other rows; it is now a standing precondition of any count on this host.*
5. **`pais_federado`'s two URLs may be reported and nothing may be built on them.** Two entries in a post
   type whose siblings hold thirty is a register artefact, not a finding about the federation.
6. **Row 1 owns the `Cifras` page's figures and the organigrama's zero.** This candidate may take the
   organigrama's 23-territory LIST as a comparand, which row 1 already published, and may take no other
   figure from `Cifras` at all.

**WHAT THIS RECON HANDS ROW 1, WHICH IS THE URGENT HALF.** Row 1 stands at 7 of 8 and its flag moves on
2026-12-21. Its body says the chart's twenty-three entries *are the independent check on the only figure
this piece takes from the `Cifras` page — the 23 países that page claims*, and closes *Two of the
federation's own registers, one number.* **That is true of the NUMBER and it invites the inference that the
two twenty-threes are the same twenty-three, which §4 shows they are not.** The sentence is qualified in
both editions in the same commit as this recon, with the set difference named — **because row 1's cells 5
and 6 are closed and nothing but its flag is left, so a qualification found today is said now or never.**
