# Editor's five-test verdict — `2026-12-11-dominican-republic-three-sittings-two-years-no-aplica`

**Cell 3. 2026-12-11 (Asia/Dubai), morning content run. Verdict: PASS WITH FOUR REPAIRS, all applied
in-run, plus THREE corrections to artefacts outside the piece.**

**Stated first, because it is the limit of this verdict: cells 1, 2 and 3 of this row were all run by this
desk on one morning.** The brief, the draft and this judgment are one hand's work, and the independence
this piece is entitled to is cell 6's. *The 2026-09-06 rule — drafter is not verifier — is the only
structural independence on the board today, and this cell says so in writing rather than letting the row's
speed imply three readings where there was one.*

## 1. Test 1 — Sourcing reality. **PASS, and re-run rather than accepted.**

All **eight** cited addresses were re-fetched at this desk with a **different user agent** from the one cell
2 used (`MadarEditorCheck/1.0` against `MadarSourceCheck/1.0`), and each was checked against a needle chosen
to fail if the address had started serving something else:

| cited address | status | bytes | needle | present |
|---|---|---|---|---|
| service page | 200 | 82,870 | `Consulta Resultados de Pruebas Nacionales` | yes |
| certificate form | 200 | 26,076 | `drpConvocatorias` | yes |
| `/Scripts/Inicio/Index.js` | 200 | 5,945 | `getConvocatorias` | yes |
| `/bundles/Utility` | 200 | 7,198 | `JsonCalls/getConvocatoria` | yes |
| `JsonCalls/getPeriodosEscolares` | 200 | 1,401 | `PERIODO 1992` | yes |
| `JsonCalls/getConvocatoria` (2009) | 200 | 128 | `Quinta` | yes |
| front page | 200 | 94,887 | `Ministerio de Educaci` | yes |
| `/comunicaciones/noticias/todas` | 200 | 79,851 | `427` | yes |

**Eight of eight resolve, at a second desk, under a second agent, to the documents the piece claims.** Every
byte count matches cell 2's to the digit. **Five of the eight also match on digest and three do not — and
that disagreement is REPAIR 1 rather than a doubt about the sources.**

**REPAIR 1 — the piece cited a sha256 for three pages as if it identified a document, and on those three it
identifies a request.** The three HTML pages returned the same byte count and a different digest between
cell 2 and this cell. The cause was measured, not guessed: two readings of the front page one second apart
differ in exactly three places, each of fixed or near-fixed width — a **40-character** Laravel
`csrf-token` meta, a Cloudflare obfuscation of the ministry's own email address whose cipher key changes,
and a `__CF$cv$params` block. **The last of those carries a clock.** Its `t` field is a base64 unix
timestamp: `MTc5Njk1NDgzMg==` decodes to `1796954832` and `MTc5Njk1NDgzNA==` to `1796954834` —
**2026-12-11 02:07:12Z and 02:07:14Z**, two seconds apart, which is the interval between the two fetches.

*This is ruling #172, filed by the 2026-12-11 research function against a different register and by a
different mechanism — a fixed-width challenge token there, a base64 unix timestamp here — reproduced
independently on the same day at a second host. A content hash can be a reading of an instant rather than an
identity of a document, and this piece had three of them.* **All three annotations now say so with the
mechanism beside them, and the body carries the finding in its own closing paragraph.** The five addresses
that are byte-identical across both desks — the form and both scripts and both JSON endpoints — carry no
such element, and the annotation says that too.

## 2. Test 2 — Specificity. **PASS ON PLACE AND TIME. THE NAMED-HUMAN LIMB FAILS, AND THIS CELL ACCEPTS IT
RATHER THAN EXPLAINING IT AWAY.**

Place and time are met past argument: a thirty-five-year list from `PERIODO 1992` to `PERIODO 2026`, two
named years that return `No Aplica`, two named years whose fourth sitting is called the fifth, and two
reader comments dated 9 and 10 December 2026. **The piece cannot be relocated by find-and-replace.**

**No human is named, and the reason is the opposite of Costa Rica's on 2026-12-10.** That row read seven
paths looking for a person with a post and found none. This register names its minister on its news index —
and **naming him here would be the decorative presence Test 2 excludes**, because every appearance is an
occasion and none is about the national examinations.

**REPAIR 2 — the count was wrong in three artefacts and is now right in all three.** The brief and the
recon both said the minister is named in **four** of the ten December items. Counted two ways at this desk —
`De Camps` occurs **three** times over the whole served bytes, and attributing each occurrence to its own
dated block gives items **2, 3 and 7**, an editorial council, a reforestation day and a Christmas lunch.
**The fourth came from a `title=` attribute reading *Ministro de educación*, which names the POST and not
the person.** And `title=` is exactly the channel this register hides its headlines in — the channel a
previous run's tag-stripper could not see and this run built an extractor for. *So the instrument built to
SEE the headlines is the instrument that produced the overcount: it read a count of a TITLE as a count of a
NAME.* Corrected in the recon, the brief and the piece's own annotation.

**REPAIR 3 — the body now states the bound, which is the Costa Rica precedent's requirement.** Cell 2's
draft simply had no official in it and said nothing about why. The body now says the piece names none, that
the minister is named in three of ten items on that index, what the three are, and that a name borrowed from
one of them would be decorative. **A reader can now check the decision instead of inferring an oversight.**

## 3. Test 3 — The "why now" test. **RETURNED AND REPAIRED IN-RUN.**

Cell 2's draft reached the dated reader comments in its sixth paragraph. **Test 3 asks the reader to know by
paragraph two.** The why-now here is not the thirty-five-year list, which has presumably stood for years; it
is that **people were asking this page for the third sitting's result on 9 and 10 December 2026**, two days
before this piece was written.

**REPAIR 4 — two sentences added immediately after the quoted requirement**, naming the comment box and the
two dates, before the piece explains anything. The full quotations stay where they were.

## 4. Test 4 — The dignity check. **PASS AFTER ONE REPAIR, AND THE REPAIR IS THE WHOLE TEST.**

The two reader sentences are public comments on a government page and no name is attached to either in this
piece. Cell 2's draft then added, in the body: *The misspelling is the reader's.* **That sentence serves
provenance and points at a stranger's error in a published article.** The provenance duty is real — this
publication must not be read as having introduced `aunuqe` — but the body is the wrong place to discharge
it.

**The quotation stays verbatim**, because the house rule is the source's own grammar over a firmer
paraphrase, and the body's note becomes *Both are quoted as the page serves them.* **The explicit statement
that `aunuqe` is the reader's spelling now lives only in the annotation**, where it is a provenance row.
*A quotation discipline that protects a register's wording must also protect a stranger's.*

Nothing else in the piece describes a person. The two years that return `No Aplica` are 2020 and 2021 and
**the piece gives no reason for them**, which is ruling 2 of the brief and is also the dignity test: a
reader can infer, and this desk may not assert a cause for an entire country's examination years from a
dropdown.

## 5. Test 5 — Fit with the long arc. **PASS.**

This is the publication's established genre — a register read in served text, with the finding in what the
register does and does not print — and it is the **third** consecutive Latin American row to carry it, after
Brazil's four dead links and Peru's refused host. **What it adds to the arc is a channel.** Georgia's piece
of 2026-11-30 reopened a door this desk had called a wall by reading the register's own JSON; this piece
reads a form's own JSON to recover an enumeration no HTML on the site carries. *That is now a method with
two instances and a rule beside it: an empty select is a property of a shell.*

## 6. The envelope, raised rather than the corrections cut

The brief set 1,000–1,300 words. Cell 2 closed at **1,294**. The four repairs took it to **1,440**, and two
trimming passes over the prose that carried no measurement brought back nothing further without losing a
fact. **The envelope is raised to 1,450 and the overrun is 140 words of correction.** *The 2026-11-29
Brunei cell 7 took a 146-word overrun rather than cutting a correction to fit an envelope, and the reasoning
has not changed: an envelope is a judgment about the reader's time and a repair is a judgment about whether
the piece is true.*

## 7. What cell 4 owes, and what cell 6 must not take on trust

1. **Arabic composition, not translation**, and `Dominican Republic` is already in `COUNTRY_AR` as
   «جمهورية الدومينيكان», pre-paid at cell 2 — so cell 8 owes no vocabulary.
2. **Every Spanish diacritic in every channel, the annotation included.** Cell 2's annotation was written
   ASCII-folded and repaired inside the same cell; the Arabic annotation must not reintroduce it. *The
   Uruguay flip of 2026-11-30 cost six repairs of exactly this class and the Chile row seven.*
3. **The three readers' alphanumeric strings are not reproduced in the Arabic either.** Brief ruling 6.
4. **Cell 6 must re-run all thirty-five `getConvocatoria` calls itself.** This desk ran them twice, at cells
   2 and 3, and both runs are this desk's. The five-digest grouping — 24, 6, 2, 2, 1 — is the finding's only
   internal control and it has never been checked by a second desk.
5. **Cell 6 must also re-count the two zeros on the front page and the news index**, which is the one claim
   in the piece shaped like an absence, and re-read the `convocatoria` five-way split on the service page by
   locating each occurrence rather than by totalling.

## VERDICT

**PASS WITH FOUR REPAIRS, applied in-run in the English draft, plus corrections to the brief and the recon.
Proceed to cell 4.** The row stands at **3 of 8** and **may not ship before Monday 2026-12-14**; its day is
**2026-12-20**, the one day of Edition 08's window that the board's other six rows leave bare.
