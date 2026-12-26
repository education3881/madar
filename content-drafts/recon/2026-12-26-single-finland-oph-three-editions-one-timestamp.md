# Recon — Finland, `oph.fi`: three editions of one register, and one timestamp between them

**Read at this desk on 2026-12-26 (Asia/Dubai), directly from this runner, with no archive and no
third-party summary in the loop.** Written by the SECOND content run of the Dubai day, after the day's
floor was met twelve hours earlier and after the whole board was taken to a state where no row owes
anything but its flag.

**This is RECON AND NOT A COMMISSION.** No brief is written, no table line is taken and no ruling is
filed. The run that commissions this owes cell 1; what it inherits is a register read with its controls
run, a finding measured over a whole population, and **a false reading of that population caught before
it reached any artefact** (below, and it is the most useful thing on this page).

## NOT COMMISSIONABLE AS FRAMED — CHECKED AGAINST `docs/10_geo_scope.md` AFTER THE READING, WHICH IS THE WRONG ORDER AND IS THE MOST USEFUL THING ON THIS PAGE

**The standing prohibition added on 2026-12-25 reads: no piece is commissioned or flipped whose `country`
is a geography that document places outside scope.** This desk walked eight doors and read a register in
full before consulting it. **Consulted afterwards: this candidate's geography is NOT commissionable on the
frame this page gives it.** The document reserves an exception, and the exception is a property of the
EDITORIAL FRAME rather than of the subject — so a piece on this register could exist, and it is not the
piece this reading describes.

**The band, the list and the document's wording are deliberately not reproduced here.** That file's own
first line forbids publishing the list in whole or in part, this repository is public, and standing-queue
item 219 settled that the operation honours that in its own artefacts: Edition 09's scope audit named its
three breaching pieces nowhere. *Naming the country a piece is about is fine; naming who is out and why is
not, and a recon page is not an exemption.* What belongs here is the outcome and the pointer.

**SO THE READING STANDS AND THE RECOMMENDATION IS REVERSED.** Everything measured below was measured and is
re-usable; what is withdrawn is the conclusion that this is the next row to brief. *A candidate is not
improved by having been read carefully.*

**AND THE ARGUMENT THAT PICKED IT IS ITSELF THE DEFECT, WHICH IS WORTH MORE THAN THE CANDIDATE.** The
paragraph below derives the choice from the corpus: Europe at 9 pieces of 87, fifth of seven regions, read
as a coverage gap. **It is not a gap. It is the scope rule working, and the distribution is its output.**
A corpus distribution read WITHOUT the document that shapes it reports a policy as a deficiency — and it
reports it in the register's own voice, as arithmetic, which is why it was convincing. *The check that
would have caught this costs one grep and belongs BEFORE the door sweep, not after the register is read:
the doors to walk are chosen from the scope document and ranked by the corpus, never ranked by the corpus
alone.* Three served pieces already breach this prohibition prospectively, raised as standing-queue item
217 and asked in issue #20 with a default dated 2026-01-03; **this page is the first evidence that the
prohibition also needs to reach the RECON step and not only the commissioning one**, because by the time a
brief is written the reading is already paid for. Handed to the standing queue in those terms.

## Why Finland, and why a single with no edition tag

**Derived from the corpus rather than chosen.** Over the 87 served pieces the regions stand at MENA 27,
Asia 21, LatAm-Caribbean 15, Africa 12, **Europe 9**, Oceania 2, N-America 1 — and the fourteen held rows
are eleven United Arab Emirates plus one each of Palestine, Kuwait, the United States and Sierra Leone.
**So the forward board is heavier in MENA than the served corpus already is.** Finland has **zero** pieces
in this corpus, served or held.

**And it is untagged on purpose.** The stretch beginning **4 January** is covered by exactly two rows, both
of them untagged singles; Edition 11 has no theme, no slate, no cover and no registry row. An untagged
piece can cover any day without being held against a window or counted into a floor — the distinction this
operation's ledger wrote down on 2026-12-25 and acted on twice since.

## The doors, walked before anything was read for content

Eight registers of thinly-covered European systems were requested once each. **Four answered and four did
not:**

| door | answer |
|---|---|
| `https://www.oph.fi/en` | **200, 88,762 bytes** |
| `https://www.harno.ee/en` | **200, 90,991 bytes** |
| `https://www.skolverket.se/` | **200, 96,109 bytes** |
| `https://www.uvm.dk/` | **200, 102,315 bytes** (final URL `https://uvm.dk/`) |
| `https://www.gov.ie/en/organisation/department-of-education/` | **403, 919 bytes** |
| `https://www.dge.mec.pt/` | no answer at all (curl 000) |
| `https://www.gov.pl/web/edukacja` | no answer at all (curl 000) |
| `https://www.minedu.fi/en/frontpage` | no answer at all (curl 000) |

*The three remaining open doors are recorded here as open and are NOT assessed: this page makes no claim
about Estonia, Sweden or Denmark beyond the fact that their front doors answered this runner on this day.*
**And the Irish 403 is a refusal of this client and not a dead register** — no claim is made about what a
browser is served there.

## The controls, run BEFORE anything was read for content

- **Reachability.** `https://www.oph.fi/` and the bare apex `https://oph.fi/` both answer **200 at an
  identical 166,060 bytes**, and both end at **`https://www.oph.fi/fi`** — so the Finnish edition is this
  register's default and the host carrying every URL below is the host the agency serves from.
- **Byte stability.** `https://www.oph.fi/sitemap.xml` read **three times** on 2026-12-26: **200, 1,272
  bytes, one identical SHA-256 all three times.**
- **The 404 separates.** `https://www.oph.fi/en/this-page-does-not-exist-madar`, a path constructed at this
  desk and named here so nobody has to guess what it was, returns **404 at 1,701 bytes**. So every 200 on
  this page means what it says.
- **`robots.txt`** read at **200, 2,141 bytes**: `User-agent: *`, **35** `Disallow:` paths (`/core/`,
  `/profiles/`, `/admin/`, `/search/`, `/user/login` and the rest of a stock Drupal set, twelve of them
  duplicated under `/index.php`), **no `Crawl-delay`**, and — the line that matters — **NO `Sitemap:` directive at
  all**, while `/sitemap.xml` is served. Nothing read for this page is under a disallowed path. Requests
  were issued singly with two to three seconds between them.

## The register, read in full

`https://www.oph.fi/sitemap.xml` is a **`sitemapindex`**, not a `urlset`. It carries a stylesheet
instruction and the comment *"Generated by the Simple XML Sitemap Drupal module"*, and names **eight**
sub-sitemaps at `?page=1` to `?page=8`, **every one of them stamped with the identical
`2026-12-22T15:12:01+02:00`.**

All eight were fetched (845,562 / 1,039,398 / 988,991 / 1,087,107 / 1,066,405 / 922,423 / 944,027 /
249,005 bytes) and parsed as XML on the element names rather than searched as strings.

**THE POPULATION: 14,553 `url` elements, 14,553 `loc`, 14,553 `lastmod`, 14,553 DISTINCT locations, and
one host.** Not one entry lacks a date and not one location repeats.

**THE THREE EDITIONS, counted on the language segment of each location:**

| edition | URLs | share of the Finnish | oldest `lastmod` | median | newest |
|---|---|---|---|---|---|
| `/fi/` Finnish | **8,080** | — | 2018-11-21 | **2023-12-21** | 2026-12-22 |
| `/sv/` Swedish | **5,257** | 65.1% | 2018-12-19 | **2024-06-03** | 2026-12-22 |
| `/en/` English | **1,216** | 15.0% | 2019-01-15 | **2024-10-02** | 2026-12-22 |

Every location falls into one of those three; there is no fourth prefix and no root-level entry.

**THE COUNTER-INTUITIVE HALF, and it is the reason this is a candidate at all: the English edition is the
SMALLEST and the YOUNGEST.** The obvious expectation — a secondary-language edition left behind — is the
opposite of what the register's own index says. Its median page is nine months younger than the Finnish
edition's.

**Two UTC offsets appear in the file, `+02:00` on 6,780 entries and `+03:00` on 7,773.** That is Finland's
own winter and summer time and is recorded here so that nobody reads it as an inconsistency.

## A named translation pair, read on the page and not inferred from the index

`https://www.oph.fi/fi/koulutus-ja-tutkinnot/kotoutumiskoulutus` (**200, 181,239 bytes, digest-stable
across two reads**) and `https://www.oph.fi/sv/utbildning-och-examina/integrationsutbildning` (**200,
156,299 bytes, digest-stable across two reads**), both with **zero redirects**.

**Each page declares the other**: both carry exactly two `<link rel="alternate" hreflang="...">`, `fi` and
`sv`, pointing at those two URLs and at nothing else — **reciprocally, with no `en` member** — and each
carries its own `rel="canonical"` naming itself. *So the register itself says these are two editions of one
page.* And the index stamps both at **the same second**, `2026-12-22T15:09:50+02:00`.

Their served text, under the chain declared at the foot of this page: **26,893 characters (fi) against
20,526 (sv)**, so the Swedish edition of this page is 76.3% of the Finnish one by that ruler.

## THE FALSE READING, CAUGHT BEFORE IT REACHED ANY ARTEFACT

The file holds **8,080 distinct `lastmod` values over 14,553 URLs**, and 8,080 **is exactly the number of
Finnish URLs**. The sentence that wants to be written is that the three editions of a page share the
Finnish node's timestamp, so the index tells a crawler the Swedish page changed whenever the Finnish one
did.

**It is not true as stated, and the arithmetic that looks like proof is a coincidence of cardinality.**
Grouping the 14,553 URLs by their timestamp gives 8,080 groups whose language shapes are:

| shape of the group | groups |
|---|---|
| `fi, sv` | **3,983** |
| `fi` alone | **2,650** |
| `en, fi, sv` | **833** |
| **`sv` alone** | **231** |
| **`en` alone** | **219** |
| `en, fi` | 112 |
| **`en, sv`** | **11** |
| 41 further shapes, each a batch of 4 to 248 URLs sharing one second | 41 |

**502 of the 8,080 groups do not contain exactly one Finnish URL**, and **463** of them contain no Finnish
URL at all — so there are Swedish and English pages whose timestamp no Finnish page shares, which the clean
sentence forbids. *Two quantities agreeing to the digit are not the same set, and this operation's own
record names the trap in those words.* The largest group holds **248 URLs at one second**, which is a bulk
edit and not a translation set.

**What survives, and it is narrower and still worth a piece:** for the 3,983 + 833 = **4,816 groups whose
shape is a complete translation set**, the register gives the editions one timestamp to the second, and the
named pair above is confirmed on the page to be a declared translation set. *The claim a piece may make is
about those groups, with the count of them in the sentence that uses it.*

## What a commissioning run still owes

1. **The link between a timestamp group and a translation set is UNPROVEN as a population.** It is
   confirmed on ONE named pair by reading both pages' `hreflang`. 4,816 groups cannot be checked at 2
   fetches each from this runner, so **a piece may not say the 4,816 are translation sets** — it may say
   they are groups of URLs sharing one second whose language shapes are complete sets, and name the pair it
   verified. The bound goes in the sentence.
2. **A second substantive register path**, read for content rather than for structure. This page read the
   index, `robots.txt`, the apex and one translation pair; the editorial spine needs a page that says
   something about children and schooling.
3. **No claim about why.** Nothing here says the agency intends anything, maintains anything badly, or
   leaves any reader short. The index is a file; what it declares is measurable and what it means is not.
4. **No claim about reachability of the 14,553.** Not one of them was fetched. The population is what the
   index DECLARES.
5. **Finnish and Swedish must be read in the original** under the house rule, and neither is a language
   this desk reads. *That is the real fence on this candidate and it should be weighed before cell 1: a
   piece resting on the Finnish edition's prose cannot be written from the English edition's.* The
   structural finding above needs no translation at all — it is counts of elements and language segments —
   which is why it is the finding and not the illustration.

## The ruler, declared

Every character count on this page was taken with: `script`, `style` and `noscript` elements removed with
their contents; comments removed; every remaining tag replaced by a **single space**; all runs of
whitespace collapsed to one space and the result trimmed; and **HTML entities unescaped LAST**. Byte counts
are `curl`'s own `size_download`, confirmed against the bytes on disk, **and are not character counts**: the
Finnish page above is 181,239 bytes and 180,028 characters of raw HTML, and this page's first draft of that
line printed the character count as the byte count.


## Two numbers on this page were wrong when it was first written, and are corrected here rather than quietly

The `Disallow:` count read **27** and the file holds **35**; the count of timestamp groups with no Finnish
URL read **461** and it is **463**. Both were caught by re-deriving every count on this page from the saved
bytes after the prose was written, which cost one command. *The finding did not move in either case — the
robots file still names no sitemap and there are still Swedish and English pages whose second no Finnish
page shares — which is exactly why both are recorded as corrections of a number and not as reversals of a
finding.* **Every other count on this page survived that re-derivation**, including the three edition
totals, the 14,553, the eight group shapes and the 248.
