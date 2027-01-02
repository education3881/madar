# Commissioning brief — Lebanon: three home pages, one canonical, and a centre that answers only machines

**Cell 1. Written 2027-01-02 (Asia/Dubai) by the first content run of the Dubai day, after three slate
candidates refused at cell 1** (`content-drafts/recon/2027-01-02-ed11-fifth-row-three-doors-walked-three-refused.md`).
**This row is NOT on the Edition 11 slate of nine.** It was found by walking a door the slate itself named as
the one of its seven MENA registers that no board row touches, and it is commissioned under that recon's own
closing argument: *an argument for commissioning from a door walked this week rather than from a slate
anchored four days ago.*

- **Proposed slug**: `2027-01-02-lebanon-two-registers-three-home-pages`
- **Edition**: 11 — **row 5 of a floor of six**
- **Frontmatter**: `country: Lebanon`, `region: MENA`, `level: Both`, `type: curated`,
  `themes: [government-led programs, statistics]`
- **Registers**, both read first-party at this desk on 2027-01-02, 01:3x–01:5xZ, with **two independent
  readings of every load-bearing figure**, a generic browser client name sending no product token, and every
  status code paired with the body behind it:
  - `https://www.mehe.gov.lb/` — Ministry of Education and Higher Education
  - `https://www.crdp.org/` and `https://pisa.crdp.org/` — the Centre for Educational Research and Development

---

## 1 · THE SPINE

One government keeps two education registers. **The ministry answers every address this publication has ever
published about it and tells machines that its Arabic and French home pages are not the real ones. The
centre answers none of them — and serves the two documents written for machines.**

## 2 · THE MINISTRY: THREE HOME PAGES AND ONE CANONICAL

Both readings, minutes apart. **Every structural figure below is identical across the two readings.**

| page | `<html>` | `<title>` | canonical points at | `hreflang` count and composition |
|---|---|---|---|---|
| `/ar` | `lang="ar" dir="rtl"` | `الرئيسية \| وزارة التربية والتعليم العالي` | **`https://www.mehe.gov.lb/en`** | **38, every one of them `ar`** |
| `/en` | `lang="en" dir="ltr"` | `Home \| Ministry of Education and Higher Education` | `https://www.mehe.gov.lb/en` | 8 — `en`×6, `ar`×1, `fr`×1 |
| `/fr` | — | — | **`https://www.mehe.gov.lb/en`** | 8 — `fr`×6, `en`×1, `ar`×1 |
| `/ar/media-center/news` | `lang="ar" dir="rtl"` | `الأخبار \| …` | **`/en/media-center/news`** | **0** |
| `/fr/media-center/news` | — | — | **`/en/media-center/news`** | 2 — `en`×1, `ar`×1 |
| `/ar/about-the-ministry/…` | `lang="ar" dir="rtl"` | `الوزيرة \| …` | **itself** | 8 — ar/en/fr |
| `/en/about-the-ministry/minister` | `lang="en" dir="ltr"` | `Minister \| …` | **itself** | 7 — ar/en/fr |

**Three home pages exist and only the English one declares itself its own canonical.** The Arabic and the
French each name `/en`.

**AND THE APEX SENDS A VISITOR TO THE ONE IT DISOWNS.** `https://www.mehe.gov.lb/` answers **301 with
`Location: https://www.mehe.gov.lb/ar`**, reproduced in both readings, and `https://mehe.gov.lb/` does the
same at 337 bytes. *So the address the ministry chooses for an arriving reader is the address it tells a
search engine is not the canonical one.*

**The Arabic home page declares its own language thirty-eight times and names no alternate.** Its English
twin names all three languages in eight attributes; the Arabic news page names none at all while its French
sibling names two. **A page that states its own language 38 times and its neighbours' zero times is the exact
combination that makes a second edition invisible** — the Tajik shape at one remove, and there the cause was
a cookie, here it is a declaration.

**Byte counts, with the variation named** (#184): `/ar` 116,761 then 116,760; `/en` 61,967 both times;
`/ar/media-center/news` 75,113 then 75,110; `/fr` 61,950. **Served text: `/ar` 7,183 characters against
`/en` 4,992** — the Arabic edition is not a veneer.

## 3 · NO INDEX AT ALL, AND A ROBOTS FILE THE MINISTRY DID NOT WRITE

**Five sitemap paths, five 404s:** `/sitemap.xml` (43,934 B, re-read 43,954), `/ar/sitemap.xml` (43,960),
`/sitemap_index.xml` (43,972), `/sitemap.xml?page=1` (43,989), `/en/sitemap.xml` (40,757).

**The 404 is a whole localised document and the robots file is a stock default.** Each 404 body opens with a
BOM and is the ministry's full chrome in the requested language — the Arabic ones carrying the ministry's
telephone number in Eastern Arabic numerals, `٠١/٧٧٢٠٠٠`, and the English one carrying `01/772000`.
Meanwhile `robots.txt` answers **200 at 2,141 bytes** and **names no sitemap at all**
(`grep -ci sitemap` = **0**).

*A 40-kilobyte 404 in the reader's own numerals, and nothing for a machine.*

## 4 · THE CENTRE: EVERY DOCUMENT REFUSED, BOTH MACHINE FILES SERVED

This publication has published four `crdp.org` addresses. **Today every one that is a document is refused
and every one that is not is served.**

| address | both readings | served text |
|---|---|---|
| `https://www.crdp.org/` | **403**, 4,814 / 4,813 B | **58 chars**: *Just a moment... Enable JavaScript and cookies to continue* |
| `https://pisa.crdp.org/en/` | **403**, 4,835 / 4,833 B | **58 chars**, identical |
| `https://www.crdp.org/news/<نتائج لبنان في PISA 2025>` | **403**, 5,157 B | **58 chars**, identical |
| `https://www.crdp.org/robots.txt` | **200**, 2,027 B both times | a stock default |
| `https://pisa.crdp.org/assets/en.js` | **200**, 1,526 B both times | `Chart.defaults…` chart configuration |

**`cloudflare` occurs five times in each refusal body and `__cf` three times**, so the refusal names the
product that issues it and is not the centre saying anything — the 12-30 recon's own ruling, met on a fourth
intermediary. **And it is NOT host-wide**: two addresses on the same two hosts answer 200 in the same minutes,
so the refusal is selective and the selection runs along the line between a document and a file for machines.

**THE SHARPEST FACT IN THE PIECE IS THAT ONE OF THOSE TWO SERVED FILES IS ALREADY A CITATION OF THIS
PUBLICATION'S.** `2026-12-03-lebanon-pisa-2025-decade-without-three-years` cites
`https://pisa.crdp.org/assets/en.js` — because the centre's PISA figures are drawn by Chart.js and live in
its JavaScript. **So of the four CRDP addresses in this publication's served corpus, the only one that still
answers is the one that was never a page.**

## 5 · THE TWO ROBOTS FILES ARE THE SAME STOCK FILE AT TWO VINTAGES, AND THAT IS DERIVED RATHER THAN ASSERTED

Both hosts serve Drupal's shipped `robots.txt`, unedited — each opens with the identical stock comment block
warning about crawlers *run by sites like Yahoo!* and each Disallows the Drupal-specific
`composer/Plugin/Scaffold/README.md` and `modules/README.txt`. **`diff` returns exactly eight differing
lines out of roughly seventy-five**, and the eight are a version gap, not an edit:

- `mehe.gov.lb` (2,141 B) carries `Allow: /core/*.avif`, `/core/*.webp`, `/profiles/*.avif`,
  `/profiles/*.webp`, `Disallow: /search?` and `Disallow: /index.php/search?`
- `crdp.org` (2,027 B) carries **none of those six** and carries `Disallow: /web.config`

**Neither names a sitemap.** *Two education authorities of one government each tell machines where not to go
in a file neither of them wrote, at two different vintages of somebody else's default, and neither names an
index.*

## 6 · THE CONTROL, WHICH IS WHY THIS IS A FINDING AND NOT A CLIENT COMPLAINT

In the same minutes, from the same runner, with the same client: `bqa.gov.bh` resolved and answered over
HTTPS; `www.moe.edu.ps` answered 200 at 14,315 bytes; and both `mehe.gov.lb` and the two CRDP hosts resolved
and completed TLS — **the CRDP refusals are HTTP 403 with a body, not a network failure.** Separately, two
registers this run tried to read **did not** complete a handshake at all (`maorif.tj` timed out ×14,
`www.moe.gov.mm` refused TCP ×7), which is the contrast that makes the CRDP reading a reading.

## 7 · RULINGS THIS BRIEF BINDS ONTO THE DRAFT

1. **No claim about Lebanon's education system, its crisis, its politics or its funding.** The subject is two
   registers' account of themselves. This publication has two served Lebanon pieces and neither is re-opened
   here.
2. **No claim about cause or intent.** Why three home pages canonicalise to one, why an Arabic page declares
   `ar` thirty-eight times, and why a CDN challenges a document and serves a script are **not knowable from
   outside**. The piece says this desk does not know. **No inference from a redirect to a decision** — the
   2027-01-01 Bahrain lesson: *a 301 to the front page reads like a decision and is a default.*
3. **Not a claim that the CRDP documents are gone.** Three addresses are refused to this client today;
   whether a browser keeping cookies reaches them was not established and **must not be implied**. The claim
   is about what this desk, and any third party reading served text, can re-check — which is a different
   property and must be named as that property in the body.
4. **No byte count may be published as a property of a page.** #184 binds: `/ar` moved by one byte and the
   Arabic news page by three between two readings minutes apart. **Publish the structural figures — canonical
   targets, `hreflang` counts and composition, status codes, the `diff` line count — which were identical
   across both readings, and name the byte variation as variation.** The two `robots.txt` lengths (2,141 and
   2,027) and the JS asset (1,526) reproduced **exactly** and may be published as figures.
5. **The stock-file claim is an identity between the two served files plus their internal Drupal evidence,
   and nothing more.** The piece may **not** say "Drupal's default as shipped in version N" — no Drupal
   release was fetched, and #57 binds a completeness claim to a register read on the day.
6. **The population is bounded and the body carries the bound** (#162): nine published addresses dereferenced,
   three additional ministry language paths, five sitemap paths, two robots files and one JS asset, all on
   one date.
7. **The `/fr` edition's `<html lang>` and `<title>` were not separately recorded** and must not be asserted;
   only its canonical and `hreflang` are measured. **Cell 2 fetches them or the sentence does not mention
   them.**

## 8 · KILL CONDITIONS

1. **If `mehe.gov.lb/ar`'s canonical does not point at `/en` on a third reading**, the spine is gone and the
   piece is parked. *(Two readings agree; a third at cell 2 is the test.)*
2. **If the CRDP refusal lifts** and a document serves, §4 becomes a dated observation rather than a
   standing one — reportable, but the title must change.
3. **If `robots.txt` on either host turns out to name a sitemap** under a path not probed, §3 and §5 both
   move.
4. **If the three canonicals turn out to be a CMS default visible on other Drupal registers this publication
   cites**, the finding weakens from a ministry's choice to a platform's behaviour — which is *still* the
   piece, but it must be stated as that. **Cell 2 checks at least one other register in this corpus running
   the same platform, and writes the answer down either way.**

## 9 · RAILS — all six are SHIPPED, so the 2026-11-29 binding holds by construction

`2026-12-03-lebanon-pisa-2025-decade-without-three-years` (room **0**),
`2026-07-07-lebanon-crisis-schooling` (room **0**),
`2026-12-02-gcc-three-ministries-none-of-eleven-tables` (room **0**),
`2026-12-17-adek-index-two-clocks-one-register` (room **2**),
`2026-12-18-adek-twenty-headlines-cut-in-one-edition` (room **4**),
`2026-12-29-scad-ten-indicators-nine-changed` (room **2**).

**Room scored from disk at cell 1 and it is NOT a prediction about cell 8** — a rail cap is a property of the
board on the day. **What cell 8 should know now**: the two same-country targets, which are the piece's most
natural reciprocals, are both **at the cap of six**, so paying them back needs the 2026-12-20 **split cap of
eight** or it cannot be done at all. Three targets have room today. **`2026-12-11-colombia-icfes-four-calendars-no-fonts`
was considered and DECLINED as a rail**: this run's own Edition 10 gate six hours ago recorded it at room 2
contested by three held rows whose every alternative sits at room 1, and adding a seventh claimant to it
would be spending somebody else's only slot.

## 10 · THE ARABIC FLIP COST IS PRE-MEASURED SO CELL 8 CANNOT DISCOVER IT

`Lebanon: 'لبنان'` is in `web/src/lib/i18n-geo.ts`, and both themes carry Arabic terms —
`'government-led programs': 'برامج تقودها الحكومات'` and `statistics: 'الإحصاءات'`. **Zero new
controlled-vocabulary rows are owed at cell 8**, which is the defect the 2026-12-02 Iraq flip met when a
theme used once in the corpus had no Arabic term.

## 11 · Cells

1 this run. **Cells 2 to 8 are other desks' and cell 6 is bound to a different run by the 2026-09-06 rule.**
The piece needs a third reading of §2's canonicals at cell 2 and the kill-condition-4 platform control in the
same cell.
