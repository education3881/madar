# Editor's verdict — 2026-12-10-peru-umc-named-and-refused

**Cell 3 of 8. Edition 08, row 5. Judged 2026-12-10 (Asia/Dubai).**
**Verdict: PASS, with THREE corrections applied in-run.**

---

## The spine was re-derived at this cell by a SECOND instrument, and the second instrument was WRONG

The draft's central chapter figure is *Peru stands 70th of 91*. This desk re-derived it by a route that
shares no step with the drafter's: **no table parsing at all**, just a regex over the chapter's flattened
text walking `score country` pairs in document order.

**It returned 66, not 70.** Four off — close enough to read as a confirmation, which is what makes it
dangerous.

**The disagreement was run down to the instrument and not to the figure.** Route 2 recovered **89 pairs
where the table has 91 rows**, and the names it lost are the diagnosis: **eighteen names, and every single
one is MULTI-WORD** — `B-S-J-Z (China)`, `Chinese Taipei`, `United Kingdom`, `New Zealand*`,
`United States*`, `Hong Kong (China)`, `Türkiye`, `Slovak Republic`, `United Arab Emirates`, `Viet Nam`,
`Brunei Darussalam`, `Costa Rica`, `Saudi Arabia`, `El Salvador`, `North Macedonia`, `Dominican Republic`,
`Palestinian Authority`, **`Kurdistan Region (Iraq)`**. Route 2's lookahead terminated a name at its first
internal capital, so it could not hold a name made of two words.

**Route 1 then closed its arithmetic three ways, which route 2 never did:** 91 data rows in 92 table rows;
**69 above 406, exactly 1 equal to it (Peru), 21 below, and 69 + 1 + 21 = 91**; the column verified
monotonically descending end to end; and **91 distinct names for 91 rows**, so no name is double-counted
and none is missing.

**The figure stands at 70 of 91 and it is now the best-evidenced number in the piece.** *A re-derivation
that disagrees is worth more than one that agrees, and only if you diagnose it: route 2's answer was
plausible, arrived by a different method, and was produced by a pattern that silently dropped eighteen
education systems — two of which this publication has written whole pieces about.* #163's family again,
and the costly direction of it: **an instrument that cannot represent part of its population reports a
number about the part it can.**

## The five tests

**Test 1 — every figure read from a named register.** PASS. Eighteen figures, each traced. All four
reachability claims were **re-requested at this cell** and all four reproduce: `gob.pe/27264` **404 at
34,833 B**, `gob.pe/institucion/minedu` **404 at 34,833 B**, `umc.minedu.gob.pe` **403 at 19,283 B**,
`gob.pe/minedu` **200 at 298,853 B** — byte-identical to the draft's own readings. The 22-of-3,772 cell
count was recounted by a second predicate and returns 22.

**Test 2 — house voice.** PASS. The opening — *Peru's Ministry of Education does not have a website. It
has a tenancy* — is the sharpest line in the piece and it is a fact, not a flourish.

**Test 3 — the hedge travels.** PASS, and this is the piece's strongest discipline. The 403 is stated as a
fact about a door in four separate places, and the body says in its own words that *a refusal is a fact
about a door* and that *this piece says nothing about what is behind it*. **Ruling 2 is not merely obeyed,
it is explained to the reader.**

**Test 4 — the reader is told what is not known.** PASS. Three absences are claimed, all about pages read.
The directory's seventeen is bounded in the body and in the annotation, and the `Directorio completo` is
named as unopened.

**Test 5 — it earns its length.** PASS at 1,071 words.

## THREE CORRECTIONS APPLIED IN-RUN

1. **`Pisa 2022` was described as *the* link about an international assessment.** On the two pages read
   that is true; stated unqualified it is a claim about the whole tenancy, which has a search and a
   `Normas y documentos` tree nobody here opened. **Now scoped to the `Enlaces directos` block of the two
   pages read.**

2. **The dek said the office *refuses this reader as an attack*, which attributes the sentence to the
   office.** The sentence is the WAF vendor's, printed by the host. **Repaired to name the host.** *A
   refusal served by an edge appliance is not a statement by the institution behind it, and the GCC run's
   furniture lesson applies to error pages too.*

3. **The closing paragraph implied the mention/subject distinction was a judgment.** It is a derivation —
   `grep -l '^country: Peru'` returns zero — and the body now says which it is.

## The seven axes

| axis | reading |
|---|---|
| Spine | **One finding in three measured parts.** The strongest this edition has commissioned since row 1. |
| Evidence | Five first-party captures plus one archived chapter reproduced to the byte. |
| Register fidelity | 11 of 11 quoted spans exact against three separate populations. |
| Absence discipline | Zero claimed about Peru; three about pages read, each named. |
| Denominators | Bounded in three places: 17 of a page, 22 of 3,772, 70 of 91. |
| Named humans | Two, with posts; **#86 from the register's own `Jefa`.** |
| Length | 1,071 words, in band. |

## PASS — to the Arabic Editor at cell 4

**Carry:** every Spanish span with its own `lang`, and the register's `Jefa` as the ground for every
reference to Andrea Nieto García. The WAF sentences are **English on an English-language error page** and
stay English, marked with their `lang`, glossed in Arabic prose — they are not a Spanish register's words.

**Do not carry:** guillemets around any Spanish or English span. **The correct count of «…» around a
register's own words in this piece's Arabic body is ZERO**, for the same reason as the Chile row.

**And carry the terminal-punctuation rule as an INSTRUMENT, not as a rule.** This row's brief wrote that
rule at cell 1 and **this desk broke it at cell 2, twice, in the first body written after writing it.**
Cell 4 must re-assert every span against the captures all at once, not span by span.
