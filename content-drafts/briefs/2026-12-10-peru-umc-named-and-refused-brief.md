# Editor's brief — Peru: the measurement office, named on one register and closed on its own

**Cell 1 of 8. Edition 08, row 5. Commissioned 2026-12-10 (Asia/Dubai) by the morning content run.**

- **EN title:** *A name, an extension, and a host that calls a reader an attack*
- **AR title:** «اسمٌ ورقمٌ فرعيٌّ، ومُضيفٌ يَصِفُ القارئَ بالهجوم»
- **Slug:** `2026-12-10-peru-umc-named-and-refused`
- **Target:** 1,000–1,300 words. `country: Peru` · `region: LatAm-Caribbean` · `edition: 8`
- **It may NOT ship before Monday 2026-12-14**, the first day of Edition 08's window.

---

## Why this candidate, and why today

Slate candidate **H**, ranked eighth of nine. **It was reached in the prescribed order and not by preference.**
The 2026-12-10 door recheck closed candidates **D (Costa Rica)**, **G (Dominican Republic)** and
**F (Colombia)**, and its own closing line bound the next commissioning run to *ask all three again before
it reaches for candidate H or I*. **All three were asked again this afternoon and all three are still
shut** — and the second reading is the more useful one:

| door | 12-10 morning | 12-10 afternoon | reading |
|---|---|---|---|
| `www.mep.go.cr/` | 403, 5,655 B | **403, 5,655 B** | byte-identical six hours later |
| `www.mep.go.cr/…/estadisticas-educativas` | 403, 5,655 B | **403, 5,655 B** | byte-identical |
| `www.ministeriodeeducacion.gob.do/` | 500, 12,114 B | **500, 12,114 B** | byte-identical |
| `…/consulta-resultados-de-pruebas-nacionales` | 500, 12,182 B | **500, 12,155 B** | 500, 27 bytes apart |
| `www.icfes.gov.co/` | 403, 118 B | **403, 118 B** | byte-identical, 27 characters |

**The morning recheck called all three transient shapes. Two readings six hours apart returning IDENTICAL
byte counts are not weather.** That is not a finding this piece carries — it is the reason this piece
exists rather than a Costa Rican one, and it goes in the next slate as a correction to the recheck's own
closing judgment. *A 403 that is byte-identical across two readings is a rule, not a cloud.*

Candidate **I** was then walked rather than ranked around, because the slate said its two unopened paths
were worth a commissioning run's first twenty minutes. They were opened: `pcentrales.anep.edu.uy` answers
200 with **2,327 characters**, `www.dgeip.edu.uy` answers **200 with 293 bytes and FIVE characters** — the
`abegs.org` shape at a third address — and both Mexican doors are still 404. **Candidate H is the stronger
door by an order of magnitude**, and it is the one with a finding behind it.

## Peru's coverage, DERIVED and not remembered

**`grep -l '^country: Peru'` over both editions returns ZERO, and over `content-drafts/drafts/` zero, and
no slug in the corpus contains `peru`.** So this is **the first piece this publication has commissioned on
Peru**, a geography in scope since 2026-05-25.

**One qualification, and it is the reason this was derived rather than asserted:** Peru is *mentioned* in a
served body. `2026-06-08-sierra-leone-tsc-teacher-matching` prints *"Peru, Chile and Brazil"* and a clause
about Peruvian teachers ranking ten or more in a deferred-acceptance match. **So the true claim is the first
piece ON Peru, not the first mention of Peru**, and the body must say the former. *This is the Iraq lesson
executed in advance rather than repaired afterwards: five artefacts called that piece the first on Iraq
because nobody ran one grep over one directory. The grep is in this brief because it cost one command.*

## The finding, in three parts

**The Ministry of Education has no register of its own.** It is a tenant of **`gob.pe`**, the
whole-of-government platform, and `https://www.gob.pe/minedu` answers 200 with 298,853 bytes and
**15,195 characters** of served text that are almost entirely navigation and service blurbs — a service
catalogue, with no dated news register and no publications index on its front page.

**1. Its one promoted link about an international assessment is a 404.** The front page's *Enlaces
directos* block carries a link whose text is **`Pisa 2022`** and whose href is **`/27264`** — a bare numeric
path, not a slug. The link appears **three times on the front page and twice on the `…/tema/estudiantes`
category page**, which is five occurrences of one href across two pages. *The multiplicity is furniture:
the platform prints its menu more than once per document, and the GCC piece's lesson binds here — separate
the population from the furniture before counting.* **`https://www.gob.pe/27264` answers HTTP 404 with
34,833 bytes and 530 characters of served text**, whose `<title>` is the platform's generic *Plataforma del
Estado Peruano* and whose visible text is the platform's own footer directories. **A hard 404, not a soft
one**, and nothing on the page says anything is missing.

**2. The office that runs the national learning assessment refuses this reader as an attack.** The
**Oficina de Medición de la Calidad de los Aprendizajes (UMC)** has its own host, and
**`http://umc.minedu.gob.pe/` answers 403 with 19,283 bytes and 161 characters**. The served text is not a
ministry page and not a generic error — it reads **`Attack blocked by web application protection`**,
**`Check Point's CloudGuard WAF has detected an attack and blocked it`**, and an **`Incident Id`**. The
https form of the same host returns **no response at all** at a 30-second timeout.

**3. And the same ministry names that office's head, with her extension and her email, on a page that
answers.** `https://www.gob.pe/institucion/minedu/funcionarios` answers 200 with 199,818 bytes and
**8,523 characters**, and among its officials is **Andrea Nieto García, `Jefa de la Oficina de Medición de
la Calidad de los Aprendizajes`**, with a telephone extension and an address at the ministry's own domain.

**So the office is reachable as a person and unreachable as a publisher, and both facts are published by
the same ministry on the same platform on the same afternoon.** That is the piece.

**A fourth structural fact, for the body's own measurement section rather than its spine:**
**`https://www.gob.pe/institucion/minedu` — the PARENT of the live `/funcionarios` page — is itself a 404**
with the same 34,833 bytes as the dead PISA link. A live child under a dead parent is a property of a
platform that addresses pages by number.

## The Editor's standing condition: MET, and on seventeen names

**Seventeen named humans with their posts, in the present tense, on a reachable non-OECD register read
direct from this runner with no archive in the loop.** Among them: **José Antonio Chang Escobedo**,
*Ministro de Educación*; **Miriam Janette Ponce Vertiz**, *Viceministra de Gestión Pedagógica*;
**Lorena Gavilano Iglesias**, *Secretaria General*; and **Andrea Nieto García**, *Jefa de la Oficina de
Medición de la Calidad de los Aprendizajes*, who is the one the piece turns on.

**#86 is satisfied by the register's own grammar and not by inference from any name.** Spanish job titles
are gendered and this register uses both forms: **seven of the seventeen posts are feminine**
(`Viceministra`, `Secretaria`, four × `Jefa`) and ten are masculine (`Ministro`, `Viceministro`,
`Secretario`, seven × `Jefe`). *A register that writes `Jefa` has stated a gender in its own words, which
is exactly the evidence #86 asks for and the only kind it accepts.*

## FOUR RULINGS, BINDING ON THE DRAFT

1. **THE DENOMINATOR OF THE DIRECTORY IS NOT SEVENTEEN AND THE BODY MAY NOT IMPLY IT IS.** The page carries
   **20 `Anexo` rows** and links to a **`Directorio completo`** that this desk has not opened. So seventeen
   is *the officials this page names with a post that this desk could parse*, not the ministry's complement.
   **No count of officials may be load-bearing**, and the body may not say the directory is complete or
   name a total. #111's denominator discipline, and #57: count against the population the page has.

2. **NO ABSENCE MAY BE CLAIMED ABOUT PERU, ONLY ABOUT THE PAGES READ.** The body may say the ministry's
   promoted `Pisa 2022` link is dead and that the UMC host refuses this runner; it may **NOT** say Peru
   publishes no PISA 2025 reading, that no Peruvian assessment results exist, or that the UMC publishes
   nothing. **A refusal is a fact about the door and never about what is behind it** — and the 403 means
   this desk has seen nothing behind it at all. The 2026-12-02 Kurdistan ruling at a second register.

3. **PERU'S PISA 2025 STATUS IS OUT OF SCOPE UNLESS THE CHAPTER IS READ THIS WEEK.** The temptation is to
   contrast `Pisa 2022` with the 2025 cycle this publication has shipped sixteen pieces on. **That
   contrast requires knowing whether Peru is among the chapter's ninety-one systems, and this desk has not
   checked.** Either the drafter reads the chapter's own table rows and states Peru's position from them,
   or the body says nothing about PISA 2025 and rests on the dead link alone. **It may not rest on this
   desk's memory of a table**, which is #57 and the GCC piece's lost title.

4. **THE FIVE OCCURRENCES OF `Pisa 2022` ARE FOUR INSTANCES OF FURNITURE AND MUST NOT BE COUNTED AS
   EVIDENCE OF PROMINENCE.** One href, printed by a duplicated menu. The body may say the link sits in the
   *Enlaces directos* block on both pages read; it may not say it appears five times as if that were
   emphasis. The GCC piece's own repair, applied before a sentence is written.

## A methodological note the drafter should carry into the body's own account of its method

**This desk's first pass over the directory found THIRTEEN officials and hid FOUR, and all four are
women** — because the pattern matched `Jefe` and not `Jefa`, and `Secretari[ao]` was written as `Secretario`.
**One of the four is Andrea Nieto García, the single most load-bearing name on the page.** The piece's spine
survived only because the second pass was run.

*An instrument's silence about a property it does not extract is not evidence that the property is absent
(#163) — and here the property was a feminine morpheme, so a regex written in one gender returned a
directory in one gender. The error was not a miscount; it was a pattern that could not see what it was
pointed at.* **This belongs in the body if the body describes how the directory was read, and it belongs in
the verdict either way.**

## Rails

**To be written at cell 2 and re-counted from disk at cell 8, because a rail cap is a property of the board
on the day.** Candidates, all `approved: true` as of today: `2026-07-07-chile-simce-return` (**but see the
warning below**), `2026-06-25-brazil-crianca-alfabetizada`, `2026-05-31-uruguay-eduia-lab-ceibal`,
`2026-11-28-uruguay-pisa-2025-own-account`, `2026-06-08-sierra-leone-tsc-teacher-matching` (the one served
body that mentions Peru).

**WARNING, CARRIED FORWARD FROM THIS ROW'S SIBLING:** `2026-07-07-chile-simce-return` has room for exactly
**3** and is already named by **3** held rows. **This row must not take it.** The Chile row's own brief
recorded the same warning this morning and the margin has not widened since.

## What cell 2 owes

1. The chapter decision under ruling 3, made explicitly and written down either way.
2. The `Directorio completo` link opened, or a sentence saying it was not and why the count is bounded.
3. Both annotations exhaustive, with every byte count, character count, status code and digest as read.
4. Every Spanish span exact against served bytes, asserted with whitespace collapse and no other
   normalisation — **and asserted ALL AT ONCE rather than span by span.** The Chile row's cell 5 found five
   defects of one class this afternoon that its cell 4 had twice declared repaired.
5. The terminal-punctuation rule, stated here because it has now cost two cells in one day: **a full stop
   that this publication writes goes OUTSIDE the quotation.** The register continues; our sentence ends.

---

## RULING 3 DISCHARGED AT CELL 1, AND IT CHANGES THE PIECE

**The chapter was read rather than remembered, and Peru is in it.** Read from the capture this operation
already keeps a source index for (`agents/guidebook/2026-11-27-oecd-pisa-2025-volume-i-chapter-2-source-index.md`),
capture timestamp **`20261104162528`**.

**The capture reproduced to the byte, thirteen days after the index recorded it: 2,426,000 bytes, sha256
`e5a429b011ff90e5676417dda3cf5358b2f72b940ee068fae3faa96a6f068a71`, matching the index exactly.**
*And the first attempt did not: `curl` returned **279,017 bytes**, which is the index's own recorded
`raw gzip` figure — the index warned in writing that the capture has three objects and that a future
reading must not mistake one for another, and it caught this desk doing exactly that within one minute.
#161 paying for itself: name the object you measured.*

**Peru is named in 22 of the chapter's 3,772 table cells.** The readings the draft may use, each derived
here from the table's own rows:

- **Science mean 406.** The mean-score table holds **92 table rows and 91 DATA rows**, in descending order,
  verified monotonic. **69 systems score above 406, the 406 is unique, so Peru is 70th of 91.**
  *Counted from data rows and not table rows, because the Iraq piece published 87th for 86th by counting a
  header as a system.*
- The chapter's own list of systems **not statistically different** from Peru: *Colombia, Cyprus,
  Azerbaijan, Brazil, Jordan*.
- **AND THE SHARPEST FACT IN THE CHAPTER ABOUT PERU IS A SINGLETON THE OECD PRINTS IN WORDS:**
  *"For example, in science, the inter-decile range widened significantly in 24 countries and economies;
  narrowed significantly in one (Peru); and did not change significantly in the remaining
  countries/economies for which comparable data for 2022 and 2025 are available"*. **Twenty-four widened.
  One narrowed. The OECD names it in parentheses.**

**SO THE CONTRAST RULING 3 WAS WORRIED ABOUT IS NOT ONLY AVAILABLE, IT IS THE PIECE.** The OECD's own
chapter discusses Peru across twenty-two table cells and singles it out as the single system whose spread
of attainment narrowed — **and the Peruvian ministry's one promoted link about an international assessment
reads `Pisa 2022` and is a hard 404, while the office that would publish a 2025 reading refuses this reader
as an attack.**

**RULING 3 IS REPLACED BY RULING 3a, AND IT IS NARROWER AND STRICTER:**

3a. **Every chapter figure in the body is one of the four derived above, cited to the capture's own
    fourteen-digit timestamp (#161), with the object named.** The body may **NOT** say the ministry has not
    published Peru's 2025 result, has not reacted, or is silent — **ruling 2 still binds and the 403 is why**:
    this desk has seen nothing behind the UMC door and a refusal is a fact about the door. **The permitted
    sentence is about the two pages read and the one dead link**, beside what the chapter prints. *The
    tension the piece lives on is between a chapter that says a great deal and two ministry pages that offer
    a reader one route, which is dead — not between a chapter and a silence nobody here has observed.*
