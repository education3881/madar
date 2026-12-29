# Edition 11 — one date for every page: the `<lastmod>` reading across seven MENA education registers

**2026-12-29, the DAILY run's research function, two days before the slate is owed.** Every figure below was
read from this runner today with a generic browser client name, every status code is paired with the body
behind it, and every claim that a date is or is not a measurement was proved by reading the values rather
than by counting the field.

**This is the third instalment of Edition 11's slate** (`2026-12-25-ed11-door-probe-before-a-theme-exists.md`,
`2026-12-27-ed11-asia-doors-first-party-read.md`, `2026-12-28-ed11-door-census.md`). It names no theme:
issue **#19**'s default B — the Editor names the theme from the strongest available register work — applies
on 31 December if the issue is silent, and under B the recon is the input to the theme choice.

---

## 1 · What the 12-28 census measured, and what it did not

Yesterday's census built a table of machine-readable indices and gave `<lastmod>` **a column of its own**:
*Bahrain 148, Kuwait 1, Syria 18, Saudi 5,048.* Every one of those numbers is a count of the **presence** of
the field. **Not one of them is a reading of a value**, and reading the values says three of these registers
publish a date that measures nothing — each failing in a different direction.

*A green check is scoped to what it enumerates.* This operation has written that sentence six times about its
own instruments. Here it is pointed at somebody else's register, with this desk's own census as the
instrument that was scoped too narrowly.

## 2 · The reading, all seven indices, today

| register | index | declared `<loc>` | `<lastmod>` | **distinct dates** | the dates themselves |
|---|---|---|---|---|---|
| **Saudi MoE** | `moe.gov.sa/sitemap.xml`, 200, 1,367,105 B | **6,013** | 5,048 | **2,794** | **2008-05-28 to 2026-12-22** — eighteen and a half years |
| **Bahrain BQA** | `www.bqa.gov.bh/sitemap.xml`, 200, 4,089 B | **29** | 29 | **20** | **2026-01-29 to 2026-12-28** — the newest is *yesterday* |
| **Bahrain MoE** | `www.moe.gov.bh/sitemap.xml`, 200, 25,551 B | **148** | 148 | **ONE** | `2025-10-07T14:02:11+00:00` on all 148 — **fourteen months old** |
| **Qatar MoEHE** | `www.edu.gov.qa/sitemap.xml`, 200, 20,812 B | **102** | 102 | **ONE** | `2024-03-02` on all 102 — **two years and ten months** |
| **Syria MoE** | `moed.gov.sy/sitemap.xml`, 200, 2,768 B | **18** | 18 | **ONE** | **the instant of the request** — see §3 |
| **Kuwait MoE** | `www.moe.edu.kw/sitemap.xml`, 200, 6,648 B | **43** | **ZERO** | — | **no date element anywhere** — see §4 |
| **Lebanon MEHE** | `www.mehe.gov.lb/sitemap.xml`, **404**, 43,954 B | **0** | — | — | an HTML error page under an `.xml` path |

**Two of the seven are the control and that is what makes the other five a finding rather than a complaint.**
Saudi's 2,794 distinct dates across eighteen and a half years and Bahrain BQA's 20 across eleven months are
what a `<lastmod>` looks like when it measures something. **Three carry one date for every page they declare,
and one declares none at all.**

## 3 · Syria: the index dates every page at the moment it is asked

| probe (UTC) | the single `<lastmod>` returned for all 18 addresses |
|---|---|
| request issued 12:59:24 | `2026-12-29T12:59:25.319Z` |
| request issued 12:59:46 | `2026-12-29T12:59:47.645Z` |
| request issued 13:00:07 | `2026-12-29T13:00:08.508Z` |

**Three probes forty-three seconds apart returned three different timestamps, each about one second after its
own request, to the millisecond.** The register does not report when anything changed; it reports when the
index was generated, and it generates it on demand. A crawler asking this index is told that all eighteen
pages changed a second ago, every single time it asks.

**The 12-28 census's inference about this register is WRONG and is corrected here.** It read Syria as *the
door that looks shut from the front is open from the side* — the `eec.mn` and `moe.gov.cn` shape, where a
front-page shell hides a whole register. Four of the eighteen declared paths were walked today:

| declared path | http | bytes | served text |
|---|---|---|---|
| `/news` | 200 | 173,438 | **75 chars** |
| `/decisions` | 200 | 55,294 | **86 chars** |
| `/services` | 200 | 19,367 | **75 chars** |
| `/projects` | 200 | 12,832 | **76 chars** |

Each is the same «جاري تحميل البيانات / الرجاء الانتظار لحظات...» shell as the apex. **The side door serves
the front door's shell.** The index is the only document on this register this runner can read at all — and
it is the one document whose dates are manufactured. *A register can be a shell in both directions, and a
machine-readable index is not evidence of a readable register; it is evidence of an index.*

## 4 · Kuwait: the only occurrence of `lastmod` is an instruction to add one

The census recorded Kuwait at **1** `<lastmod>`. There are **zero**. The file's single occurrence of the
string sits inside an XML comment at the top:

```xml
<!--
  Sitemap for the Ministry of Education Kuwait public website.
  Generated from the application's MVC route table.
  Update <lastmod> when significant content changes.
  Reference: https://www.sitemaps.org/protocol.html
-->
```

All 43 `<url>` blocks carry `<changefreq>` and `<priority>` and no date. **The generator left an instruction
to add dates when content changes, and in 43 of 43 addresses no date was ever added.**

**This is this operation's own four-day-old lesson arriving from the other side, on an outside register,
found by this desk's own census.** On 2026-12-21 the Edition 09 opening red `qa_composition` because the
registry's provenance **comment** named two ordinals in field syntax and a grep counted them as rows; the
repair was to move the prose. Today a `<lastmod>` named in a **comment** was counted as a date. **A string
search cannot tell a literal from the prose about a literal** — and here the prose about the literal is an
instruction that the literal is missing, so the count was arithmetically right about the string and exactly
backwards about the document.

## 5 · Qatar: a real register with a frozen clock

Four of the 102 declared addresses, sampled with a fixed seed (20261229) and two per language, were walked:

| | http | bytes |
|---|---|---|
| `edu.gov.qa/en/Content/CulturalAttachs` | 200 | 115,519 |
| `edu.gov.qa/en/Content/UniversityDegreeEquivalency` | 200 | 97,273 |
| `edu.gov.qa/ar/Content/Issuanceofschoolcertificate` | 200 | 116,097 |
| `edu.gov.qa/ar/Content/LicensingaHigherEducation` | 200 | 105,484 |

**All four serve.** So Qatar's index is right about its paths and wrong about its clock — the opposite of
Saudi MoE, whose index is right about every one of 6,013 paths and wrong about the host and the scheme in
all 6,013 entries. *Two national indices, two different halves of the same document untrue, measured four
weeks apart on the same perimeter.*

And it sits beside the census's own standing Qatar row: the apex redirects to the **Arabic** edition and the
English default path `edu.gov.qa/en/Pages/default.aspx` answers **404 at 527 bytes**, while the index
declares English and Arabic addresses alike and all four sampled ones serve.

## 6 · The three owed probes, answered

| door | 12-28 | **third probe today** | disposition |
|---|---|---|---|
| **Saudi ETEC** `etec.gov.sa/en` | two timeouts | **http 000, no response in 40 s** | **three probes, no answer** — not planned against |
| **Jordan MoE** `moe.gov.jo/ar` | two timeouts | **http 000, no response in 40 s** | **three probes, no answer** — not planned against |
| **Egypt MoE** `moe.gov.eg/ar/` | apex 403 at the gateway | **403, 581 bytes, identical body** | the refusal is the **host's**, not the path's |

*Two timeouts are not two deaths (#20); three probes with no answer are a disposition, and the disposition is
about this runner and not about the register.*

## 7 · The candidate, and its boundary

**Candidate — *One date for every page*.** Seven MENA education registers publish a machine-readable index of
themselves. Three date every address they declare with a single date: one fourteen months old, one two years
and ten months old, and one that is the instant of the request. A fourth declares no date at all and carries
a comment instructing whoever maintains it to add one. Two — Saudi MoE and Bahrain BQA — carry dates that
move, which is the control. A seventh answers a machine-readable request with a 404 carrying 44 KB of HTML.

**Why it is editorially ours and not a technical grumble:** `<lastmod>` is the one field this publication has
twice had to make honest in its own house — on **2026-09-06**, when a deploy touching only a held draft moved
five live pages' dates and a crawler was told five pages changed when no served byte had; and on
**2026-11-11**, when `served_dates.py` made the field **output-bounded**, one row per URL holding the date
that page's own normalised served bytes last changed. The reason given both times was that an unreliable
`<lastmod>` makes a search engine discard the signal. **This piece reports the same field, read in exactly
the same way, on seven registers that teach children.**

**What it is NOT, written here so the drafting brief inherits the boundary:**
- **Not a claim that any of these registers is neglected.** A frozen `<lastmod>` is a fact about an index, and
  Bahrain MoE's apex serves 449,752 bytes and 14,097 characters today.
- **Not a claim about why.** No intent is read off a timestamp, a hostname or a comment.
- **Not a claim about reachability as a judgment on a ministry.** Three probes with no answer are a property
  of this runner's route, and the row says so.
- **Not an enumeration of "every MENA register".** The population is the seven indices named above, walked on
  two dates, and the sentence must carry that bound (#162 — a claim of absence inherits its enumeration).
- **The Syria §3 finding needs one re-read on a different date before it is published**, because three probes
  inside forty-three seconds prove *on-demand generation* and not *always*. One probe tomorrow settles it.

**Slate position: candidate 3, anchored, with its control run.** Two candidates were anchored on 12-28 (the
Saudi index; the Qatar language pair) and a **fourth was anchored later in this same run** — Myanmar's
ministry, nine dead departments in one edition,
`content-drafts/recon/2026-12-29-ed11-myanmar-moe-nine-dead-departments-in-one-edition.md`. A **fifth was anchored after it** —
Tajikistan and Kyrgyzstan, a language edition with no address,
`content-drafts/recon/2026-12-29-ed11-tajikistan-kyrgyzstan-a-language-edition-with-no-address.md`. A **sixth after that** — Bahrain's ministry and
its quality authority, one government and opposite answers, `content-drafts/recon/2026-12-29-ed11-bahrain-two-registers-one-government-opposite-answers.md`.
**Six anchored, three owed by Thursday 31 December.** Nothing is blocked by a theme. Four of the five are readings of a register against
itself and the fifth reads two registers against each other, which is a coherent spine for an edition under
default B.

---

## 8 · The instrument was pointed at this publication's own register FIRST

Before any of the seven readings above was written down, the same measurement was run on
`education3881.github.io/madar/sitemap-0.xml`, read live today: **288 `<loc>`, 288 `<lastmod>`, 15 distinct
values across 8 distinct days**, oldest 2026-10-31T10:32:46Z, newest 2026-12-29T03:03:34Z. Broken down by
page kind the clusters decompose into legible events — 32 today (26 browse + 6 article, exactly three ships
in two editions plus the listings they joined), 102 on 2026-11-30 (**102 article and zero browse**, an
article-template change), 78 on 2026-12-03 (62 browse + 10 article + home + editions + map, a listing-wide
change). Read in full in `agents/logs/qa-2026-12-29.md` §3b.

**This matters to the candidate in two ways and both belong in the drafting brief.** It is the **control**: a
first-party reading of the same field with the same instrument, which is what separates a measurement from a
complaint. And it is the **boundary**: Madār does not write about Madār, so the control belongs in the
annotation and in the method note, never in the body as a comparison. *A publication that reports a register's
date discipline has to have read its own first; it does not get to make its own the story.*
