# Verification verdict — `2026-12-08-china-ai-literacy-framework-two-warnings`

**Cell 6. Verifier, 2026-12-08 (Asia/Dubai), EVENING content run.** The 2026-09-06 rule is met: cells 1
to 5 and cell 7 were run by the morning content run and this is a different run. **This is the only
independent reading this piece will get, and the morning run said so in writing** — its own close listed
*the Verifier, on row 7 and row 8, by a run that is not this one* as the day's first owed job, and named
the thing a second run can do that the first cannot: **all seven of this row's digests were FIRST
readings, so a re-fetch is the only thing that turns them into handles.**

## RESULT: FAIL WITH ITEMS — eight corrections, all applied in-run in both editions. RE-VERIFIED.

Five of the eight are in **served** prose: three in the body, two in the annotations, and three more in
asset prose (the still's `<desc>` and both editions' `hero.alt`). Not one is a figure.

---

## 0. The second channel, and it is the whole argument for this cell existing

All four registers were re-fetched from this runner over fresh connections, by a different desk, eight
hours after the drafter's read:

| document | http | bytes | sha256 reproduces? |
|---|---|---|---|
| the notice, 教基厅〔2026〕2号 | 200 | 18,273 | **YES**, `7ea735f0…0537e829` |
| the question-and-answer item | 200 | 22,340 | **YES**, `946c74fd…4d96d67` |
| the ministry's news release | 200 | 15,713 | **YES**, `94f4f348…c7a3cc7938` |
| the Shanghai carriage | 200 | 15,269 | **YES**, `d6ff128a…eda5d9b06` |

**All four digests reproduce to the digit, so the four handles in this piece's annotations are now SECOND
readings and the morning's caveat is discharged.** Including the Shanghai page, whose byte length the
drafter had recorded as unstable between 2026-11-30 and 2026-12-08 — it is stable between 2026-12-08 and
2026-12-08, which is what a digest claims and all it claims.

**Every token count in both editions was re-derived by TWO routes** — over the raw served markup and over
extracted text — on the independently fetched bytes. **All ten reproduce exactly in all four documents,
by both routes:**

| token | notice | Q&A | release | Shanghai |
|---|---|---|---|---|
| 切忌 | 0 | **2** | 0 | 0 |
| 但切忌 | 0 | **1** | 0 | 0 |
| 应试 | 0 | 1 | 0 | 0 |
| 负担 | 0 | 1 | 0 | 0 |
| 技能培训清单 | 0 | 1 | 0 | 0 |
| 避免 | 1 | 3 | 1 | 1 |
| 鼓励 | 4 | 2 | 0 | 0 |
| 12项 | 0 | 0 | 1 | 1 |
| 考查 / 考察 | 1 / 0 | 0 / 1 | 0 / 0 | 0 / 0 |
| 成果 / 结果 | 1 / 0 | 1 / 2 | 0 / 0 | 0 / 0 |

**Both occurrences of 切忌 are inside the fifth answer**, confirmed positionally rather than by assertion:
question 5 begins at offset 2,581 of the extracted text and the two 切忌 stand at 2,797 and 2,928.

**39 quoted spans were checked against the re-fetched bytes. 38 reproduce verbatim; one does not, and it
is correction 2 below.**

**THE SHANGHAI CLAIM IS THE STRONGEST THING IN THIS PIECE AND IT SURVIVED A SECOND DESK EXACTLY.**
Paragraph-splitting the two pages independently gives the release **five** long runs of Chinese and
Shanghai **four**; the one that is not shared is the release's own `<title>` chrome, not a body paragraph.
So **all four body paragraphs are present character for character, zero differ, zero are added**, and the
joined body text's sha256 recomputes as
`2386b82c2441f666fefdc935101f388abb19c2fb15f386e9eb92fe9372fe2d4c` — the annotation's twenty-four hex
digits, reproduced from a different split at a different desk.

---

## 1. CORRECTION 1 — a count of eleven that its own enumeration made twelve, and the true number is SEVENTEEN

Both annotations said: *this item carries **ELEVEN** headings of the 一是 form in all — four in the second
answer, four in the third and these four in the fifth.* **The enumeration adds to twelve and the figure
says eleven, so the sentence disagreed with itself before any register was consulted** — and both halves
are wrong.

Counted two ways on the re-fetched bytes, and the two routes agree:

- **by token:** 一是 5, 二是 5, 三是 5, 四是 **2** — total **17**.
- **by position:** every heading located against its own `N.问：` marker — answer 1 three, answer 2 three,
  answer 3 **four**, answer 4 three, answer 5 **four** — total **17**.

**The cause is exact and it is #57: 四是 occurs only TWICE in the whole document.** Only the third answer
and the fifth carry a fourth point; the first, second and fourth carry three each. So the earlier reading
credited the second answer with four (it has three), credited the third with four (correct, and it is the
four *dimensions*), and never saw the first or the fourth at all. **A count taken against the shape the
document was expected to have.**

**The claim the sentence supports survives and is strengthened**: *a claim about "its four headings" would
be a claim about a population the document does not have* is true at seventeen more firmly than at eleven.
Repaired in both editions with both routes named.

## 2. CORRECTION 2 — a quotation attributed to a document that does not serve it

The question-and-answer source entry, in both editions, read: *ALSO QUOTED FROM THIS DOCUMENT:
'人机协同中的人类主导'…* — the framework's core concept.

**It is not in that document.** Counted over its whole extracted served text: 人机协同 **three** times,
人类主导 **zero**, and the quoted eight-character span **zero**. The phrase is served by the **news
release** and by the **Shanghai page**, inside `以“人机协同中的人类主导”为核心理念`, and it is correctly
quoted in the release's own entry two entries below.

So the piece carried the same phrase attributed correctly once and incorrectly once, in two adjacent
annotations. **Withdrawn from the question-and-answer entry and the absence stated in its place**, which
is the honest form: the register that prints the framework's core concept is not either of the two
documents this piece compares. *Ruling #112's class, in this desk's own fresh annotation, found only by
asking each span which document it was attributed to rather than whether it exists somewhere.*

## 3. CORRECTION 3 — "the same clause up to the comma" is false at the tenth character

Both bodies said: *The clause the notice prints and the clause this document prints are the same clause up
to the comma.* That is a character-level claim and the characters refuse it.

```
notice : 各地各校可结合实际开发校本课程和教学案例，探索人工智能与学科教学融合的具体路径。
Q&A    : 各地各校可结合实际探索人工智能与学科教学融合的具体路径，但切忌…
```

**The common prefix is NINE characters, 各地各校可结合实际.** The notice then carries a clause the
question-and-answer item drops — 开发校本课程和教学案例， about developing school-based courses and teaching
cases — and the notice's own comma falls there, not where the piece's sentence put it. The two strings
rejoin at 探索人工智能与学科教学融合的具体路径, and **that is where the notice closes with a full stop and
this document puts a comma and keeps going.**

**The repaired sentence is sharper than the one it replaces**, because the prohibition turns out to be
grafted not onto the middle of the notice's sentence but onto its **end**: the question-and-answer item
reaches the point at which the notice stops, and does not stop. Repaired in both editions with the two
strings printed and the nine characters counted.

## 4. CORRECTION 4 — the three-stage division is in three of the four registers and NOT in the notice

Both bodies said the three-stage division is given by the release and Shanghai in one sentence *which both
of the other two documents also carry in longer form.* **True of the question-and-answer item and false of
the notice.**

In the notice: **初中 zero, 高中 zero, 感知体验 zero, 理解应用 zero, 综合创新 zero**, and all **ten**
occurrences of 小学 are inside 中小学. It refers to stages six times — 推动各学段…, 依据各学段指标要求,
体现学段层级差异与能力进阶, 分学段、分层级的常态化监测机制, 分学段配置, 各学段要求 — and **never names the
three stages or what each one is for.** The question-and-answer item carries them in its **second** answer,
at length.

Repaired, and it is an **addition disguised as a correction**: the division that makes this framework a
schooling instrument rather than a policy statement is printed by three of the four registers read for this
piece and **not by the one the provinces are addressed by** — which is this piece's own spine, arriving a
second time from a direction the drafter did not look in.

## 5. CORRECTION 5 — the piece draws a distinction and then drops it one paragraph later

The body's own words, under the third requirement: *It then **encourages** — 鼓励, not requires — local
authorities and schools…* Then, under the second: *it **tells** teachers to design task-based,
project-based and problem-based learning activities.*

**The register says 鼓励教师 — the same verb, in the same mood.** The Arabic was worse than the English: it
read **يأمر المعلِّمين**, *commands* the teachers, two paragraphs after rendering the identical verb as
**يُشجِّع - 鼓励، لا يُلزِم**. Repaired in both editions to *encourages* / **يُشجِّع**, with the verb quoted
and its count given: **鼓励 occurs four times in the notice.** *A hedge this publication states as a
finding in one paragraph cannot be dropped in the next; the distinction is either the piece's instrument or
it is decoration.*

## 6. CORRECTION 6 — a rendering that narrows an addressee the lead had enumerated

The English body read *the notice says that **provinces** are to bring students' AI literacy into…* for
各地要. **各地 covers the provinces, the autonomous regions and the directly administered municipalities**
— all three of which this piece's own second sentence enumerates off the addressee line, and all three of
which *provinces* drops. English edition only: the Arabic already reads المناطق. Repaired to *local
authorities*, the rendering the piece's own quotations use.

## 7. CORRECTIONS 7 AND 8 — asset prose, read against the SVG and not against the brief (row I)

The drawing on disk, measured: four ink rules at **y = 192, 264, 336, 408** — intervals of exactly 72 —
all from **x = 160** to **x = 700**, length 540 each; one upright at **x = 700** from y = 192 to y = 408;
two kiln-orange continuations at y = **264** and **336**, from x = 700 to **x = 970**, length **270**,
stroke-width **2.4** in every one of the seven lines. **270 is exactly half of 540. Two `#D94F2A`
elements, zero `<text>`, three colours.** Every quantitative statement in all three pieces of asset prose
is therefore exact.

**CORRECTION 7 is the one spatial qualifier the coordinates refuse, and it is in all three:** the `<desc>`,
the EN `hero.alt` and the AR `hero.alt` all say the upright *crosses them **near their right ends***
(`يعبُرها قربَ أطرافها اليمنى`). **It does not stand near their right ends; it stands AT them** — x = 700
is where all four ink rules terminate — and for the two that continue it stands at 540 of 810, which is two
thirds along and not near the end either. Repaired in all three to *stands at the right end of all four,
and two of them continue past it.* **The drawing was NOT changed**, per row I: its own measurement, 270
against 540, is exact, and a re-render nothing requires is a new chance to break what works. The `<desc>`'s
*the outermost rule and the lowest both stop* was also made *the topmost and the lowest*, which is what both
`alt` fields already said — *outermost* names two rules and was being used to name one.

**CORRECTION 8 is two orthographic defects in the served Arabic `hero.alt`:** **عندْ** for عندَ, a sukun on
a preposition that takes none, and **أخرَ** for **آخرَ**, hamza-plus-alif where the word takes a madda.
*Asset prose is the only served prose in this pipeline no editorial cell is pointed at, and the Arabic
Editor's gate reads the body — so an `alt` is the one place this publication's Arabic is unproofed by
construction.* Fourth consecutive piece to produce a row-I finding, and the first to produce one that is
not about geometry.

## 8. The og card, verified by decoding it rather than by trusting its generator

1200 × 600, bit depth 4, colour type 3, **ten palette entries**, five chunks, **every CRC correct**,
814 bytes. Accent `(217, 79, 42)` = `#D94F2A` present in the palette, exact.

Decoded to pixels at this desk: **1,080 saturated accent pixels, in exactly 270 distinct columns
(x = 700 to 969) and exactly four rows — 263, 264, 335, 336.** So the raster carries the two **inner**
rules and no other, at the right half and nowhere else, at the SVG's own coordinates. The morning run's
measured rate of **2.00 saturated rows per pixel of orange length** reproduces: 1,080 over 540.

**This is a real test and not a tautology**: three marks instead of two would read 1,620, one would read
540, and had the topmost or the lowest rule been orange the occupied rows would be 191/192 or 407/408
rather than 263/264 and 335/336.

## 9. The eight numeric axes, and the nine rows that are not about numbers

**This piece has almost no figures, and that is the honest statement of its trace.** It asserts no quantity
about any school, student, teacher or sum of money; its numbers are *four requirements*, *two warnings*,
*twelve indicators*, *five dates*, and token counts. Each is checked above against the register that prints
it.

- **Axis 1, administration / coverage** — every count is declared as taken over the *whole extracted served
  text* of a named document, and was re-taken that way. Re-derived by a second route (raw markup) with no
  disagreement.
- **Axis 3, vintage** — the notice is signed 2026年11月17日, generated 2026-11-20, published 2026-11-27; the
  other three are dated 2026-11-30. All five re-read on the register. The URL token **20261126** occurs
  **zero** times in the notice's served text, exactly as the piece says, and is reported as a token and not
  as a date.
- **Axis 4, scope** — corrections 1, 3, 4 and 6 are all axis 4: a population, a string, a document set and
  an addressee class, each stated more broadly than its register licenses.
- **Axis 8, type / noun** — correction 5. 鼓励 is an encouragement and the piece said *tells*; same clause,
  different noun.
- **Row A, register** — the piece never averages across the four documents, and says in terms that it
  *asserts nothing about the standing of this document relative to the other two*. Confirmed present in
  both editions.
- **Row B, quotation** — 38 of 39 spans verbatim; correction 2 is the one that was not.
- **Row C, clock** — no forward-looking date in this piece. Nothing to re-read against the calendar.
- **Row D, description-date** — 责任编辑 尹瑜瑜 is on all three ministry pages, confirmed; the piece reports
  him as what the pages say he is and attributes no view to him, which is confirmed present.
- **Row F, re-read scope** — this verdict re-settled **everything** the piece takes from all four
  registers, not only the two documents the spine compares, which is how corrections 2 and 4 were found.
  Both sit in material nobody was disputing.
- **Row H, forced determination** — 教育部基础教育司负责人 is unnamed, and both editions say so rather than
  assuming a gender for an office. The one named human is named in a role the register states.
- **Row I, asset prose** — corrections 7 and 8.

## 10. Schema, rails, assets, flag

| check | EN | AR |
|---|---|---|
| title code points | 60 of 100 | 47 of 100 |
| dek code points | 178 of 200 | 161 of 200 |
| body words | 1,285 | 1,036 |
| `related:` rails | 6 | 6 |
| rails resolve in BOTH editions and are `approved: true` | **6 of 6** | **6 of 6** |
| hero still on disk | yes | yes |
| og card on disk | yes | yes |
| `approved:` | **false** | **false** |

**The flag is correctly down in both editions** (#18), and the pair is in the collection HELD, so the piece
contributes no page, no sitemap entry, no feed item and no bytes. **The six rails were re-resolved
line-anchored**, `^---\n(.*?)\n---\n`, and not on the first three hyphens in the file — the morning run's
own instrument note, applied to the check that note was about. `2026-07-07-netherlands-doorstroomtoets`,
the piece whose Dutch URL caused that misreading, is `approved: true` in both editions.

## 11. ADDITIONS — three, and none of them changes a claim

**ADDITION 1.** The four digests are now second readings, recorded above. **ADDITION 2** is correction 4
read forward rather than as a repair, and it is in the repaired body. **ADDITION 3, recorded here and not
in the body:** the question-and-answer item's **third** answer gives the four dimensions one numbered
heading each — 一是正确的价值观, 二是基本知识, 三是实操技能, 四是思维能力 — which is more than the piece's
*names the four dimensions in prose*. Nothing in the piece is false on this point and so nothing was
changed: the twelve indicators are still absent from that document, 12项 occurring zero times in it. *It is
recorded because it is the other half of correction 1's cause — the third answer is one of the two that
really do carry four headings, and the earlier count had the right number against the wrong answer.*

---

## VERDICT

**FAIL WITH ITEMS → corrections 1 to 8 applied in both editions in this run → RE-VERIFIED PASS.**

The spine holds. *The notice carries four numbered requirements; the question-and-answer item restates the
same four under the same headings in the same order and attaches to two of them a 切忌 clause the notice
does not print; 切忌 is twice in the one document and zero in the other three; the framework's own twelve
indicators are in neither of the two documents about it.* Every one of those was re-derived here from
independently fetched bytes by at least two routes, and **not one of the eight corrections touches it.**

What the eight corrections touch is everything around it: a count of a population, a quotation's
attribution, a string-identity claim, a document set, a verb, an addressee class, and three sentences
describing a drawing. **Eight findings and not one is a figure** — the sixth consecutive verdict of which
that is true.

Cell 6 closed. The row stands at **7 of 8**, owing nothing but its flag.
