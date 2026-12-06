# Verification — `2026-12-05-china-seven-penalties-one-clause-later` · cell 6 · 2026-12-06

**FAIL WITH ITEMS, SEVEN CORRECTIONS APPLIED IN-RUN, RE-VERIFIED PASS.** The spine held under an
independent re-fetch at a second desk with an independently written extractor; what failed is not a
figure in the body but **a claim about the registers themselves, carried in two source annotations and
repeated in a third place, which is false and which this publication's own ruling #167 now rests on.**

Drafter ≠ verifier is satisfied: cells 2 to 5 were run by the 2026-12-05 evening content run and this is
the 2026-12-06 morning content run, a different run on a different day (2026-09-06).

## A. The spine, re-derived rather than re-read

Both registers were fetched again from this runner on 2026-12-06, the text extracted by an extractor
written for this verdict rather than reused from the drafting desk, and every load-bearing count
recomputed. **The second channel (#27) is a second extractor over a second fetch, not a second reading of
the same file.**

| Claim | Draft | This desk, 2026-12-06 |
|---|---|---|
| Order: chapters | six | **six** (第一章 … 第六章) |
| Order: articles, no gap, no repetition | 第一条 to 第四十四条 | **44 headings, 1 → 44, none missing, none repeated** |
| Order: CJK from the title line to the end of Art 44 | 5,811 | **5,811** |
| Order: CJK from Chapter 1, title line excluded | 5,799 | **5,799** |
| The difference is the title itself | 12 | **12**, and 校外培训行政处罚暂行办法 is 12 ideographs |
| 处罚 in the order | 71, of which 70 in the articles | **71 and 70** |
| Order: CJK over the whole served page | 6,242 | **6,242** |
| Art 5's seven items, quoted | seven strings | **verbatim, in the register's order** |
| Art 2, quoted whole | one sentence | **verbatim** |
| Art 30's cross-reference | 第五条第（三）（四）（五）（六）项 | **verbatim; four of seven by number alone** |
| Art 30's two money situations | 3万元以上 / 10万元以上 | **verbatim** |
| Art 43, quoted whole | units defined | **verbatim** |
| Arts 16 / 14 / 15 counts | 7 / 5 / 4 | **7 / 5 / 4** |
| Arts 38, 40, 41 duties; Art 41's four | as described | **verbatim; four circumstances** |
| Art 1's named instruments | four | **four named** — see correction 3 |
| Five metadata fields | index, dates, body, number, class | **all five verbatim** |
| Four dates on one instrument | 07-20, 08-23, 09-12, 10-15 | **all four, on the page, four different days** |
| Article: CJK over the whole extraction | 5,310 | **5,310** |
| Article: the twelve table counts | 1,1,2,1,0,0,0,9,3,3,20,17 | **all twelve to the digit** |
| Article: the three annotation-only controls | 人工智能 5, 考试 2, 民办 1 | **5, 2, 1** |
| Article: the single occurrence, quoted whole | one sentence | **verbatim** |
| Article: the 治理 sentence on 超时学习 etc. | quoted | **verbatim** |
| Laws and Policies: dated items | 38, 38 distinct | **38, 38 distinct** |
| …its four needles over the titles | 0, 0, 0, 0 | **0, 0, 0, 0** |
| …oldest item | 1999-05-15 | **1999-05-15, same title** |
| …page boundary | index_0/4/5 → 302, 138 bytes | **302, 138 bytes, all three** |
| Arabic portal: Arabic-script characters | 1,376 | **1,376**, both quoted spans present |
| English portal | two spans | **both present** |

**The zeros are real and the controls fire.** 处罚, 执法 and 查处 return 0 over the article at this desk
as at the drafting desk, while 教师 returns 20 and 公平 17 over the same characters. Ruling #166 is
honoured and now confirmed at two desks.

## B. The seven corrections

### 1. THE BYTE INSTABILITY IS AN ARTEFACT OF GZIP, AND TWO ANNOTATIONS BUILT AN INFERENCE ON IT

The order's entry read: *this publication's own recon read the same URL at 12,388 bytes on 2026-12-04 and
it answers at 40,824 bytes today, a 3.3-fold difference* — and declined a byte digest because *its measure
has moved between readings.* The article's entry made the same move at 12,131 against 30,808.

**Both pairs are one document measured on two sides of one transfer encoding.** Fetched twice from this
runner within one second:

| | gzip offered | no encoding offered | sha256 of the bytes written |
|---|---|---|---|
| the order | 12,388 on the wire | **40,824**, `Content-Length: 40824` | `89009ea0…` **identical** |
| the article | 12,131 on the wire | **30,808** | `7e7e5f98…` **identical** |

The recon reported `size_download` from a client that offered gzip; the drafting desk reported the length
of the file it wrote, decoded. **Nothing moved.** The server declares the uncompressed length to a client
that asks for no encoding, and both routes decode to the same digest.

**So three things in the piece were wrong and are repaired.** *40,824 bytes on the wire* is mislabelled —
it is the uncompressed length, and the wire carries 12,388 when gzip is offered. The *3.3-fold difference*
does not exist. And ruling #167 was invoked on a premise that is false here: there is no evidence either
page has moved. **The repair keeps #167's conclusion and replaces its reason** — no digest is offered
beside these citations because they are portal renders read on two days only, which is not long enough to
promise a reader reproducibility, and the digest is recorded as a dated reading so that a later desk can
test movement **by comparing digests of decoded bytes, never byte lengths, which differ by route and not
by day.**

**This is the Malaysia row's own lesson read backwards.** *DECODE BEFORE YOU COUNT* has been earned at
five registers in this corpus, and every one of those was a desk reading the WIRE figure and concluding a
page was a stub. This desk decoded correctly and then compared its decoded figure against a WIRE figure
from its own recon. **A length is not comparable to a length unless both were measured on the same side of
the encoding, and the instrument that produced the false movement was the comparison, not either
reading.**

### 2. THE PIECE'S CENTRAL RULE, DROPPED FOUR ARTICLES LATER

The piece's finding is that Article 5's seventh item is an open clause and that a reader who counts to
seven *has counted the register's items rather than the measures a provider can receive*. Three paragraphs
on, the body published **"Seven heavier, five lighter, four not at all. Each of those three counts is the
article's own enumeration, read item by item"** — three closed counts.

**All three of those enumerations end in the same open clause.** Article 16(7) is
法律、法规、规章规定其他应当从重处罚的; Article 14(5) is the same construction for a lighter penalty;
Article 15(4) is 法律、法规、规章规定的其他不予处罚情形. **Article 30's fourth situation and Article 41's
fourth circumstance close the same way.** Five of this instrument's lists end at a door to the rest of the
law.

Repaired in both editions, and the repair makes the piece stronger rather than smaller: **the open item is
not a peculiarity of Article 5, it is how this order writes a list**, which is the reason the seven kinds
of penalty are reported as seven items and not as seven penalties. *This is #49's shape — the ruler stated
where the argument is made and dropped in the sentences beside it — and it is the second consecutive piece
of this pipeline to meet it.*

### 3. ARTICLE 1 HAS THE SAME OPEN CONSTRUCTION AND WAS RENDERED CLOSED

The body read *Article 1 makes it under four named instruments*, and the article's own clause is
《中华人民共和国行政处罚法》…《中华人民共和国民办教育促进法实施条例》**等有关法律、行政法规** — *and other
relevant laws and administrative regulations.* Four are named; the clause does not say they are all.
Repaired in both editions with the 等 quoted.

### 4. A PUBLISHED LENGTH WHOSE STATED BOUNDARY DOES NOT DETERMINE IT

The annotation said the article's body was measured *from the byline 怀进鹏 to the author note*, 5,101
CJK. Measured that way at this desk — to the note and stopping short of it — **the span is 5,089.** The
note （作者为教育部党组书记、部长） carries exactly **twelve** ideographs, and 5,089 + 12 = 5,101: the
published figure is the **inclusive** one and the words stating the boundary read as exclusive.

**The piece states this exact rule two sections earlier, about the order**: *both readings are published
here because a length is only reproducible if its boundary is stated.* It applied the rule to the
instrument and not to the article it is compared against. Repaired in both editions and in both
annotations, with both figures and the note named.

### 5. A PROPORTION WITHOUT ITS DENOMINATOR

*The two documents are within an eighth of each other in length* — 710 characters against 5,811 is
**12.2 per cent**, and against 5,101 it is **13.9 per cent**. One of those is inside an eighth and the
other is not, and the sentence does not say which it means. Replaced in both editions by the difference
and both ratios with their denominators named.

### 6. A SUPERLATIVE OVER A POPULATION WITH A TIE AT ITS END

The annotation named *the newest 'China issues action plan to improve basic education' dated 2023-08-31.*
**Two of the 38 carry that date**, and the register's own order lists *China releases plan for
reemployment of retired teachers* first and the action plan second — so the entry named as the newest the
item the register lists second. Both are eight days after the order's signature and neither is the order.
**The body's claim is unaffected**: a date range does not care which of two items at one end is listed
first. Repaired in the annotation of both editions. *A superlative over a population with a tie at its end
names a member, not a maximum.*

### 7. A SHORT BODY IS NOT A CLOSED DOOR, AND THE BYTE LENGTH WAS DOING THE CLASSIFYING

The annotation filed `http://en.moe.gov.cn/documents/` at 82 bytes beside `moeys.gov.kh` at 266,
`gcc-sg.org` at 589 and this ministry's own `jyb_sjzl/sjzl_zcfg/` at 80, as *the fourth address in three
weeks* to show that a 200 is not an answer.

**Read in full, those 82 bytes are
`<script type="text/javascript">window.location.href="./laws_policies/";</script>`** — a working
client-side redirect to the very register this piece enumerates in full. The 80 bytes under
`jyb_sjzl/sjzl_zcfg/` read `window.location.replace('./moe_418/')`, whose target answers 200 at 21,575
bytes and is a listing of the Constitution carrying no mention of off-campus training.

A short body that is a redirect is a signpost; a short body that is a rejection notice or a
client-rendered shell is a wall. **Both measure under 300 bytes and only one of them is a closed door, so
the byte length was doing the classifying and it cannot.** Repaired in both editions.

**And the body's door sentence needed a date.** It said the ministry's data-and-policy listing *did not
answer this runner today — no response in twenty-five seconds.* **It answered this desk on 2026-12-06 in
1.4 seconds with 31,990 bytes.** The sentence was correctly fenced as a fact about one fetch and is now
dated on both days. **The claim it supports is not weakened:** `moe_418` was opened at this desk and
carries zero occurrences of 校外培训, 处罚, 统计 or 案件, so nothing read here is a register of penalties
imposed, which is what the piece says.

## C. Guardrails carried (#19), checked token by token

1. **Scope rule.** No editorial posture on the political system, in either edition. The minister's birth
   month, ethnicity, party membership and academic titles are on the Arabic portal page and appear in
   neither edition. CONFIRMED by reading the Arabic page here.
2. **The open seventh item is never folded into a closed seven.** CONFIRMED, and now extended to the other
   five lists by correction 2.
3. **The age of three attaches to the child recruited.** CONFIRMED against Article 2's own word order.
4. **Duties are reported as duties, not as outputs.** CONFIRMED — the words *statistical reporting system*
   and *disclosure duty* carry no number of penalties anywhere in either edition.
5. **No inference from the count.** CONFIRMED: neither edition says the ministry has moved on,
   de-prioritised enforcement or changed course. Both print the two documents and stop.
6. **No cause anywhere.** CONFIRMED.
7. **The English title of the order is this publication's own and is labelled as such.** CONFIRMED in both
   editions, and the 38-item enumeration that bounds it is re-derived above.
8. **The name is rendered as the ministry renders it, in both languages.** CONFIRMED: «هواي جينبنغ» and
   `Huai Jinpeng` both present on their own registers today.

## D. Fields, parity and the flip cost, measured here for cell 7

- **EN title 56, EN dek 193, AR title 54, AR dek 174** code points — all four re-counted AFTER every
  repair, because a cap is checked once per edit of the capped field (the Malaysia lesson of 12-04).
- **EN body 2,196 words, AR 1,808, ratio 0.82.** Nine sections in each, matched one to one.
- **Figure parity: every quantity introduced by these seven repairs is present in BOTH editions** —
  5,089, 710, 12.2, 13.9, 31,990, `moe_418` — checked by count rather than by reading. The Arabic carries
  no Western numerals where it spells a number in words, which is this desk's standing convention and not
  a parity gap.
- **FLIP COST, MEASURED BY IMPORTING `qa_annotation_figures` AND REPLACING ONLY ITS POPULATION: 158
  annotation quantities in 63 distinct tokens, 42 owing provenance.** That is cell 7's bill, payable
  before the flag moves and provable on a flags-flipped scratch tree. **#114's yield here is about 1 of
  42**: the 42 are byte lengths, character counts, HTTP statuses, gzip wire lengths and **five of this
  publication's own ruling numbers (86, 134, 163, 166, 167) read as quantities**; the only one that is a
  figure about education is **38**, the size of the English documents listing.
- **RAIL CAP FOR CELL 8, READ FROM DISK TODAY, IDENTICAL IN EN AND AR: exactly ONE permissible reciprocal
  rail** — `2026-11-12-england-ofsted-exempt-cohort`, at **3** — with `2026-08-25-zambia-free-education-act`
  and `2026-10-23-bahrain-bqa-five-cycles` both **at the cap of six**. The gate's minimum is one, so **the
  margin is zero**, and no other row in flight rails at England: Palestine, Hong Kong and the China
  summary name six, six and five other slugs between them and England is in none. All three targets are
  `approved: true`, so the 2026-11-29 binding holds.
- **Flag state (#18): `approved: false` in both editions, no stale duplicate anywhere.** The pair is still
  in `content-drafts/drafts/` and is not in the collection, so cell 7 owes the still, the og card, the
  `hero:` block in BOTH editions — the Malaysia row's cell-7 defect, where neither draft carried one —
  and the placement held.

## E. Verdict

**RE-VERIFIED PASS after seven corrections applied in-run.** The finding stands exactly as drafted:
Ministry of Education Order No. 53 enumerates seven kinds of administrative penalty for unlawful
off-campus training across six chapters and forty-four articles, 处罚 occurring seventy-one times in it;
and the signed article the same minister published on the same register on 1 September 2026, within 710
characters of the same length, names that order's subject once, calls it 治理 and not 处罚, and uses none
of its enforcement vocabulary. Two documents, both read in served text, joined no further.

## F. What this verdict hands forward

1. **RULING #167's HEADLINE EVIDENCE IS THE SAME ARTEFACT, AND IT IS STILL LIVE.** The ruling was filed on
   2026-12-05 citing the EDB front page: *the slate read 55,075 bytes on 12-04, the brief read 344,089 on
   12-05 … Three readings, three byte lengths, one document.* **Tested here:** `https://www.edb.gov.hk/en/`
   answers **55,168 bytes with gzip offered and 344,710 with none, and both routes decode to the identical
   sha256.** Two of those "three byte lengths" are one reading on two sides of gzip. **#167's binding
   survives on its other evidence** — the extracted TEXT differed by two characters out of 24,493 across
   the two days, which is real instability and is enough on its own — **but its byte argument does not, and
   the correction sharpens it: a byte length that differs between readings is not evidence that a page
   moved.** The ruling's row and the held Hong Kong pair's annotation both need this, and the Hong Kong row
   is at 7 of 8 and ships 2026-12-08, so it is repairable before it is served.
2. **The cheap control that found all of this is one extra fetch.** Fetch once offering gzip and once not.
   If the two lengths differ and the digests agree, the page did not move. It costs a second and it would
   have caught the false movement at cell 1.
3. **Cell 7's bill is measured and the rail margin is zero.** 42 tokens owing, and
   `2026-11-12-england-ofsted-exempt-cohort` at 3 is the only slot this row has. **No run may spend it.**
