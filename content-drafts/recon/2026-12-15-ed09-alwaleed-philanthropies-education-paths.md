# Recon — Alwaleed Philanthropies: the education sub-path the slate said was missing

**2026-12-15 (Asia/Dubai), the content run.** Edition 09 slate candidate **F**, ranked SIXTH of nine and
recorded as **unformed**: *"One register read. The apex redirects to `/en` and serves 99,462 bytes, 4,017
characters. No education sub-path has been walked. GCC priority applies; the candidate is unformed until a
programme page with its own figures is found."*

**THE SUB-PATH IS WALKED AND THE CANDIDATE IS FORMED. There are TWO findings on this register and they are
in different layers**: one is a figure's home and the other is the register's own index. Either is a row;
together they are one row with a spine and a mechanism.

---

## 1. What was walked, all of it direct from this runner, all on 2026-12-15

| path | http | bytes | served chars | ratio |
|---|---|---:|---:|---:|
| `/robots.txt` | 200 | 331 | — | — |
| `/sitemap.xml` | 200 | 3,338 | — | — |
| `/sitemap-campaigns.xml` | 200 | 17,408 | — | — |
| `/sitemap-how-we-think.xml` | 200 | 22,440 | — | — |
| `/sitemap-projects.xml` | 200 | 26,546 | — | — |
| `/sitemap-news.xml` | 200 | 47,832 | — | — |
| `/en/what-we-do` | 200 | 46,602 | 2,323 | 5.05% |
| `/en/areas-of-impact` | 200 | 888,767 | 26,679 | 3.00% |
| `/en/projects` | 200 | 1,377,790 | 1,263,596 | — |
| `/en/projects/…The-Ejada-Program` | 200 | 45,115 | 3,924 | 8.78% |
| `/en/projects/…Almustaqbal-Project-in-training-660-Yemeni-students` | 200 | 89,099 | 4,553 | 5.15% |

**Eleven readings against the plan's bar of two.** The served-character ruler is named once and used
throughout: script, style, noscript and comments removed, tags removed, entities unescaped, whitespace
collapsed. *`/en/projects` is excluded from the ratio column on purpose — its served text is 1.26 million
characters because the listing inlines every card's own prose, and a ratio computed on it would be a
measurement of a design decision rather than of a document.*

## 2. The register's own index, read in the XML

`robots.txt` names **FIVE** sitemaps, and it names them on the apex host `alwaleedphilanthropies.org`
rather than the `www` host the site serves. All five answer.

| sitemap | URLs | root element |
|---|---:|---|
| `/sitemap.xml` | **8** | `urlset` |
| `/sitemap-campaigns.xml` | **34** | `urlset` |
| `/sitemap-how-we-think.xml` | **50** | `urlset` |
| `/sitemap-projects.xml` | **50** | `urlset` |
| `/sitemap-news.xml` | **50** | `urlset` |

**THREE OF THE FIVE STOP AT EXACTLY FIFTY, NONE OF THEM IS A `sitemapindex`, AND NOT ONE NAMES A
CONTINUATION.** The campaigns file is the control that makes fifty a **cap** rather than a coincidence: it
stops at 34, so the format is not padding to fifty and the three that reach it are truncated at it.

**And the top-level file names eight pages, every one of them English.** No Arabic page appears in it at
all, while the four member files mix the two languages in one list — `/sitemap-projects.xml` holds
**25 English URLs and 25 Arabic**, an exactly even split of its fifty.

**THE MEASURED CONSEQUENCE, COUNTED IN THE MARKUP AND NOT IN THE STRIPPED TEXT:** `/en/projects` links
**61 distinct** English project paths. The sitemap names **25**. **All 25 are on the page, and 36 of the
page's 61 are in no sitemap this register publishes** — the set difference derived both ways, after
normalising percent-encoding and the register's own curly quotation marks, which is the step that makes
the comparison a comparison at all.

*Run WITHOUT that step the same comparison returns **5** sitemap URLs absent from the page and **41**
page paths absent from the sitemap. The 5 are entirely false and 5 of the 41 are false, all ten being one
spelling against another — `%E2%80%9C` against the register's own curly quotation mark. **So the
normalisation does not make the finding; it shrinks it from 41 to 36 and removes a second finding that was
never there.** A set difference between two spellings of one name is an artefact of the reader, and the
direction that mattered here is the one it INVENTED: five pages the sitemap names and the page does not.*

## 3. The education paths, which is what the slate asked for

**Exactly ONE of the 61 English project slugs carries the word `Education`**, and it is
`Transforming-Education-and-Shaping-Childrens-Future-The-Ejada-Program`. **It is not in the sitemap.**

`/en/areas-of-impact` names **three** education programmes in its own headings — *Education for
Employment-Mustaqbal Project*, *The Ejada Program: Advancing Education and Shaping Future Generations*, and
*Splash Project Wash in School for Everyone - (WISE)*. **The first two have project pages and neither is in
the sitemap. The third has no project path at all**: zero of the 61 slugs contain `Wash`, `School` or
`WISE`, counted.

**And the two that exist are named differently in every place the register names them:**

| programme | the Areas of Impact heading | the project page's own `<h1>`-level label | the page's own `<title>` and URL |
|---|---|---|---|
| Ejada | `The Ejada Program: Advancing Education and Shaping Future Generations` | `Transforming Education and Shaping Children's Future: The Ejada Program` | the same long sentence |
| Mustaqbal | `Education for Employment-Mustaqbal Project` | `Education for Employment-Mustaqbal Project` | `Alwaleed Philanthropies "Global" supports Mustaqbal Project to train 660 Yemeni students…` |

## 4. The figure's home, which is the spine

**The Mustaqbal page states the size of one education programme FOUR times and the four do not agree.**
All four are in the served markup of one document, read today:

| where on the page | the figure | what it is said to be |
|---|---:|---|
| `<title>`, `og:title` and the URL itself | **660** | `Yemeni students` the project will train |
| the `Beneficiaries` key of the page's own impact panel | **500** | `Yemeni youth in Aden received vocational and entrepreneurial training` |
| the body's second-phase list, first item | **303** | `Yemeni youth trained, with a 93% graduation rate` |
| the body's second-phase list, third item | **214** | `Yemeni youth empowered with entrepreneurial skills` |

**The page also states its own duration twice** — `2 Years` in the metadata strip and `2023 - 2025` in the
Highlights block, which is two years — **and dates itself 2023-06-16**, while the Areas of Impact page
carries the same programme with no date at all. And the news sitemap's own entries name **`Mustaqbal III`
to train 575** and a **`Mustaqbal II`**, so the 660 and the 500 are not the only two populations in the
series: *the register has at least three Mustaqbals and the project page names neither of the other two.*

## 5. A NEAR-MISS THIS RECON MANUFACTURED AND CAUGHT, RECORDED BECAUSE IT WOULD HAVE BEEN THE PIECE

This desk constructed the Mustaqbal URL from a **truncated** print of the page's own `href` — a path ending
`launches-Education-for-Employment-Mustaqbal-Project` — and fetched it. **It returned http 200, 15,930
bytes, and a document whose `<title>` is `Alwaleed Philanthropies - 404`.** For about four minutes that
read as a finding of exactly the shape Edition 08's row 3 published: a register's own link to its own
project answering 200 with a 404 page.

**It is not a finding. The register's real `href` ends `supports-Almustaqbal-Project-in-training-660-Yemeni-students`, it answers 200 with 89,099 bytes, and the
404 was this desk's own invented address.** Caught by extracting the `href` verbatim from the markup
instead of from a print of it.

*A soft 404 is a real class and this register really does serve one — for any address that does not exist,
including the ones a reader invents. So the test for the class is never "does this path 404"; it is "is
this path the register's own, byte for byte". A bite wider than the rule it targets manufactures the defect
it was aimed at, and a manufactured defect reads exactly like a found one.* **Any brief on this candidate
must carry that as a ruling, because the cheap version of this piece is a dead-link sweep and the cheap
version is wrong.**

---

## 6. The candidate, and what a brief must forbid

**F IS FORMED AND IT IS COMMISSIONABLE AS EDITION 09's SEVENTH ROW.** The GCC priority applies, the
register answers this runner direct on every path asked, and the finding is a figure's home with a
mechanism under it.

**Working shape:** one education programme's own page states its size four ways, and the page is in none of
the five indexes the register publishes about itself.

**What a brief must forbid, written now so no cell has to rediscover it:**

1. **NO CLAIM THAT ANY OF THE FOUR FIGURES IS WRONG, AND NO ARITHMETIC THAT RESOLVES THEM.** 660, 500, 303
   and 214 are the register's own, in four different places, and three of them are plainly about different
   things — a target, a beneficiary count, a phase and a strand. **The finding is that a reader cannot tell
   which is the programme's size, not that the organisation miscounted.**
2. **NO PATH MAY BE CALLED DEAD UNLESS IT WAS LIFTED FROM THE MARKUP BYTE FOR BYTE.** Section 5 above.
   This register serves a 200 for every address, so a status code proves nothing here.
3. **NO CLAIM ABOUT WHY A PAGE IS NOT IN A SITEMAP.** Not neglect, not intent, not a platform limit
   alleged. **The cap at fifty is stated as measured and the campaigns file is cited as its control.**
4. **EVERY COUNT IN THE MARKUP, NOT THE STRIPPED TEXT** — the standing precondition on any count this
   operation takes from a listing, and the normalisation step of section 2 is part of it.
5. **NO FIGURE MAY BE TAKEN FROM `/en/projects`'s INLINED CARD PROSE.** That page inlines every card's own
   text, so a figure found there is a figure from some other page quoted without its context.
6. **THE ARABIC HALF IS UNREAD AND MUST STAY SO UNTIL A CELL READS IT.** The sitemap proves Arabic pages
   exist; no Arabic page was fetched at this recon, and nothing may be said about what the Arabic edition
   of any of these pages carries.

**What this recon did NOT do, said plainly:** it did not read the Ejada page's figures against anything,
it did not walk `/en/news` or `/en/campaigns` or `/en/how-we-think`, it did not fetch a single Arabic page,
and it did not look for a report or a PDF. **A commissioning cell has four unwalked paths and the whole
Arabic side available to it, and the candidate already stands without them.**
