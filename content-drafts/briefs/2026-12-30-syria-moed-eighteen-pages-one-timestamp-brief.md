# Commission — `2026-12-30-syria-moed-eighteen-pages-one-timestamp`

**Working title (EN):** Eighteen pages, and the only date is the moment you asked
**Working title (AR):** «ثمانيَ عشرةَ صفحة، والتاريخُ الوحيدُ هو لحظةُ سؤالك»
**Commissioned:** 2026-12-30, Asia/Dubai, by the SECOND CONTENT RUN of the Dubai day, at cell 1.
**Edition:** UNTAGGED — an untagged single, so no registry row moves when it flips.
**Country:** Syria. **Region:** MENA. **Level:** K-12. **Type:** analysis.

---

## 0 · Why this row exists at all

The board stood at **eight held rows, every one of them at 7 of 8, with not one open cell**, and the day's
floor had been met twice before this run opened — once at 04:57 +04 by the first content run and once by the
DAILY run's `scad-ten-indicators-nine-changed` flip. Edition 10 stands at **7 of 6**, the founder directive's
target met on the window's third day, with four held tagged rows against the window's four remaining days,
one each. **So the day needed nothing and the board needed work.** This run had already taken
`2026-12-30-qatar-moehe-english-pages-declared-arabic` from nothing to 5 of 8 and could take it no further —
cell 6 is the Verifier and the 2026-09-06 ruling fences it to a run that is none of the desks before it — so
the remaining envelope went to a second commission rather than to a third ship on a twice-covered day.

**The candidate is the one shape in the 12-28 door census nobody had worked**, and the census's own reading
of it is the first thing this brief overturns.

---

## 1 · The candidate, and the census's framing of it

`content-drafts/recon/2026-12-28-ed11-door-census.md` walked `moed.gov.sy` and recorded:

> **200**, 174,397 bytes, **65 chars** served text — *a client-rendered shell* — the whole served text is
> «بوابة الخدمات الحكومية / جاري تحميل البيانات / الرجاء الانتظار لحظات...»

and grouped it with `eec.mn` and `moe.gov.cn` under the standing lesson that *a front-page keyword sweep
would call this register empty, and its own index says otherwise.* The census then pointed at the sitemap as
the side door: **eighteen addresses with eighteen dates.**

**The census's reading reproduces exactly and its conclusion is wrong, and the correction is ruling 1 below.**
The register is not a shell with its content elsewhere. **The content is in the front page's own bytes** —
108,168 characters of it, decoded at this desk — and the 65 characters are what survives an extractor that
strips `script` elements. *The door was never shut. It was shut to one instrument.*

---

## 2 · What was measured, and how

Client: **`curl/8.18.0`**, no altered client name, no browser engine, redirects **not** followed unless a row
says so. Served text extracted by stripping `script`, `style`, `noscript`, `template` and comments, replacing
every remaining tag with nothing, unescaping entities and collapsing whitespace — **the same extractor the
census used, which is why its figure reproduces.** All times UTC, from the runner's own clock.

### 2.1 · The index

`https://moed.gov.sy/sitemap.xml` — **http 200, 2,768 bytes**, `application/xml; charset=utf-8`, zero
redirects. A `urlset`, not a `sitemapindex`: **18 `<url>`, 18 distinct `<loc>`, 18 `<lastmod>`, 18
`<changefreq>`, 18 `<priority>`**, zero `<sitemap>` elements, zero XML comments. `https` and host
`moed.gov.sy` on 18 of 18. **The 2,768 bytes reproduce the census's figure exactly, two days on.**

`changefreq` is `daily` on the apex and `weekly` on the other seventeen; `priority` is `1.0` on the apex and
`0.7` on the other seventeen.

### 2.2 · THE FINDING, AND IT IS PROVED FOUR TIMES

**Every one of the eighteen `<lastmod>` values is identical within a reading, and it is the instant of the
request, to the millisecond.** Four probes from this desk:

| probe | request issued | the `<lastmod>` all eighteen carry | lag |
|---|---|---|---|
| 1 | — (first read) | `2026-12-30T17:21:27.944Z` | — |
| 2 | `17:21:55.363Z` | `2026-12-30T17:21:55.957Z` | **+594 ms** |
| 3 | `17:22:05.258Z` | `2026-12-30T17:22:05.840Z` | **+582 ms** |
| 4 | `17:25:09.282Z` | `2026-12-30T17:25:09.603Z` | **+321 ms** |

**And the control is the other half of the proof: with `<lastmod>` stripped, all four documents are
BYTE-IDENTICAL**, at 2,768 bytes each, while the raw documents are not. So across a span of **three minutes
and forty-two seconds** the only thing in this index that moved is the date, and it moved to wherever the
clock was when the question was asked. *A `<lastmod>` is a statement about when a page last changed. This one
is a statement about when you asked.*

### 2.3 · The eighteen, resolved

Fetched individually, redirects **not** followed:

- **Fifteen answer http 200**, at 12,755 to 177,005 bytes, with **66 to 87 characters** of served text each.
  Every one is the same loading shell — «جاري تحميل البيانات / الرجاء الانتظار لحظات...» — and **the only
  thing that distinguishes their served text is the `<title>` prefix**: «الأخبار», «الفعاليات»,
  «المناقصات», «التعاميم والمراسيم», «خريطة الموقع» and so on.
- **Three answer http 307** — `/faq`, `/terms`, `/privacy` — each with a **12-byte body** and **one shared
  sha256**, `Location: /coming-soon` on all three. *One refusal served three times, not three refusals that
  agree in length — the Qatar legacy-path shape at a second register, found the same day.*
- **`/coming-soon` is not declared in the index at all.** It answers 200 at 11,801 bytes, titled «قريبًا».

So an index that dates all eighteen of its pages to the current instant **declares three pages that do not
exist yet and omits the one page they all resolve to.**

### 2.4 · What the document says it is

The apex's own `<head>`, read as bytes:

| field | value |
|---|---|
| `<html>` | `lang="ar" dir="rtl" class="rtl"` |
| `<title>` | «بوابة الخدمات الحكومية» — *the government services portal* |
| `meta name="description"` | «بيئة التطوير المحلية لبوابة الخدمات الحكومية.» — ***the LOCAL DEVELOPMENT ENVIRONMENT of the government services portal*** |
| `meta name="keywords"` | «سوريا,بوابة حكومية,تجريبي» — Syria, government portal, ***experimental*** |
| `meta name="application-name"` | **`Syriantec Platform`** |
| `og:site_name` | **`Syriantec Platform`** |
| `og:locale` | `ar_SY` |
| `meta name="robots"` | **`index, follow`** |
| `meta name="googlebot"` | `index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1` |
| first `og:image` | `https://api-testgov.syriantec.com/Api/Governorates/media?key=...` |

**A document that describes itself as a local development environment, tags itself experimental and names a
private platform as the application instructs search engines to index it, and points its share image at a
host with `test` in its name.** The words «وزارة التربية» do not appear in the `<head>` at all.

### 2.5 · And the register is WHOLE — which is why none of the above is a story about a dead site

The apex's two `self.__next_f.push` chunks decode to **108,168 characters** of React flight payload, and that
payload is the ministry's actual corpus. Counted in the apex's own bytes: **«التعليم» 366, «التربية» 259,
«وزارة» 196, «المدارس» 47, «الطلاب» 44.** It carries **120 distinct Arabic strings of eight characters or
more**, among them exam notices, school reopenings and ministry statements — the advanced-technology track's
admission test for 2026–2027, «أسماء الناجحين في الاختبار الكتابي للمسابقة العامة», «6 ملايين ليتر مازوت
لتدفئة المدارس», «التربية والبنك الدولي يواصلان بحث مشروع التعافي المتكامل للتعليم», and a statement headed
«بيان صادر عن وزارة التربية والتعليم:».

**The minister is named in those bytes 53 times**, as «وزير التربية والتعليم الدكتور محمد عبد الرحمن تركو»,
with his deputy «معاون وزير التربية والتعليم للشؤون التربوية الأستاذ يوسف عنان» beside him. *The named human
Test 2 asks for is inside the finding rather than beside it.*

### 2.6 · AND THE REGISTER DATES ITS OWN CONTENT PROPERLY, WHICH IS THE WHOLE CONTRAST

The same payload carries **112 ISO timestamps in 40 distinct values**, in fields named `date` (100),
`start_date` (6) and `end_date` (6), every one of them at midnight — real calendar dates — running from
**2026-02-05** to **2026-12-29, yesterday.**

**So this register knows to the day when its own things happened, and the one machine-readable statement it
makes about when its pages changed carries the millisecond you asked instead.** The contrast is internal to
one register, read in one sitting, which is the strongest form this publication can get.

---

## 3 · Binding rulings for the drafting desk

1. **THE CENSUS'S READING IS CORRECTED, NOT REPEATED, AND THE CORRECTION IS THE PIECE'S OWN METHOD NOTE.**
   The register may **not** be called a shell, and its content may not be called absent from the front page.
   The 65 characters are a property of an extractor that strips `script`; the content is in the same bytes.
   State the extractor, state what it removes, and state both numbers — **65 characters of served text and
   108,168 characters of payload in one document.** This is #163 pointed at this desk's own instrument, and
   the piece reports it as such.
2. **NO CLAIM ABOUT CAUSE.** Why a ministry's domain serves a platform that describes itself as a development
   environment is not knowable from these bytes. Do not write *unfinished*, *accidental*, *misconfigured*,
   *neglected* or *placeholder*. Report what the document says about itself and stop.
3. **NO MOCKERY, AND THIS IS A TONE CONDITION SET AT COMMISSIONING RATHER THAN AT REVIEW.** The subject is a
   ministry rebuilding school provision in a country emerging from war; its own corpus, read above, is about
   heating oil for schools, rehabilitated school buildings and teachers dismissed for their political
   positions. **A piece that invites a reader to laugh at this register fails Test 4 and will be held.** The
   stake is a parent's and a crawler's: whether the ministry's exam notices can be found and dated.
4. **THE TIMESTAMP CLAIM MUST CARRY ITS CONTROL IN THE BODY.** The four readings are worth nothing without
   the byte-identical-when-stripped control, because four different dates on four readings is also what a
   register that genuinely changed four times would show. Print the control.
5. **COUNT AGAINST THE DECLARED POPULATION (#57).** Eighteen is the index's own count. Fifteen answer, three
   redirect, and the destination of the three is undeclared — so *eighteen declared* and *fifteen served* are
   two different numbers and the piece uses both with their units attached. **Do not write *eighteen pages*
   where the measurement is *eighteen declared addresses*.**
6. **NAME THE CLIENT (`curl/8.18.0`) AND SAY REDIRECTS WERE NOT FOLLOWED.** The sibling row commissioned by
   this same run had three figures wrong from one instrument following a redirect; this row's three 307s are
   exactly that hazard, and the piece states its method where a reader can check it.
7. **THIS IS NOT THE FIRST PIECE ON SYRIA AND MUST NOT SAY IT IS.** `2026-07-07-syria-certificate-recognition`
   is served and approved, and `2026-12-22-unrwa-one-total-stated-twice` is held. *Derivable in one command
   over one directory, and the Iraq row of 2026-12-01 cost five artefacts a false first because somebody
   asserted it from memory.*
8. **THE MINISTER'S NAME IS QUOTED FROM THE REGISTER'S OWN BYTES IN EACH EDITION (#101)**, and the Arabic
   edition quotes the Arabic the register wrote rather than rendering the English back. The full form
   «الدكتور محمد عبد الرحمن تركو» and the short «الدكتور محمد تركو» both occur; the piece says which it uses.
9. **NO TRAFFIC NUMBER AND NO INFERENCE FROM `robots`.** That the document tells crawlers to index it is a
   statement in the document. Whether anything indexed it is not measured here and is not claimed.
10. **THE `og:image` HOST IS QUOTED, NOT CHARACTERISED.** `api-testgov.syriantec.com` is the host the document
    names. The piece does not probe it, does not describe what it is, and does not reason from its name
    beyond quoting it.

---

## 4 · Rails

Named at cell 1, approved slugs only (the 2026-11-29 binding), with room measured from disk **before** they
were chosen:

| target | approved | its outbound | room | wanted by a held row? |
|---|---|---|---|---|
| `2026-07-07-syria-certificate-recognition` | yes | 6 | **0** | no |
| `2026-12-29-scad-ten-indicators-nine-changed` | yes | 4 | **2** | **no** |
| `2026-12-19-luminos-sixty-two-counters-none-in-the-text` | yes | 4 | **2** | **no** |
| `2026-12-24-adek-three-names-one-rule` | yes | 4 | **2** | **no** |

**Three payable targets and one free decline at the cap**, which is three times the inbound limb's minimum of
one. **Not one of the four is wanted by any of the eight held rows**, scored from disk as the set of
room-bearing approved targets each held row still names — so this commission strands nobody.

**And it deliberately omits two slugs**, exactly as this run's sibling row did:
`2026-12-15-alwaleed-mustaqbal-four-totals` and `2026-12-14-dubai-cares-framework-only-one-is-searchable`
are the **only two** permissible reciprocal targets `2026-12-30-saudi-moe-every-address-one-dead-host` holds,
each at room 1, and naming either is that row's own written trigger to flip. *A commission can strand a held
row from four cells away, and the only instrument that sees it is arithmetic over `related:` run before the
rails are written rather than after.*

---

## 5 · What cell 2 owes

1. **Re-read the spine.** Re-fetch the index and the apex and report whether the 2,768 bytes and the
   stripped-identical control still hold, so the central operand reproduces across three readings rather than
   two. **A fifth probe is a cheap strengthening of the only claim this piece rests on.**
2. **Quote from the payload, not from a summary of it.** Every Arabic span the draft prints must be extracted
   programmatically from the decoded bytes, never retyped — the sibling row's cell 4 found a vocalised
   quotation that matched nothing because it had been retyped from a screen.
3. **Measure the fifteen served pages' payloads individually.** The apex is 177,005 bytes and `/contact` is
   12,762; whether the smaller pages carry any payload at all is unmeasured and is a real question, because a
   page with a shell and no payload *is* empty in both senses.
4. **Nine to eleven source entries**, each language edition of any cited document getting its own entry
   (ruling 42), with byte counts, http status and sha256 declared as this corpus does.
