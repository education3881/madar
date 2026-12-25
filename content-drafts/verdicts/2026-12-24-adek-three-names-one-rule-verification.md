# Verifier's verdict — `2026-12-24-adek-three-names-one-rule`

**Cell 6. Run 2026-12-25 (Asia/Dubai) by the FIRST CONTENT RUN of the Dubai day, after it shipped
Edition 09's sixth. Edition 10, row 10.**

**PASS WITH REPAIRS — four items, all four applied in this run.** Two of the four are in the ENGLISH
edition and the Arabic gate's own target found them; two are defects this cell introduced in its own
repair text and then caught with its own instrument.

## Independence, stated before anything else

**This is the independence the row is owed and it is real.** Cells 1 to 5 were all closed by the second
content run of 2026-12-24 at one desk, which both of that run's verdicts said in writing was their weakest
property. This cell is a different run on a different Dubai day, and it re-fetched every document rather
than reading the drafts' readings. *The 2026-09-06 rule is honoured in the sense that matters: nothing
below is a re-reading of prose this desk wrote.*

**All five documents re-fetched at this desk, 200 with zero redirects, about twenty-eight hours after the
draft's readings:**

| document | http | bytes (binary) | sha256 (first 20) |
|---|---|---|---|
| EN page | **200**, 0 redirects | **128,900** — the annotation's figure exactly | `490beefb2f8d6e806f7e` — the annotation's `490beefb2f8d6e80` |
| AR page | **200**, 0 redirects | **132,594** — the annotation's figure exactly | `ab4110742eda64823121` |
| EN 2022 item | **200**, 0 redirects | **134,315** — the annotation's figure exactly | `70db7ced5d5f4925d23b` |
| AR 2022 item | **200**, 0 redirects | **139,166** | `0f0d31e8520d567f9d5e` |
| the index | **200**, 0 redirects | **193,378** — a THIRD reading, byte for byte | `19692bde60095022bda3` |

**And this desk reproduced the draft's own method warning by walking into it.** Reading the EN page in
Python's text mode returns **127,816** bytes against curl's **128,900** — short by **1,084**, which is the
document's CRLF count. The hand-off line *byte figures are binary; a count taken after newline translation
is a count of a document nobody served* is therefore confirmed by an independent desk making the exact
error it warns about. *A method warning that catches the next reader is worth more than one that is
merely true.*

---

## The Editor's four targets

### Target 1 — the 8 / 8 parity, at a different window. **PASS, and the free variable does not move it.**

The Editor's objection was exact: both counts came from one window of thirty characters, and *a count
whose value depends on an arbitrary parameter is a count with a free variable in it.* **Re-run at SEVEN
windows — 10, 15, 20, 30, 45, 60 and 100 characters — the answer is INVARIANT:**

| window | EN *student*-preceded | AR «طلبة»-preceded |
|---|---|---|
| 10 · 15 · 20 · 30 · 45 · 60 · 100 | **8 of 11 at every one** | **8 of 10 at every one** |

**And the enumeration says why the parameter cannot matter**: in all sixteen qualifying occurrences the
word sits *immediately adjacent* to the phrase, so no window in that range can separate them. The count
was re-derived with an instrument sharing no code with either of the first two, and all sixteen
occurrences are listed with their preceding forty characters in this run's log, so the classification is
auditable rather than asserted.

**The three English and two Arabic non-qualifying occurrences reproduce exactly as the body describes
them** — EN: the breadcrumb's second item, the *Issue People of Determination Card* link, and the footer
self-link; AR: the card and the footer self-link. **And the body's structural claim reproduces too**:
«أصحاب الهمم» is character-identical in all ten Arabic occurrences and nothing is ever replaced, while
the English head noun does change. *The parity is not the finding and the piece does not offer it as one;
what this cell adds is that it is not an artefact of a parameter either.*

### Target 2 — the word *breadcrumb*. **PASS, and the bound is now four documents instead of one.**

The piece calls a thing a breadcrumb on the authority of the register's own CSS class. **Measured across
all four documents: the string occurs 4, 4, 6 and 6 times in raw markup and ZERO times in served text
under BOTH extraction chains, on all four.** It lives only in `class` and `href` attributes. The piece's
sentence — *that is sound, and it is still a name this desk did not read in prose* — is exact, and is now
bounded over the whole document set rather than over the one page.

### Target 3 — the footer self-link's item identifier in four documents. **PASS as written.**

The identifier is `data-variantitemid="{5C55A7A0-7A30-47B5-BC78-53E52C0318E5}"` with
`data-variantfieldname="Link"`, and it stands **exactly once in each of the four documents, identical in
all four**, each rendering in its own document's language. The Editor's worry was that *four documents is
not a register*; **the body says four and claims nothing wider**, so the claim and its bound agree. A
wider claim is cheap — the index declares 347 addresses — but it is not made, and this cell declines to
make it, because widening a verified claim is new reporting and not verification.

*One thing the enumeration adds, not as a correction:* on the subject page the address appears in **four**
anchors, not one — twice in the language switcher, once in the breadcrumb and once in the footer — while
on the 2022 items it appears **once**, the footer only. The piece's own sentences distinguish those
channels correctly throughout.

### Target 4 — Federal Law No. 29 of 2006. **CANNOT BE OPENED, on three routes, and the refusals are PROVED to be properties of the endpoints.**

| route | answer |
|---|---|
| `uaelegislation.gov.ae/en/legislations/1049` | **403**, 5,670 bytes, 764 characters — a Cloudflare *Sorry, you have been blocked* page |
| `u.ae/.../people-of-determination` | **http 000** — no connection at all |
| `moj.gov.ae/en/laws-and-legislation.aspx` | **200 with 247 bytes and 139 characters**: *Request Rejected. The requested URL was rejected.* |

**The control was run, because a refusal read once is a fact about a request:** `uaelegislation.gov.ae`
returns the identical **403 at 5,670 bytes on its APEX and on two further paths**, so the block is a
property of this runner and not of the question (#163, and the Kurdistan search-box lesson applied in the
direction that costs nothing). **And the third route is the Brunei and Cambodia shape at a fourth
address** — a 200 whose body is a refusal. *A 200 is not an answer, a body is.*

**So the piece's discipline is required, and it is kept: every mention of the law in either edition is
inside ADEK's own quoted sentence or is the citation string, and NO sentence in either edition describes
what the law says.** Enumerated over both files. The body states this of itself — *this publication did
not read Federal Law No. 29 of 2006; the quotation of it is the department's, presented as the
department's* — and the statement is true.

---

## The Arabic gate's three targets

### Target 5 — the transform chain. **FAIL WITH ITEMS, and this is the cell's find.** Repaired.

The gate asked whether any quoted span is literal only under the stronger chain. **It is: the definition
quotation, and it is one span per edition rather than an Arabic-only property.**

**The register writes, in both editions at the same position in the same template:**

```html
<p><strong>Students of Determination</strong>: Individuals with a &ldquo;temporary or permanent…
<p><strong>الطلبة أصحاب الهمم</strong>: كل شخص مصاب "بقصور أو اختلال كلّي…
```

There is **no whitespace on either side of the closing tag**. So under a chain that replaces a tag with a
space the span reads `Determination : Individuals` and `الهمم : كل` and is **not literal**; under a chain
that replaces it with nothing, it is.

| | measured over all 36 quoted spans of both editions against all four documents |
|---|---|
| literal under the **no-separator** chain | **36 of 36** |
| literal under the **space-separator** chain | **34 of 36** |
| surviving only by the stronger chain | **2 — the same definition, once per edition** |
| matching neither chain | **0** |

**Which chain is right is not a matter of taste and the answer favours the piece:** `strong` is an
**inline** element, so a layout engine inserts nothing at that boundary and a reader sees the colon
against the word. **The no-separator chain is the one that describes the served page; the space-separator
chain injects whitespace nobody sees.** The quotations are literal as published.

**What was wrong is that neither annotation said so.** Both declared a ruler — *script and style elements
dropped, extracted once* — and **neither declared what replaces a removed tag**, which is the entire
operand on which these two quotations turn. *An annotation that declares a ruler incompletely has declared
a different ruler.*

**And the same undeclared operand had a second symptom, which is how this cell found it.** The two
declared served-text character counts **do not reproduce at this desk**: 5,032 EN and 4,530 AR against
**5,017** under the no-separator chain and **5,036** under the space-separator one, and 4,518 against
4,534. **Seventy-two plausible extraction chains were searched and NONE returns the declared pair**; the
closest over-reads by **exactly four characters on both documents**, a constant offset that says the
drafter's ruler is a near-neighbour of the space-separator chain differing by one small systematic rule
the annotation does not name.

**REPAIR, applied in both editions.** The extraction chain is now declared in full in all four
annotations — which elements are removed with their contents, that comments go, **that a remaining tag is
replaced by NOTHING rather than by a space**, that entities are then unescaped and whitespace collapsed —
together with the boundary the definition crosses, the reason the no-separator chain is the reader's one,
and this cell's 36-of-36 / 34-of-36 measurement. **And the four character figures are restated to the
readings that chain actually produces, 5,017 and 4,518, so the declared ruler and the declared figure
agree and both are reproducible.** *No claim in either body rested on the character counts; what rested on
the chain was every quotation in the piece.*

### Target 6 — the Arabic register's ASCII quotation mark. **PASS, and widened from one sentence to the whole document set, with zero exceptions.**

The gate verified it in one sentence of one document and said so. **Widened here over all four:**

| document | ASCII `"` | `“` / `”` | `’` |
|---|---|---|---|
| EN page | **0** | 2 / 2 | 3 |
| EN 2022 item | **0** | 8 / 7 | 13 |
| AR page | **4** | 0 / 0 | 0 |
| AR 2022 item | **13** | 0 / 0 | 0 |

**The split is total and has no exception in either direction**: every English document, zero ASCII
quotation marks and typographic ones present; every Arabic document, ASCII only and not one typographic
mark of any kind. So the piece's sentence — *the Arabic edition of this register writes a plain ASCII
quotation mark where its English edition writes a typographic one* — is now supported as a property of
the register across four documents rather than inferred from one, which is what the cell-5 gate asked for
and could not pay for itself.

*(One curiosity, load-bearing on nothing and recorded rather than reported: the EN 2022 item serves eight
opening and seven closing typographic quotation marks. No claim in this piece touches that document's
quotation marks.)*

### Target 7 — «التعليم الدامج». **PASS. The Arabic body never glosses it.**

The phrase stands **4 times in the Arabic page's served text and 14 times in the Arabic 2022 item, and
ZERO times in either English document.** In the Arabic draft it occurs only inside quoted markup, inside
the quoted breadcrumb and heading string «التعليم الدامج لجميع الأطفال», and inside the quoted 2022
headline. **It is never rendered, glossed or paired with an English equivalent**, so the piece does not
choose between two terms it has promised not to choose between.

---

## Two defects this cell put into its own repair text and caught with its own instrument

**Both are the class the cell-5 gate named one day earlier: a quotation mark around a string no register
wrote.** Re-running the span test over the *repaired* drafts raised the population from 36 to 38 and
flagged both.

1. **A markup illustration in Arabic guillemets.** This cell's new Arabic annotation wrapped
   `<strong>الطلبة أصحاب الهمم</strong>: كل شخص مصاب` in «», where the English counterpart had used
   plain marks. The register writes those bytes, but a guillemet in this publication marks **served
   prose** and markup is not served prose. Moved to backticks, the corpus convention for code-like
   tokens.
2. **The wrong chain's reading, in quotation marks.** Both repair texts printed the space-separator
   chain's output — `Determination : Individuals` and `الهمم : كل` — inside quotation marks. **That
   string is an artefact of an instrument and no register wrote it.** Moved to code marks in both
   editions, with a clause in each saying why.

*A cell that writes prose about quotation discipline can breach it in the same paragraph, and the only
reason these were caught is that the instrument was re-run over the repaired files rather than over the
ones it was built for.* **Both frontmatters were then parsed with a real YAML parser and both load, six
sources each** — the cell-5 gate's own last item, applied to this cell's edits.

---

## What cell 7 and cell 8 inherit

- **The chain is now declared, so `qa_citation_identity` at cell 8 has a stated ruler to be checked
  against.** This cell's reading is that all 36 spans are literal under it; the gate reads quotations
  its own way and may disagree, and if it does, the operand to look at first is the `</strong>` boundary
  above.
- **Nothing in either body was changed.** All four repairs are in `sources[]` annotations. The bodies
  this cell verified are the bodies cell 3 and cell 5 approved.
- **The row still owes cells 7 and 8**, and the pair is not yet placed in `web/src/content/**`.

## Verdict

**PASS WITH REPAIRS.** Seven named targets, all seven answered by measurement; one real defect found in
the piece's declared method and repaired in both editions; two defects found in this cell's own repair
text and repaired; every claim re-derived at a second desk from documents re-fetched here.
