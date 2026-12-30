# Edition 11 — six registers the census never walked, and the one that answers

**2026-12-30, daily run.** The 12-28 census walked twelve MENA registers. This sweep takes **six it did not**
— Morocco, Tunisia, Algeria, Palestine, Libya and Yemen — with the census's own measurement chain so the
numbers are comparable: apex followed with redirects, 30-second ceiling, body measured in **binary**, served
text extracted by stripping `script`, `style`, `noscript`, `template` and comments, removing every remaining
tag, unescaping entities and collapsing whitespace. **Every reading is scoped FROM THIS RUNNER.**

## 1 · The six

| Register | Address | DNS | HTTPS | binary | served text |
|---|---|---|---|---|---|
| **Morocco MEN** | `www.men.gov.ma/` | A **196.200.143.135** (apex 196.200.143.116) | **timeout at 30 s** | 0 | — |
| **Tunisia MoE** | `www.education.gov.tn/` | A **196.203.100.7** | **timeout at 30 s** | 0 | — |
| **Algeria MoE** | `www.education.gov.dz/` | A **197.112.56.36** | **timeout at 30 s** | 0 | — |
| **Yemen MoE** | `www.moe.gov.ye/` | A **82.114.166.57** | **timeout at 30 s** | 0 | — |
| **Libya MoE** | `moe.gov.ly/` | A **104.26.4.48, 172.67.72.227, 104.26.5.48** | **403** | 4,938 | **16 chars: *Just a moment...*** |
| **Palestine MoEHE** | `www.moe.edu.ps/` | — | **200** | **14,315** | **251 chars** |

**Four of the six are live names that accept no connection here, and each is ONE probe, not a disposition**
(#20: two timeouts are not two deaths). **The control for our own network is in the same minutes**: Palestine
answered 200 and the Libyan host completed a TLS handshake and returned a 403 body, so outbound HTTPS from
this runner was working throughout.

**Libya is an intermediary's refusal and it names itself: five occurrences of `cloudflare` in a 4,938-byte
body whose entire served text is *Just a moment...*** — a challenge page, not the ministry. That makes
**three MENA ministries refused by three different intermediaries**, each identifying itself: Egypt behind
`Microsoft-Azure-Application-Gateway/v2`, Iraq handed to `securegateway.com`, Libya behind Cloudflare.
*A refusal that names a product is not the register saying no; it is not the register saying anything.*
**That trio is a candidate shape in its own right** — who answers for a ministry when the ministry does not —
and it is **not** this file's recommendation, because a piece about it would be a piece about three
intermediaries and none of the three is an education authority.

## 2 · The one that answers, measured

`www.moe.edu.ps` returns **200 at 14,315 bytes with 251 characters of served text**, and the 251 are
navigation and a copyright line — no news item, no date, no figure. **It is the `eec.mn` and `moed.gov.sy`
shape: a client-rendered shell, and a front-page keyword sweep would call this register empty.**

What the 251 characters do carry is worth the sweep on its own:

1. **The document declares English twice and serves Arabic.** `lang="en"` appears **two** times in the
   markup, and every navigational word in the served text is Arabic — «الرئيسية», «من نحن», «روابط مهمة»,
   «قطاع التربية والتعليم», «قطاع التعليم العالي».
2. **The ministry's own copyright line misspells the ministry, twice.** The served text reads
   *"© Copyright Mininstry of Education and Higher Education. All Rights Reserved Designed by Mininstry of
   Education"* — **`Mininstry` occurs 2 times and `Ministry` once**, counted in the raw bytes.
3. **There is no machine-readable index at all.** `robots.txt` answers **200 at 24 bytes** and is exactly
   `User-agent: *` with an **empty `Disallow:`** — permitting everything and **naming no sitemap**;
   `/sitemap.xml` **404s**.
4. **It has one face.** `/en` and `/ar` both **404 at an identical 10,786 bytes**, and that error page is
   itself **declared `lang="en"` while its 69 characters of served text are Arabic**: «حدث خطأ … الصفحة التي
   طلبتها غير موجودة».

*So the register's error page repeats the register's own defect, which is the strongest form the claim can
take: the mismatch is not one page's oversight but the template's.*

## 3 · Disposition, for the slate owed Thursday 31 December

**Palestine MoEHE is ANCHORED as a reachable register with a measured finding**, and it carries **one
condition that is a commissioning property and not a review property**, per the standing rule earned on
2026-12-04: **that earlier objection was raised against a different Palestinian front page** — the one read
then carried 7,670 characters and 117 hrefs, four of its five November items reporting children and teachers
killed. **This reading finds 251 characters and no news items at all in served text**, so the objection is
**untested here rather than resolved**: whoever commissions it re-reads the register's own news channel first
and decides on what that channel says on the day, not on this sweep's silence. *An absence of news items in a
shell's served text is a property of the shell.*

**The four timeouts are each ONE probe.** A second probe decides nothing and a third does; none of them
should be planned against before the slate is due, and none should be called a closed door on this evidence.

**Libya is not recommended** and the reason is the same as Egypt's: chasing a self-identifying challenge page
is chasing our own client, not a register.

*The census's closing line still governs: pick the candidate whose sources are already open. Of six registers
walked here, exactly one is.*
