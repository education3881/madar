# Source index — Hong Kong, Education Bureau education statistics

**Filed 2026-12-05 by the daily run (Researcher's section). Every row opened and read in served text from
this runner on 2026-12-05, with no archive in the loop. Test 1 is pre-cleared at the index level for the
four registers below.**

Owner of the registers: the **Education Bureau (EDB)** of the Hong Kong Special Administrative Region.
Edition 07's scope rule applies to anything written from them: *report what the state and its registers
say, with named voices, and take no editorial posture on the political system.*

---

## 1. The spine — enrolment by level AND sex, seventeen years

`https://www.edb.gov.hk/attachment/en/about-edb/publications-stat/figures/enrol-by-level-sex_EN.xlsx`

**200 · 15,311 bytes · sha256 `3f750abc68ff91b5c72709aaff31b73da8e3beb74b0119b353755fc08fac061f`
(REPRODUCED to the digit at a second desk the same day — a stable file, so the digest is a handle, #167).**

Office Open XML, **12 zip members**, **one** worksheet named `English version`, **67 shared strings**.
Readable **in full with the Python standard library and no third-party dependency** — `zipfile` plus
`xml.etree.ElementTree` over `xl/worksheets/sheet1.xml` and `xl/sharedStrings.xml`.

**The geometry, so no later run has to find it again:**

| | |
|---|---|
| title cell | `A1` — `Student Enrolment(1) by Level of Education and Sex` |
| unit cell | `H4` — `Thousands` |
| header row | `6` — `A` year, `D` sex, `E` Pre-primary(2), `F` Primary(3), `G` Secondary(3)(4), `H` Post-secondary(5) |
| data | rows **8 to 58**: for `b` in 0…16, male `8+3b`, female `9+3b`, total `10+3b`; year label in column `A` of the male row |
| years | **17**, `2009/10` to `2025/26` |
| notes | rows 61–70, keyed `(1)`–`(5)`, `#`, `*`, `N.A.` in column `B` with the text in `C` |
| sources | rows 72–76, column `B`, **five bodies** |

**Marks, from the file's own key cells:** `#` = `Provisional figures.` (row 68), `*` = `Revised figures.`
(row 69), `N.A.` = `Not available.` (row 70). **`#` is a hash and not a stroke** — the Arabic composition
of 2026-12-05 named it «الشرطة المائلة», an oblique stroke, and cell 5 repaired it to quote the key cell.

**Hard facts counted over the file's own rows, not sampled:**

- At **pre-primary, primary and secondary the male cell exceeds the female cell in all 51 level-years**,
  no exception in either direction.
- At **post-secondary the female cell exceeds the male cell in all 14 years that carry both**, by +3.4
  (2020/21) to +12.3 (2013/14), +9.2 in 2025/26.
- **`N.A.` in both sex cells for 2009/10, 2010/11 and 2011/12** while a total is published (296.2, 306.5,
  296.1) — **six N.A. cells**, and the reason the comparison is fourteen years and not seventeen is the
  register's own statement rather than a sweep's silence.
- Level totals: pre-primary 142.0 → peak **187.2** (2015/16) → **115.3** (2025/26, the series low, 26.7
  below its first year); primary 348.5 → peak 377.2 (2019/20) → 321.7; secondary peaks at **508.3** in its
  first row, troughs at 333.8 (2022/23), ends 361.4#; post-secondary 296.2 → **354.7# (2025/26, its peak)**.
- **The rounding caution bites and has been measured: of the 65 level-years carrying both sexes, 41 add to
  the total printed beside them and 24 DO NOT, every one off by exactly 0.1 and none by more.** So the
  file's own warning — *"There may be a slight discrepancy between the sum of individual items and the
  total as shown in the table owing to rounding."* — is a 37% rate, and **no sum may be published against
  a total.**
- **Two clocks in one table:** figures are at the **beginning** of the school year except post-secondary,
  which is **as at the end of December**. The one level where the sexes cross is the one on the other clock.
  *Put the two facts beside each other; the file offers no cause for anything and neither may a piece.*

## 2. The shorter workbook — four levels, six years, no sex

`https://www.edb.gov.hk/attachment/en/about-edb/publication-stat/figures/enrol-by-level.xlsx`

**200 · 13,772 bytes · sha256 `a196f8384f8c3baaf8ec013e6de300e9824d8d681c0e5df33deb494c99fe2d9d`
(byte-identical on 2026-12-04 and twice on 2026-12-05 — a handle).** 12 members, sheet `English`, **51
shared strings**. Rows 5–8 are the four levels, columns `D`–`I` the years `2020/21`–`2025/26`.

**THIS IS THE FILE A READER LANDS ON, AND IT IS NOT THE ONE WITH THE SPINE IN IT.** Note the two
properties that matter more than its figures:

1. **Its row 29 is a sentence, not a figure** — `For Student Enrolment by Level of Education and Sex,
   please click`+U+00A0+`here.` — and **the destination is in NO CELL.** It is relationship `rId3` in
   `xl/worksheets/_rels/sheet1.xml.rels`, targeting the seventeen-year workbook above. **A workbook's own
   hyperlinks are part of the register, and a recon that reads only its cells has read half of it.** The
   separator between the last two words is a **non-breaking space, U+00A0**, which survives HTML rendering
   and must be reproduced in any quotation of it.
2. **ITS NOTE (4) DISAGREES WITH THE LONGER FILE'S, ON THE SECONDARY ROW.** Compared key by key: eight
   keyed notes against seven, **six identical character for character**, note (2) differing only by a
   trailing newline, and note (4) differing **in substance**. This file: *"Figures include evening schools,
   as well as educational and training institutions offering craft level courses and Diploma Yi Jin
   programme/Diploma of Applied Education."* — **no date, no replacement, no acronym.** The longer file:
   the Bureau *"has introduced the Diploma of Applied Education (DAE) Programme in the 2023/24 academic
   year on a regular basis in place of the Diploma Yi Jin (DYJ) Programme."* **One bureau, one address
   family, the same six years of totals agreeing in all 24 shared cells including their marks — and the
   definitional change inside one of the four rows is in one file only.**
   Its two further absences are **entailed and not findings**: no `N.A.` key because it has no sex split,
   no rounding caution because it publishes no components.
3. Its `Enquiry for :` block (rows 24–27) prints **three telephone numbers against one address**,
   `edstat@edb.gov.hk`: `3509 8443` pre-primary, `3509 8442` primary and secondary, `3509 8437`
   post-secondary.

## 3. The Bureau's front page — the named human, and a digest that is NOT a handle

`https://www.edb.gov.hk/en/` — **200**, and **its bytes move between readings: 55,075 (2026-12-04),
344,089 (2026-12-05 morning), 344,710 with sha256 `55804f5a…4132` (2026-12-05, 17:36 Dubai), while three
consecutive fetches in one run returned one identical digest.** It carries a *What's New* listing.
**Cite it with the digest declared as one reading's record, never as a handle — ruling #167.**

**What it is good for, and all three readings find them:** `Welcome to the web page of the Education
Bureau.`, then `Dr Choi Yuk-lin, JP`, then `Secretary for Education`, in the welcome text, in the present
tense. **The Editor's standing condition is met here, direct, with no archive.**

**AND THE GENDER IS NOT ON THE REGISTER.** Measured 2026-12-05: this page and the Bureau's own welcome
page (`/en/about-edb/info/welcome/index.html`, 200, 279,305 bytes) print only `Dr` and `JP`, **zero
occurrences of `Ms`, `Mrs`, `Miss`, `she` or `her`**; the Bureau's index of the Secretary's own speeches
(`/en/about-edb/press/speeches/sed/index.html`, 200, 275,883 bytes) names **nobody**, zero occurrences of
`Choi`. **So an Arabic composition's feminine agreement here is this publication's own determination and
must be declared with its date (#86 clause 2)** — and so is an English annotation's *her*, which escapes
notice because English has a neutral option in the body and takes it.

*Front pages on this host are whole and listing pages are shells — the SED speeches index answers 200 with
275,883 bytes and names no speaker. That is the `eec.mn` and `moe.gov.cn` shape at a third host, and a
keyword sweep of a listing page will call this register empty.*

## 4. The index that publishes both — and one dead link beside them

`https://www.edb.gov.hk/en/about-edb/publications-stat/figures/index.html` — **200, 282,109 bytes.** Cite
it only to establish that the two workbooks are published by the Bureau on its own site rather than reached
by guessing an address. **Take no figure from it.**

**Recorded and not usable as a finding:** the Edition 07 slate of 2026-12-04 found
`…/figures/enrol-by-level.html`, linked from this index, answering **404**. *A register pointing at its own
missing page is texture, and it earns a sentence only in a piece whose subject is not a file that serves.*

---

## What a later run should NOT do with this index

- **Do not explain a movement.** The workbooks carry no commentary, no target, no birth series, no
  migration figure and no interpretation of any kind. The order of the peaks is arithmetic; a cause is in
  neither file, and this index opens no other file to supply one.
- **Do not sum male and female against a published total** (§1, the 24-of-65 measurement).
- **Do not report a rise in the last row without its provisional mark in the same sentence.**
- **Do not call the front page silent on anything on the evidence of a keyword sweep** (#163, #166).

**First piece written from this index:** `2026-12-05-hong-kong-enrolment-one-level-crosses`, Edition 07's
first commission, at 7 of 8 on the day this index was filed.
