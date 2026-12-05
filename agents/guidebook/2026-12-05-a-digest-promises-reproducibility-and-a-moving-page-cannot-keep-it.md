# Ruling #167 — a digest promises reproducibility, and a page that moves cannot keep it

**Filed 2026-12-05 by the daily run, at the point of filing, out of the Arabic Editor's gate on
`2026-12-05-hong-kong-enrolment-one-level-crosses`.**
**Family: which register speaks for the owner** (named 2026-09-06; the family keeps **no** running member
count and its membership enumeration is appended instead, per the 2026-10-04 limb 3).

---

## The one-line statement

**A BYTE DIGEST PUBLISHED BESIDE A CITATION IS NOT A DESCRIPTION OF THE FETCH — IT IS AN OFFER TO THE
READER TO REPRODUCE IT, AND A DOCUMENT THAT MOVES BETWEEN READINGS CANNOT KEEP THAT OFFER. The same word,
`sha256`, is a verification handle for a static file and the record of one fetch for a page with a news
list, and nothing in an annotation distinguishes them.**

## What happened

`2026-12-05-hong-kong-enrolment-one-level-crosses` cites four Education Bureau registers and declares a
byte length and a `sha256` for each. Cell 5 re-fetched all of them at a second desk, hours later.

| Register | declared | re-read at 17:36 Dubai | verdict |
|---|---|---|---|
| `enrol-by-level-sex_EN.xlsx` | 15,311 B · `3f750abc…061f` | **identical** | a handle, and it works |
| `enrol-by-level.xlsx` | 13,772 B · `a196f838…2d9d` | **identical**, and identical to 2026-12-04 | a handle, and it works |
| `https://www.edb.gov.hk/en/` | 344,089 B · `72b102b9…` | **344,710 B · `55804f5a…4132`** | **not a handle** |

**Three readings of that one URL have produced three byte lengths** — 55,075 on 2026-12-04 in the Edition
07 slate, 344,089 on the morning of 12-05 in the brief, 344,710 on the evening of 12-05 — and the cause was
measured rather than guessed: **three consecutive fetches inside one run returned ONE identical digest.**
The page's bytes move between **readings** and not between **fetches**, and the page carries a *What's New*
listing that accounts for it.

**Nothing was careless, and that is the point.** The annotation had already declared the byte FIGURE as
that reading's own, in writing, naming the earlier disagreement — the discipline worked. It did not extend
the disclosure to the **digest**, because in this publication's conventions a byte count reads as a
measurement and a `sha256` reads as a **promise**. Two source entries apart, in one annotation block, one
token was doing both jobs.

## Why no instrument could have caught it

`qa_citation_identity` (#112) asks whether the *quoted spans* still appear in the register's served bytes.
They do — all three readings find `Welcome to the web page of the Education Bureau.`, `Dr Choi Yuk-lin, JP`
and `Secretary for Education`. **The claim that failed is not a claim about the document's content; it is a
claim about the document's STABILITY, and no comparison of our bytes against theirs can see it, because
both sides of that comparison are taken at one moment.** `qa_claim_registers` (#111) asks whether an
archive holds *a* snapshot, which is the opposite property: it is satisfied precisely by pages that change,
because that is what an archive exists for.

*The only instrument that can falsify a digest is a second fetch, and every instrument this operation owns
takes exactly one.*

## The rule

1. **A digest is published for a document whose bytes are expected to be stable** — a file, a workbook, a
   PDF, an archived capture. There it is a handle, and a reader can use it.
2. **For a page that is composed at request time — a front page, a listing, anything with a news block —
   the annotation states that the digest is the record of ONE reading and not a handle**, and says so in
   the same clause that gives it.
3. **The test is not the content type and not a guess. It is a second fetch**, taken at a different time
   and declared: two readings agreeing make a handle, two readings disagreeing make a record. A single
   fetch licenses neither word.
4. **Where two readings disagree, the quoted SPANS are what the piece asserts**, and the annotation says
   which readings found them. This piece's three readings all do.

## What it extends

- **#38** — *a source can drift against itself within a document.* This is drift against itself **across
  time**, with no sentence changing: the quotations held and the bytes did not.
- **#112** — *a citation that dies softly at 200 reports healthy forever.* Its subject is whether the
  document is still ours to cite. This ruling's subject is whether the **token we published about it** was
  ever usable, which #112 cannot ask because it never fetches twice.
- **#164** — *an observation register that gates nothing can still be served.* Same shape one register
  over: a figure recorded for an internal purpose becomes a published promise the moment it renders.

## The general form, which outlives digests

**A measurement published for provenance is read as an invitation to re-measure.** Byte lengths, character
counts, row counts, timestamps, page counts — every one of them is a measurement of a fetch, and the
annotation is where this publication tells a reader which of them they can repeat. *Declaring a figure as
"this reading's own" is the right move and it must cover every figure in the reading, including the one
that looks like a cryptographic guarantee.*

**Membership enumeration appended (10-04 limb 3), the register-hierarchy family in full:** #38, #40, #41
(vintage corollary), #42, #43, #129, **#167**.
