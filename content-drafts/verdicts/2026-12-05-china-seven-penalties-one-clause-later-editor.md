# Editor's five-test verdict — `2026-12-05-china-seven-penalties-one-clause-later` · cell 3 · 2026-12-05

**PASS, with FOUR repairs applied in-run and ONE REGISTER ADDED.** Judged by the 2026-12-05 evening
content run, immediately after the same run wrote the draft at cell 2.

## The independence this piece is going to get, stated before the verdict

Cells 1 and 2 were closed by two different runs of 2026-12-05 — the daily run commissioned it, this run
drafted it — and **this cell was closed by the drafting run itself.** That is not independence and this
verdict does not claim it. What it claims is a **different operand**, which is the only thing a same-desk
cell can honestly offer:

- Cell 2 read four registers through one extractor and wrote the piece from them.
- **This cell re-fetched all five registers over fresh connections with a different client string, and
  re-derived the piece's two load-bearing measures by a different route** — a tag-strip of the raw decoded
  HTML rather than the structured extractor, over a differently-described span.

**That difference is what found the defect in repair 1.** The 2026-09-06 rule stands: the Verifier at cell
6 must be a different run, and the independence of cell 6 is the only independence this piece will have.
This verdict says so in writing, as the Malaysia row's Arabic gate did on 2026-12-04.

## Test 1 — Sourcing reality. **PASS, by machine.**

All five cited URLs re-resolved from the network at this desk with the client string
`Madar editorial verification desk`:

| URL | http | bytes | redirects |
|---|---|---|---|
| `…/t20230912_1079788.html` (Order No. 53) | 200 | 40,824 | 0 |
| `…/t20260901_1448494.html` (the signed article) | 200 | 30,808 | 0 |
| `http://ar.moe.gov.cn/` | 200 | 21,636 | 0 |
| `http://en.moe.gov.cn/` | 200 | 21,241 | 0 |
| `…/documents/laws_policies/` and its three `index_N.html` | 200 | 13,421 / 14,277 / 13,744 / 13,881 | 0 |

**All four of cell 2's fetches are BYTE-IDENTICAL to this cell's**, compared whole rather than by digest —
`sha256` on the order's two readings is the same `89009ea0…` — so the operand did not move between the
drafting and the judging, and the http form is the citable one: zero redirects on every request.

**Every quoted span re-verified against this cell's own bytes: 103 maximal CJK runs and 3 Arabic runs,
each found verbatim in one of the five registers. Zero failures.** The only non-Latin run in the file that
is not in a register is `سكون`, the house word on the hero caption, which is this publication's own
furniture and not a quotation.

Named sources: five pages of one institution, the Ministry of Education of the People's Republic of China,
on its own four-language portal. No third party, no aggregator, no archive in the loop.

## Test 2 — Specificity. **PASS.**

Place: China, named, with the instrument's own geography of competence — county level and above, designated
province by province. Time: four dates on the instrument and one on the article, all five printed by the
registers. Named human: **怀进鹏 / Huai Jinpeng**, and he is the opposite of decorative — the whole piece
is the pairing of a document he signed with a document he wrote, and it collapses if he is not the same
person in both. He is met in the signature block, in the byline, and in three languages on the ministry's
own portals.

This piece cannot be relocated by find-and-replace. Its spine is one instrument's internal
cross-references.

## Test 3 — Why now. **FAILED AS DRAFTED. REPAIRED IN-RUN, AND IT WAS THE DRAFT'S REAL WEAKNESS.**

The draft reached its hook — *three years and nine days later* — in its ninth section. Paragraphs one and
two were structure: chapters, articles, a character count. **By paragraph two a reader did not know why
this was in front of them today**, and under this rubric that is a return.

Repaired rather than returned, because the repair is one paragraph and the material for it was already read
and verified. The new paragraph two states the three things that make the pairing current, each from a
register read today: the order **sets a date it takes effect and no date it stops**; the signed article is
**three months old** and names the order's subject **once in 5,101 characters**; and a reader going to the
ministry's own English register for the order **will not find it**, on the evidence of an enumerated
population rather than a keyword sweep.

*The hook was in the piece and it was in the wrong place. That is a Test 3 failure and not a Test 1 one,
and it is worth separating: nothing was wrong with the reporting.*

## Test 4 — The dignity check. **PASS.**

The piece reports an instrument and a count. It characterises nothing — not the government, not the
politics, not the party, not the training market, not the families in it. The brief's prohibitions were
checked one by one against the body:

- **No enforcement outcome.** Checked by reading every sentence of the closing section: the duties in
  Articles 38, 40 and 41 are reported as duties, and the body says in its own words that neither is an
  output.
- **No inference from the count.** The body says *two documents are two documents* and *this publication
  reports both and joins them no further*. No sentence says the ministry has moved on, de-prioritised
  anything, or changed course.
- **The age-three floor** attaches to the child recruited, in the body's own sentence, with the register's
  clause quoted whole above it.
- **The seventh category** is reported as an open clause in the body and again in the annotation.
- **The Arabic biography** is used for the name and the post and nothing else. Birth month, ethnicity,
  party membership and academic titles are on that page and are in neither edition.
- **The author note** `（作者为教育部党组书记、部长）` is quoted in the annotation as the register's own words
  and the body names him by the post in the order's signature block, 教育部部长.

Would a senior Chinese educator or regulator read this as accurate and fair? The sharpest fact in it —
Article 16's sixth aggravating circumstance, the in-service school teacher — is reported as the article's
own enumeration, in the register's words, with no comment of any kind attached. Yes.

## Test 5 — Fit with the long arc. **PASS, strongly.**

This is the first piece this publication has ever read a mainland Chinese government register for, and the
method is the house method rather than a new one: enumerate the population, run the controls, count against
the population and never against a summary. It opens Edition 07 on a primary instrument in the state's own
language, and it dissolves #101's forced rendering by taking a name from the owner's own Arabic page.

## The four repairs, with their causes

**1. A MEASURE WHOSE STATED BOUNDARY WAS NOT THE BOUNDARY IT WAS MEASURED OVER.** The draft said *5,811
Chinese characters from the opening of its first chapter to the end of its last article*. This cell
re-measured from 第一章 and got **5,799** and **70** occurrences of 处罚, against the draft's 5,811 and 71.
**The cause was located exactly rather than split between the two readings:** the difference is 12
characters and 1 occurrence, and 校外培训行政处罚暂行办法 — the instrument's own title, repeated as a line
above 第一章 — is 12 characters long and contains 处罚 once. Neither figure was wrong; the **sentence
describing the span** was. Repaired to name the boundary it was measured over, publish both readings, and
say why: a length is only reproducible if its boundary is stated. The `71` in the count section now carries
its own split, *seventy times in its articles and once more in its own title*.

*This is the third row of this pipeline in four days to be corrected on a span rather than on a figure.
An instrument that produces a number does not know what the sentence beside it will claim the number
covers.*

**2. THE ARTICLE COUNT WAS CONFIRMED BY A STRONGER TEST THAN THE ONE THAT PRODUCED IT.** Cell 2 counted 44
regex matches. A count of 44 headings does not establish that they are numbered 1 to 44. This cell parsed
every heading's Chinese numeral and checked the sequence: **contiguous 1 → 44, no gap, no repetition.** The
six chapter titles were re-read and reproduce. No repair was needed; the method was upgraded and the body
now states the contiguity, because that is the claim a reader can check.

**3. THE CLOSING COMPARISON OVERSTATED ITSELF.** The draft's last analytical sentence said the two
documents are *almost exactly as long*, while the section above it said *within an eighth*. 5,101 against
5,811 is 12.2% apart. The second phrasing was right and the first was a hedge drifting upward. Repaired to
the measured one, in both places.

**4. AN ABSENCE CLAIMED FROM A KEYWORD SWEEP, REPLACED BY AN ENUMERATED POPULATION.** The draft said *no
page read here prints an English title for it*, which is true and is also the weakest form of the claim.
This cell read the ministry's own English *Laws and Policies* register and **it is not one page, it is
four.**

**That is the expensive finding of this cell, and it was nearly a published defect.** The landing page
lists ten items and reads as the whole register. The number four is **in no served cell** — it is
`var countPage = 4;` inside a client-side script that writes the pagination links with `document.write`.
A desk that read page one and stopped would have published a population of **ten**. The real population,
read in full across all four pages: **38 dated items, 38 distinct, from 15 May 1999 to 31 August 2023**,
and **Order No. 53 is not among them.** The newest item is dated **eight days after the order's
signature** and is a different instrument. None of the 38 titles carries *off-campus*, *penalt*, *training*
or *tutor* — four needles run **after** the population was listed, as a check on the enumeration rather
than a substitute for it.

*Ruling #163, in its most literal form yet: the first page of a JavaScript-paginated listing is not the
listing, and an instrument's silence about pages it never requested is not evidence they do not exist.
Fifth register in three weeks to teach a version of this, and the first where the missing population was
countable from a number sitting in a script tag.*

A fifth entry was added to `sources[]` for that register, scoped hard: it supports the statement that the
English rendering of the order's title is this publication's own, and **it is explicitly not evidence that
no English version exists anywhere** — only that this register's own documents listing does not carry one.

## One more door, recorded as a fact about this fetch

`http://en.moe.gov.cn/documents/` answers **200 with eighty-two bytes**. *A 200 is not an answer, a body
is* — the fourth address in three weeks to say so, after `moeys.gov.kh` at 266 bytes, `gcc-sg.org` at 589,
and this ministry's own `jyb_sjzl/sjzl_zcfg/` at 80 earlier today. It is in the annotation and it is not a
finding about the ministry.

## What cell 4 is told, and what cell 6 must not take on trust

1. **The minister's name and post are QUOTED, not transliterated** — «هواي جينبنغ» and
   «وزير التربية والتعليم» from `ar.moe.gov.cn`, and the ministry's own Arabic name
   «وزارة التربية والتعليم بجمهورية الصين الشعبية». Nothing else from that page.
2. **THE GENDER IS READ OFF THE REGISTER, AND THIS CELL CORRECTS CELL 2'S HAND-OFF LINE ON IT.** Cell 2
   declared `named humans — gender read from register: 0 of 1` and that is **wrong**. It is **1 of 1**, and
   the register that answers is the Arabic one: `ar.moe.gov.cn` prints the post as **«وزير التربية
   والتعليم»**, the masculine form, and **«وزيرة» occurs zero times on the page**. *This is #86 clause 1 as
   amended by #134 — a morpheme the register prints — and not clause 2's declaration by this desk.*

   **And the asymmetry is the finding: the gender is readable in exactly ONE of the ministry's three
   languages, and it is the one this publication also composes in.** The Chinese carries none — `部长`
   and `怀进鹏` have no gender morpheme by construction. The English carries none either: its only
   occurrence of the name is the headline *Huai Jinpeng meets with Russian education minister*, with **no
   pronoun, no honorific and no gendered title anywhere on the page**, checked for ` he `, ` his `, ` him `,
   `Mr` and finding none.

   *Ruling #112 found that the Arabic edition's incapacity to carry a quoted SENTENCE is structural, which
   makes it the forced control for a NAME and a poor one for evidence. This is the mirror: Arabic's
   grammatical gender makes the Arabic register the ONLY one of three that can answer #86 without a
   declaration, and the two registers a desk would reach for first are both silent.*

   **So the Arabic composition uses masculine agreement throughout, and it is quoted rather than
   determined.** The composer takes it from the post's own printed form and takes **nothing** from the
   biography that surrounds it: the page's masculine pronoun and masculine verb sit in sentences about
   birth month, ethnicity and party membership, and those sentences stay out of both editions. *Reading a
   grammatical property off a sentence is not publishing the sentence.*
3. **The instrument's title is rendered by the composer with the Chinese beside it**, per the brief's §7.7.
   This publication's English rendering is its own and the Arabic one will be too; neither may be presented
   as the ministry's.
4. **The two spans are the operands**, and cell 6 should re-derive both rather than re-quote them: the
   title-inclusive span (5,811 / 71) and the chapter-start span (5,799 / 70). *This cell's own correction
   came from measuring a span the draft had described differently; a third desk measuring a third span
   would find a third number, and all three can be right.*
5. **The 38-item enumeration's BOUNDARY WAS TESTED IN THIS CELL rather than handed on.** The four pages
   were reached by constructing `index_N.html` from a number in a script, so the obvious failure is a fifth
   page nobody asked for. Asked: **`index_0.html`, `index_4.html` and `index_5.html` each answer 302 with
   138 bytes and carry no dated item**, while the landing page and `index_1` to `index_3` each answer 200
   with a full body. The population has an upper boundary the register itself enforces, and `countPage = 4`
   is corroborated from outside the script that declares it. *A count read out of a script tag is a claim
   by that script until something else agrees with it.* Cell 6 may re-walk it; it is no longer the piece's
   least-tested claim.
6. **CJK IS NEW TO THIS CORPUS AND IT IS A CELL 7 COST.** This is the first piece in either collection to
   carry a Chinese character at all, and the font bundle has no CJK family. It reds no gate — but the
   rendering has never been looked at, and the Designer must look at it.

**Verdict: PASS. Proceed to cell 4, the Arabic composition.**
