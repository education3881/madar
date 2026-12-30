# The Saudi Ministry of Education's index of itself — re-measured before commissioning

**2026-12-30, the FIRST CONTENT RUN of the Dubai day, after the day's ship and after cell 6 of row 11.**
Every figure below was read from this runner today. The 2026-12-28 door census anchored this candidate and
wrote its boundary; **this file does not quote that census, it re-takes every measurement in it**, because
the 12-29 precedent on slate candidate B is that a run commissioning from recon re-measures first.

Register: the Ministry of Education, Kingdom of Saudi Arabia.
Scope: Saudi Arabia is one of the six GCC states `docs/10_geo_scope.md` names as the priority cluster, so
the geography is in scope at the highest weight the scope document assigns. *(Per item 219 the band's own
wording and list are not reproduced here.)*

**THIS FILE WAS CORRECTED BEFORE IT WAS COMMITTED AND THE CORRECTION IS THE FIRST THING IN IT, BECAUSE THE
CAUSE IS REUSABLE.** Its first draft said the index answers **`http` 200 with zero redirects**. It does not:
**`http://moe.gov.sa/sitemap.xml` answers 302 to the `https` form**, and the 200 is served by `https`. The
cause is that the first fetch followed redirects, and **a followed redirect reports the FINAL hop's status
and the FINAL hop's byte count, which is byte-identical to a direct 200 in every field a `-w` format
prints.** The document is the same one either way — **sha256 `17da535ce05f5519…` on both fetches, 1,367,105
bytes both times** — so no count below moved; what was wrong was the sentence about where the bytes came
from. *A provenance claim is a measurement too, and the instrument that takes it is the one flag nobody
reads back.* **The correction makes the finding larger rather than smaller**, and §2 and §3 are the reason: executing the
brief's own kill conditions at cell 1 rather than carrying them to cell 2 produced two limbs the candidate did
not have this morning — `robots.txt` names the unreachable address and nothing else, and **every page a reader
can reach declares its own identity there too.**

## 1 · The index, measured here

| | read at this desk, 2026-12-30 |
|---|---|
| `https://moe.gov.sa/sitemap.xml` | **200, zero redirects, 1,367,105 bytes**, sha256 `17da535ce05f5519…` |
| `http://moe.gov.sa/sitemap.xml` | **302, zero bytes, `Location: https://moe.gov.sa/sitemap.xml`, `Server: BigIP`** |
| the two fetches compared | **byte-identical, same sha256** — one document, reached two ways |
| `<url>` blocks | **6,013** |
| `<loc>` elements | **6,013**, and **6,013 distinct** — no address is declared twice |
| `<url>` blocks not carrying exactly one `<loc>` | **0** |
| nested `<sitemapindex>` or `<sitemap>` children | **0** — this is the whole index, not a pointer to others |
| scheme of the declared addresses | **`http` on 6,013 of 6,013. Zero `https`.** |
| host of the declared addresses | **`portal-new.moe.gov.sa` on 6,013 of 6,013.** Zero on the host that served the index. |
| carrying a `<lastmod>` | **5,048**; **965** carry none |
| the dates | **2008-05-28 to 2026-12-22** — the most recent eight days before this reading |
| language prefix | **5,585** under `/ar`, **428** under `/en`, **zero** elsewhere — **13.05 Arabic addresses declared for every English one**, 92.9% against 7.1% |

**Every count in that table reproduces the 12-28 census exactly**, which is a control on that census rather
than a new finding. The two scheme rows are new.

Per year, from the 5,048 dates: 2008 **22**, 2009 110, 2010 119, 2011 206, 2012 281, 2013 227, 2014 217,
2015 217, 2016 301, 2017 523, 2018 **694**, 2019 540, **2020 54**, 2021 490, 2022 350, 2023 214, 2024 156,
2025 214, 2026 113.

## 2 · `robots.txt` — the thing the first draft of this file had not read, and it closes the loop

`https://moe.gov.sa/robots.txt` answers **200 at 74 bytes**, and the whole of it is three non-empty lines:

```
User-agent: *
Allow: /

Sitemap: http://portal-new.moe.gov.sa/sitemap.xml
```

**One `Sitemap:` directive, zero `Disallow:` lines.** So the single address the ministry asks every crawler
to read its index at is **`http`** and is **`portal-new.moe.gov.sa`** — the scheme its own edge redirects
away from and the host that has no DNS record from this desk. **There is no second index to fall back on:
the file names one and it is that one.**

And `http://moe.gov.sa/robots.txt` **302s to the `https` form** with `Server: BigIP`, exactly as the sitemap
address does — so the redirect is a property of the host and not of one path. **Four addresses tested on the
apex, four `http` 302s to `https`: `/robots.txt`, `/sitemap.xml`, `/en`, and `/`.**

So the chain, every link of it measured here: **the ministry tells crawlers to read one index; that address
names a host with no DNS record and a scheme the ministry's own edge rejects; the same path on the host that
does answer serves the index in full; and all 6,013 addresses inside it name the host with no DNS record.**

## 3 · The pages themselves — the measurement that moved this from an index story to a register story

**The kill condition this commission wrote for itself was to check whether the apex names a second, correct
index in its own markup. It does not — `sitemap` occurs ZERO times in the 468,650 bytes of
`https://moe.gov.sa/en`.** The same grep returned something else: **`portal-new.moe.gov.sa` occurs SEVEN
times in the page a reader is actually served**, and every one of the seven is a declaration of where that
document lives.

**Censused over TEN documents fetched at this desk — both home pages and the eight sampled paths — 2,840,768
bytes in all:**

| | ten documents |
|---|---|
| carrying exactly one `<link rel="canonical">` | **10 of 10** |
| whose canonical names `portal-new.moe.gov.sa` | **10 of 10** |
| whose canonical is `http` | **10 of 10** |
| whose canonical carries the document's **own correct path** | **10 of 10** |
| `og:url` naming the dead host | **10 of 10** |
| `og:image` naming the dead host | **10 of 10** |
| `twitter:image` naming the dead host | **10 of 10** |
| `<link rel="alternate" hreflang>` elements | **24**, of which **24** name the dead host and **24** are `http` |
| **declarations of identity in all, over all ten** | **64** |
| **of those naming the dead host** | **64** |
| **occurrences of the host string in all ten documents** | **64** |

**The last two rows are the same number and that is the finding's sharpest edge: the unreachable host appears
in these documents ONLY in declarations of where the document lives, and nowhere else at all** — not in a
script source, not in a stylesheet, not in a link a reader could click.

The hreflang sets are not uniform and the variation is measured rather than smoothed: **five documents declare
`ar`, `en` and `x-default`; four declare `ar` and `x-default` with no English alternate; and one — the English
news item `/en/updates-and-media/updates/tm2021-23` — declares `en` alone, with no Arabic alternate and no
`x-default`.** That is why the per-page occurrence count is 7 on five pages, 6 on four and 5 on one.

**And the preview image is the same pattern a third time:** the declared
`http://portal-new.moe.gov.sa/assets/og-share.png` **does not connect**, and
`https://moe.gov.sa/assets/og-share.png` — the same path on the host that answers — serves **200 at 77,079
bytes**. The Arabic news item declares a page-specific uploaded image instead of the shared one, at the same
dead host.

## 4 · The two controls, run here with a different sample than the census used

**DNS, four names:** `moe.gov.sa` **resolves**, `www.moe.gov.sa` **resolves**, `portal-new.moe.gov.sa`
**has no DNS record from this runner**, `portal.moe.gov.sa` **has no DNS record**.

**Resolution, eight declared addresses — four `/ar` and four `/en`, drawn with seed 20261230, which is NOT
the census's seed, so this is an independent sample of the same population:**

| path | at the DECLARED address | the same path on `https://moe.gov.sa` |
|---|---|---|
| `/ar/updates-and-media/updates/c-service` | no connection | **200**, 230,439 bytes |
| `/ar/updates-and-media/updates/seconddayinves1438` | no connection | **200**, 239,560 bytes |
| `/ar/updates-and-media/updates/news211` | no connection | **200**, 230,543 bytes |
| `/ar/updates-and-media/updates/s-dfr` | no connection | **200**, 246,343 bytes |
| `/en/education/general-education/schoolsupplies` | no connection | **200**, 234,553 bytes |
| `/en/updates-and-media/updates/tm2021-23` | no connection | **200**, 230,530 bytes |
| `/en/business-and-investment/projects-and-initiatives/projectsandmaintenance` | no connection | **200**, 226,196 bytes |
| `/en/education/admission-and-registration/schoolsabroad` | no connection | **200**, 233,752 bytes |

**Eight of eight fail as declared and eight of eight serve on the apex.** So the documents exist and the
index reaches none of them: **it is right about every path and wrong about the host and the scheme in all
6,013 entries.**

## 5 · The Editor's standing condition, met on the register and dated on the name

`https://moe.gov.sa/en` answers this runner **200 at 468,650 bytes**, and **29,734 characters of served text under the chain declared in the draft's own third source annotation** — this file's first reading said 29,987 under an undeclared chain, and *both are correct for their own chain while neither is the page's own* — and
the `http` form of the same address **302s to it**, which is the same redirect as everything else on this
host. It names the office-holder in the present tense in its own served prose: **His Excellency the Minister
of Education, Mr. Yousef bin Abdullah Al-Benyan**, under two dated news items — **2 Safar 1448 AH (16 July
2026)** and **29 Muharram 1448 AH (14 July 2026)**. **The register dates its own items in both the Hijri and
the Gregorian calendar, in that order, in one parenthesis.** So the condition is met on a live register read
direct, and the name is dated.

## 6 · What this is NOT — the boundary, inherited from the census and re-stated so a brief carries it

- **Not** a claim that the register is unreachable. The apex answers; 6,013 of 6,013 paths serve on it.
- **Not** a claim about *why* the host is named. `portal-new` is reported as the string the index and
  `robots.txt` carry, and nothing here dates it, explains it or calls it a rename.
- **Not** a claim that crawlers do not reach the site. **A `robots.txt` names a sitemap; it does not fence a
  crawler out**, and `Allow: /` with zero `Disallow:` lines is the opposite of a fence. What is measured is
  that the one index address it names does not answer, and #163 forbids converting that into a claim about
  indexing, which nothing here measured.
- **Not** a claim that the ministry published less in any year. **A `<lastmod>` is a date the platform
  asserts about an address, not a count of what was published** — the 2020 figure of 54 is a property of
  this index and a piece may not convert it into an output.
- **Not** a claim about the English share of the register. **428 of 6,013 is a property of the INDEX**, and
  whether the apex serves more English than its own index declares is a measurement neither the census nor
  this file took.
- **Not** a first piece on Saudi Arabia, and that was checked rather than assumed: `grep -l '^country: Saudi
  Arabia'` over the served corpus returns **`2026-11-27-saudi-pisa-2025-two-clocks-disagree`** and
  **`2026-12-15-alwaleed-mustaqbal-four-totals`**. It would be the first to read **this** register's index.
- **Not** a claim that `portal-new.moe.gov.sa` resolves for nobody. It does not resolve **from this runner**,
  and the four DNS results are the control that makes the scope of that sentence legible.
- **Not** a claim that the canonical declarations are wrong *as declarations*. A canonical states where a
  publisher says a document lives; **64 of 64 state it at a host this desk cannot resolve, and 10 of 10 state
  the document's own correct path.** Whether any consumer of those declarations has ever acted on them is a
  measurement nobody took, and #163 forbids inferring it.
- **Not** a claim about Edition 10's held `2026-12-19-adek-two-editions-one-address` row. That row's subject is
  two canonicals on one address; this register's is one canonical per page at an address that does not answer.
  **Adjacent, different, and neither may borrow the other's finding.**

## 7 · Why it is commissioned today

The board stood at **eight rows at 7 of 8 with not one open cell** after this run closed row 11's cell 6 —
the same shape the 12-27 and 12-29 runs met and answered the same way. The day's floor was met by this run's
own ship, Edition 10 is at **6 of 6** with its four remaining window days each covered by an assigned row,
so the board needs **neither a day nor a count: it needs a row to work.** **It is commissioned UNTAGGED**,
because Edition 11's theme is not named until **31 December** under issue #19's default B, and a tag is not
a deadline.

---

## 8 · The widening, measured after the brief was committed and on the brief's own instruction

The commission's closing section told cell 2 that the ten documents of §3 are a sample of a 6,013-address
register drawn on **one seed**, and asked for a second, independent sample counting canonicals. **It was taken
the same hour.** Twenty paths drawn from the index's own `<loc>` set with seed **31122026** — ten `/ar` and ten
`/en`, **zero overlap with the ten of §3**, checked by set intersection — and all twenty fetched from
`https://moe.gov.sa` at **200**, 222,182 to 258,682 bytes.

| | sample one, seed 20261230 | sample two, seed 31122026 | both |
|---|---|---|---|
| documents | 10 | 20 | **30** |
| carrying exactly one canonical | 10 of 10 | 20 of 20 | **30 of 30** |
| canonical at `portal-new.moe.gov.sa` | 10 of 10 | 20 of 20 | **30 of 30** |
| canonical scheme `http` | 10 of 10 | 20 of 20 | **30 of 30** |
| canonical carrying the document's own correct path | 10 of 10 | 20 of 20 | **30 of 30** |
| `og:url` at the dead host | 10 of 10 | 20 of 20 | **30 of 30** |
| `og:image` at the dead host | 10 of 10 | 20 of 20 | **30 of 30** |
| `twitter:image` at the dead host | 10 of 10 | 20 of 20 | **30 of 30** |
| hreflang alternates | 24 | 36 | **60**, all 60 at the dead host, all 60 `http` |
| **declarations of identity** | 64 | 116 | **180** |
| **of those at the dead host** | **64** | **116** | **180** |
| **occurrences of the host string in the documents** | **64** | **116** | **180** |

**Zero anomalies in sample two** — not one document carries a canonical on the host that answers, and the
brief's own named condition for the finding becoming a proportion rather than a universal **was not met.**
**The equality of the last two rows holds on each sample independently and on both together**, so the host
appears in these thirty documents only where a page says where it lives.

**30 of 6,013 is 0.499% of the register, and the body must report it as a sample with its size stated** (#111).
*Two independent samples agreeing exactly is not a census, and the piece may not call it one.*

### And the widening found a second thing the brief did not ask for, in the hreflang sets

Over the thirty: **8 documents declare a counterpart in the other language** (`ar`, `en` and `x-default`),
**14 declare `ar` and `x-default` with no English alternate**, and **8 declare `en` alone — no Arabic
alternate and no `x-default` at all.** So **22 of 30 declare no counterpart in the other language**, which is
the index's 13-to-1 asymmetry appearing in a second, independent channel. *Reportable as a sample, under the
same ruling 2 that governs the 428.*

### A measurement defect found and run down in the same hour, and it is this operation's standing class

The first draw counted the English addresses by asking whether `/en` occurs **anywhere** in the address and
got **443**, against the **428** recorded in §1. Neither number was taken on trust. Censused by **first path
segment** instead, the 6,013 addresses take **exactly two values — `ar` 5,585 and `en` 428, and nothing else**,
and the fifteen extra are Arabic news items whose own slugs begin `en`, `eng`, `env` or `ent`:
`english-national-olympiad`, `environment-week`, `entrepreneurs` and twelve more. **428 is correct and is now
derived from a census with a declared complete value set rather than from a match.** *A string search is not a
count of the thing the string identifies — the class this operation met at this very morning's publish gate,
where a sitemap's six occurrences of a slug were two URLs, and at the 12-28 flip, where a document was split
on three hyphens. Third instance in three days, and the repair is the same every time: count the structure.*
