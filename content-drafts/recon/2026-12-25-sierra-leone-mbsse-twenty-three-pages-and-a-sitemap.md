# Sierra Leone, MBSSE — twenty-three pages the ministry no longer serves, and a sitemap that lists exactly those

**2026-12-25 (Asia/Dubai), second content run.** Read from this runner with a generic client name. **No user
agent was spoofed, no refusal was worked around, and no route was constructed that a reader could not take.**
Every number below is a measurement, each one has a control, and the controls are reported whether or not
they agreed.

**Why this register, today.** The 2026-12-25 daily run's door probe
(`2026-12-25-ed11-door-probe-before-a-theme-exists.md`) found `mbsse.gov.sl` to be the one candidate register
answering this runner in full on its front page **and inside**, and recorded `bece-analysis/` at 8,855
characters, `emis/` at 9,105 and `acts/` at 3,281 as evidence of depth. **That probe counted characters and
did not read them.** This run read them. **Two of those three pages are not the ministry's.**

---

## 1. The population, taken from the register's own sitemap and not from its navigation

`https://mbsse.gov.sl/page-sitemap1.xml` — the WordPress page sitemap, 8,701 bytes — lists **64 pages**.
All 64 were fetched. **Every one of the 64 answers HTTP 200.**

| | count |
|---|---|
| pages that serve the ministry's own document | **41** |
| pages that serve an advertising document for an online-betting brand | **23** |
| pages that answer with anything other than 200 | **0** |

**23 of 64 is 35.9%**, and the status code separates none of them.

## 2. What the twenty-three serve

Each carries an Indonesian-language title naming a betting brand, `<meta name="geo.region" content="ID">`,
an icon hosted at a third-party SEO-asset domain, and — the operative part — **`<link rel="canonical"
href="…">` naming the ministry's own address**. That is true of **23 of 23**, checked on each file
separately. Beneath the head, each carries several hundred kilobytes of scraped filler from an unrelated
American retail site, which is why a character count reads them as substantial: `/emis/` serves 299,626 bytes
and **9,105 characters of text, none of it about Sierra Leone**.

**Three brands appear, not one.** Twenty-one pages name one brand, `/policies/` names a second, and the
archive (§5) shows a third in September. **The sharpest string is in the September title, because it is the
ministry's own domain worn as a trading name**: *"Agen Mbsse Gov Sl"*.

## 3. Which pages they are — and this is the finding, not the count

The twenty-three are not the register's periphery. They are, among others:

- **`/about-us/`, `/contact-us/`, `/mbsse-structure/`, `/mbsse-structure-minister/`** — every page by which
  the ministry identifies itself, including the one named for the minister;
- **`/bece-analysis/`, `/wassce-analysis/`, `/examination-entries/`** — **three of the ministry's four
  examination pages**. `/npse-analysis/` is the one that survives, and it still serves real figures: the 2021
  National Primary School Examination entry at **161,691 candidates, 377 of them from Guinea, from 4,296
  primary schools, 79,606 (49.2%) boys and 82,085 (50.8%) girls**;
- **`/basic-education-curriculum/`, `/syllabus/`** — the curriculum, while
  `/senior-secondary-education-curriculum/` survives;
- **`/emis/`, `/fqse/`, `/leh-wi-lan/`, `/teacher-payroll/`, `/manuals/`, `/publications/`,
  `/press-releases/`, `/jobs/`, `/forms/`, `/directorate-of-inspectorate/`, `/unesco-natcom/`, `/unicef/`,
  `/policies/`, `/e-learning/`**.

**The documents themselves are untouched.** All six ministry PDFs this publication cites answer 200 with
`content-type: application/pdf` at 0.5 to 6.1 MB. *What has been replaced is not the archive but the index of
it: a reader holding a document's URL is unaffected, and a reader who navigates is sent somewhere else.*

**20 of the 57 internal links on the ministry's own front page lead to one of the twenty-three.**

## 4. The second sitemap, and a set identity with no exception in either direction

`https://mbsse.gov.sl/sitemap.xml` — a **different** file from the WordPress one, 3,791 bytes, carrying the
comment *"Created with IncludeHelp XML Sitemap Generator"* and `<lastmod>2026-12-14</lastmod>` — holds
**exactly 24 URLs**.

Set-differenced against the 23 measured above:

| | |
|---|---|
| in `sitemap.xml`, **not** replaced | **1** — `https://mbsse.gov.sl/` , the front page |
| replaced, **not** in `sitemap.xml` | **0** |
| intersection | **23 of 23** |

**So the second sitemap is the front page plus precisely the set of replaced pages, with nothing left out and
nothing extra.** The WordPress sitemap index at `/sitemap_index.xml` carries `<lastmod>2024-01-26</lastmod>`;
the hand-generated one carries 2026-12-14. **`/robots.txt` announces neither** — it misspells the directive
as `User-agents:` and its one `Sitemap:` line points at the front page, which is not a sitemap.

## 5. The controls, including the ones that could have ended this

| control | result |
|---|---|
| **byte stability** | `/fqse/` fetched three times: **299,473 bytes and one identical SHA-256 each time** |
| **second route** | reproduced without the trailing slash (one redirect) and over plain `http` (zero redirects) — three routes, same document |
| **is it the 404 page?** | **No.** `/europe-union/` returns **404** with the ministry's own styled error page, 156,549 bytes, carrying `MBSSE` and **no** affiliate marker. *On this register a 404 serves 3,320 characters, so a byte count cannot separate a hit from a miss and a brand marker can* |
| **is it this runner?** | **No.** The Internet Archive holds the replaced page from an independent vantage (§6) |
| **is the host hijacked?** | **No.** 41 of the same 64 URLs serve the ministry's own pages in the same session, and `/` is the ministry's |
| **harness** | the output file is truncated before every call, after the day's own recorded failure in which a dead fetch reported the previous subject's body |

## 6. Dated from outside, and it is not recent

Internet Archive CDX for `/fqse/`, 2026, collapsed on digest — the capture length is the tell:

| snapshot | length | what it is |
|---|---|---|
| 2026-03-25 | 29,363 | `FQSE – MBSSE` |
| **2026-05-25 19:10Z** | 21,597 | **`FQSE – MBSSE`** — the ministry's page, captured **on the day Madār published the piece that cites it** |
| 2026-07-11 | 31,395 | `FQSE – MBSSE` |
| **2026-09-11 20:43Z** | **133,679** | **the affiliate page** — *"HOKI234 \* Agen Mbsse Gov Sl Situs Slot Gacor Hari Ini Slot88 Resmi"* |

**So the replacement is bracketed between 11 July and 11 September 2026 and is at least 105 days old today.**
Each of those three 2026 snapshots was fetched and classified individually with `id_` (raw, no archive
banner); the classification is not inferred from the length.

## 7. And it reaches this publication's own shelf, in both directions

`2026-05-25-bo-teacher-chalk`, served in both editions since 25 May, cites two HTML pages on this register.
**Both are among the twenty-three.** One is cited as *"Free Quality School Education (FQSE) — programme
description and goals"*; the other as a *"Policies hub"* with four named documents.

**Three of this publication's instruments report that register healthy, and each is right about what it
tests:**

- `qa_sources_alive` classifies by status code. **All 64 pages answer 200.**
- `qa_citation_identity` compares a quoted span against the register's served bytes. **Neither of the two
  entries carries a quotation**, so it declines both: `agents/stats/citation-identity.json` holds rows for
  this register's front page and its six PDFs and **no row for either replaced page**.
- `qa_claim_registers` asks an archive whether a snapshot exists. It holds
  `{"url": "https://mbsse.gov.sl/fqse/", … "snapshot": "2026-09-26", "archive_note": "200", "state":
  "archived"}`, observed 2026-11-26.

**That last row was opened and read rather than reasoned about.** The snapshot it names,
`20260926053021`, is titled **`HOKI234 * Agen Mbsse Gov Sl Situs Slot Gacor Hari Ini Slot88 Resmi`** — the
affiliate page, fifteen days after the replacement first appears in the archive. The same register's row for
`/policies/` names snapshot 2026-05-21, which is titled `Policies – MBSSE` and carries no affiliate marker.

***Two source entries of one piece, on one register, land on opposite sides of the replacement inside this
publication's own archival-provenance register, and the register calls both `archived`.*** *An archive
snapshot proves a document was captured; it does not prove it was the document we cited. The instrument is
sound and its subject is existence, not identity.*

## 8. What this run did NOT establish, written down so the draft cannot borrow it

- **How any of this happened.** Not measured, not inferable from served bytes, and not this publication's
  subject. The piece reports what the register serves at the addresses it publishes.
- **Whether the ministry knows.** `/contact-us/` is one of the twenty-three, which is a fact about the
  register and not an answer to this question.
- **Whether a search engine attributes the pages to `gov.sl`.** The canonical tag states a claim; what any
  index did with it was not read and may not be asserted.
- **Any figure on a replaced page.** There are none to cite: the filler is a retailer's.
