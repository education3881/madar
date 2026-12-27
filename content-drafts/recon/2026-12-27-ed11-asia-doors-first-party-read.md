# Edition 11 recon — eleven Asian education-ministry doors, walked from this runner

**2026-12-27 (Asia/Dubai), daily run. Every figure below was read in served text at this desk on this day,
direct from the host named, with no archive and no search summary in the loop.**

## Why this sweep, and why it names no theme

**The Edition 11 slate of nine candidates is owed on Thursday 31 December 2026 — four days out — and the
ledger's own words are that it *is delivered on 31 December either way*: the plan's recon rule does not wait
for a theme.** GitHub issue #19's default applies on the same date, and under option B the Editor names the
theme *from the strongest available register work*. **So the recon is the input to the theme choice and not
the other way round, which is the whole argument for doing it before the theme exists.** Nothing here
proposes a subject.

**Why Asia.** `docs/10_geo_scope.md` puts the whole continent in scope but one country and names three of
particular interest. This publication has covered **sixteen** Asian systems, which is the widest of its
regions after MENA — so the open doors are mostly in **South and Central Asia**, where it has read one
register (Uzbekistan) and one Bangladeshi. **Every address below is a first walk except the Cambodian one,
which is here as a CONTROL on a signature recorded 26 days ago.**

**Why the doors and not the subjects.** Every edition of this publication has had its first blocker at a
door, not at an idea, and the 2026-11-29 China reachability read and the 2026-12-16 UAE census both exist
because that is where a week is lost. *A candidate behind a door that does not open is not a candidate.*

## What answered

| register | http | bytes | characters of served text | anchors |
|---|---|---|---|---|
| **Kyrgyzstan**, `edu.gov.kg` | **200** | 62,135 | **6,556** | 114 |
| **Tajikistan**, `maorif.tj` | **200** | 569,299 | **31,135** | 146 |
| **Maldives**, `www.moe.gov.mv` → `/dv` | **200**, 1 redirect | 219,806 | **5,195** | 99 |
| **Maldives**, `www.moe.gov.mv/en` | **200** | 206,358 | **4,383** | 99 |
| **Myanmar**, `www.moe.gov.mm` | **200** | 117,094 | **8,548** | 118 |

**All four are whole pages and none is a shell.** This matters because the shell is the signature that has
cost this operation the most time — `gcc-sg.org` at 589 characters, `abegs.org` at 79, the ADEK and Bahrain
fronts — and a front page carrying four to thirty-one thousand characters over roughly a hundred anchors is a
register a piece can be built on. *Measured with the same ruler the Japan row declares, so these numbers are
comparable with that row's and with each other.*

**The Maldives is the one door that is already a candidate shape.** The apex redirects to **`/dv`**, and the
English edition is served at **`/en`** from the same host with the **same 99 anchors** and **812 fewer
characters**. The Dhivehi page carries **4,407 characters of Thaana** against the English page's **61**.
**Two editions of one register, one navigation, two text volumes** — which is the class this publication has
now found on a Bruneian ministry (*the paragraph that is only in the Malay*), on ADEK (*twenty headlines, cut
in one edition and whole in the other*; *one address for two editions*) and on a Kuwaiti register. **It is
also the first right-to-left register in this pipeline that is not Arabic**, which is a question only this
publication's Arabic edition can ask properly.

## What did not answer, and the signature each one carries

| register | what happened |
|---|---|
| **Pakistan**, `mofept.gov.pk` | **Resolves on both families** — A `203.101.184.89` and AAAA `2407:9e00:50:1:1:1:a1:c` — and **the connection does not complete within 25 s.** |
| **Sri Lanka**, `moe.gov.lk` | Resolves, A `122.255.40.220`; connection does not complete within 25 s. |
| **Nepal**, `moest.gov.np` | Resolves, A `103.69.124.8`; connection does not complete within 25 s. |
| **Bhutan**, `www.moesd.gov.bt` | **Host does not resolve at all.** The apex `moe.gov.bt` DOES resolve, A `202.144.155.186`, and **refuses the connection in 683 ms on 443 and again on 80** — a fast refusal, not a timeout. |
| **Laos**, `www.moes.edu.la` | Resolves, A `202.123.181.73`, completes the TCP connection and **fails TLS verification**: the server sends a leaf for `CN=*.moes.edu.la` and **no intermediate at all**, `Verify return code: 21 (unable to verify the first certificate)`. |
| **Cambodia**, `www.moeys.gov.kh` | **200 with 266 bytes of `Request Rejected`** — the control, and it reproduced. |

**Three distinct signatures here, and two of them are new to this operation's record.**

1. **Resolves and never completes** — Pakistan, Sri Lanka, Nepal. This is the signature the 2026-12-16 UAE
   census found on `www.moe.gov.ae` and `www.ese.gov.ae` and called a fourth kind of reachability failure.
   **Three more instances, on three different hosts in three countries, on one afternoon.** It is not a
   country's failure and it is probably not even the register's: it is what this runner sees.
2. **Resolves and refuses fast** — Bhutan, 683 ms on both ports. *A refusal in under a second is a different
   fact from a timeout at twenty-five, and reporting both as "unreachable" throws away the distinction that
   tells you whether anything is listening.*
3. **Completes TCP and fails TLS on a chain the server does not serve** — Laos. **This one is reader-facing
   and not merely ours**: a browser that has cached the intermediate from another site will load the page and
   a fresh client will not, so the register is reachable or not depending on where the reader has been. *This
   publication has never recorded a register that is reachable for some readers and not others for a reason
   the register itself controls.*

## The control reproduced, and it corrects the way the control was written down

**Cambodia's front page answered `200` with `266` bytes of `Request Rejected` on 2026-12-01 and answers
exactly that today, 26 days later.** The signature holds.

**But the two bodies are NOT byte-identical, and the length is.** The body carries a per-request
`Your support ID is: <uuid>`, so **two consecutive fetches produce 266 bytes each and differ inside them**.
*An identity check on these bytes would report a change the register has not made.* The stable, assertable
properties are the status code, the byte length, the title and the sentence; the support ID is not one of
them, and a piece quoting this body quotes it without the ID.

## The hypothesis this sweep had and then disproved, recorded because it was wrong

**The first reading of Pakistan's door said it is published on IPv6 only and that this runner has no IPv6
route** — which would have been a *sixth* reachability signature, a register unreachable from here for a
reason that is purely ours. `getent hosts mofept.gov.pk` returns the AAAA address and nothing else, and the
runner's own `ip -6 route get` answers `Network is unreachable`, so both halves of the inference were true.

**The conclusion was false. `getent ahostsv4` returns `203.101.184.89`: the host publishes an A record too,
and the timeout is not an address-family problem.** The instrument answered a narrower question than the one
being asked — `hosts` returns one family by its own ordering rules — and the finding would have been a new
named signature in this operation's register, built on a default.

*This is #163's family on a resolver instead of a table parser, and it is the second time in one run: the
growth function's first tally mis-stated the board by one row because a parser split a document on three
hyphens inside somebody else's URL. **Both were caught the same way — by asking a second instrument the same
question — and neither would have been caught by re-reading the first one more carefully.***

## What a slate can and cannot be built on, as of today

- **Four open doors, all whole pages**: Kyrgyzstan, Tajikistan, the Maldives in two languages, Myanmar.
- **One of the four is a candidate shape on sight** — the Maldives' two editions on one navigation.
- **Five doors closed today, none of them finally**: three timeouts, one fast refusal, one TLS chain. **Every
  one of them should be re-walked before the slate is written**, because a timeout is a statement about a
  minute and the 2026-11-30 Georgia row exists because a door this desk had called a WALL was reopened.
- **No candidate is proposed and no theme is named here.** That is the Editor's under option B and the
  founder's under #41, and this file is the material either of them would read.

## The Maldives pair was not carried forward, it was EXECUTED in the same run, and the answer is NO

**The sentence this file first carried said the `/en` and `/dv` pair was worth an hour before anything else,
because the question it raises — *does one edition carry a figure the other does not* — is answerable from two
documents already on disk at this desk. The run that wrote it had the hour, so it spent it.**

**Measured over both front pages with one tokeniser (`\d{1,3}(?:,\d{3})+|\d+`) applied to the same extracted
text as the table above:**

| | |
|---|---|
| numeral tokens, Dhivehi page | **149** |
| numeral tokens, English page | **154** |
| tokens in the Dhivehi page and not the English | **0** |
| tokens in the English page and not the Dhivehi | **2 — `101` (four occurrences) and `4` (one)** |
| Latin runs of 25+ characters present in Dhivehi and absent from English | **0** |
| Latin runs of 25+ characters present in English and absent from Dhivehi | **38** |

**So the Brunei question is asked and answered NO, and the two exceptions make it a firmer no rather than a
weaker one.** `101` is the programme name *"Youth 101"* inside an English headline repeated four times in the
page's own carousel, and `4` is the tail of **`SDG4`** in the title of a workshop — **both are digits inside
English-language identifiers and neither is a figure about education**, which is exactly the population
#114's yield measurements keep separating out. **The Dhivehi page carries Western digits, not Thaana ones**
(zero characters in U+07C0–U+07C9), so the comparison is not confounded by numeral forms, and **every one of
its 149 tokens appears on the English page.**

**The 812-character gap is therefore in words and not in numbers**, and its direction is one-way: the
Dhivehi page has **no** Latin run the English page lacks, while the English has 38 the Dhivehi lacks, because
the Dhivehi page renders the same items in Thaana. *Two editions of one page in two scripts, not two
editions with two contents.* **A candidate shape on sight is not a candidate, and this one was retired by
measurement inside three hours of being spotted.**

## What is on that page instead, and it is better than the hypothesis that failed

**1. A full academic calendar for 2027, published in December 2026.** The English front page prints
**eleven dated spans over ten distinct ranges** — Grade 10's final exam and Grade 11 and 12's are given the
same 26 August to 9 September 2027 — plus a single Teachers' Reporting Day on 13 January 2027.
**Exactly one of the eleven crosses a year: Second Term Holidays, 10 December 2027 to 4 January 2028.**

**2. A ministry's own age, stated twice from two clocks two years apart, and the two statements agree.** The
news column carries *Ministry of Education Celebrates its 94th Anniversary*, **23 December 2026**; the gallery
below it carries *Celebrating 92 years of MoE*, **22 December 2024**. **92 in 2024 and 94 in 2026 are the same
founding year read twice**, and a reader can derive it from two independent items on one page without the page
ever printing it. *This publication's house shape is two clocks that disagree; this is two clocks that agree,
which is the control case and has never been the subject of a piece here.*

**3. The gallery is a second, older channel on the same front page.** Its five visible items carry photo
counts of 17, 15, 50, 46 and 25 and dates of **26 December 2026 and then four from December 2024** — so one
surface of this register is current and the one beneath it stopped two years ago, both served at the same
address under the same navigation.

**None of these three is proposed as a piece.** They are what the register holds, measured, and they are the
material option B's Editor would be choosing from on 31 December.

## The five closed doors were re-walked in the same run, 75 minutes later, and all five reproduce

**This file told the slate-writing run to re-walk them. The run that wrote the sentence had the turns, so it
did one of the readings itself — and it states the interval, because a second reading without one is a new
reading wearing a check's clothes.** Second walk at **+75 minutes**, with the timeout raised from 25 s to
**30 s** so that the three slow doors were given more rope rather than the same rope:

| register | first walk | second walk, +75 min |
|---|---|---|
| Pakistan, `mofept.gov.pk` | no completion in 25 s | **no completion in 30.00 s** |
| Sri Lanka, `moe.gov.lk` | no completion in 25 s | **no completion in 30.00 s** |
| Nepal, `moest.gov.np` | no completion in 25 s | **no completion in 30.00 s** |
| Bhutan, `moe.gov.bt` | refused in 683 ms | **refused in 663 ms** |
| Laos, `www.moes.edu.la` | TLS chain incomplete | **failed in 785 ms, same cause** |

**All five reproduce, and the extra five seconds bought nothing on any of the three timeouts** — which is
worth more than the reproduction, because it separates *slow* from *not answering*. A register that needs
more than twenty-five seconds and less than thirty would have shown up here; none did. **The three are not
slow from this runner, they do not complete at all**, and the fast refusals either side of them are a
different fact again, reproduced to within 20 ms.

*Two readings 75 minutes apart are not two readings a week apart, and this table says which it is. A door is
still owed a walk on the day the slate is written; what this discharges is the suspicion that the first walk
caught five hosts in one bad minute.*

**Carried to the run that writes the slate:** the four open doors are **Kyrgyzstan, Tajikistan, the Maldives
and Myanmar**, and only the Maldives has been read past its front page's byte count. **The other three are
whole pages whose CONTENT is unread** — 6,556, 31,135 and 8,548 characters of served text, unexamined — and
each is one fetch of an interior path away from being as well understood as this one. **Re-walk the five
closed doors first**, because a door that opens changes the slate more than a door already open.
