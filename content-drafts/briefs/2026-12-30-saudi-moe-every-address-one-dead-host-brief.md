# Commission — `2026-12-30-saudi-moe-every-address-one-dead-host`

**Working title: "Every address the ministry gives for itself, and the host that does not answer"**
**Arabic working title: «كلُّ عنوانٍ تُعطيه الوزارةُ عن نفسِها، ومُضيفٌ لا يُجيب»**
**Commissioned 2026-12-30 (Asia/Dubai) by the FIRST CONTENT RUN of the Dubai day. Cell 1.**

**THE SLUG AND THE TITLE MOVED INSIDE CELL 1.** Both read
`2026-12-30-saudi-moe-six-thousand-addresses-no-host` / *"Six thousand addresses, and the host that does not
answer"* until this cell executed its own two kill conditions instead of carrying them to cell 2. **Neither
killed, and both enlarged**: the six thousand are the index, and the index turned out to be one of three
channels saying the same thing. *A working title is the best sentence available at the cell that wrote it,
and a kill condition is cheaper to execute than to carry.*

**UNTAGGED — it carries no `edition:` field.** Edition 10's floor of six was met by this run's own ship hours
earlier and all four of its remaining window days are covered by assigned rows, so this piece is not needed by
that edition; **Edition 11's theme is not named until 31 December** under issue #19's default B, so it cannot
be tagged to that one either. The 2026-12-26 Kuwait row and the 2026-12-27 Maldives row both shipped untagged
on exactly this reasoning. *A tag is not a deadline, and an untagged single moves no registry row.*

**Why this row exists, and the arithmetic is the whole of it.** After this run's ship and after row 11's cell 6
closed in this same run, the board carries **eight rows at 7 of 8 and not one open cell.** The day's floor is
met; Edition 10 is at **6 of 6**; the window's four remaining days each have an assigned row. **What the board
has none of is a row to work** — the same shape the 12-27 and 12-29 runs met, answered the same way. *A board
of eight rows all at one cell is deep in pieces and empty of work.*

**Reading:** `content-drafts/recon/2026-12-30-saudi-moe-index-re-measured.md` — the whole index, `robots.txt`,
ten rendered-source documents, four DNS controls, a scheme control on four apex addresses, and an
eight-address sample drawn on a seed the earlier census did not use, all fetched at this desk today. It
**re-takes** every measurement in `content-drafts/recon/2026-12-28-ed11-door-census.md` §3 rather than quoting
it, per the 12-29 precedent, and every count reproduced.

---

## The finding, in one sentence

**The Saudi Ministry of Education gives three kinds of address for itself — the one index it tells crawlers to
read, the 6,013 addresses inside that index, and the canonical, alternate and preview declarations in the head
of every page a reader can reach — and all of them name a host with no DNS record, over a scheme the ministry's
own edge redirects away from, while the paths they carry are right every single time.**

## The load-bearing counts, every one measured at this desk on 2026-12-30

**The instruction**

1. **`https://moe.gov.sa/robots.txt` answers 200 at 74 bytes**, three non-empty lines, **one `Sitemap:`
   directive and zero `Disallow:` lines**. The directive reads `http://portal-new.moe.gov.sa/sitemap.xml`.
   **There is no second index to fall back on.**

**The index**

2. **`https://moe.gov.sa/sitemap.xml` answers 200 at 1,367,105 bytes**, sha256 `17da535ce05f5519…`. The `http`
   form of the same address answers **302 with zero bytes** to the https form, `Server: BigIP`; the followed
   and unfollowed fetches are **byte-identical, same sha256** — one document reached two ways.
3. **6,013 `<url>` blocks, 6,013 `<loc>` elements, 6,013 distinct addresses.** Zero blocks carry anything but
   exactly one `<loc>`. Zero `<sitemapindex>` and zero nested `<sitemap>` children.
4. **`http` on 6,013 of 6,013. Zero `https`.**
5. **Host `portal-new.moe.gov.sa` on 6,013 of 6,013.** Zero on the host that served the index.
6. **5,048 of the 6,013 carry a `<lastmod>`; 965 carry none.** Dates **2008-05-28 to 2026-12-22** — the most
   recent **eight days before this reading**, so the index is maintained and not abandoned.
7. **5,585 addresses under `/ar` against 428 under `/en`**, zero elsewhere — 92.9% against 7.1%, **13.05
   Arabic addresses declared for every English one**.

**The pages**

8. **`sitemap` occurs ZERO times** in the 468,650 bytes of `https://moe.gov.sa/en` — the apex names no second
   index in its own markup.
9. Censused over **ten documents, 2,840,768 bytes** — both home pages and the eight sampled paths:
   **10 of 10 carry exactly one canonical; 10 of 10 canonicals name the dead host; 10 of 10 are `http`; and
   10 of 10 carry the document's OWN CORRECT PATH.** `og:url`, `og:image` and `twitter:image`: **10 of 10
   each.** **24 hreflang alternates, 24 of 24 at the dead host, 24 of 24 `http`.**
10. **64 declarations of identity in all, 64 of 64 naming the dead host — and the host string occurs exactly
    64 times across all ten documents.** **The two numbers are equal, which means the unreachable host appears
    in these pages ONLY where the page says where it lives, and nowhere else at all.**
11. The hreflang sets are not uniform: **five documents declare `ar`, `en` and `x-default`; four declare `ar`
    and `x-default` with no English alternate; one English news item declares `en` alone**, with no Arabic
    alternate and no `x-default`. Hence 7, 6 and 5 occurrences per page.

**The controls**

12. **DNS, four names:** `moe.gov.sa` resolves, `www.moe.gov.sa` resolves, **`portal-new.moe.gov.sa` has no
    DNS record from this runner**, `portal.moe.gov.sa` has no DNS record.
13. **Eight declared addresses, four `/ar` and four `/en`, seed 20261230: eight of eight fail to connect at the
    declared address, and eight of eight of the same paths answer 200 on `https://moe.gov.sa`**, at 226,196 to
    246,343 bytes. **The declared preview image is the same a ninth time**: no connection at the declared
    address, **200 at 77,079 bytes** for the same path on the apex.
14. **The redirect is a property of the host, not of one path: four apex addresses tested over `http`, four
    302s to `https`** — `/robots.txt`, `/sitemap.xml`, `/en` and `/`.

## Structure the Editor expects

1. **The 74 bytes.** Open on `robots.txt` — the shortest document in the finding and the instruction everything
   else disobeys. Quote all three lines; there are only three.
2. **The working site, immediately.** Ruling 3 below is not a caveat to be parked in a closing paragraph.
3. **The index.** Whole before broken: 6,013 blocks, 6,013 distinct, zero nested indexes. Then the two things
   wrong with it, which are one thing twice — host and scheme, each on 6,013 of 6,013.
4. **The pages, and this is the section that makes the piece.** 64 of 64, and the equality of the two counts.
   A reader who has followed the index section will expect the pages to be clean; they are not, and the
   canonical is the declaration that matters most because it is the page's own answer to *where do you live*.
5. **The control, in the body and not only in the annotation.** Eight paths, eight failures as declared, eight
   200s on the apex, with the byte counts, and the image as the ninth. **The paths are always right.** This is
   the sentence the piece rests on and it must be in the reader's hands, not inferred.
6. **The dates, and what they can and cannot say.** 2008 to 2026-12-22, 5,048 of 6,013. **Ruling 1 governs.**
7. **The two languages**, 13.05 to 1 **in the index**, under ruling 2 — and the uneven hreflang sets beside it,
   which are the same asymmetry in a second channel.
8. **What this publication asked and could not answer.** Why `portal-new` is named, whether the host ever
   resolved, whether any consumer has ever acted on these declarations.

## Rulings — every one binds, and the brief is not satisfied by a body that skips one

1. **A `<lastmod>` is a date a platform asserts about an address. It is not a publication date and it is not a
   count of anything.** The per-year distribution may be printed **only as a property of this index**, with the
   clause saying so in the same sentence. **The 2020 figure of 54 against 2019's 540 and 2021's 490 may NOT be
   converted into any claim about what the ministry published, closed, suspended or did in 2020.** *That
   inference is available, it is the first one a reader will reach for, and there is nothing in the register
   that supports it.*
2. **428 of 6,013 is a property of the INDEX and not of the register.** Whether the apex serves more English
   than its own index declares is a measurement nobody has taken. The body may not say the ministry publishes
   less in English; it may say the index declares fewer English addresses, and must say which. **The same bar
   applies to the hreflang sets**: four documents declaring no English alternate is a fact about four
   documents.
3. **Not a claim that the register is unreachable.** The apex answers, the eight sampled paths answer, the
   English home page answers at 468,650 bytes, the shared preview image answers at 77,079. **A piece whose
   finding is a broken set of addresses must put the working site in its first three paragraphs**, or it is a
   piece about an outage that is not happening.
4. **Not a claim that crawlers do not reach the site, and this is the piece's sharpest temptation.** `Allow: /`
   with zero `Disallow:` lines is the opposite of a fence, and **this desk measured no indexing of any kind.**
   #163 binds here in the direction that costs a claim: *an unreachable sitemap address is not evidence about
   what any crawler did, and a canonical at a dead host is not evidence about what any consumer concluded.*
5. **No cause, no intent, no history.** `portal-new` is reported as the string the three channels carry. The
   body may not say it was renamed, migrated, retired, forgotten or staged. **A name is not a chronology.**
6. **Every count carries its denominator** (#111), and the two percentages and the ratio are the same
   measurement in three dresses — print the count, and at most one derived form beside it.
7. **A provenance claim is a measurement.** Every status code in this piece must name its scheme, because on
   this host `http` and `https` do not answer the same way, and **the recon's own first draft got that wrong**:
   a followed redirect reports the final hop and reads exactly like a direct 200. Where the body prints a 200,
   the annotation states which scheme served it.
8. **The equality of 64 and 64 is load-bearing and must be stated as what it is** — the host appears only in
   identity declarations — **and not widened** into a claim that it appears nowhere in anything the ministry
   serves. Ten documents is the population; say ten.
9. **The Editor's standing condition is met and must be shown met**: `https://moe.gov.sa/en` names **Mr.
   Yousef bin Abdullah Al-Benyan, Minister of Education**, in its own served prose, in two items dated **2
   Safar 1448 AH (16 July 2026)** and **29 Muharram 1448 AH (14 July 2026)**. **The register dates its own
   items in both calendars, in that order, in one parenthesis** — quote that convention as the register prints
   it and do not normalise it to one calendar.
10. **Dated reading, in served text, at this desk, on 2026-12-30** — every channel and every control. No figure
    in this piece may come from any other reading, and the date must be on the page. **This register is a
    platform and platforms move**; the piece's fence is its date. *Row 11 of the standing ledger is this week's
    proof of that: its register rotated its own ten figures inside one day.*
11. **This is NOT the first piece on Saudi Arabia and the body must not imply it is.** Derived, not remembered:
    `2026-11-27-saudi-pisa-2025-two-clocks-disagree` and `2026-12-15-alwaleed-mustaqbal-four-totals` are
    served. It is the first to read **this register's own addresses**.
12. **Nor is it the first piece on a canonical, and it must not borrow that row's finding.** Edition 10's held
    `2026-12-19-adek-two-editions-one-address` is about two canonicals on one address; this is about one
    canonical per page at an address that does not answer. **Adjacent, different, and the body says so if it
    says anything.**
13. **The ninth parking condition applies** (2026-12-04): no load-bearing count may rest on a set's membership
    unless a register read that day states it. Every count here is over the channels' own elements.
14. **`portal-new.moe.gov.sa` does not resolve FROM THIS RUNNER**, and every sentence must carry that scope
    with the four DNS results as its control. #163 in the other direction.
15. **Arabic is composed, not translated** (#86). The register's Arabic face is the larger one by 13 to 1 and
    serves 500,202 bytes against the English 468,650, and the Arabic edition must read the Arabic register
    rather than rendering English findings into Arabic. **Arabic numerals in the Arabic body per house rule; no
    Western digit in the Arabic `hero.alt`.**
16. **The asset's prose is served prose** (#117's family, ten instances in this run of editions). A hero
    still's `<desc>` and both `hero.alt` fields are asserted against the drawing's own coordinates at cell 7,
    clause by clause, before cell 8 sees them.

## What cell 2 owes, now that both kill conditions are discharged

Both of this brief's kill conditions were executed at cell 1 and neither killed. **What is left is not a threat
to the finding but its one unmeasured edge: the ten documents are a sample of a 6,013-address register, drawn
on one seed.** Cell 2 should widen it — **a second independent sample, on a different seed, counting canonicals
only** — and report the population figure as a sample with its size stated, per #111. If any document in the
wider sample carries a canonical on the host that answers, **that is the piece's most important sentence** and
the finding becomes a proportion rather than a universal.
