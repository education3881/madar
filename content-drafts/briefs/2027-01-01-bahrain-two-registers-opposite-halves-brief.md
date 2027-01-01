# Editor's brief — `2027-01-01-bahrain-two-registers-opposite-halves`

**Commissioned 2027-01-01 (Asia/Dubai) by the SECOND CONTENT RUN of the Dubai day, on a day whose floor was
already met AND SERVED at 04:55 +04 by `2026-12-17-adek-nursery-slug-school-page`** — both URLs fetched 200
from this desk, live sitemap 298, strand 0, the prior deploy's conclusion read as `success` from the Actions
API at minute 2 of this run. **So this run ships nothing and commissions instead**, and the reason is
arithmetic rather than caution: see section 0.

`edition: 11`. Slate candidate **6**, `content-drafts/recon/2026-12-31-ed11-slate.md`.

---

## 0 · WHY A COMMISSION AND NOT A SHIP, AND WHY THIS CANDIDATE

**Nothing on this board can ship today.** All three `edition: 11` rows stand at 7 of 8 and are **fenced to
2027-01-04** (two of them must flip in one commit for the registry floor of two). Both `edition: 10` rows are
assigned by prior runs to **2027-01-02** and **2027-01-03**, the window's last two days. A flip of either
today would strand the day it is assigned to.

**And the board is NOT in surplus, which reverses the 2026-12-28 reading.** Days needing a ship from 01-02 to
the close of Edition 11's window on 01-10: **nine**. Rows at 7 of 8: **eight**, and 01-04 consumes **two** of
them in one commit. So eight rows cover 01-02 to 01-08 and **01-09 and 01-10 have nothing at 7 of 8 behind
them** — only the two untagged singles at 6 of 8, which owe cells 7 and 8. *A floor already met is not a
licence to spend the board; the board is the next nine days.*

**The binding scarcity is not days, it is the edition's own count.** Edition 11 needs **six** pieces tagged
`edition: 11` and holds **three**. Three more must be commissioned and carried through eight cells before
2027-01-10. That is what this run buys, and a day covered by an untagged single does not buy it.

**This candidate rather than candidates 3, 4 or 5 for two stated reasons.** Its registers were walked first
and they answer (section 1) — the plan's own rule is *pick the candidate whose sources are already open*. And
`docs/10_geo_scope.md` places **Bahrain in the GCC priority cluster**, which that document makes the tiebreak
between candidates of roughly equal merit. *Per item 219 the band and the list are not reproduced here.*

---

## 1 · THE DOORS, WALKED IN THIS RUN — AND THE OWED DISTINCTION IS DISCHARGED

The 2026-12-30 content run left this candidate **UNRESOLVED**, not closed: `moe.gov.bh` returned **403 at 118
bytes** to that desk while the 12-28 and 12-29 recon read it at 200. That run tried no altered client name
and said so. **The distinction is measured here, on the apex, with no redirect followed:**

| client name sent | `moe.gov.bh/` | `moe.gov.bh/en` |
|---|---|---|
| `curl/8.18.0` (curl's own default) | **403**, 118 bytes | **403**, 118 bytes |
| `Madar-Editorial-Check/1.0` | **200**, 449,042 bytes | **200**, 338,564 bytes |
| **no `User-Agent` header at all** | **200**, 449,043 bytes | — |

**The filter is keyed on a client's NAME and not on its absence: a client that declines to identify itself is
served, and a client that identifies itself honestly as curl is refused.** No browser name was sent and none
is needed. The 403 body is 118 bytes of nginx furniture, reproduced whole in the annotation.
**And the control is the other register: `www.bqa.gov.bh/` answers the same `curl/8.18.0` client at 200**, so
the refusal is a property of the ministry's edge and not of this runner.

**Both registers answer this desk in both editions**, captured with `sha256` recorded per document:

| address | status | bytes | declares |
|---|---|---|---|
| `https://moe.gov.bh/` | 200 | 449,042 | `<html lang="ar-BH" dir="rtl">` |
| `https://moe.gov.bh/ar` | 200 | 449,043 | `<html lang="ar-BH" dir="rtl">` |
| `https://moe.gov.bh/en` | 200 | 338,564 | `<html lang="en-US" dir="ltr">` |
| `https://www.bqa.gov.bh/` | 200 | 136,502 | `<html lang="en-US">` |
| `https://www.bqa.gov.bh/ar/` | 200 | 162,283 | `<html dir="rtl" lang="ar">` |

**THE EDITOR'S STANDING CONDITION IS MET, AND MET IN BOTH LANGUAGES BY THE REGISTER ITSELF.**
`moe.gov.bh/en/the-ministers-speech` (200, 133,382 bytes) names **H. E. Dr. Mohamed Bin Mubarak Juma,
Minister of Education**, twice, with the post, in the present tense; `moe.gov.bh/ar/the-ministers-speech`
(200, 172,412 bytes) names «سعادة الدكتور محمد بن مبارك جمعة» above «وزير التربية والتعليم». **So this
register authorises the name in BOTH of this publication's languages, which dissolves #101's forced
rendering rather than easing it** — the second register in the pipeline to do so after `moe.gov.cn`.

---

## 2 · THE SPINE — ONE GOVERNMENT, TWO EDUCATION REGISTERS, AND EACH WITHHOLDS THE HALF THE OTHER GIVES

Bahrain's Ministry of Education and its Education & Training Quality Authority both publish in Arabic and
English. **Each gives its second edition exactly one of the two things a second edition needs — an address, or
a declaration — and neither gives both.**

**THE MINISTRY: the English edition is REACHABLE and DECLARED NOWHERE.**

- `moe.gov.bh/sitemap.xml` answers 200 at 25,540 bytes and declares **148 addresses**: the apex, and **147
  under `/ar`**. **Addresses under `/en`: ZERO.**
- **142 of those 147 addresses have a working English twin.** Every `/ar/<path>` was rewritten to
  `/en/<path>` and dereferenced in this run, **sequentially and with no redirect followed** (the 12-30
  lesson: a redirect is not a reading of the page it names): **142 answer 200, five answer 302**, and the
  five 302s point at error routes — one at `/en/Error` and four at `/Error/Error`. **Nothing 404s.**
- The 200s are a real English edition and not the Arabic one under an English path: six sampled interior
  pages all declare `<html lang="en-US" dir="ltr">`.
- **The apex is a duplicate of `/ar` and the register says nothing about which is the real one.**
  `moe.gov.bh/` and `moe.gov.bh/ar` are **the same document**: byte-identical once two classes of
  per-request token are normalised — **22 `javascript:void(NNNN)` values and 16
  `__RequestVerificationToken` values** — at **442,162 characters and one `sha256` on both sides.**
  **There is no `rel="canonical"` on any of the ministry's three documents.**
- **The link to the other edition is not a link.** The switcher's `href` is `javascript:void(7166)` — a
  per-request random number, different on every fetch — carrying `lang="en-US"` and an Arabic `title`
  that reads «انقر هنا للانتقال إلى النسخة الإنجليزية من هذه الصفحة». **A machine is handed no address.**
- **Zero `hreflang` anywhere in the ministry's three documents**, in `<head>` or out of it.
- **`moe.gov.bh/robots.txt` answers 302 — to `https://moe.gov.bh/robots.txt/Error`.** The standard crawler
  question is answered with a redirect into the register's own error route.

**THE AUTHORITY: the English edition is DECLARED and has NO ADDRESS OF ITS OWN.**

- **`www.bqa.gov.bh/en` → 301 → `/en/` → 301 → the apex.** Asked for by name, in two hops, the English
  edition resolves to the front door. `/ar` → 301 → `/ar/` → **200**, a real address of its own.
- The apex declares `<html lang="en-US">` and **`<link rel="canonical" href="https://www.bqa.gov.bh/">`**;
  `/ar/` declares `lang="ar" dir="rtl"` and canonical `/ar/`. **So English's canonical address is the
  site's address.**
- **The switcher IS a link**, both ways: `<a href="https://www.bqa.gov.bh/ar/" hreflang="ar" lang="ar"
  title="Switch to العربية">` and, from Arabic, `<a href="https://www.bqa.gov.bh/" hreflang="en" lang="en"
  title="التبديل إلى English">`.
- **`robots.txt` answers 200 at 250 bytes** and names the index.
  **`sitemap_index.xml`: 29 children, 20 distinct `<lastmod>`, newest 2026-12-31T10:50:20+00:00**, the day
  before this reading. **`page-sitemap.xml`: 111 addresses, 55 of them under `/ar/`, and 111 `<lastmod>`.**
  **Both editions are in the index.**

**THE DATE IS THE THIRD AXIS AND IT SPLITS THE SAME WAY.** All **148** of the ministry's `<lastmod>` values
are **one timestamp to the second — `2025-10-07T14:02:11+00:00`** — while the same file grades `<priority>`
into four tiers (1.00 ×1, 0.80 ×66, 0.64 ×72, 0.51 ×9) and carries **no `<changefreq>` at all.** *A
generator that discriminated four ways on importance gave every address one clock reading, fifteen months
before it was read.*

---

## 3 · THE ONE THING BOTH REGISTERS WITHHOLD, SO THE PIECE IS NOT A LEAGUE TABLE

**Neither register declares a language alternate in `<head>`.** BQA's four `<link rel="alternate">` elements
are two RSS feeds and two oEmbed endpoints; its only `hreflang` sits on a body link. The ministry has none
anywhere. **So the honest sentence is that BQA hands a machine a followable link where the ministry hands it
a `javascript:void()`, and that neither uses the standard field.** The draft may not say BQA "declares the
crossing correctly" or imply it is the better register; it gives one half and withholds the other, as the
ministry does, in the opposite direction.

---

## 4 · RULINGS, BINDING ON THE DRAFT

1. **Every count names its instrument and its population** (#57, #162). *148 addresses* is the ministry's
   index; *147* is that index less the apex; *142 of 147* is this run's dereference of rewritten paths and
   **not** a figure the register publishes; *111* and *55* are BQA's `page-sitemap.xml`. No bare number may
   travel without the file it came from.
2. **A zero found by searching raw bytes is not an absence.** Both registers encode Arabic as numeric
   character references, so `«وزير التربية والتعليم»` occurs **0** times in the ministry's raw bytes and
   **1** time in its unescaped served text. **Every string claim in this piece is made against unescaped
   served text and the annotation says so** (#163, and #185 filed this morning: one of three corpora can be
   the instrument's own output).
3. **No claim about search engines or about what any crawler did.** Out of reach from this desk and out of
   scope. The piece reports what each register publishes about its own pages, and stops.
4. **No intent is inferred.** The ministry is not said to be hiding its English edition, and BQA is not said
   to be demoting Arabic. A generator's output is reported as the register's statement about itself.
5. **Byte counts carry their date and their hash, and a re-read control is run** (#184). `moe.gov.bh/en`
   read **338,562** and then **338,564** bytes ninety seconds apart in this run. **That two-byte drift is
   recorded in the brief and the draft must either re-derive the figure or drop it** — the antiforgery
   tokens move on every request, so on this host a byte count is a reading and not a property. *The
   identity of `/` and `/ar` survives it, because it was proved on the normalised document.*
6. **The 302s are not called broken pages.** They are addresses this desk constructed by rewriting a prefix;
   the register never declared them. The true sentence is that the ministry serves an English twin for 142
   of the 147 addresses it declares in Arabic and routes five of them to an error page.
7. **Madār does not write about Madār.** This publication's own earlier readings of `moe.gov.bh` — the
   12-28/12-29 recon at 200, the 12-30 desk's 403 — belong in the annotation as provenance and nowhere in
   the body. The client-name table in section 1 is a METHOD note: it may appear in the annotation in full
   and in the body only as the one sentence that the ministry's edge refuses some clients by name.
8. **One re-read on a different date is owed before the flag moves.** Cell 6 takes it, at a second desk.

---

## 5 · CROSS-LINK — the rails this piece follows up, and the forward edges owed

Named as intent; **cell 8 derives the final list from the piece's own `related:`** (the 2026-11-27
amendment), and **every slug named is already SHIPPED** (the 2026-11-29 binding), checked against `approved:`
on disk in this run. Room is the target's own `related:` length against the cap of six, counted from disk
today:

- `2026-10-23-bahrain-bqa-five-cycles` — **the same authority**, this publication's own earlier reading of
  `bqa.gov.bh`. **Room 0, at the cap**, so the forward edge is a decline at the cap and free.
- `2026-05-26-bahrain-bqa-public-grades` — the same authority again. **Room 0**, decline at the cap.
- `2026-12-02-gcc-three-ministries-none-of-eleven-tables` — **the earlier reading of `moe.gov.bh`**, whose
  1,046-page sweep of three GCC registers is this piece's nearest precedent. **Room 0**, decline at the cap.
- `2026-12-29-scad-ten-indicators-nine-changed` — a register whose published part differs from the part its
  own page removes. **Room 2, and named by NO held row**, so **this is the slot that pays
  `qa_body_links`'s inbound limb**, whose minimum is one.
- `2026-12-17-adek-index-two-clocks-one-register` — **an index that dates every address it declares, which
  is this ministry's failure in the other direction**, and thematically the closest shipped piece there is.
  **Room 2 — AND THE RECIPROCAL IS DECLINED WITH ROOM IN IT, ON PURPOSE.** Two held rows name that slot
  already (`2026-12-31-kuwait-moe-forty-two-routes-no-dates` and
  `2026-12-31-maldives-moe-ninety-four-years-seven-names`), and this row is at cell 1 while both are at
  7 of 8. *A decline at the cap is free bookkeeping, a decline with room is a payment, and this one has two
  named payees who ship first.* The reader still gets the link; only the edge back is withheld.

**Cap SIX on this piece's own rails. Five is the list.** Cell 8 re-counts every room from disk after the
writes, because a rail cap is a property of the board on the day and not of a piece.

**`2026-12-26-kuwait-pirls-two-school-counts` is NOT railed at.** It sits at **room 1** and is already
wanted by **two** held rows. Touching it would strand one of them.

---

## 6 · WHAT WOULD KILL THIS PIECE

- **If the 148/0 split is an artefact of which sitemap was read.** The ministry serves exactly one
  `sitemap.xml` and `robots.txt` names none (it 302s). If an English index exists at another address, the
  spine is wrong. **Cell 2 must probe for one** — at minimum `/en/sitemap.xml`, `/sitemap_en.xml`,
  `/sitemap-index.xml` and `/sitemap_index.xml` — and report the result either way.
- **If the English twins are a routing accident** that returns the Arabic content under an English path. Six
  samples say otherwise; cell 2 widens the sample and reads body text, not just the `lang` attribute.
- **If BQA's `/en/` 301 is a session artefact.** Cell 2 re-runs it cold and cell 6 re-runs it on another day.
- **If the ministry's 403 returns** and the registers cannot be re-read at cell 6. The captures are on disk
  with hashes; a piece whose spine cannot be re-verified at a second desk is held, not shipped.

---

## 7 · TITLE AND DEK, for the drafter to beat

**Title:** *The edition no index names, and the edition no address serves*
**Arabic:** «نسخةٌ لا يذكرها فهرسٌ، ونسخةٌ لا يخدمها عنوان»
**Dek:** One government, two education registers, and an English edition that is reachable at 142 addresses
the index never mentions — beside an English edition the index mentions everywhere and the server will not
give an address of its own.

---

**Cells owed after this one: 2 to 8.** Cell 6 is owed to a run that is neither this one nor cell 2's
(2026-09-06). **This row may not flip before 2027-01-04** and it is **not** part of the opening pair, so it
moves no registry row. **The captures, hashes and the full sweep are in
`content-drafts/recon/2027-01-01-ed11-bahrain-two-registers-first-party-read.md`.**

---

## 8 · AMENDED AT CELL 2, 2027-01-01, BY THE REGISTERS — TWO OF THE FOUR KILL CONDITIONS FIRED, AND THE PIECE IS BETTER FOR BOTH

**The amendment goes into the brief rather than waiting for a verdict** (the 2026-12-01 Kurdistan precedent:
a licence in a brief that cell 6 has to repair was a defect the brief could have prevented). **Sections 2 and
3 above are SUPERSEDED in the two places named here and are otherwise correct; the superseded readings are
left standing as the record of what this desk believed at cell 1.**

### 8.1 · KILL CONDITION 1 FIRED: `/en/<anything>` RETURNS 200, SO THE CELL-1 FIGURE OF "142 OF 147 ANSWER 200" IS NOT A MEASUREMENT AT ALL

`https://moe.gov.bh/en/this-path-does-not-exist-12345` answers **200**, `text/html`, 103,556 bytes, titled
*Ministry of Education | Kingdom of Bahrain*. So does `/en/robots.txt`, and so does `/en/sitemap.xml` — the
probe this kill condition was written to run. **There is no English index: there is a catch-all that returns
200 for every path under the prefix**, and a status code under `/en/` is evidence of nothing.

**AND THE CATCH-ALL IS THE FINDING THIS PIECE NOW LEADS THE MINISTRY'S HALF WITH.** Its served text prints
**`404`** and the sentence **"The page might have been moved or no longer exists"**. *The register tells a
reader the page is gone and tells every machine the request succeeded.*

**Re-measured with a content discriminator instead of a status code** — all 147 declared Arabic paths
rewritten to `/en` and dereferenced sequentially with no redirect followed, each response's `<title>` read
and each body tested for that sentence:

| what the English twin of a declared Arabic address actually serves | count |
|---|---|
| a real English page | **137** |
| the soft 404, at status **200** | **5** |
| a **302** into an error route | **5** |
| **total** | **147** |

The 137 carry **108 distinct titles**, which answers **kill condition 2**: these are not one page served 137
times. The repeats are a handful of hub pages — *Customer Service Center* ×9, *Frequently Asked Questions*
×6, *News* ×5 — which is what a register's own sections look like.

### 8.2 · AND THE SAME SWEEP FOUND FIVE ADDRESSES THE INDEX DECLARES AND THE SERVER SAYS DO NOT EXIST — IN THE EDITION THE INDEX IS WRITTEN FOR

The five soft-404s are all under `/en/community-engagement`. **The decisive test is the Arabic original, because
those are the addresses the index actually declares**, and all five were dereferenced: **200, and the Arabic
soft-404 page, on every one.**

- `…/ar/community-engagement`
- `…/ar/community-engagement?selectedSlug=lorem-ipsum-dolor-sit-amet-consectetur-adipiscing-elit-donec-eu-lobortis-ligula-nec-porttitor-eros`
- `…/ar/community-engagement?selectedSlug=together-to-combat-violence-and-addiction`
- `…/ar/community-engagement?selectedSlug=together-to-combat-violence-and-addiction-788502`
- `…/ar/community-engagement?selectedSlug=together-to-combat-violence-and-addiction-788502-203152`

**One of the five carries Lorem Ipsum placeholder text in its query string**, declared by the ministry's own
index. Three are one slug with numeric suffixes accreting. **Quote the `selectedSlug` values as the index's
own strings and infer nothing about why they are there** — ruling 4 above binds here exactly.

### 8.3 · THE STATUS CODE DEPENDS ON THE PREFIX, AND THAT IS THE MINISTRY'S HALF IN ONE LINE

Same register, same day, one non-existent path asked three ways:

| asked | answer |
|---|---|
| `moe.gov.bh/en/<missing>` | **200**, a page printing `404` and *no longer exists* |
| `moe.gov.bh/ar/<missing>` | **200**, the same page in Arabic |
| `moe.gov.bh/<missing>` | **302** → `https://moe.gov.bh/<missing>/Error` |

**`/robots.txt` is handled by the third rule**, which is why it 302s: it is not a special case, it is an
unknown root path. *The draft must say that, because calling the robots redirect deliberate would be inferring
intent — ruling 4.*

### 8.4 · KILL CONDITION 3 FIRED: BQA DOES NOT REFUSE ENGLISH AN ADDRESS, AND THE CELL-1 FRAMING IS WITHDRAWN

`www.bqa.gov.bh/en` → 301 → `/en/` → 301 → the apex, confirmed on repeated cold connections
(`--no-keepalive`). **But the control kills the interpretation:** `https://www.bqa.gov.bh/nonsense` and
`…/this-path-does-not-exist-12345/` **also 301 to the apex**, and any unknown path under `/ar/` 301s to
`/ar/`. **So `/en` is not a refused address; it is not an address on this register at all**, handled exactly
as any unknown path is.

**The withdrawn sentence is *BQA's English edition has no address of its own* read as a refusal.** The true
and narrower one: **this register serves its default edition at the root and its second edition under a
prefix, so no path names the English edition** — which is an ordinary arrangement and must be reported as
one. **The word "refuses" may not appear about BQA anywhere in either edition.** *A 301 to the front page
reads like a decision and is a default, and the only thing that separated them was asking the register a
question whose answer was already known.*

### 8.5 · WHAT SURVIVES, AND IT IS THE SPINE

The inversion is intact and its axis has moved from *address* to **declaration**:

| | ministry (`moe.gov.bh`) | authority (`bqa.gov.bh`) |
|---|---|---|
| second edition's working pages | **137**, 108 distinct titles | served, under `/ar/` |
| second edition's entries in the index | **ZERO of 148** | **55 of 111** |
| `<lastmod>` | 148 values, **one timestamp**, `2025-10-07T14:02:11+00:00` | 111 per-page values; 20 distinct on the index, newest **2026-12-31** |
| `rel="canonical"` | **none on any of three documents** | on both editions |
| link to the other edition | `javascript:void(N)`, **not a link** | a real `href` with `hreflang` and `lang` |
| `robots.txt` | **302** into an error route | **200**, 250 bytes, names the index |
| a missing page | **200** printing `404` | **301** to the edition's own root |
| declared addresses that do not exist | **5 of 148** | not measured; out of scope for this piece |

*Each register answers the question "what is on this site" in a form the other does not: one is reachable and
undeclared, the other is declared. Neither uses `<head>` `hreflang`.*

### 8.6 · KILL CONDITION 4: BYTE COUNTS ON `moe.gov.bh` ARE WITHDRAWN AS FIGURES

`moe.gov.bh/en` read **338,562** then **338,564** bytes ninety seconds apart; `/ar/the-ministers-speech` read
**172,412** then **172,414**. The cause is named and bounded: **16 `__RequestVerificationToken` values and 22
`javascript:void(N)` integers redraw on every request.** **No byte count of any `moe.gov.bh` document may be
printed as a figure in either edition** (#184). The two numbers that survive are the ones taken on the
normalised document — 442,162 characters and one `sha256` for the apex and `/ar` — and the sizes of files
that carry no token, which on this host is none of them. **BQA's documents are not exempt by assumption and
were not re-read twice; print no byte count for them either.**

### 8.7 · THE TITLE IS REPLACED, BECAUSE HALF OF IT IS NOW FALSE

*The edition no index names, and the edition no address serves* — **the second clause is withdrawn with 8.4.**

**Title:** *A hundred and forty-eight addresses, and the edition that is in none of them*
**Arabic:** «مئةٌ وثمانيةٌ وأربعون عنواناً، والنسخةُ التي ليست في أيٍّ منها»
**Dek:** The Bahraini ministry's index declares 148 addresses, names its English edition in none of them, and
puts one timestamp on all 148 — while 137 English pages answer, five declared addresses return a page that
says 404 under a status that says 200, and the same government's quality authority declares both its editions
and dates each page on its own.

**The slug does not change.** It names the piece's structure, which survives both amendments.

### 8.8 · RULING 8.6 NARROWED AT CELL 2, BY MEASUREMENT RATHER THAN BY ASSUMPTION — AND THE NARROWING SUPPLIES #184's OWN CONTROL

8.6 forbade every byte count on both hosts, and its clause about the authority was a **precaution**, stated
in those words: *not exempt by assumption and not read twice*. **They were then read three times.**
`www.bqa.gov.bh/robots.txt` returns **250 bytes and the identical `sha256 0f72f4b74e7ddb47…` on all three**,
and `sitemap_index.xml` returns **4,089 bytes and the identical `sha256 39cd61d338f8…` on all three.**

**So those two lengths are published, and the reason is the control #184 prescribes rather than a judgement
about which host seems tidier:** the same chain, in the same minutes, reproduces two documents on one host to
the byte while two documents on the other differ between consecutive readings. *That is what rules the method
out as the cause — which is precisely the test #184 was filed to demand, and the first time this operation has
been able to run it across two hosts of one government.*

**The prohibition stands unchanged for `moe.gov.bh` and for every `bqa.gov.bh` document not read three
times** — which is both editions' own pages, whose lengths appear nowhere in either edition.
