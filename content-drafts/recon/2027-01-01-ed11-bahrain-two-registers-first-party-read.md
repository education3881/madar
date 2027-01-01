# First-party read — Bahrain's two education registers, `moe.gov.bh` and `bqa.gov.bh`

**Read 2027-01-01 (Asia/Dubai) by the SECOND CONTENT RUN of the Dubai day, from this runner, with the client
name `Madar-Editorial-Check/1.0` unless a row says otherwise, and with NO redirect followed unless a row
says otherwise** (the 2026-12-30 lesson: a redirect is not a reading of the page it names).

Supports `content-drafts/briefs/2027-01-01-bahrain-two-registers-opposite-halves-brief.md`, slate candidate
**6** of `content-drafts/recon/2026-12-31-ed11-slate.md`.

---

## 1 · THE CLIENT-NAME DISTINCTION THE 2026-12-30 CLOSE LEFT OWED — DISCHARGED

`moe.gov.bh/`, no redirect followed, three clients, same minute:

| client name sent | status | bytes |
|---|---|---|
| `curl/8.18.0` (curl's own default) | **403** | 118 |
| `Madar-Editorial-Check/1.0` | **200** | 449,042 |
| **no `User-Agent` header at all** (`-H 'User-Agent;'`) | **200** | 449,043 |

`moe.gov.bh/en`: `curl/8.18.0` → **403**, 118 bytes; `Madar-Editorial-Check/1.0` → **200**, 338,564 bytes.

**The 403 body, 118 bytes, whole:**

```
<html>
<head><title>403 Forbidden</title></head>
<body>
<center><h1>403 Forbidden</h1></center>
</body>
</html>
```

**THE CONTROL, AND IT IS THE OTHER REGISTER:** `https://www.bqa.gov.bh/` answers the **same** `curl/8.18.0`
client at **200**, 136,502 bytes. So the refusal is a property of the ministry's edge and **not** of this
runner, and the 12-30 desk's 403 and the 12-28/12-29 recon's 200 are both true readings of two different
questions. **No browser client name was sent at any point in this run.**

---

## 2 · THE CAPTURES, WITH HASHES

| address | bytes received | sha256 (first 32) |
|---|---|---|
| `https://moe.gov.bh/` | 449,042 | `cea4237ac6d9850002ef87c2846378a1` |
| `https://moe.gov.bh/ar` | 449,043 | `e41d23989e12f74cbea141801ad377c3` |
| `https://moe.gov.bh/en` | 338,564 | `94e1bb951f74123f720280d60f7d5a82` |
| `https://www.bqa.gov.bh/` | 136,502 | `d10c422e9f8fe7b22865140079cb8e43` |
| `https://www.bqa.gov.bh/ar/` | 162,283 | `f5835cdebb8f330e14e645c8c7403294` |
| `https://moe.gov.bh/ar/the-ministers-speech` | 172,414 | `4a6ddc68dfd3d95b3b4cd13e1031f16a` |
| `https://moe.gov.bh/en/the-ministers-speech` | 133,383 | `2bbafcfdbca1b25c3eac89634bf77bfd` |
| `https://moe.gov.bh/sitemap.xml` | 25,551 | `b60e58d01a7713e0c956b8cf368aee74` |
| `https://www.bqa.gov.bh/sitemap_index.xml` | 4,089 | `39cd61d338f8549c1b1228f44569fabd` |
| `https://www.bqa.gov.bh/page-sitemap.xml` | 50,890 | `74b3f848056f2e8cdaba12345e84430a` |
| `https://www.bqa.gov.bh/robots.txt` | 250 | `0f72f4b74e7ddb47f65b5ff128c28ba9` |

**`moe.gov.bh/sitemap.xml`** — `<loc>` 148, `<lastmod>` 148, `<priority>` 148, `<changefreq>` 0.

- addresses under `/ar`: **147**; under `/en`: **0**; neither: **1** (`https://moe.gov.bh/`).
- distinct `<lastmod>` values: **1** — `2025-10-07T14:02:11+00:00` x148
- `<priority>` tiers: `1.00` x1, `0.80` x66, `0.64` x72, `0.51` x9

**`www.bqa.gov.bh/sitemap_index.xml`** — children **29**, `<lastmod>` **29** with **20 distinct**, oldest `2026-05-12T05:10:04+00:00`, newest `2026-12-31T10:50:20+00:00`.

**`www.bqa.gov.bh/page-sitemap.xml`** — `<loc>` **111**, of which **55** are under `/ar/` and **56** are not; `<lastmod>` **111**.

**The English-twin dereference, 147 addresses, sequential, no redirect followed:** **200** x141, **302** x5 over the 146 swept in the loop, plus `https://moe.gov.bh/en/publications?page=1` at **200**, 162,788 bytes — **147 total: 142 at 200 and 5 at 302.**

The five 302s and the routes they name:

- `https://moe.gov.bh/en/reports-and-results`
- `https://moe.gov.bh/en/education-ministry-launches-registration-for-home-study-program`
- `https://moe.gov.bh/en/opening-of-registration-for-the-parallel-secondary-education-evening-program-academic-year-2025-2026`
- `https://moe.gov.bh/en/announcement-of-the-opening-of-school-transfers-between-public-and-private-schools-for-the-2025-2026-academic-year`
- `https://moe.gov.bh/en/20252026`

---

## 3 · THE APEX AND `/ar` ARE ONE DOCUMENT — PROVED ON THE NORMALISED BYTES

`moe.gov.bh/` and `moe.gov.bh/ar` are **not** byte-identical: 449,042 against 449,043 bytes, different
`sha256`. They become identical once **two classes of per-request token** are normalised:

1. **22** occurrences of `javascript:void(NNNN)`, whose integer differs on every request;
2. **16** occurrences of `__RequestVerificationToken`'s `value`, an ASP.NET Core antiforgery token.

Normalised, both documents are **442,162 characters** with **one** `sha256`,
`02099f8d6a8adb63b287ccd1...`. **So the apex serves the Arabic edition, and the ministry publishes no
`rel="canonical"` on either address to say which of the two is the document's own.**

*The drifting token is not a curiosity: `moe.gov.bh/en` read **338,562** bytes and then **338,564** ninety
seconds apart in this run, and `/ar/the-ministers-speech` read **172,412** and then **172,414**. On this host
a byte count is a reading taken at a moment, not a property of the page (#184), which is why every byte count
above carries its hash and why the identity claim was proved on the normalised document rather than on the
raw one.*

---

## 4 · WHAT EACH DOCUMENT DECLARES ABOUT ITSELF

| document | `<html>` | `rel="canonical"` | `hreflang` in `<head>` | `hreflang` anywhere |
|---|---|---|---|---|
| `moe.gov.bh/` | `lang="ar-BH" dir="rtl"` | **none** | 0 | **0** |
| `moe.gov.bh/ar` | `lang="ar-BH" dir="rtl"` | **none** | 0 | **0** |
| `moe.gov.bh/en` | `lang="en-US" dir="ltr"` | **none** | 0 | **0** |
| `www.bqa.gov.bh/` | `lang="en-US"` (no `dir`) | `https://www.bqa.gov.bh/` | 0 | 2 |
| `www.bqa.gov.bh/ar/` | `dir="rtl" lang="ar"` | `https://www.bqa.gov.bh/ar/` | 0 | 2 |

**BQA's four `<link rel="alternate">` elements are two RSS feeds and two oEmbed endpoints — not language
alternates.** Its two `hreflang` attributes sit on the body's switcher link. **So neither register uses the
standard `<head>` field, and the difference between them is what the body offers a machine:**

- **Ministry, both editions:** `<a class="...language-switcher" href="javascript:void(7166);" lang="en-US"
  title="انقر هنا للانتقال إلى النسخة الإنجليزية من هذه الصفحة">English …</a>` — the integer is
  per-request. **Not a link. No address is given.**
- **BQA, English page:** `<a href="https://www.bqa.gov.bh/ar/" hreflang="ar" lang="ar"
  aria-label="Switch to العربية" title="Switch to العربية">`
- **BQA, Arabic page:** `<a href="https://www.bqa.gov.bh/" hreflang="en" lang="en"
  aria-label="التبديل إلى English" title="التبديل إلى English">`

---

## 5 · THE SECOND EDITION'S ADDRESS, ASKED FOR BY NAME

| asked | ministry | authority |
|---|---|---|
| apex `/` | **200** (Arabic) | **200** (English) |
| `/en` | **200**, 338,564 bytes, `lang="en-US"` | **301** → `/en/` |
| `/en/` | — | **301** → `https://www.bqa.gov.bh/` |
| `/ar` | **200**, identical to the apex | **301** → `/ar/` |
| `/ar/` | — | **200**, 162,283 bytes, `lang="ar"` |

**BQA's English edition resolves to the apex in two hops and has no address of its own; the apex's own
canonical is the apex.** The ministry's English edition has an address that works.

---

## 6 · `robots.txt`

- **`moe.gov.bh/robots.txt` → 302, zero bytes, to `https://moe.gov.bh/robots.txt/Error`.** The standard
  crawler question is answered with a redirect into the register's own error route. The ministry's
  `sitemap.xml` is therefore declared by nothing; it was found by asking for it.
- **`www.bqa.gov.bh/robots.txt` → 200, 250 bytes**, Yoast-generated, whole file:

```
User-agent: *
Disallow: /wp-content/uploads/wpo/wpo-plugins-tables-list.json

# START YOAST BLOCK
# ---------------------------
User-agent: *
Disallow:

Sitemap: https://www.bqa.gov.bh/sitemap_index.xml
# ---------------------------
# END YOAST BLOCK
```

- **`www.bqa.gov.bh/sitemap.xml` → 301 → `sitemap_index.xml`.**

---

## 7 · THE NAMED HUMAN — THE EDITOR'S STANDING CONDITION, MET IN BOTH LANGUAGES

- `https://moe.gov.bh/en/the-ministers-speech` — **200**, 133,383 bytes. Served text names
  **H. E. Dr. Mohamed Bin Mubarak Juma** and, on the next line, **Minister of Education**; the pair occurs
  **twice**, in the present tense.
- `https://moe.gov.bh/ar/the-ministers-speech` — **200**, 172,414 bytes. Served text names
  **«سعادة الدكتور محمد بن مبارك جمعة»** above **«وزير التربية والتعليم»**.

**Counted in UNESCAPED served text, not in raw bytes**, because both registers encode Arabic as numeric
character references: `«وزير التربية والتعليم»` occurs **0** times in the raw bytes of the Arabic page and
**1** time in its unescaped served text. *A zero obtained by searching raw bytes for a string the document
stores as `&#x648;&#x632;&#x64A;&#x631;…` is an artefact of the instrument (#163; #185, filed this morning).*

**This register authorises the minister's name in BOTH of this publication's languages**, which dissolves
#101's forced rendering rather than easing it — the second register in this pipeline to do so, after
`moe.gov.cn`.

---

## 8 · WHAT THIS READ DOES NOT SETTLE, NAMED RATHER THAN LEFT

1. **Whether an English index exists at some other address.** `robots.txt` 302s, so it names no sitemap, and
   only `moe.gov.bh/sitemap.xml` was asked for. **Cell 2 owes probes of `/en/sitemap.xml`,
   `/sitemap_en.xml`, `/sitemap-index.xml` and `/sitemap_index.xml`.** If one exists, the spine is wrong.
2. **Whether the 142 English twins are whole pages or a routing accident.** Six interior samples declare
   `lang="en-US" dir="ltr"`; the body text was not compared against the Arabic twin's. Cell 2 widens it.
3. **Whether BQA's `/en/` → apex 301 holds on another day and from a cold client.** One session is not a day.
4. **Whether the ministry's 403-to-`curl` is stable.** Measured once, in one minute, on two paths.

---

## 9 · AMENDED AT CELL 2, SAME DAY — SECTIONS 5 AND 8 ARE SUPERSEDED IN TWO PLACES

**Both corrections came from running this file's own section 8, and the full reasoning is in section 8 of
`content-drafts/briefs/2027-01-01-bahrain-two-registers-opposite-halves-brief.md`.** Summarised here so the
capture record is not read on its own and believed:

1. **`moe.gov.bh/en/<anything>` returns 200**, including `/en/robots.txt`, `/en/sitemap.xml` and a nonsense
   path, all at 103,556 bytes and titled *Ministry of Education | Kingdom of Bahrain*. **There is no English
   index.** The catch-all's served text prints **`404`** and *The page might have been moved or no longer
   exists*. **So section 5's row reading "`/en` 200" is true of the path and says nothing about any other
   path, and the 142-of-147 status sweep in section 2 of the brief is withdrawn.** Re-measured with a content
   discriminator: **137 real English pages with 108 distinct titles, 5 soft-404s at status 200, 5 at 302.**
2. **`www.bqa.gov.bh` 301s EVERY unknown path to the apex** — `/nonsense` and
   `/this-path-does-not-exist-12345/` both do it, and unknown paths under `/ar/` go to `/ar/`. **So `/en` is
   not a refused address, it is not an address at all**, and nothing about BQA's treatment of English may be
   read as a refusal.
3. A missing page on `moe.gov.bh` is answered **three different ways by prefix**: `200` with a 404 page under
   `/en/` and under `/ar/`, and `302` to `<path>/Error` at the root. **`/robots.txt`'s 302 is the third rule
   and not a special case.**
4. **Byte counts on `moe.gov.bh` are withdrawn as figures** (#184): `/en` read 338,562 then 338,564 ninety
   seconds apart, `/ar/the-ministers-speech` 172,412 then 172,414, because 16 antiforgery tokens and 22
   `javascript:void(N)` integers redraw per request. **Every byte count in section 2 above is a reading taken
   at a moment, is recorded with its hash, and is not a property of the page.**
