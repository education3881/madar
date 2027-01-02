# Commissioning brief — Brunei and Mongolia: an index nothing points at, and an instruction file with no instruction

**Commissioned:** 2027-01-02 (Asia/Dubai) by the DAILY run, as Edition 11's SIXTH row, after FOUR further
MENA doors were walked in this same run and all four refused.
**Slug:** `2027-01-02-brunei-mongolia-index-and-instruction`
**Working title:** *An index nothing points at, and an instruction file with no instruction*
**Edition:** 11 — *the register's own account of itself*
**`country:`** Brunei Darussalam · **`countries:`** [Brunei Darussalam, Mongolia] · **`region:`** Asia
**`themes:`** [government-led programs, statistics] — both already carry an Arabic term in
`web/src/lib/i18n-geo.ts`, and both country names are in that file's display map (lines 117 and 118), so the
Arabic flip cost of this row's vocabulary is **ZERO**, checked at commissioning rather than at cell 8.

---

## 0 · WHY THIS ROW EXISTS AND WHY IT IS NOT ON THE SLATE

Edition 11 needs six tagged pieces and held five rows when this run opened. The slate of nine
(`content-drafts/recon/2026-12-31-ed11-slate.md`) has **no spare candidate left**: 1, 2 and 3 are spent on
singles, 6, 7, 8 and 9 are rows 4, 1, 2 and 3, 4 is blocked on reachability and 5 is half-anchored with its
Tajik limb timing out — all re-confirmed by the first content run of this Dubai day. Candidate 3's unspent
six-register comparison is now spoken for in six of its seven registers, row 5 having taken the seventh.

So this row was commissioned **from a door walked in this run**, which is the argument the morning content
run made in writing. **Four MENA doors were walked first and all four refused**, recorded here because a
refusal is a measurement:

| Register | Apex | `/robots.txt` | `/sitemap.xml` | What refused |
|---|---|---|---|---|
| `moe.gov.jo`, `www.moe.gov.jo` | 000 | 000 | 000 | nothing answered: six probes, 25 s each, no TCP reply |
| `moe.gov.eg` | 403 | 403 | 403 | `Microsoft-Azure-Application-Gateway/v2`, 581 bytes to a browser client name and 179 to a client sending none |
| `moe.gov.ae`, `www.moe.gov.ae` | 000 | 000 | 000 | nothing answered: six probes |
| `epedu.gov.iq`, `www.epedu.gov.iq` | 403 | 403 | 403 | Cloudflare *Attention Required!*, body length moving per request |

`www.moe.gov.eg` answers **301** to the apex form on all three paths, so the Egyptian refusal is the
canonical host's and not a `www` artefact. **A refusal and a silence are different facts about a host** —
the morning run's own lesson — and they are printed as different cells above.

**Two further doors were walked and also refused** and are recorded for the same reason: `moe.gov.lk` and
`www.moe.gov.lk` returned 000 on six probes, and `deped.gov.ph` and `www.deped.gov.ph` returned **403 at an
identical 317 bytes** on all six.

**Six registers walked, six refused. The seventh and eighth answered, and they are this piece.**

---

## 1 · THE SPINE

A machine that wants to read a website is given two files by convention. `robots.txt` says what may be read
and, by custom, names the index. The index — `sitemap.xml` — lists the addresses and, optionally, when each
last changed. **Neither file is required of anybody. Together they are how a register accounts for its own
pages to something that is not a person.**

Two education registers were read in served text on 2 January 2027. **Each has exactly one of the two files,
and each one's half does not work without the other.**

- **Brunei's Ministry of Education** has an index of **215 addresses**, **213 of them dated to the second** —
  and **no `robots.txt` at all**. Its index is not at the conventional address: `/sitemap.xml` answers
  **301** and sends the reader to `/wp-sitemap.xml`, an address **nothing on the site declares**.
- **Mongolia's Education Evaluation Centre** has a `robots.txt` that answers **200 at 1,248 bytes** and
  **contains no instruction**: twenty-five lines, **twenty of them comments, five blank, and zero
  directives** — no `User-agent`, no `Disallow`, no `Allow`, no `Sitemap`. And `/sitemap.xml` answers **404**.
  The string `sitemap`, case-insensitive, occurs **zero times** in 580,126 bytes of its home page.

**The finding is the pairing, and the pairing is not a coincidence of two absences: it is that each register
published the half that cannot be used alone.** An index nobody is pointed at, and a pointer that points at
nothing.

---

## 2 · BRUNEI — THE INDEX, AND THE ADDRESS NOTHING DECLARES

All fetched direct from this runner on 2027-01-02 (Asia/Dubai), each read twice, no archive and no
third-party summary in the path.

- `https://www.moe.gov.bn/` answers **200**. It declares `<html lang="en-US">`, **one** `rel="canonical"`
  naming itself, and **ZERO `hreflang` attributes**. It names its own maker twice, in two
  `<meta name="generator">` elements.
- `https://www.moe.gov.bn/robots.txt` answers **404 at 548 bytes, on both readings.** The body is a server's
  own error document, `<title>404 Not Found</title>` over `<center>nginx</center>`, and the response carries
  an `x-azure-ref` header and `x-cache: CONFIG_NOCACHE`. **The request did not reach the application.**
- `https://www.moe.gov.bn/sitemap.xml` answers **301** with a **zero-byte body** and
  `Location: https://www.moe.gov.bn/wp-sitemap.xml`.
- `https://www.moe.gov.bn/wp-sitemap.xml` answers **200 at 948 bytes, identical on both readings.** It names
  **four** child sitemaps and carries **ZERO `<lastmod>` elements** at the index level.
- The four children answer 200 and, summed: **215 `<loc>`, 213 `<lastmod>`.**

| Child | `<loc>` | `<lastmod>` | distinct | earliest | latest |
|---|---|---|---|---|---|
| `wp-sitemap-posts-post-1.xml` | 99 | 99 | **99** | 2026-08-20T14:45:06+08:00 | 2026-12-24T09:48:53+08:00 |
| `wp-sitemap-posts-page-1.xml` | 111 | 111 | **111** | 2025-07-06T12:22:13+08:00 | 2026-12-28T09:05:45+08:00 |
| `wp-sitemap-posts-wpdmpro-1.xml` | 3 | 3 | **3** | 2025-11-04T15:35:21+08:00 | 2025-11-04T15:41:34+08:00 |
| `wp-sitemap-taxonomies-category-1.xml` | 2 | **0** | — | — | — |

**Every one of the 213 timestamps is distinct**, to the second, in `+08:00` — the register's own clock. The
two undated entries are the taxonomy file's, and no claim is made about why.

**And one of the 215 addresses is the factory page.** `https://www.moe.gov.bn/sample-page/` is declared in
the page child and answers **200**, serving a document whose `<title>` is `Sample Page | MOE`.

---

## 3 · MONGOLIA — THE INSTRUCTION FILE WITH NO INSTRUCTION

- `https://eec.mn/` answers **200**, declares `<html lang="mn">`, and carries **ZERO
  `rel="canonical"`, ZERO `hreflang` and ZERO `<meta name="generator">`.** The case-insensitive string
  `sitemap` occurs **zero times** in the whole document.
- `https://eec.mn/robots.txt` answers **200 at 1,248 bytes**, sha256 beginning `8fa3036c68bfcbd32365f622`,
  **identical across two readings and across three different client names** — a browser name, a client
  naming itself `curl`, and a client sending no name at all. Structure, counted: **25 lines — 20 comment
  lines, 5 blank, 0 others.** `User-agent` **0**, `Disallow` **0**, `Allow` **0**, `Sitemap` **0**,
  `Crawl-delay` **0**. The hyphenated term `content-signal` occurs **twice**, and both occurrences are
  inside the clauses that define what a content signal is.
- **The file is served by the application, not dropped beside it**: the response carries `x-powered-by:
  Next.js`, `x-nextjs-cache: HIT` and `x-nextjs-prerender: 1` — **the last printed twice in one response** —
  so the twenty comment lines were rendered by this register's own build.
- The same response carries `cache-control: private, no-cache, no-store, max-age=0, must-revalidate`.
- `https://eec.mn/sitemap.xml` answers **404 at 8,388 bytes on both readings.** The body is the
  application's own document and carries **two `<title>` elements** — the centre's name in Mongolian, and
  `404: This page could not be found.`

**The file's own third clause is the sentence to quote**, because it states the rule under which the file's
silence means nothing: *"If the website operator does not include a content signal for a corresponding use,
the website operator neither grants nor restricts permission via content signal with respect to the
corresponding use."* The register published 1,248 bytes explaining a vocabulary and used none of it.

---

## 4 · RULINGS THIS BRIEF BINDS ONTO THE DRAFT

1. **No claim about either education system.** Not about Brunei's schooling, not about Mongolian assessment,
   not about either ministry's competence, staffing or budget. The subject is two registers' accounts of
   their own pages.
2. **No claim about cause or intent, and none about consequence.** Why Brunei has no `robots.txt`, why its
   index sits behind a redirect, why the Mongolian file sets no signal — none is established here. **And
   nothing may be said about what any crawler, search engine or model did or did not do with any of it.**
   A register's own declaration is the subject; a third party's behaviour is not measured and must not be
   implied.
3. **No byte count may be published as a property of a page** (#184). Brunei's home page read 351,466 then
   351,048 bytes, so the home page publishes no length. **The lengths that DID reproduce exactly on two
   readings are published as figures and are named as reproducing**: 948, 21,080, 548, 1,248 and 8,388.
4. **No claim about any software release.** The two `<meta name="generator">` values and the `x-powered-by`
   header are reported as strings the register serves. **Nothing about what any version of any product
   ships, defaults to, or did in some other release may be asserted** — no release was fetched. In
   particular: that `/sitemap.xml` redirects to `/wp-sitemap.xml` is reported as what this host answers, and
   is NOT to be explained as a platform default.
5. **The population is bounded and the body carries the bound** (#162). Brunei: one index, four children,
   215 declared addresses, one of them dereferenced. Mongolia: three addresses. **It is not a claim that no
   index exists anywhere under any unprobed path on either host**, and the body must say so in its own words.
6. **The six refused doors are a measurement and belong in the body as prose**, with the refusal and the
   silence distinguished — not as a list of who would not talk.
7. **No enumeration of this publication's geographic scope**, per `docs/40_voice_and_style.md`. Two
   countries appear because two registers were read.
8. **`sample-page` is reported as an address the index declares and a document that answers.** No claim that
   it is unintended, forgotten, or that anybody ought to remove it.

---

## 5 · KILL CONDITIONS

1. **If `eec.mn/robots.txt` carries a `User-agent` or `Sitemap` line on a third reading**, §3 is gone and
   the piece is half a piece. Cell 2 re-reads it and records the reading.
2. **If `www.moe.gov.bn/robots.txt` answers 200 on a third reading**, §2's spine is gone.
3. **If either register declares an index at a path not yet probed** — reachable from the home page's own
   markup, not guessed — the absence claim narrows and the body must narrow with it.
4. **If the 213 distinct timestamps do not reproduce** on a third reading, the distinctness is a reading and
   not a property, and the figure is withdrawn rather than corrected.
5. **If `eec.mn` turns out to serve the same 1,248 bytes from a path that is not a robots file**, the
   "application rendered it" claim is not established and must be dropped.

---

## 6 · RAILS — all six are SHIPPED, so the 2026-11-29 binding holds by construction

1. `2026-11-29-brunei-pisa-2025-paragraph-only-in-malay` — the same register, read for what one of its pages
   says in two languages. **At the cap of six; room 0 under the cap, eligible only under the split cap of eight.**
2. `2026-11-28-mongolia-pisa-2025-second-cycle` — the same centre's country. **Room 0, same note.**
3. `2026-12-17-adek-index-two-clocks-one-register` — an index and the dates it carries. **Room 2.**
4. `2026-12-25-sierra-leone-mbsse-twenty-three-of-sixty-four` — an index against what it declares. **Room 2.**
5. `2026-12-18-adek-twenty-headlines-cut-in-one-edition` — shipped this Dubai morning. **Room 4.**
6. `2026-12-29-scad-ten-indicators-nine-changed` — a page and the part of it a reader never sees. **Room 2.**

**The inbound limb is payable without the split cap: four of the six have room ≥ 2 under the cap of six**,
counted from disk at commissioning. Cell 8 re-counts, because a rail cap is a property of the board on the
day; **this count is an operand, not a promise.** Rows 1, 2, 3 and 4 of this edition are HELD and therefore
may not be railed at.

---

## 7 · CELLS

| Cell | Owed | State |
|---|---|---|
| 1 Brief | this file | **DONE 2027-01-02, daily run** |
| 2 EN draft | `content-drafts/drafts/2027-01-02-brunei-mongolia-index-and-instruction.md` | open |
| 3 Editor | five-test verdict, re-fetching every load-bearing span (#159) | open |
| 4 AR | composed, not translated | open |
| 5 AR gate | Arabic Editor | open |
| 6 Verifier | **must be a different RUN from the drafter** (2026-09-06) | open |
| 7 Still + og | hero still, share card, pair placed HELD | open |
| 8 Flag | both editions, reciprocal rails re-counted from disk AFTER the writes | open |

**Cell 2 owes a third reading of both registers** and must record it as a third reading on a second date, not
as a re-quotation of this brief.

---

## 8 · AMENDMENT, SAME DAY, BEFORE ANY DRAFTING — A THIRD REGISTER THAT MAKES THE SUBJECT THE LINK

**Added by this same run's research increment, hours after §1 to §7 were written, and before cell 2 opened.**
The Edition 12 reachability census (`content-drafts/recon/2027-01-02-ed12-reachability-first-party-read.md`)
walked eight further registers and one of them is a comparison this piece needs:

**`www.mineduc.gov.rw` holds BOTH halves and still does not join them.** Its apex answers 200. Its
`robots.txt` answers **200 at 19,505 bytes** and is a real and very large robots file — **564 `User-agent:`
lines and 575 `Disallow:` lines, counted** — and carries **ZERO `Sitemap:` lines**. And `/sitemap.xml` answers
**200 at 680 bytes**, a genuine sitemap index whose first child carries `<lastmod>2026-12-16T11:59:27+02:00`.

**Why the draft wants it: a two-case finding reads as a coincidence.** With Brunei and Mongolia alone the
piece says *each register has one half*, and a reader may fairly answer *so what would two halves look like?*
Rwanda answers it: **two halves, both substantial, and no sentence anywhere joining them.** So the subject is
**the link and not the absence**, which is a sharper claim than the one §1 states and is the claim the body
should make.

**Bounds, binding on cell 2 exactly as §4 binds:**

- **It is ONE register asked once, on 2027-01-02, from this runner.** Cell 2 re-reads it; if it does not
  reproduce, the comparison is dropped and the two-register finding stands as written.
- **No claim about Rwandan schooling, about that ministry, or about why its robots file is large.** The
  counts are counts of lines in a served file.
- **No claim that the robots file OUGHT to name the index.** Naming it is a convention, not a requirement,
  and the piece's whole point is that the convention is a convention. The body must say this in its own words
  or the comparison becomes a reproach, which it is not.
- **The 19,505 and the 680 are single readings** and are published only if cell 2's reading reproduces them;
  the three counted figures — 564, 575 and zero — are the load-bearing ones and must be recounted.
