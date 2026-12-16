# Brief — Four thousand seats, then twelve thousand, and no sentence naming both

**Slug:** `2026-12-16-abu-dhabi-nursery-seats-two-announcements`
**Working title (EN):** Four thousand seats, then twelve thousand, and no sentence naming both
**Frontmatter:** `country: United Arab Emirates` · `region: MENA` · `level: ECE` · `type: curated` ·
`themes: [ECE access, government-led programs]` · `edition: 10`
**Cell 1. Edition 10, row 3. Commissioned 2026-12-16 (Asia/Dubai) by the morning content run.**
Slate candidate **E**, ranked fourth of nine, at `content-drafts/recon/2026-12-16-ed10-slate.md`.

**THIS ROW EXISTS FOR THE EDITION'S REGISTRY FLOOR AND THE ARITHMETIC IS IN THIS EDITION'S LEDGER SECTION.**
`qa_selector_coverage` limb 1 reds when the `current` edition holds exactly one approved piece and limb 2
when it holds none, **so an edition's registry row has a floor of TWO.** Edition 10's row 1 is PARKED at
cell 3 by the founder directive and cannot be worked before 21 December, so **the floor cannot be met by the
parked row plus one commission.** Row 2 was commissioned this morning; this is the third row, and with it
the floor is reachable without the parked row clearing at all.

---

## WHY THIS, AND WHY NOW

Abu Dhabi's Department of Education and Knowledge announced a public-nursery build in **2023** and an
expansion of a differently-named nursery network in **2026**. Both announcements are still served, both are
listed in the department's own sitemap, and **neither names the other.** The 2023 item counts **10 new
public nurseries** with **over 4,000 seats**; the 2026 item counts **12,000 seats by 2029** in **three
phases**. The register dates each item twice — once in its own `news-date` field and once as a sitemap
`<lastmod>` — and the two dates agree on one item and sit **500 days apart** on the other.

The why-now is this edition's window and nothing more: these are the two longest-dated statements the
emirate's own register makes about who gets a nursery place, read on the days before an edition about the
UAE opens.

---

## RULINGS — binding on every cell of this row

1. **No addition.** 4,000 and 12,000 may not be added, subtracted, or expressed as a multiple of one
   another. They are two programmes' figures on two clocks, and the register does not relate them. The
   slate's own fence, carried here verbatim.
2. **The 70% is NOT a result of these nurseries.** The 2023 item's sentence is *Children who benefit from a
   quality early education show 70% improvement in their language, math and social skills* — a general claim
   about quality early education. **A body that prints it in the same sentence as the 94 percent and the 76
   percent has made a claim the register does not.** Quote the sentence whole or leave it out.
3. **A `<lastmod>` is not a publication date, and this register proves it** — each article carries its own
   date in a `news-date field-date` element, and that is the publication date. The `<lastmod>` is a separate
   measurement and must be named as one wherever it appears.
4. **Every path is lifted from the sitemap byte for byte.** The 2023 item's slug carries a **DOUBLE hyphen**
   (`over-2-Years--across`) because its title carries a double space. **The single-hyphen form this desk
   built from the title returned a clean http 404 at 293 bytes** — so this host does return real 404s for
   unknown news paths, which makes the `/en/404` page answering 200 at 124,161 bytes (row 2's finding) a
   property of that one declared address and not of the host.
5. **Furniture is separated from body before any count.** Both pages' served text opens with a breadcrumb
   carrying the *previous* news item's title and the footer carries the emirate's emergency numbers —
   `999`, `998`, `997` — so a numeral sweep over the whole document returns figures that are not the
   article's. The 2026 item's breadcrumb names *Summer Enrichment Programs Engage 1,300+ Students*: **the
   1,300 is not this page's figure.**
6. **Percentages are counted in SERVED TEXT, never in markup.** A sweep of the raw bytes for `\d+%` returns
   `100%`, `30%` and `90%` from style attributes on both pages. The 2026 item's own two percentages are
   written as **`94 percent`** and **`76 percent`**, in words.
7. **Nothing about why the two programmes are not joined.** The absence of a cross-reference is measurable
   and is reported as measured. Any account of a reorganisation, a renaming or a replacement is outside
   what these two documents support.
8. **The Irtiqaa boundary does not apply to this row** — it is a nursery-capacity story and carries no
   private-school inspection figure — but **row 2's boundary does**: this row may not report the five
   `NurseriesTest` pages or the register's error pages, which are row 2's subject. If a cell wants them,
   it asks row 2 to release them in writing.
9. **The Editor's standing condition is MET, on the 2023 item, in the register's own words:** *said Her
   Excellency Sara Musallam, Minister of State for Early Education, Chairman of the Federal Agency of Early
   Education, and Chairman of ADEK.* **The 2026 item names nobody** — `Musallam` and `Sara` occur zero times
   in its served text — and that asymmetry is a finding the body may state, not a gap to paper over.

---

## REGISTERS — read and measured at cell 1, all direct from this runner on 2026-12-16

Four live pages and one index. **Byte counts are the bytes `curl` transferred.** Served characters are after
script, style, comment and tag removal with whitespace folded.

| path, as the sitemap spells it | http | bytes | served chars | its own `news-date` | sitemap `<lastmod>` |
|---|---:|---:|---:|---|---|
| `/en/Media-Centre/News/ADEK-to-Open-10-Public-Nurseries-over-2-Years--across-Abu-Dhabi-Emirate` | 200 | 128,649 | 4,427 | **14 Jul 2023, 01:02 PM** | **2024-11-25** |
| `/ar-AE/…/ADEK-to-Open-10-Public-Nurseries-over-2-Years--across-Abu-Dhabi-Emirate` | 200 | 132,339 | 4,099 | **14/07/2023 01:02:00 م** | **2024-11-25** |
| `/en/Media-Centre/News/ADEK-Expands-Al-Ghad-Nurseries-Capacity-across-Emirate` | 200 | 128,914 | 4,862 | **18 Sep 2026, 03:00 PM** | **2026-09-21** |
| `/ar-AE/…/ADEK-Expands-Al-Ghad-Nurseries-Capacity-across-Emirate` | 200 | 132,331 | 4,132 | **18/09/2026 03:00:00 م** | **2026-09-21** |
| `https://www.adek.gov.ae/sitemap.xml` | 200 | 193,378 | — | — | 347 `<loc>`, **343 distinct** |
| `/en/Media-Centre/News/ADEK-to-Open-10-Public-Nurseries-over-2-Years-across-Abu-Dhabi-Emirate` *(single hyphen, built from the title)* | **404** | **293** | — | — | **not in the index** |

**THE TWO EDITIONS AGREE ON THE DATE, AND THAT IS THE CONTROL THIS ROW OWES.** Both Arabic twins carry the
same instant as their English originals in a different format. *Edition 09's row 7 found a register whose
two localisations date one project seventeen days apart; this one does not, and the body says so rather
than leaving the reader to assume the comparison was not made.*

**AND THE SITEMAP'S DATE IS 500 DAYS AFTER THE 2023 ARTICLE'S OWN AND 3 DAYS AFTER THE 2026 ARTICLE'S.**
Both figures are to be re-derived at cell 2 from the two dates in the table, not carried from this brief.

### What each announcement counts

| | the 2023 item | the 2026 item |
|---|---|---|
| nurseries | **10** new public nurseries, over two years | *(no count of nurseries)* |
| seats | **over 4,000**, *Establishing 4,000 nursery seats is more than just an educational initiative* | **12,000 by 2029**, in **three phases** |
| programme name | **Public Nurseries Project** | **Al Ghad Nurseries** |
| first intake | **October 2023**, **2,000** Emirati students, aged **three months to four years** | aged **2-4** |
| horizon | **approximately 10,000** children over five years, **over 32,000** over ten | to **2029** |
| outcomes | the general **70%** claim of ruling 2, and nothing measured | **94 percent** at targeted Arabic-language readiness; **76 percent** showing measurable progress after developmental screening |
| jobs | stated qualitatively | **more than 1,000** additional opportunities for Emirati women |
| a named human | **Sara Musallam**, three posts, in a quotation | **none** |

**THE CROSS-REFERENCE IS ZERO IN BOTH DIRECTIONS, counted in served text:** `Al Ghad` occurs **0** times on
the 2023 item and **7** on the 2026 item; `Public Nurseries Project` occurs **1** time on the 2023 item and
**0** on the 2026 item; `4,000` is **3 / 0** and `12,000` is **0 / 2**. *Two programmes, one emirate, one
register, three years, and no sentence that names both.*

---

## RAILS — priced at cell 1, and the two Edition 10 rows are each other's competitors

Population stated, per this edition's row 2 tool note: **76 approved targets; 11 claimants, being the 9 held
pairs in `web/src/content/articles/` plus the 2 drafts with no collection file at all.** Room is
`6 − the target's own outbound count`; margin is `room − demand`.

| provisional target | room | demand | margin | why it is named |
|---|---:|---:|---:|---|
| `2026-12-10-chile-categoria-desempeno-seven-years-two-counts` | 1 | 0 | **1** | one thing counted two ways by one authority |
| `2026-12-06-hunan-idle-campuses-eight-afterlives` | 2 | 1 | **1** | capacity a system builds and then has to place |
| `2026-12-10-peru-umc-named-and-refused` | 1 | 0 | **1** | what a register will and will not publish about itself |
| `2026-05-27-egypt-ekb-decade` | 1 | 0 | **1** | a government programme measured across years |

**ALL FOUR HOLD MARGIN 1 AND SPENDING EACH TAKES IT TO 0, WHICH IS WHY THE CONTENTION IS NAMED HERE RATHER
THAN DISCOVERED AT A GATE.** Sixteen of the 76 approved pieces hold a margin of 1 or more today, and **row 2
of this edition is priced against the same pool** — its four targets sit at margin 0, so its cell 8 is
expected to replace all four out of exactly this list. **Whichever of the two rows flips first must write
down the slots it did NOT spend**, the mechanism that has protected a held row's last target four times in
this operation's record.

**And the resolution is the calendar, as it is for row 2:** this row flips **28 December or later**, and
between today and that window **eleven rows are scheduled to ship** — four Edition 08 rows on 17 to 20
December and seven Edition 09 rows from 21 December — each becoming a fresh approved target with room near
two and demand zero. **CELL 8 RE-PRICES FROM DISK.** The four above exist so cell 2 has targets that parse,
not because they are the rails this piece will ship with.

**The 2026-11-29 binding applies: every target must be `approved: true` in BOTH editions on the day.**

---

## FLIP COSTS, PRICED AT CELL 1

- **Vocabulary: ZERO.** `United Arab Emirates` is in `COUNTRY_AR` at `web/src/lib/i18n-geo.ts:85`, and both
  themes, `ECE access` and `government-led programs`, are in `THEME_AR` at line 145. All three checked
  today, which is the cost that is invisible to every cell before cell 8 because nothing before cell 8
  builds the Arabic page.
- **Registry: NOT touched** if this row ships inside Edition 10's own window, per the standing rule that
  only the FIRST piece OF an edition moves a registry row.
- **Page cost: derive it from `web/src/lib/taxonomy.ts:109-114` before the build**, not from a guess — a
  `region` facet at `n >= 1`, a `topic` facet at `n >= 2 && n < total/2`, a `country` facet at `n >= 2`.
  `United Arab Emirates` already has more than one approved piece, so no new country facet is expected;
  tally all three facet families with and without this piece at cell 7.
- **The #114 annotation bill is NOT priced here** and is due at cell 6 or 7. This piece will carry many
  quantities that are not figures about education — byte counts, http statuses, two date formats and four
  served-character counts — and the register's own yield over five pieces is roughly one row in nine.

---

## OPEN QUESTIONS FOR CELL 2

1. **Does the 2026 item's Arabic twin carry the 94 and the 76?** The Arabic numeral sweep at cell 1 found
   `12,000 مقعد` twice and no percentage outside markup. If the two outcome figures are English-only, that
   is a sentence; if they are present in words, the sweep was looking for the wrong form. **Answerable with
   no new fetch.**
2. **Is `Al Ghad Nurseries` named anywhere else in the 347 URLs** — a programme page, not a news item? The
   index is already on disk. If the network has no page of its own, a reader has two announcements and
   nothing standing behind them.
3. **Does the 2023 item's `over 4,000` reappear in any later served page?** If the 10 nurseries were built,
   the register has not been asked to say so.
4. **Does the sitemap carry an Arabic `<lastmod>` different from the English for either item?** Row 2's
   finding is that 56 of 171 shared paths disagree between the two languages; the cell-1 reading says these
   two agree, and that must be confirmed from the index rather than from this brief.

**THE FLAG MAY NOT MOVE BEFORE 2026-12-28**, the edition's window. Cells 2, 3 and 6 are all available to
desks that are not this one and the 2026-09-06 binding is unspent on this row.
