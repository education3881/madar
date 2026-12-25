# Is any other register we cite in this state? — the whole cited shelf, swept

**2026-12-25 (Asia/Dubai), second content run.** Run after the Sierra Leone finding, because a class found on
one register is a question about every register. **The answer bounds the problem rather than clearing it, and
the bound is stated before the result.**

## What was swept, and what the detector can and cannot see

**Population:** every `sources[]` URL in every **approved** English piece, excluding PDFs and other binaries,
excluding this publication's own pages and excluding archive URLs — **472 distinct URLs across 259 hosts.**
All 472 were fetched once from this runner with a generic client name.

**Detector:** one keyword family — a known SEO-asset host, and the brand and category strings of the class
found on `mbsse.gov.sl`. **This is deliberately narrow and it is the measurement's main limit.** A register
serving somebody else's document in a different vocabulary is invisible to it. *So this sweep can say that
three URLs are in this class and it cannot say the other 469 are clean.*

## The result: THREE hits on TWO hosts — and they are TWO DIFFERENT CLASSES

| URL | cited by | what it is |
|---|---|---|
| `https://mbsse.gov.sl/fqse/` | `2026-05-25-bo-teacher-chalk` | **REPLACED** — the ministry's document is not at this address |
| `https://mbsse.gov.sl/policies/` | `2026-05-25-bo-teacher-chalk` | **REPLACED** |
| `https://gna.org.gh/2026/03/cea-launches-revised-curriculum-for-out-of-school-children/` | `2026-05-28-ghana-cbe-curriculum` | **INTACT, AND INJECTED** — a different thing entirely |

**THE GHANA HIT IS NOT THE SIERRA LEONE CLASS AND MUST NOT BE REPORTED AS IT.** The Ghana News Agency article
is **still the document this publication cited**: 123,933 bytes, the title
*"CEA launches revised curriculum for out‑of‑school children | Ghana News Agency"*, with `out-of-school`
occurring 24 times in it and `curriculum` 48. **What the page carries in addition is ten anchors with
`style="display: none"` and `rel="dofollow"`**, pointing at ten distinct hosts — betting and streaming
domains, and three unrelated American business sites, which is the shape of a link network rather than of a
page takeover. **A reader sees the article; a crawler sees the article and ten links.**

***So the taxonomy has two members and the difference is which document is served.*** On `mbsse.gov.sl` the
cited document is **gone from the address**. On `gna.org.gh` the cited document is **present and the page has
been added to**. **Our citation of the Ghana article is sound and our two citations of the ministry are not.**
*A sweep that reported "three compromised registers" would have been true in the units of hosts and false in
the units that matter to a citation.*

## What else the sweep measured, reported because it was measured and not because it was sought

**Status spread over the 472:** 200 × **377**, 403 × **51**, no answer at all × **28**, 202 × **9**,
404 × **5**, 530 × **2**.

**FIVE cited URLs answer 404 today, and they are NOT reported here as five defects, because at least one of
them is cited AS a dead address.** They are listed for a cell that can read each one:

- `certificado.ministeriodeeducacion.gob.do/JsonCalls/getConvocatoria` and `.../getPeriodosEscolares` —
  `2026-12-11-dominican-republic-three-sittings-two-years-no-aplica`. **These are JSON endpoints**, and a 404
  on a parameterless GET may be the endpoint behaving normally; this needs the piece's own annotation read
  beside it.
- `www.eec.mn/zakhirlin-mendchilgee` — `2026-11-28-mongolia-pisa-2025-second-cycle`, **whose finding is that
  this very page was deleted and survives only in a Wayback capture.** A 404 here is the piece being right.
- `www.gob.pe/27264` — `2026-12-10-peru-umc-named-and-refused`.
- `www.onderwijsinspectie.nl/.../speech-de-staat-van-het-onderwijs-2026` —
  `2026-07-07-netherlands-doorstroomtoets`.

*Four pieces, five addresses, and the right instrument for them is a reading rather than a count — which is
why this file names them instead of totalling them.*

**AND ONE MORE SIERRA LEONEAN REGISTER IS HOLLOW:** `https://tsc.gov.sl/teacher-payroll/`, cited by
`2026-05-25-bo-teacher-chalk` — **the same piece as the two replaced ministry pages, so three of its register
addresses are now in one of these three states** — answers **200 with 16 bytes.** That is neither of the two classes above — it is the shell
class this operation already owns (`gcc-sg.org` at 589 characters, `moeys.gov.kh` at 266 bytes of
`Request Rejected`) — and it is recorded here because it was found, not because the sweep looked for it.

**The nine 202s are all one host**, `moe.gov.sg` plus one Ukrainian LMS: a challenge page, not a document,
which the 12-25 door probe had already recorded for Singapore.

## What this file does NOT establish

- **That the other 469 are clean.** The detector is one keyword family. A broader test — comparing each
  cited page against what the citing annotation says it contains — exists in this operation already and is
  `qa_citation_identity`'s subject, and it declines any entry carrying no quotation, which is how the Sierra
  Leone pages went unseen for 105 days.
- **Anything about mechanism, on either host.**
- **Any claim about what a search index does with a hidden `dofollow` link.** The link is in the bytes; what
  anyone's crawler makes of it was not read.
