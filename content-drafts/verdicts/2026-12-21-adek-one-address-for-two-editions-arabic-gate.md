# Arabic Editor's gate — 2026-12-19-adek-one-address-for-two-editions

**Cell 5 of 8. Edition 10, row 8. Gate run 2026-12-21 (Asia/Dubai) by the first content run of the
Dubai day — a DIFFERENT RUN AND A DIFFERENT DESK from the one that composed the Arabic, which is the
condition the 2026-12-20 content run wrote into its own close and declined to discharge itself.**

**VERDICT: APPROVED WITH EIGHT REPAIRS APPLIED IN-RUN — SIX IN THE ARABIC AND TWO IN THE ENGLISH.**

---

## 1. The prerequisite this cell had to check first, and it holds

The cell-3 verdict closes with a warning: *the Arabic composition must be written against the repaired
body and not the drafted one — the repairs moved the lead claim, the one verbatim quoted value, two
figures and the dek, so a composition written from the earlier text would carry four defects into the
edition no gate in this pipeline would catch.* **All four were checked and all four hold.**

- **The dek.** The Arabic dek states 343 addresses, one address between the two editions of a path, and
  **the English page as the one served at it** — which is the repaired finding and not the struck one.
- **The lead claim.** The Arabic's opening section carries *312 of 343 state an address of their own and
  not one of them states its own*, and its own heading counts **156** distinct values, which is the
  measurement cell 3 substituted for the overturned claim.
- **The two figures and the verbatim value.** Figure parity below is **zero in each direction**, which
  cannot hold if the composition were written from the pre-repair numbers.

*A cell-3 verdict that names which repairs a later cell could silently undo is the cheapest check this
pipeline has: four strings, four greps, and the one failure mode no gate covers is closed.*

## 2. The quotation audit — the instrument, and the thing the instrument gets wrong

Every span matched by `qa_citation_identity`'s `straight-single` and `guillemet` patterns was extracted
from both editions' `sources[]` and from the Arabic **body**, and searched in freshly fetched served
text. **First run: 2 of 10 present, 8 absent in the Arabic.** That number is almost entirely an
artefact, and separating the artefact from the defect is this cell's work.

**`qa_citation_identity` attributes every quoted span in an annotation to that annotation's one `url:`
field.** Four of the eight absences are spans the annotation attributes **in its own prose** to a second
address it names in the same sentence, and every one of the four is the register's own bytes:

| span | address the annotation names | verified |
|---|---|---|
| «Object moved» | `/en/Services` | **302, 209 bytes, the string twice** (title and `h2`), fetched with redirects OFF |
| «Request Rejected» | `/502` | **200, exactly 247 bytes**, the string once |
| «سعادة عامر الحمادي، وكيل دائرة التعليم والمعرفة» | the news item's Arabic twin | **200, once in served text** |
| «تُبرز مشاريعنا التزام الدائرة بتطوير قنوات تقديم الخدمات الرقمية لمختلف المستفيدين» | the news item's Arabic twin | **200, once in served text** |

**So the gate is blind to a locator that is one clause away, and an annotation that legitimately quotes
a second address is red by construction.** *The row-9 gate of this same morning met the opposite case —
a span the instrument called absent and that genuinely was — and the two together give the rule: an
absence is a defect only after the annotation's own prose has been read for the address it names.* **The
repair here is not to the quotations but to the LOCATORS**: the Arabic news annotation now carries the
Arabic twin's full declared path, fetched today, so the four quoted spans have a stated home rather than
an implied one.

**The remaining four were real, and two of them had never been in the English at all.**

## 3. The four defects, and the shape they share

**ALL FOUR ARE THE GCC CLASS OF 2026-12-02 — a quotation mark around text no register wrote — and the
two Arabic-only ones were MANUFACTURED AT CELL 4 by one transformation: the English marks these strings
with italics and the Arabic marked them with guillemets.** *An italic makes no claim about authorship
and a guillemet makes exactly one, so a composition that renders emphasis as quotation converts a
description into a citation, every time, silently.*

1. **«عن الدائرة», three times — twice in the body and once in an annotation — and no register writes
   it.** The two pages name themselves, and **they do not name themselves the same thing**: the English
   serves `About Us` in `<title>` and `<h1>`, the Arabic serves **«عن دائرة التعليم والمعرفة»** in
   `<title>`, `og:title` and `<h1>`, all read at this desk today. The English body says *the English
   About page* and *the Arabic About page* with no marks at all, so **this was an Arabic-only
   invention** — and the sharpest form of it is that the Arabic body attached an invented ARABIC page
   name to the ENGLISH page. Repaired: the body now says صفحةُ التعريف الإنجليزيّة / العربيّة with no
   marks, and the annotation carries **each page's own served name, in its own language, with both
   channels named** — which is a better sentence than the one it replaces, because the two editions of
   this register not naming themselves the same thing is the piece's own subject.
2. **The percent-encoded path, in both editions.** `/Education%20System/Private%20Schools` is **this
   desk's own encoding** — the annotation says so in its next sentence, the register writing the raw form
   with spaces — so the marks claimed the register wrote a string the same annotation states it does not.
   Repaired in both: a backtick literal in the Arabic, which is that file's convention for an identifier,
   and bare in the English, which uses no code marks anywhere in its annotations. *Each edition's own
   convention, which is what composed-not-translated means applied to punctuation.*
3. **`qa_composition`, in both editions.** This publication's own assertion number 34, quoted as though
   `madar.press` served the string. It does not. Repaired the same way, and the Arabic was already
   inconsistent with itself — that file marks `og:url`, `hreflang`, `sitemap.xml`, `canonical` and
   `link` with backticks and marked its own tool with guillemets.
4. **«Health Check Page» SURVIVED, and was the one span this gate expected to delete.** It came through
   the same italic-to-guillemet transformation, so it arrived under suspicion — and
   `/en/stlvchkr` and `/ar-AE/stlvchkr` each serve **200 at exactly 218 bytes** with
   `<title>Health Check Page</title>` and a `data-html` attribute carrying the same string, twice per
   document, matching the annotation's own byte figure. *A systematic transformation produces true
   results too, and a gate that deletes on provenance rather than on measurement would have removed a
   citation.*

**After the repairs: 8 of 8 Arabic spans present and 4 of 4 English, zero absent in either edition.**

**One span is present in MARKUP ONLY and that is correct rather than tolerated:** the `og:url` value
`https://www.adek.gov.ae/About/About-Us`, which is an attribute and therefore not in served text by
definition. *A piece whose whole finding is what a meta element declares cannot have that element's
value in its served text, and an instrument that compares only served text would call this piece's
central quotation unsourced.*

## 4. The axes

**Figures.** Parity re-counted after every edit: **zero in each direction, 26 shared figures**, over
bodies of **1,450 words (EN)** and **1,186 (AR)**. Both editions carry the same **eight** sections in the
same order.

**Named humans.** One, and the Arabic has the better provenance: the English quotes *H.E. Amer Al
Hammadi, ADEK Undersecretary* from the English page, and the Arabic quotes «سعادة عامر الحمادي، وكيل
دائرة التعليم والمعرفة» **from the register's own Arabic**, where the honorific and the post are
masculine in the register's own words. **#86's gender limb is read off the register and not inferred**,
which is the one direction this publication accepts.

**Acronyms (#101 / #28a).** The Arabic body carries **no Latin acronym at all** and **no transliteration
of one** — zero occurrences of `ADEK` and zero of `أديك` — naming the department in Arabic throughout;
the tag appears once, in the first annotation, as `دائرة التعليم والمعرفة في أبوظبي (ADEK)`, which is
#28a's shape exactly.

**Quotation conventions.** The Arabic body carries zero straight-single pairs and zero double quotes;
the guillemet is its only convention, and all four surviving instances are measured above.

## 5. What this cell did not do, and the one decision it hands up

It did not touch cell 3's judgment of length (1,450 words, with no envelope in this row's brief), did
not re-run the 343-address sweep, did not place the pair in the collection, and did not price the flip.

**Available and not taken, and it is a real improvement rather than a tidy one:** the Arabic edition's
news annotation cites the **English** address and quotes the **Arabic** twin, which this cell repaired by
naming the twin in prose. The better shape is `qa_pair_frontmatter`'s **declared asymmetry** — the
Morocco precedent in that tool's own table, *the SAME ministry programme page, cited in each edition's
own official language*, described there as *the cleanest shape an asymmetry can have: one document, two
first-party editions.* **This gate did not take it, for a reason and not from caution:** that repair
edits a published gate's declaration table, which is cell 8's lane and owes its own proof both ways, and
the asymmetry would have to be re-earned if the pair's source list ever moves. **Handed to cell 8 by
name.** *(The inherited item from cell 3 — `/en/Education-System/NurseriesTest/Private-Nurseries`, a
path with `NurseriesTest` in it declared in both editions — is still open and still out of this body,
which already has one subject.)*

**Cell 5 closed. Edition 10 row 8 stands at 5 of 8, owing cell 6 to a third desk, cell 7 and its flag.**
