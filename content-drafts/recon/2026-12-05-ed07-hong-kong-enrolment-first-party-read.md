# Recon — Hong Kong, the EDB's enrolment series by level and sex · first-party read, 2026-12-05

Written by the 2026-12-05 morning content run alongside the brief it anchors
(`content-drafts/briefs/2026-12-05-hong-kong-enrolment-one-level-crosses-brief.md`). **Every figure below
was read from this runner today, direct, with no archive in the loop.** It extends slate candidate F
(`content-drafts/recon/2026-12-04-ed07-slate.md`) and replaces its spine.

## 1. The doors, as they answered today

| URL | Status | Bytes | sha256 | Against the slate |
|---|---|---|---|---|
| `…/figures/enrol-by-level.xlsx` | 200 | 13,772 | `a196f8384f8c3baaf8ec013e6de300e9824d8d681c0e5df33deb494c99fe2d9d` | **byte-identical** |
| `…/figures/enrol-by-level-sex_EN.xlsx` | 200 | 15,311 | `3f750abc68ff91b5c72709aaff31b73da8e3beb74b0119b353755fc08fac061f` | **not in the slate** |
| `…/publications-stat/figures/index.html` | 200 | 282,109 | `3450c4225d4ae2d45da4d276988c3db682bf9c21e7ff3faab5b4b0eea6246676` | byte count identical |
| `https://www.edb.gov.hk/en/` | 200 | **344,089** | `72b102b974fe6e8dc06d0a7cbeda38e1a31ab715abfd85f7814e939c327107d6` | **slate read 55,075** |

**The apex disagreement is declared rather than resolved.** 344,089 bytes here against 55,075 yesterday,
while the extracted text is **24,493 characters** against the slate's **24,491** — two characters apart
behind a six-fold difference in bytes. *The text is the same document; the byte count is a property of the
fetch and is reported as this reading's own.* Both readings find
**`Dr Choi Yuk-lin, JP` · `Secretary for Education`** in the present tense in the welcome message, which
is the Editor's standing condition met at a second desk.

## 2. How the second workbook was found, and it is the lesson of this recon

The slate read `enrol-by-level.xlsx` cell by cell and reported its four levels and six years. **Row 29 of
that same worksheet reads `For Student Enrolment by Level of Education and Sex, please click here.`** The
destination is not in any cell — it lives in `xl/worksheets/_rels/sheet1.xml.rels` as relationship `rId3`,
pointing at `enrol-by-level-sex_EN.xlsx`.

**That file carries seventeen school years, 2009/10 to 2025/26, four levels, each split Male / Female /
Total.** Three times the span and one more dimension.

*A workbook's own hyperlinks are part of the register. An instrument that extracts cell VALUES cannot see
a relationship part, so the slate's reading was correct and its population was short — #163's family, at
the cheapest price this operation has yet paid for it, because the gap was found two days before anything
shipped.*

## 3. The series, quoted as the file serves it

Twelve zip members, one worksheet named `English version`, 67 shared strings, read in full with the Python
standard library and no third-party dependency. Title cell: `Student Enrolment(1) by Level of Education
and Sex`. Unit cell: `Thousands`.

**Totals, by level:**

| Level | 2009/10 | peak | trough | 2025/26 |
|---|---|---|---|---|
| Pre-primary(2) | 142.0 | **187.2** (2015/16) | **115.3** (2025/26) | 115.3 |
| Primary(3) | 348.5 | **377.2** (2019/20) | 320.7 (2012/13) | 321.7 |
| Secondary(3)(4) | **508.3** (also the peak) | 508.3 (2009/10) | 333.8 (2022/23) | 361.4**#** |
| Post-secondary(5) | 296.2 | **354.7** (2025/26) | 296.1 (2011/12) | 354.7**#** |

**Post-secondary, by sex, every comparable year — the spine:**

| Year | Male | Female | Female − Male |
|---|---|---|---|
| 2012/13 | 161.9 | 170.6 | +8.7 |
| 2013/14 | 160.9 | 173.2 | **+12.3**, the widest |
| 2014/15 | 160.5 | 172.3 | +11.8 |
| 2015/16 | 161.0 | 170.7 | +9.7 |
| 2016/17 | 159.7 | 166.7 | +7.0 |
| 2017/18 | 157.0 | 163.4 | +6.4 |
| 2018/19 | 154.0 | 159.8 | +5.8 |
| 2019/20 | 153.1 | 159.5 | +6.4 |
| 2020/21 | 150.9 | 154.3 | **+3.4**, the narrowest |
| 2021/22 | 149.6 | 153.6 | +4.0 |
| 2022/23 | 148.5 | 153.2* | +4.7 |
| 2023/24 | 151.5* | 157.5* | +6.0 |
| 2024/25 | 161.1 | 169.1 | +8.0 |
| 2025/26 | 172.7**#** | 181.9**#** | +9.2 |

**2009/10, 2010/11 and 2011/12 print `N.A.` for both sexes at post-secondary and a Total for all three** —
296.2, 306.5 and 296.1. The register serves a number it declines to split, which is why the comparable
span is **fourteen years and not seventeen**, and the piece says so in those words.

**At pre-primary, primary and secondary the Male figure exceeds the Female figure in every one of the
fifty-one level-years.** Counted over the file's own rows, with no exception in either direction.

## 4. The file's own guardrails, quoted

- `#` → `Provisional figures.` · `*` → `Revised figures.` · `N.A.` → `Not available.`
- **Both 2025/26 figures that rise are marked `#`**, at secondary and post-secondary, in both sexes and in
  the total.
- *"Figures generally refer to the beginning of the respective school/academic years, except that those
  for post-secondary education are as at the end of December of the respective years."* **The one level
  where the sexes cross is the one level on the other clock.** Stated beside the crossing; not offered as
  its cause.
- *"There may be a slight discrepancy between the sum of individual items and the total as shown in the
  table owing to rounding."* **No sum of Male and Female is performed anywhere.**
- (2) pre-primary includes kindergartens and kindergarten-cum-child-care centres registered with the EDB
  **and special child care centres registered under the Social Welfare Department**.
- (3) *"Figures include special schools."*
- (4) secondary includes evening schools, craft level courses and the Diploma Yi Jin, and the Bureau
  *"has introduced the Diploma of Applied Education (DAE) Programme in the 2023/24 academic year on a
  regular basis in place of the Diploma Yi Jin (DYJ) Programme"* — **a definitional change inside the
  series, in the same year secondary turns.**
- (1) includes part-time students on programmes of at least one year; excludes tutorial, vocational and
  adult courses below post-secondary level.
- Sources named by the file: School Education Statistics Section, Special Education Division and Further
  and Higher Education Branch of the Education Bureau; the **University Grants Committee**; the **Social
  Welfare Department**. **Five bodies behind four rows.**

## 5. Texture, recorded and not commissioned

The six-year totals workbook carries an `Enquiry for :` block giving **three different telephone numbers
for three levels** — `3509 8443` pre-primary, `3509 8442` primary and secondary, `3509 8437`
post-secondary, all at `edstat@edb.gov.hk`. Consistent with five bodies behind four rows; it earns a
sentence only if the piece needs one.

The slate's 404 at `…/figures/enrol-by-level.html`, linked from the Bureau's own index, is **not retested
here and is not cited**: this piece's subject is a file that serves.

## 6. What is NOT established, and may not be written

- **No cause, for anything.** Not the crossing, not the peaks, not pre-primary's fall. The register
  explains nothing.
- **No cohort.** The file carries no birth series, no migration figure and no age structure.
- **Nothing about Hong Kong's government or its politics.** The edition's scope rule, restated.
- **No claim about any level's sex split before 2012/13 at post-secondary**, because the register says
  `Not available.`
