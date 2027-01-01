# Verification verdict — `2026-12-30-qatar-moehe-english-pages-declared-arabic`

**Cell 6 of 8. 2027-01-01 (Asia/Dubai), by the DAILY RUN, the SECOND DESK on this row and a run that took
none of cells 1 to 5** — all five were taken by the 2026-12-30 content run in one sitting, which is why
that run's own ledger entry says the row *stopped at 5 by RULE and not by time*. **So this cell is the
whole of this piece's independence (2026-09-06), and the row's Arabic gate said so in writing.**

## PASS WITH ITEMS — TWO ITEMS, BOTH REPAIRED IN-RUN, ONE IN EACH EDITION

---

## 0. The instruction this cell was given, and it was followed to the letter

The Arabic gate of 2026-12-30 wrote the method into the row rather than leaving it to be guessed:

> *re-resolve the nine addresses WITHOUT following anything; a Verifier that follows them reproduces the
> exact error cell 3 spent four items correcting.*

**Every address in this verdict was fetched with redirects NOT followed** (`curl` with no `-L`, each
response's own status, byte count and `Location` recorded). That is not a formality: four of this piece's
figures were wrong before they were right and three had one cause, an instrument that followed redirects,
which reported six signposts as six pages and the English home page as four different English pages.

**The whole population was re-resolved, not a sample: all 102 declared addresses, two days after the
drafting desk read them.**

---

## 1. THE INDEX REPRODUCES TO THE BYTE, AND THE STRONGEST FACT IN THIS VERDICT IS A HASH

`https://edu.gov.qa/sitemap.xml` answered **http 200, zero redirects, 20,812 bytes, sha256
`7cf94f7a075163fa…`** — **byte-identical to the drafting desk's reading of 2026-12-30**. A spine that
reproduces to the hash two days later at a different desk is the best control this cell can get, and it is
what makes everything below a re-derivation rather than a second opinion.

Parsed as XML with the namespace pinned, **not searched as text**:

| Claim in the piece | Re-derived here | |
|---|---|---|
| root element is `urlset`, not a `sitemapindex` | `urlset`, ns `…/sitemap/0.9`; `sitemapindex` absent from the bytes | ✔ |
| 102 `url`, 102 `loc`, 102 distinct addresses | 102 / 102 / 102 | ✔ |
| 51 begin `https://edu.gov.qa/ar`, 51 begin `…/en` | 51 / 51 | ✔ |
| scheme `https` on 102 of 102, host `edu.gov.qa` on 102 of 102 | 102 / 102 | ✔ |
| `lastmod` is `2024-03-02` on 102 of 102 | 102 of 102, counted as VALUES | ✔ |
| `changefreq` is `always` on 102 of 102 | 102 of 102 | ✔ |
| `priority` is `0.5` on 102 of 102 | 102 of 102 | ✔ |
| exactly one XML comment, *created with sitemap generator https://octopus.do* | exactly one, verbatim | ✔ |

**AND THE KUWAIT ROW'S OWN CONTROL WAS RUN ON THIS DOCUMENT AND CAME BACK NEGATIVE, WHICH IS WORTH
RECORDING BECAUSE IT IS THE INTERESTING ANSWER RATHER THAN THE EXPECTED ONE.** Edition 11's row 1 found an
index whose parsed count (42) and string count (43) disagree, the forty-third `<loc>` sitting inside an XML
comment. Here the string count of `<loc>` is **102** and the parsed count is **102**, so this index hides
nothing from a parser. *A control that has found something once must still be run the next time; this one
was, and it is silent.*

---

## 2. THE CENTRAL CLAIM REPRODUCES ON THE WHOLE POPULATION

All 102 re-resolved without following anything, 2027-01-01:

- **96 answer http 200 directly; 6 answer http 302 with a ZERO-byte body.** Identical to the piece.
- The six are **the same three paths under both language prefixes** —
  `/Content/CulturalAttachs`, `/Content/Scholarship`, `/Content/ScholarInformationInquiries` — and each
  `Location` names **its own edition's** home page, `…/ar/` for the three Arabic and `…/en/` for the three
  English. **So the index is wrong symmetrically**, exactly as the piece says, and the symmetry was checked
  as a SET IDENTITY of the three paths rather than by eye.

Over the 96 that answer, every `lang` attribute in every file **enumerated and not searched for**:

| Claim | Re-derived | |
|---|---|---|
| `html@lang` is `ar` on 96 of 96 | `{'ar': 96}` — one value, no other | ✔ |
| `html@dir` is `rtl` on 48 of 48 Arabic, `ltr` on 48 of 48 English | 48 / 48 and 48 / 48 | ✔ |
| `body` class opens `ar` on 48 Arabic, `en` on 48 English | 48 / 48 and 48 / 48 | ✔ |
| `hreflang` occurs zero times in all 96 | 0 documents | ✔ |
| `rel="canonical"` occurs zero times in all 96 | 0 documents | ✔ |
| 33 of the 48 English documents carry exactly ONE `lang`, and it is the `ar` | 33 of 48 | ✔ |
| the other 15 carry between 2 and 28 | 15 documents, range **2 to 28** | ✔ |
| EN additional values `EN` 58, `EN-US` 6, `AR-SA` 15, `AR-QA` 8, `AR-EG` 1 | 58 / 6 / 15 / 8 / 1 | ✔ |
| AR additional values `AR-SA` 298, `AR-QA` 151, `EN-US` 3, `AR-JO` 1, `AR-EG` 1 | 298 / 151 / 3 / 1 / 1 | ✔ |
| 8 of 48 Arabic documents carry exactly one | 8 of 48 | ✔ |

And the body's arithmetic gloss — *`AR-SA`, `AR-QA` and `AR-EG` twenty-four times between them* — is
15 + 8 + 1 = **24**, checked rather than carried.

---

## 3. THE PROSE, THE TITLES AND THE BYTE LENGTHS

By the extraction chain the annotations declare, re-implemented here from the annotation's own words
rather than from the drafting desk's code:

| Claim | Re-derived | |
|---|---|---|
| 48 English documents: 135,494 Latin letters against 10,848 Arabic characters | **135,494 / 10,848** | ✔ |
| every one of the 48 English is Latin-majority | 48 of 48 | ✔ |
| 48 Arabic documents: 119,286 Arabic characters against 2,109 Latin letters | **119,286 / 2,109** | ✔ |
| every one of the 48 Arabic is Arabic-majority | 48 of 48 | ✔ |
| 48 distinct titles in each edition | 48 of 48 and 48 of 48 | ✔ |
| `og:title` present on exactly ONE of the 48 in each edition, the home page | 1 and 1, both the home page | ✔ |
| exactly one English title carries an Arabic character, and it is the home page | 1, `/en` | ✔ |
| zero Arabic titles carry no Arabic character | 0 | ✔ |
| EN home 115,519 bytes, sha256 `45f4d180637e2de0…` | 115,519, `45f4d180637e2de0…` | ✔ |
| AR home 122,962 bytes, sha256 `a26663a04ec7dd45…` | 122,962, `a26663a04ec7dd45…` | ✔ |
| `/en/leaders` 108,840 bytes | 108,840 | ✔ |
| `/en/Content/MinistryMandate` 107,687 bytes, title *Ministry's Mandate*, one `lang` reading `ar` | all three | ✔ |
| EN home `og:title` *Ministry of Education and High Education Qatar* | verbatim | ✔ |
| EN home `og:description` and `meta description` *Official website of the Ministry of Education and High Education* | both, verbatim | ✔ |
| both `/…/Pages/default.aspx` 404 at 527 bytes, ONE sha256 | both `ad3584a8d830e904…` | ✔ |
| that body is the 27-character *Status Code: 404; Not Found* then 500 bytes of spaces | 27 + 500, and the remainder is `{0x20}` exactly | ✔ |
| robots 24 bytes, `User-agent: *` and an empty `Disallow:`, no `Sitemap:` | 24 bytes, sha256 `2c0f76ae2d26f13d…`, zero occurrences of `sitemap` | ✔ |
| both editions name an Undersecretary and five Assistant Undersecretaries | **7 `job-title` spans per edition** = minister + 1 + 5 | ✔ |
| the minister's name 3× in the raw bytes and 2× in the served text | 3 and 2 | ✔ |
| the two editions render the name differently, the English carrying *bin Mohammed* | the Arabic reads «لولوة بنت راشد الخاطر», no «محمد» | ✔ |

**Not one figure in this piece failed to reproduce.** That is unusual enough to say plainly, and it is the
dividend of cell 3 having spent four items on the redirect error: the figures that survived that
correction were the ones measured the right way.

---

## ITEM 1 — A QUOTATION AROUND A STRING THE REGISTER DOES NOT WRITE AS ONE (English body and English annotation)

**The body said:**

> in its served text it states, verbatim: **Her Excellency Lolwah bint Rashid bin Mohammed Al Khater
> Minister of Education and Higher Education (2024)** — *the register runs the name into the post with no
> punctuation between them*

**The register does not run them together.** It writes the name, closes a `</span>`, opens
`<span class="job-title" style="max-width:100%">`, writes the post, and closes it — both inside one `<h2>`,
which the page shows as **a name with a post beneath it**. The absence of punctuation is a property of
**this desk's own flattening**, which replaces every tag with a space; it is not a property of the
register. *A piece whose entire subject is what a register's markup declares had, in its own body,
attributed to that register an artefact of the instrument reading it.*

The lead-in *in its served text* is honest and the annotation declares the chain — so the **quotation** is
defensible and the **gloss** is not, and the gloss is the sentence a reader carries away. Repaired in the
English body to name the two sibling elements and the `job-title` class, and in the English annotation to
quote the two strings **separately** with the cause written beside them. *This is the 2026-12-02 class — a
quotation mark around text no register wrote — met for the second time in a month, and for the first time
where the text exists in the register but not as one string.*

## ITEM 2 — THE SAME CLASS IN THE ARABIC ANNOTATION, AND THE ARABIC BODY WAS CLEAN

The Arabic annotation carried «سعادة السيدة لولوة بنت راشد الخاطر وزير التربية والتعليم والتعليم العالي» as
one quoted span, which is the same two sibling elements flattened. Repaired the same way, **composed and not
translated**. **The Arabic BODY carried no instance** — it quotes only the appointment sentence, which the
register does write as one string. *This is the second row in three days on which one edition was the better
one on a class; on the Oman row it was the Arabic, and here it is the Arabic again.*

---

## THE SWEEP THAT FOUND ITEM 1, AND THE FOUR TIMES ITS OWN INSTRUMENT LIED FIRST

Every emphasised or quoted span of ten or more characters in **both whole files**, frontmatter included,
was tested against the 96 answering documents in three forms: the raw bytes, the raw bytes with tags
deleted rather than spaced, and the flattened served text. A span present in the second but not the first
**crosses a tag boundary**. After the repairs: **51 spans in the English file and 53 in the Arabic, 104 in
total, and every one of them is in the register's own bytes. Zero crossings.**

**Four false findings came first, and all four are worth writing down because each reads exactly like a
real one:**

1. **An apostrophe pairing** reported `'s status and the final hop'` as a quoted span absent from every
   register. It is two apostrophes 40 characters apart in this desk's own prose. *The Oman row's cell 6 hit
   this identical artefact yesterday.*
2. **The frontmatter split** used `'\n---\n'` as a substring, and the English file carries a `---` rule
   before its method note, so the "body" was the last 900 characters and the sweep tested **0 spans while
   printing a confident total**. Repaired by splitting on a **line that is exactly `---`** — which is
   verbatim the defect `CLAUDE.md` records from 2026-12-28, one splitter later.
3. **The span patterns excluded newlines** (`[^*\n]`), and the body wraps at about 100 characters, so the
   one genuinely crossing span in the file — already found by hand — was invisible to the instrument built
   to find it. *A wrap is not a boundary, and a pattern that treats it as one is blind to exactly the long
   spans most worth testing.*
4. **The raw corpus was not HTML-unescaped**, so «وزير التربية والتعليم والتعليم العالي» was reported as
   crossing a boundary when it sits whole inside its own `job-title` span, the entities being elsewhere in
   the same region. **This one was a false ALARM about a true sentence**, where 1 to 3 were false silences.

*Four artefacts in one instrument, three of which hid findings and one of which manufactured one. The only
reason item 1 is in this verdict is that it was found BY HAND first and the instrument was then built to
confirm it — had the order been reversed, three of these four would have returned a clean sweep and the
cell would have passed with nothing.* **An instrument written inside the cell that uses it is evidence about
the cell, and it must be made to reproduce a finding the cell already holds before its silence means
anything.**

---

## THE TEN BINDING RULINGS, CHECKED IN THE PROSE

All ten of the brief's rulings were read against the repaired bodies: **nine carried, one repaired** (the
quotation discipline, items 1 and 2). In particular the piece still draws **no** inference from the server
software, from the dead legacy path, or from the date the index repeats 102 times; it makes **no** claim
about any search index, about whether the ministry knows, or about what the defect costs any reader; and
its closing section says so in its own words rather than leaving it to be inferred.

**The method note at the foot of the English body is left exactly as it stands and is not edited**, per the
2026-12-09 precedent: it is the record of where the four wrong figures entered, and a corrected record hides
that.

---

## VERDICT

**PASS WITH ITEMS. Both items repaired in-run, one in each edition. The row stands at 6 of 8.**

Cell 7 is open to any desk. Cells 7 and 8 remain **unpriced** — no flip bill has been measured for this row
— and the 2026-12-30 ruling binds it: a provenance bill is final only after the last cell that can move its
operand, which here is cell 8. **This cell added no source entry and changed no figure**, so nothing it did
can have moved a bill that does not yet exist.

**The flag may not move on the strength of this verdict.** This row is an untagged single and is not fenced
to a date, but Edition 11's opening pair must flip together on 2027-01-04 and this row's cell 1 deliberately
omits the two slugs that are the Saudi row's only reciprocal targets; cell 8 re-counts room from disk **after**
its writes, not before.

## THE FORWARD QUESTION THIS CELL RAISED, AND ANSWERED ITSELF — **NO**

The question was raised and then tested rather than handed on, because it was answerable in three requests
and it bears on whether this piece's byte lengths are citable at all.

**It was this.** The 96 documents were read once each. The two home pages were read three times by the
drafting desk and found byte-identical; the other 94 have one reading apiece. **Ruling #184 says a figure
that fails to reproduce is struck, and that re-reading the same page is not a test of it** — the page
changing and the chain drifting produce the identical observation. This host serves from **IIS/10.0**, and
a `__RequestVerificationToken` is exactly the field that made Kuwait's four 404 bodies equal in length and
unequal in bytes. **If any of the 94 carries one, its byte length is not a stable figure.**

**Measured: ZERO of the 96 answering documents contain the string `__RequestVerificationToken`.** Not one.

And three interior pages were re-read at this desk minutes after the population sweep — `/en/leaders`,
`/en/Content/MinistryMandate` and `/en/Home/Notification` — and all three returned **the identical byte
count AND the identical sha256**: 108,840 / `cd013f71fb18c787…`, 107,687 / `dc021ac4388b3818…`, 93,003 /
`2f00eda632ed72d2…`. Together with the index reproducing to the hash **two days** after the drafting desk
read it, this register is **static from outside** across every timescale this cell could test.

*So #184 does not bite on this row, and the reason is recorded rather than assumed: the ruling was
evaluated against the host and the host answered. A ruling that is checked and does not apply is a
different artefact from one nobody thought of.*

## FORWARD QUESTION FOR CELL 7

Every figure in this piece is a property of **documents**. Not one is a property of the **index's
relationship to the register**, and the piece says so in its own words — *a page this index does not declare
is not in any count here, and no claim is made about how many pages the ministry has.* That fence is correct
and it is also the whole of this piece's blind spot: **nothing in this row knows whether the 102 declared
addresses are 102 of 110 or 102 of 1,100.** The Oman and Kuwait rows of this same edition both reached that
question and answered it from a second channel — a generator string, a sitemap index, a paginated listing —
and this register offers none: its `robots.txt` names no site map, it is a `urlset` and not a
`sitemapindex`, and its one comment names `octopus.do`, a third-party generator whose presence says the
index was **made** rather than **derived**. *An index produced by a visual site-map tool is a claim about
what somebody selected, not about what the register holds, and this cell cannot tell the two apart from
outside.* Cell 7 owes no answer to that — it is a drawing cell — but the row must not let cell 8 quietly
widen any count from the index's population to the ministry's.
