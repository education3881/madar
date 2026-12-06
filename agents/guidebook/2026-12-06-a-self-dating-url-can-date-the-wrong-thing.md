# Ruling #168 — a self-dating URL can date the wrong thing

**Filed 2026-12-06 by the daily run's research function, out of the Edition 07 recon that commissioned
`2026-12-06-hunan-affordable-kindergartens-fourteen-then-eighty`.** It corrects a sentence this operation
wrote about its own method seven days earlier.

## The rule

**A DATE SUPPLIED BY A URL IS A PROPERTY OF THE PAGE, NOT OF THE DOCUMENT THE PAGE CARRIES, AND A REGISTER
THAT PUTS DATES IN ITS PATHS HAS NOT THEREBY MADE ITS CITATIONS SELF-DATING.** Where a document prints its
own dates — signed, registered, issued, expiring — those are the dates. The path is evidence about when
somebody built a page.

**Binding: a citation's date comes from a field the document prints. A path date may be quoted as the
path's, never as the document's, and never as a fallback when the document is silent — a document that
prints no date is undated, and saying so is cheaper than being wrong.**

## What earned it

The 2026-11-29 recon of `jyt.hunan.gov.cn`, §6.2, recorded the register's shape and wrote:

> Paths carry their date (`202605/t20260511_…`), so a citation is self-dating.

It is false on both of the two documents it can be tested on, and in the same direction both times:

| Document | URL path date | The register's own `发文日期` | `签署日期` | Path error |
|---|---|---|---|---|
| 湘教发〔2026〕16号, idle rural campuses | **2026-05-11** | **2026-04-30** | 2026-04-12 | **+11 days** |
| 湘教发〔2026〕43号, affordable kindergartens | **2026-08-18** | **2026-07-30** | 2026-07-17 | **+19 days** |

Both documents were re-fetched on 2026-12-06 and both are **byte-identical** to the 11-29 reading —
34,653 bytes / `b60b358f…` and 237,841 bytes / `4bcb967e…` — so the disagreement is not drift. It was
there when the sentence was written and the sentence did not look.

## Why nobody caught it for seven days

**Because the path date is right about something.** It is not noise, it is not a random identifier, and it
is not wrong — it is a correct date for the page's own record. A reader who checks it finds a plausible
date in a plausible range, a few days either side of the document's. **An identifier that is wrong by
nineteen days looks exactly like one that is right**, where an identifier that is wrong by a year does not.

**This is #163's family from the one direction it had not been recorded in.** #163 is an instrument silent
about a property it does not extract. The Macao reading of 2026-12-03 is an instrument reporting a **zero**
that was an artefact of its own decoder. #166 is a sweep's zero as a claim about its own needle. **This is
an instrument supplying a NUMBER THAT IS ABOUT SOMETHING ELSE** — and it is the worst of the four to catch,
because the other three produce an absence and this one produces evidence.

*A self-dating URL that dates the wrong thing is worse than one that dates nothing.*

## What it would have cost

The piece commissioned on the strength of this recon rests on a clock: signed 17 July, issued 30 July, in
force from the date of issue, valid five years, information validity to 30 July 2031, accreditation valid
three years, rectification not more than three months. **A desk that had taken the path date would have
published 18 August as the issue date and then derived an expiry five years from it** — and every date
downstream would have been nineteen days wrong in a piece whose subject is a set of deadlines.

**And it would have been unfalsifiable from inside the piece**, because the rest of the clock is internally
consistent: 2026-08-18 plus five years is 2031-08-18, which is a perfectly ordinary-looking number that no
register prints.

## The generalisation, and where else to look for it

The class is **a derived operand that is correct about a different subject**, and this operation has now
met it three times in eight days in three places:

1. **The ship date.** `git log -S'approved: true'` returns the commit's date in the **runner's** clock,
   which is UTC, while the operation's calendar is Asia/Dubai — so the command returns a correct date about
   the wrong day for every run that crosses Dubai midnight, which is a share of them. Recorded in
   `CLAUDE.md` on 2026-12-04, and the first draft of that very amendment prescribed the wrong flag.
2. **The slate deadline.** The Edition 07 slate was delivered on 2026-12-04 against a rule reading *by each
   Thursday*; 2026-12-04 is a Friday. **The date was right and the weekday was wrong**, so a run checking
   the rule by recognising the date saw nothing wrong.
3. **This.** A path date that is right about the page.

**The common shape: a derivation is not correct until its SUBJECT is, and a plausible value is the hardest
wrong value to find.** The test is cheap and is the same in all three cases — *name what this number is a
number OF, and check that it is the thing the sentence is about.*

## The practice this earns, stated so a later run can execute it

- **When a register prints metadata fields, read them.** `jyt.hunan.gov.cn` prints six dates per document
  (索引号 aside: 签署日期, 登记日期, 发文日期, 信息时效期, the displayed 时间, and the path's own). Quote the
  ones the sentence needs and name which field each came from — which is what this publication already does
  for every other register's fields and had not done for a path.
- **A path date may be cited as a path date**, and it is occasionally the finding: a path nineteen days
  after an issue date is a fact about a publication workflow, and on this register it is a fact twice.
- **Do not generalise from two.** This ruling binds `jyt.hunan.gov.cn` by measurement and binds every other
  register by caution: the claim is not that path dates are always late, it is that a path date is never
  the document's date until a field says so.

## Related

[`2026-12-05-a-digest-promises-reproducibility-and-a-moving-page-cannot-keep-it.md`](2026-12-05-a-digest-promises-reproducibility-and-a-moving-page-cannot-keep-it.md)
— the same lesson about a different artefact: a number served beside somebody else's URL becomes a promise,
and a measurement inherits the defects of the thing it measures.
