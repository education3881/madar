# Edition 11 candidate 5 — two ministries, two language switches, and a second edition nobody can link to

**Read at this desk on 2026-12-29 (Asia/Dubai), 17:0x–17:3x +04. Anchored. Fifth of nine.**
Registers: `https://maorif.tj/` (Ministry of Education and Science, Republic of Tajikistan) and
`https://edu.gov.kg/` (Ministry of Education of the Kyrgyz Republic).

## 0. What this is

Two neighbouring ministries each offer the reader a language switch in their own chrome. Neither switch
produces a document a third party can cite, and the two fail in opposite directions:

- **Tajikistan serves three complete editions and gives none of them an address.** Tajik, Russian and
  English, each fully translated, each declaring its own `lang`, all three at `https://maorif.tj/`,
  selected by a session cookie. `/ru` and `/en` answer 404. `Accept-Language` is ignored.
- **Kyrgyzstan gives its other edition an address and the address reaches the same document.**
  The register advertises `/lang/ru/`; that path 302s to the apex, and the apex still serves
  `lang="ky"`. **The request for the Russian switch sets the language cookie to `ky`.**

So one register has an edition with no URL, and the other has a URL with no edition. The inversion is the
finding; neither half is a finding on its own, because a single register behaving oddly is a client
complaint until a second register behaves differently.

## 1. Tajikistan — three editions at one address

Every figure below is two independent readings taken minutes apart, with the variation named in §3.

| Edition | How reached | `<html lang>` | bytes | served text | Cyrillic | Latin letters | Tajik-only letters |
|---|---|---|---|---|---|---|---|
| Tajik | plain GET of the apex | `tg` | 572,042 | 34,510 chars | 28,610 | 212 | 2,444 |
| Russian | apex carrying the cookie set by `/locale-switch/ru` | `ru` | 588,481 | 41,122 chars | 34,760 | 376 | 9 |
| English | apex carrying the cookie set by `/locale-switch/en` | `en` | 552,933 | 40,766 chars | 106 | 33,096 | 3 |

The editions are genuinely translated and not a chrome veneer: the English edition carries 33,096 Latin
letters against the Tajik edition's 212, and its `<title>` is `Main page` where the Tajik edition's is
`Асосӣ`. Each opens on the same first item, the state emblem, in its own language. Token overlap between
any two of the three is 79 to 148 words out of ~1,300 each — the overlap is proper nouns and numerals.

**The switch is a cookie and nothing else.** `GET /locale-switch/ru` and `GET /locale-switch/en` each
answer **302, 314 bytes, `Location: https://maorif.tj/`**, setting `vazorati_maorif_va_ilmi_ct_session`
(HttpOnly) and `XSRF-TOKEN`. A client that keeps the cookie then gets the chosen edition from the apex and
from interior paths alike.

**There is no language-prefixed path.** `/ru`, `/en`, `/ru/` and `/en/` all answer **404 at 6,603 bytes**,
read twice.

**`Accept-Language` is ignored.** With no cookie, header values `en-US,en;q=0.9`, `ru-RU,ru;q=0.9` and
`tg-TJ,tg;q=0.9` each return **exactly 572,042 bytes**, the Tajik edition, all three opening on `Асосӣ`.

**The cookie carries to interior pages.** `https://maorif.tj/page/about-the-ministry` serves
**`lang="tg"` at 229,896 bytes** plain and **`lang="en"` at 157,674 bytes** with the English cookie — one
address, two documents, two declared languages.

**And the same interior page shows the translation stopping short of its own furniture.** In both the
Tajik-declared and the English-declared document the `<title>` is **`О МИНИСТЕРСТВЕ`**, which is Russian,
and both serve the same three Tajik `<h1>` headings
(`Пайдоиш ва инкишофи мактабҳо то зуҳури ислом` and two more). A document declared `lang="en"` whose title
is Russian and whose headings are Tajik is not a translation failure this desk can explain, and the piece
will not try: what is reportable is that all three strings are what the register served, twice.

**No document declares an alternate.** `hreflang` occurs **zero** times in all five Tajik documents read
(three editions of the apex, two of the interior page). The `<html lang>` attribute is correct in every
one of them, which is the exact combination that makes the editions invisible: each document states its own
language accurately and states that no other version exists.

## 2. The consequence, measured rather than reasoned

**An archive holds exactly one of the three.** `archive.org/wayback/available?url=maorif.tj` returns a
snapshot of **2026-10-17T07:08:16**; fetched, it is **562,120 bytes declaring `lang="tg"`** and opens on
`Асосӣ`. A crawler carries no cookie, so the cookie-selected editions cannot be snapshotted, cannot be
linked, and cannot be indexed separately. **The Russian and English editions of this ministry's register
are uncitable by construction** — not unavailable, not slow, not behind a login: there is no address to
write down.

That bears on this publication's own instruments and the piece may say so in one sentence and no more:
`qa_claim_registers` exists because 19.5% of the registers this publication cites hold no snapshot
anywhere. A register of this shape would be counted as snapshotted while the edition actually read was not
the edition archived.

## 3. The reproducibility claim, with the variation named

The three apex editions re-read minutes later returned **exactly 572,042 / 588,481 / 552,933 bytes**, and
the English interior page was **byte-identical**. The Tajik interior page was **not** byte-identical, and
the difference is characterised rather than reported as a difference:

- **Tajikistan**: 229,896 bytes both times, **40 differing bytes at offset 229,766**, the whole of it one
  Livewire `data-csrf` token in a `<script>` attribute. The document is unchanged.
- **Kyrgyzstan**: 62,135 bytes both times, **2 differing bytes at offset 13,805**, a page-view counter
  reading **16779** then **16780**. This desk's own two reads incremented it.

*An equality claim about two readings of a live page must name what varies; a bare `cmp` reports a
per-request token and a view counter as if the register had changed its mind.*

## 4. Kyrgyzstan — the address with no edition

`https://edu.gov.kg/` answers **200, 62,135 bytes, 6,656 characters of served text, `lang="ky"`**, title
`Кыргыз Республикасынын агартуу министрлиги`, **zero `hreflang`**, 117 hrefs (101 distinct). Its chrome
carries a dropdown labelled **«Башка тилде»** (*in another language*) holding **exactly one entry**,
`<a href="/lang/ru/">Русский</a>`.

- `/lang/ru/`, `/lang/ky/` and `/lang/en/` each answer **302 with a zero-byte body**, all three
  `Location: https://edu.gov.kg/` — including `/lang/en/`, which the dropdown does not offer.
- Following the Russian switch with a fresh cookie jar and then reading the apex in a separate request —
  the method that works on Tajikistan — returns **62,135 bytes declaring `lang="ky"`**, the same title,
  differing from the un-switched apex by the two view-counter bytes alone.
- **The cookie the Russian switch sets is `django_language=ky`.** Read out of the jar: one cookie, name
  `django_language`, value `ky`. The register's own Russian switch writes Kyrgyz.
- `Accept-Language: ru-RU` and `en-US` both return 62,135 bytes declaring `lang="ky"`.

`https://edu.gov.kg/sitemap.xml` answers **404 at 29,264 bytes**, and `/ru/` and `/ky/` answer 404 at the
same 29,264 bytes, so the apex appears to be the only language path this register has.

## 5. What a drafting brief may NOT claim

Written here so the brief inherits the boundary rather than re-deriving it:

1. **No claim about either education system or either political system.** The subject is two registers.
2. **No claim that the Russian or English Tajik documents do not exist** — they do, this desk read them;
   the claim is that they have no address.
3. **No claim about cause.** Why a Russian title sits in an English-declared document, and why a Russian
   switch writes `ky`, are not knowable from outside. The piece says this desk does not know.
4. **No claim that the switch is broken for every reader.** A browser keeps cookies; a reader clicking the
   switch sees the other edition. The claim is about what can be *linked to, indexed and archived*, which
   is a different property and must be named as that property in the body.
5. **Population bounded**: two apexes, one Tajik interior page, four 404 controls, three
   `Accept-Language` probes and one archive snapshot, all read on 2026-12-29.
6. **One re-read on a different date is owed before publication.** Two readings minutes apart prove
   reproducibility, not persistence — and on these two registers the proof needs the §3 token and counter
   named, or the re-read will look like a change.

## 6. Scope and the growth tie-break

`docs/10_geo_scope.md`: all Asian countries are in scope except Iran. Neither Tajikistan nor Kyrgyzstan is
named by any exception and neither sits under a reduced-focus band; both are in scope without qualification.
**No served piece carries `country: Tajikistan` or `country: Kyrgyzstan`** — checked over the approved
corpus, zero files.

**The growth tie-break of 2026-12-29 does not apply.** Both countries sit at zero pieces and neither is
among the forty-five that are one piece from a browse facet; a first piece on either creates no facet page.
Recorded because the tie-break is written down and a candidate that silently ignores it reads like one that
was never measured against it.

## 7. Why this is the strongest of the five anchored candidates

The four before it are each a register read against itself. This one is **two registers read against each
other**, and the comparison is what converts an oddity into a class: Tajikistan proves that a working
translation can be unaddressable, Kyrgyzstan proves that an address can be a dead switch, and together they
say that *a language edition's reachability is a separate property from its existence* — which is exactly
the property a publication that cites registers in served text depends on and has never written about.

It is also the inverse of a held Edition 10 row about two editions at one address, and the complement of
candidate 4, where one ministry's two editions share no address space at all. **Candidate 6, anchored after
it, adds the fourth shape and the only positive control** — Bahrain's ministry serves two addressed editions
and declares neither, while its own quality authority declares both
(`content-drafts/recon/2026-12-29-ed11-bahrain-two-registers-one-government-opposite-answers.md`). Four shapes of one
question now sit on this slate, which is a theme the Editor can name. **Six anchored, three owed.**

---

## AMENDED 2027-01-02 — §5.6's OWED RE-READ WAS RUN AND IT SPLIT: ONE HALF REPRODUCES TO THE BYTE AND THE OTHER WILL NOT OPEN A SOCKET

**Kyrgyzstan — DISCHARGED, and exactly.** Every §4 figure returns identical four days later: apex 200 at
**62,135 bytes** declaring `lang="ky"` with the same title and **zero `hreflang`**; **101 distinct hrefs**
(118 total, against 117); the «Башка тилде» dropdown holding its one `Русский` entry; `/lang/ru/`,
`/lang/ky/` and `/lang/en/` each **302 with a zero-byte body and `Location: /`**; the apex after the Russian
switch **62,135 bytes declaring `lang="ky"`**; the cookie that switch sets still **`django_language=ky`**;
`Accept-Language: ru-RU` and `en-US` both **62,135**; and `/sitemap.xml`, `/ru/` and `/ky/` each **404 at
29,264 bytes**. **§3's view-counter caveat did not bite — the byte count is identical, not identical-but-for-two.**
*An equality claim that names what varies is not weakened when nothing varies; it is the only kind that can
be checked at all.*

**Tajikistan — NOT DISCHARGED. `maorif.tj` does not answer this desk.** DNS resolves
(`217.11.187.206`); **TCP 443 and TCP 80 both TIME OUT** — no response, not a refusal; **fourteen HTTPS
probes across roughly fourteen minutes every one of them `curl (28) Connection timed out`**, re-confirmed at
01:44:15Z. The apex, both locale switches, both switched reads, all four 404 controls and all three
`Accept-Language` probes returned status `000` and zero bytes. **The same-minute control is named**:
`bqa.gov.bh` resolved, opened TCP 443 and answered over HTTPS in the same minutes, so outbound networking
from this runner was working throughout.

**Disposition: HALF-ANCHORED, NOT COMMISSIONABLE.** §0 of this file says in its own words that neither half
is a finding on its own, because a single register behaving oddly is a client complaint until a second
register behaves differently. **Half an inversion is not a finding.** Per #20, fourteen timeouts are not a
death — but they are a candidate that cannot be drafted today.

**And the pair of failures is a finding about this operation's instruments rather than about either
ministry**: Tajikistan **times out** and Myanmar's register **refuses** in under a second, and
`curl -w '%{http_code}'` prints `000` for both while every door census this operation has run prints a blank
cell for both. *A refusal and a silence are different facts about a host.* Full disposition:
`content-drafts/recon/2027-01-02-ed11-fifth-row-three-doors-walked-three-refused.md`.
