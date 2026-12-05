# Four documents carry the word "Current", and one of them starts lying on Sunday

**2026-12-05, the daily run. Growth increment: two measurements over the served population, both
audience-facing, neither of them acted on today because the founder directive puts content first and
neither is a falsehood on a page right now.**

Population for both: **195 served HTML documents** in the control build of this run, of which **96 are the
Arabic edition**.

## 1. The current-edition surface is four documents, and it has one switch

| Surface | Documents | What it prints |
|---|---|---|
| EN home `/` | 1 | kicker **`Current edition`**, plus the Arabic kicker beside it, plus the period label |
| AR home `/ar/` | 1 | kicker **«الإصدار الحالي»** and the Arabic period label |
| EN editions `/editions/` | 1 | tag **`Current`** on Edition 06's block, plus the period label |
| AR editions `/ar/editions/` | 1 | tag **«الإصدار الحالي»**, plus both period labels |
| **Everything else** | **191** | nothing — no edition framing of any kind |

**All four are driven by one field**, `status: 'current'` on one row of `web/src/lib/editions.ts`, read
through `hasOpenEdition` and `currentEdition`. There is no second home and no copy of the word anywhere
else in `dist`: the feed carries none, and the 99 documents that print the string `Edition 06` print it as
a *tag*, not as a claim about what is open.

*That is the reassuring half, and it is the direct answer to the Edition 05 defect of 2026-10-13 to
10-31, when `_EDITION_05_STATUS.md` and this flag disagreed for eighteen days and the served bytes carried
the wrong one. The disagreement was possible because two files held the fact. Today one file holds it.*

## 2. And the date is already known: **2026-12-07**

Edition 06's own period label is **`26 November – 6 December 2026`**. It closes at the end of **tomorrow**.
The registry move — Ed06 to `closed`, Ed07 to `current` — is assigned in writing to the **Hong Kong row's
cell 8 on 2026-12-08**, because the rule is that the registry moves with the first piece *of* the edition,
and the piece shipping on 12-07 is tagged `edition: 6`.

**So on Sunday 2026-12-07, for one Dubai day, those four documents print `Current` over an edition whose
published span has closed.**

Three things are worth separating, because only one of them is wrong:

- The **period label stays true of its contents.** The piece shipping 12-07 carries the dateline 12-04,
  inside the span, and a label is the issue's name — Ed04 is `August 2026` over pieces dated July. Names do
  not expire.
- The **tag is what goes stale**, and only the tag.
- The staleness is **a cost of a rule this operation chose on purpose** (*a tag is not a deadline*), not an
  oversight. It buys correct attribution for two Edition 06 pieces and it costs one day on four documents.

**Nothing is owed today.** What is owed on 12-08 is now written down where the flip will read it: Ed06 →
`closed`, Ed07 → `current`, and Ed07's `periodEn`/`periodAr` set to the **span** `7 – 13 December 2026`
rather than a month, per the convention the Ed06 row's own comment states.

## 3. The Arabic edition's alt text: the body is clean and the chrome is not

Every inlined `<title>` and `<desc>` on the 96 Arabic documents, counted:

| | Strings |
|---|---|
| Arabic only | 96 |
| Mixed Arabic and Latin | 96 |
| **Latin only — no Arabic at all** | **108** |
| Total | 300 |

The 108 are **two strings in two places**, not a scatter:

- **96 of them are ONE string, once per Arabic page** — the bilingual wordmark's `<desc>`, which describes
  the two typefaces in English. One component, 96 documents.
- **12 are on `/ar/editions/` alone** — the six inlined covers' `<title>` and `<desc>`, every one in
  English, including *`Madār — Edition 06, 26 November to 6 December 2026 — cover`*.

**And the body is clean, measured rather than assumed: 61 of 61 Arabic article pages carry a hero `alt`,
and 61 of 61 are in Arabic.** So a reader using a screen reader on the Arabic edition hears the
publication's own argument in Arabic and its furniture in English. That is a **floor**, not a failure —
it is the one channel where the Arabic edition is a translation rather than a composition, and it is
exactly the asymmetry #86 and #101 describe from the other side.

**Not raised as a DEFECT**, because nothing here is untrue: an English description of a bilingual wordmark
is accurate. Raised as **queue item 179, OPEN**, with its population and its two homes, so whoever takes
it is not re-measuring it.

## 4. The measurement's own defect, and it is yesterday's ruling

The first sweep of §1 returned **`Current edition`: 1 document** and read the English editions page as
carrying no tag at all. It carries one; it says **`Current`**, not `Current edition`, and the needle missed
it. Caught by a control needle that had to fire (`Madār`, 195 of 195; `Edition 06`, 99) — **ruling #166,
filed 2026-12-03, in the growth function's own instrument two days later.**

*A sweep's zero is a claim about its own needle, and the needle here was a guess about this publication's
own template.*
