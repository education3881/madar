# The 343-address raw-markup pass — row 7's blocking condition, discharged

**Edition 10, row 7 (`2026-12-18-adek-twenty-headlines-cut-in-one-edition`). Run at this desk on
2026-12-19 by the first content run of the Dubai day, as cell 2's first act, because the 2026-12-18
amendment promoted ruling 5 to a BLOCKING CONDITION: no sentence carrying the 89, the 20, the 16, the 18
or the 78 may be written until those five are re-derived by an extractor that cannot truncate, over RAW
MARKUP rather than over the 12-18 `head` capture.**

**It is discharged. All five figures moved, and the finding is stronger than the brief's.**

## The population, re-derived from the index rather than carried

`https://www.adek.gov.ae/sitemap.xml`, fetched today, http 200, 193,378 bytes. **It declares 347 `<loc>`
entries, which resolve to 343 DISTINCT addresses** — 174 under `/en`, 173 under `/ar-AE`. **The surplus of
four is two news items each declared twice in both editions:** `Khotwa-Opens-Registration-for-Second-Intake-Bound-for-Overseas-Studies`
and `Abu-Dhabi-Private-Schools-Welcome-Return-of-Students-as-the-new-Academic-Year-Begins`. *Three artefacts
of this edition have cited "the 343 addresses the department's own index declares"; the index declares 347
and means 343, and this is the first cell to read the difference.* **All counts below are over the 343
distinct. 343 fetched, one request each, http 200 on 343 of 343.**

## Ruling 12's control, re-run today on the day the instrument was used

The replacement extractor is cell 1's, unchanged. Its control must truncate on **exactly one** of four
quoting cases, and today it does:

| case | `og:title` read today | verdict |
|---|---|---|
| plain value, nothing quoted | whole | silent |
| `Abu Dhabi's Inclusive Initiative` | `"Abu Dhabi's Inclusive Initiative"` | silent |
| `A &quot;quoted&quot; name` | `A "quoted" name` | silent |
| `A &#39;quoted&#39; name` | `A 'quoted' name` | silent |
| `A "quoted" name left bare` | **`'A '`** | **BITES**, trailing space intact |

*An extractor that over-truncates reads exactly like a register that truncates. The control is what separates
them, and it is re-run rather than cited.*

## The five figures, before and after

| figure | brief, from the 12-18 `head` capture | re-derived from raw markup |
|---|---|---|
| serve a `<title>` | 314 | **314** |
| serve NO `og:title` | 33 | **31** |
| serve both | — | **312** |
| of those, DISAGREE | 89 | **90** |
| of those, TRUNCATIONS | 20 | **21** |
| cut at exactly a double quotation mark | 16 of 20 | **18 of 21** |
| `og:title` ends in a space | 16 of 20 | **16 of 21** |
| Arabic / English | 18 / 2 | **20 / 1** |
| longest cut loses | 78 characters | **103 characters** |
| `twitter:title` equals `og:title` | 310, differs on none | **312, differs on NONE** |

**THE CONTAMINATION RAN IN BOTH DIRECTIONS, AND THE RECON PREDICTED ONLY ONE OF THEM.** The 12-18 recon said
the bad capture *inflates the finding*. It did inflate it — the apostrophe case
(`/en/Media-Centre/News/Students-of-Determination-Explore-Career-Pathways`) is correctly **gone**, which is
why English falls from 2 to 1. **But it also HID real cases: the truncation count goes UP, from 20 to 21, and
the longest cut goes up by 25 characters.** The cause is that the broken extractor truncated the `<title>`
channel as well as the `og:title` one, so wherever both channels contained a quotation mark it shortened both
and destroyed the prefix relation it was supposed to detect. *An instrument that damages both operands of a
comparison does not bias the comparison in one direction; it makes the comparison unavailable, and the
residue looks like a measurement.*

## The spine survives, and it is the sentence ruling 4 prescribes rather than the brief's stronger one

**NOT ONE OF THE TWENTY-ONE HAS A TWIN THAT ALSO TRUNCATES. Zero of 21.** Every one of the 21 has a twin in
the index, and of those twins:

- **15 agree exactly** — the twin's `og:title` equals its own `<title>`.
- **6 disagree without truncating** — the twin's two channels differ, but neither is a prefix of the other.
- **0 truncate.**

**The brief asserted the stronger form — *all 18 Arabic truncations have an English twin whose `og:title`
equals its `<title>` exactly* — and that is FALSE of six of them.** Ruling 4 already named the assertable
sentence as the twin comparison *zero of the twenty have a twin that truncates too*, and that is exactly the
one that survives. *A brief that wrote both forms kept the weaker one as the ruling and the stronger one as
prose; the prose was wrong and the ruling was right.*

## The mechanism, now read in bytes on EIGHTEEN of eighteen rather than four

The 12-18 recon proved the escaping asymmetry on four documents. Re-fetched today, all eighteen quote cases,
raw markup: **`&quot;` is present inside the `<title>` element on 18 of 18**, and the same quotation mark is
left bare inside the `<meta content="…">` of the same document from the same build. The attribute therefore
closes at the first inner `"` and any conforming parser must read the prefix. `twitter:title` is cut exactly
as `og:title` is, on every one.

**AND THE TWO LARGEST CUTS ARE NOT CUTS AT ALL — THEY ARE ERASURES, AND THAT IS THIS PASS'S OWN FINDING:**

```
<title>&quot;التعليم والمعرفة&quot; تفتتح 7 حضانات جديدة …</title>
<meta content=""التعليم والمعرفة" تفتتح 7 حضانات جديدة …"  property="og:title" />
```

**On `/ar-AE/Media-Centre/News/Abu-Dhabi-Education-Landscape-Expands` and
`/ar-AE/Media-Centre/News/Interactive-Experiences-at-the-Abu-Dhabi-International-Book-Fair` the headline
OPENS with the quotation mark, so the attribute's value is the EMPTY STRING and a share card is handed no
headline at all.** They are the −103 and the −91, the two longest losses in the table, and the quoted phrase
in both is **the department's own name**, «التعليم والمعرفة». *Three of the eighteen lose their whole value
or all but a fragment because the quoted thing is the publisher.*

## The three that do not cut at a double quote, read rather than grouped

| address | `og:title` | `<title>` continues | reading |
|---|---|---|---|
| `/ar-AE/About/Customer-Happiness-Charter` | «ميثاق سعادة المتعاملين» | «… بدائرة التعليم والمعرفة» | authored short; a complete phrase, nothing broken |
| `/en/Media-Centre/News/ADEK-Honors-Educators-and-School-Programs-in-Second-Annual-Awards-Ceremony` | the headline entire | «… with Cash Prizes up to AED 7 Million» | authored short; nothing broken |
| `/ar-AE/Media-Centre/News/ADEK-reveals-details-of-the-Education-Partnership-Schools-EPS-programme` | «… مدارس الشراكات التعليمية » *(trailing space)* | «ونطاقها الجغرافي» | **AMBIGUOUS AND MUST BE REPORTED AS SUCH** — it carries the trailing space that is the cut's signature, and the next character is an Arabic letter rather than a quotation mark, so no mechanism in these bytes explains it |

*The cross-tab is the honest form and the brief's single count was not: 18 cut at a quote and 16 end in a
space, and the two sets are not the same set — **15 do both, 3 of the quote cases end in no space at all
(two of them because their value is empty), and 1 ends in a space without a quote after it.*** A signature
counted as a total hides the cases that carry one half of it.

## Ruling 11: `og:url` is register-wide, and the decision is cell 3's and not this cell's

Measured over the same 343 in the same pass, which is why it cost nothing:

- **312 of 343 serve an `og:url`.**
- **It equals the address it was fetched from on ZERO of the 312.**
- **312 of 312 drop the language prefix** — `/ar-AE/About/About-Us` is declared as `/About/About-Us`, so both
  editions of every page declare the same canonical address and neither declares its own.
- **300 of 312 contain a space**, the hyphens of the path rendered as spaces, and a URL with a space in it is
  not a URL.

**Seven of seven on 12-18 is now 312 of 312, so the class is register-wide rather than anecdotal.** Ruling 11
says in terms that a register-wide result is *either this row's second finding or an eighth row, and that is
a decision for cell 3 and not for cell 2.* **This cell therefore measures it and stops.** The draft carries
no sentence about `og:url`.

## What cell 2 may now write

Every figure in the brief is replaced by the right-hand column above. The mechanism may be asserted for the
eighteen, in the escaping-asymmetry terms, on eighteen readings rather than four. The spine is *zero of
twenty-one have a twin that truncates*. The three non-quote cases are reported as three, not as one class.
