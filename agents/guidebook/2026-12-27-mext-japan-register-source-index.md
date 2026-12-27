# Source index — Japan's Ministry of Education, Culture, Sports, Science and Technology (`mext.go.jp`)

**Filed 2026-12-27 (Asia/Dubai) by the daily run's RESEARCH function, out of the cell-6 verification of
`2026-12-26-japan-mext-topics-archive-served-empty`.** Section 1, row 162.

**Every figure below was read in served text at this desk, from this runner, on 2026-12-27, with no archive
and no third-party summary in the loop except where the National Diet Library is named.** This is a
*verification* read — a second desk re-fetching eighteen documents a drafter had read eleven hours and
thirty-eight minutes earlier — so each figure has two independent readings behind it unless the row says
otherwise. **The interval is stated because it is the only thing that makes the second reading a check
rather than a new one** (see the dated caution at the foot).

## 1 · The reachability signature, and it is the cheap half of this index

**This host answers every path it has, and serves ONE error document for every path it does not.** Measured:

| path | http | bytes |
|---|---|---|
| `/en/this-page-does-not-exist-madar.htm` (constructed at this desk) | **404** | **5,794** |
| `/robots.txt` | **404** | **5,794** |
| `/sitemap.xml` | **404** | **5,794** |

**Three requests, three byte-identical bodies.** Two consequences a future piece can rely on without
re-deriving them:

1. **A `200` on this host means a page, and the status code separates a missing page from an empty one.**
   This is the opposite of the Cambodia signature (`200` with 266 bytes of `Request Rejected`) and of the
   Bahrain and ADEK shells, where a `200` proves nothing. **A piece about an absence on this register can
   rest on the status code**, which is rare enough to be worth writing down.
2. **There is no `robots.txt` and no `sitemap.xml`.** There is therefore **no stated crawl policy to
   honour and no declared URL population to count** — so an absence claim on this register cannot be made
   by reading an index of the register against itself (the ADEK method), and must be made by enumerating
   the register's own navigation. #162 binds: *a claim of absence inherits its enumeration*, and here the
   enumeration can only be the ministry's own link lists.

**No request to this host was refused, throttled or redirected** across 21 fetches in one session. The one
redirect in the set is benign: `https://www.mext.go.jp/` and `https://www.mext.go.jp/index.htm` serve the
same 17,793 bytes.

## 2 · The eighteen documents, with their byte lengths

| document | http | bytes | characters of served text |
|---|---|---|---|
| `/en/index.htm` — English front page | 200 | 30,638 | 4,371 |
| `https://www.mext.go.jp/` — Japanese front page | 200 | 17,793 | 650 |
| `/en/news/index.htm` — English news index | 200 | 16,614 | — |
| `/en/news/topics/index.htm` — Topics channel index | 200 | 17,659 | 2,032 |
| `/en/news/topics/archive2019.htm` | 200 | 16,271 | — |
| `/en/news/topics/archive2020.htm` | 200 | 16,226 | — |
| `/en/news/topics/archive2021.htm` | 200 | 16,476 | — |
| `/en/news/topics/archive2022.htm` | 200 | 14,751 | — |
| `/en/news/topics/archive2023.htm` | 200 | 15,376 | — |
| `/en/news/topics/archive2024.htm` | 200 | 16,117 | — |
| `/en/news/topics/archive2025.htm` | 200 | 14,708 | — |
| `/en/news/topics/archive2026.htm` | 200 | 13,959 | 1,396 |
| `/en/news/press/index.htm` — press channel | 200 | 37,606 | — |
| `/en/about/member/index.htm` — Ministerial Team | 200 | 16,526 | 1,614 |
| `/b_menu/news/index.html` — Japanese news listing | 200 | 75,104 | 9,336 |
| the three absent paths above | 404 | 5,794 each | — |
| NDL capture of `archive2014.htm` | **403** | **430** | 175 |

**Character counts are produced by the ruler the piece declares and this desk re-implemented from that
declaration**: script, style and noscript elements dropped with their contents; comments dropped; every
remaining tag replaced by ONE space; whitespace collapsed and trimmed; entities unescaped LAST. **Six
counts across two scripts reproduced exactly under that re-implementation** — which is the evidence that
the chain is declared well enough to be run, and the first time in this operation's record that a declared
chain has been executed by a desk that did not write it.

## 3 · The structural facts a future piece should not re-derive

**The markup is consistent across the channel and the consistency is the instrument.**

- **An entry is `li class="article"`**, holding its month and day in two spans and its title in a link. The
  eight archive pages hold **5, 5, 5, 1, 3, 5, 1, 0 — twenty-five.**
- **The ministry groups entries under `h3 class="year"`**, and that heading **need not agree with the
  page's own title**: four of the eight pages open with a group headed a year LATER than their own. By the
  ministry's own group headings the same twenty-five fall **4, 5, 4, 3, 2, 6, 1, 0** over 2019–2026.
- **The main content region is `div class="l_main" role="main"`.** On a populated archive page it holds a
  `div class="section_news"` with a heading *Topics*, a year heading and the entry list; on
  `archive2026.htm` it holds **one newline and nothing else**. **This is the element to read when asking
  whether a page of this register is empty** — not the character count, which on an empty page is still
  1,396 characters of chrome, and not the page title, whose `h1` sits in a `header_category` block **above
  the breadcrumb** and is present whether or not anything follows it.
- **The Japanese listing is `h3` date headings over `ul class="news_list"`**, 23 headings and 183 entries,
  the per-heading counts summing to 183 exactly. **Its 23 headings are exactly the WEEKDAYS of its window**
  — every weekday from 25 November to 25 December 2026 inclusive, no Saturday and no Sunday anywhere — so
  the ministry's own label *最新1か月分の一覧* (the most recent one month's worth) is confirmed by its own
  dates, and the newest heading on any reading will be the last weekday before it.

## 4 · The two calendars, and the arithmetic is ours

**The Japanese front page prints era years and no four-digit Gregorian year; the English front page prints
Gregorian years and no `令和`. The identity holds in both directions with no exception.** Measured on the
two front pages only: `令和8年12月25日` ×3, `令和8年12月24日` ×1, `令和9年4月1日` ×1 against {2021, 2022, 2023,
2024, 2025}.

**Reiwa 1 = 2019, so Reiwa 8 = 2026 and Reiwa 9 = 2027. Neither page prints an equivalence, so every
conversion is this desk's own arithmetic and is labelled as such in any piece that uses it.**

**And the finding is about the two FRONT PAGES and not about either language edition.** The Japanese news
listing prints `2025` once and `2026` three times in its served text — **and the four occurrences are not
one class**: two are earthquake-assessment titles, one is the name of a researcher-selection scheme, and
the `2025` is a publication on education in other countries, an item the ministry itself tags 教育. *A
register that refutes the wider version of your own finding is worth citing for the refutation.*

## 5 · The named humans, and what the register authorises

**`/en/about/member/index.htm` names five people with their posts, surname first and in capitals, which is
the ministry's own spelling:** Minister **SEKI Yoshihiro**; State Minister **NAKADA Hiroshi** and **AOYAMA
Shuhei**; Parliamentary Vice-Minister **MINOBE Teruo** and **YAMAMOTO Daichi**. **The page carries no date
of its own**, so a piece citing it dates the READING and not the list.

**The register labels the two groups in the SINGULAR** — one *State Minister* heading over two names, one
*Parliamentary Vice-Minister* heading over two. A piece may pluralise that in English; it may not claim the
plural is the register's.

**Neither edition prints a pronoun, a gendered title or a gendered morpheme for any of the five**, so a
piece in Arabic honours #86 by abstention — the construction is arranged so that no gender is attributed,
rather than a gender being read off a name. **Do not read any of these five names for gender from the
register as it stands.**

**The Minister's name is confirmed from the Japanese side independently**: the Japanese front page carries
`関芳弘文部科学大臣記者会見録`. *Two channels for one name, and this operation did not plan the second.*

## 6 · The hand-off to the National Diet Library, and the boundary of what can be claimed

The Topics index carries a section the ministry heads **PAST TOPICS**, listing eight further years as *List
of 2018 Topics* down to *List of 2011 Topics*. **All eight point at `warp.ndl.go.jp` and not at the
ministry's own host, each embedding the ministry's former address for that year, and all eight share a
single capture identifier, `pid/11293659`.**

**So the channel spans sixteen years in two halves of eight, and the two halves are not the ministry's to
serve.** One capture was requested once and returned **403 at 430 bytes** with the Library's own body, in
Japanese and then in English: *We are currently experiencing high traffic and are unable to display the
page. Please wait a while and try again.* **That is a refusal with a stated reason and not a dead link
(#54), and it reproduced exactly on an independent request a day later.** It was not requested again.

**A piece may report where the ministry's links point. It may not report whether the eight earlier years
can be read**, because one 403 from a Library that says it is busy is a statement about that minute.

## 7 · What the English edition offers, bounded

- **Exactly TWO channels under `/en/news/`**: the Topics index and one labelled *Press releases（before
  2013）*, the full-width parentheses being the register's own. **There is no third.**
- **The press channel's own four-digit years run 2005 to 2013 and stop** — `2026` and `2025` each occur
  **zero** times in its served text, so the navigation label and the page's own dates agree. *A label that
  fences a channel at a year is a navigation label; this one was checked against the dates rather than
  believed.*
- **The English front page links 18 distinct Topics detail items; the channel's own index lists 2.** The
  intersection is exactly those 2, so **sixteen items are reachable from the front page and from no index
  of the channel they belong to.**
- Link counts here are **anchor elements in the raw bytes**: Japanese front page **59**, English front page
  **112**.

## 8 · The dated caution

**Four of the documents above are expected to change: the current-year archive, the rolling one-month
listing and the two front pages.** Every byte length and every count in this index was identical on two
readings 11 h 38 m apart, which is why it is filed as verified — but **that interval is the warrant, not the
method.** A piece drafted off this index re-opens any row whose subject is one of those four, and a
verification verdict that re-fetches them states the interval between the two readings, because **where the
bytes have moved a second reading cannot tell a drafting error from a register that changed between them.**

**The eight archive pages 2019–2025, the press channel, the Ministerial Team page and the PAST TOPICS
hand-off are the stable rows** — they are records of closed years and of an organisation chart, and nothing
in them moved between the two readings either.
