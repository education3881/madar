# Edition 11 — Myanmar's ministry: nine departments the English edition serves and the Burmese edition cannot reach

**2026-12-29, the DAILY run's content function, two days before the slate is owed.** Fourth anchored
candidate. **Every figure below has TWO independent readings** taken minutes apart in this run, with a generic
browser client name, each status code paired with the body behind it. Where a byte count is given, both
readings returned it identically.

**Scope: `docs/10_geo_scope.md` reads *All Asian countries are in scope except Iran*, so Myanmar is fully in
scope**, named by no exception and sitting under no reduced-focus band. It would be this publication's
**first piece on Myanmar** — no served piece carries `country: Myanmar`, checked by `grep` over the corpus
rather than recalled.

---

## 1 · The register, and why it was walked

The 2026-12-27 Asian door census recorded `www.moe.gov.mm` as one of five Asian ministry doors that answer
whole: **http 200, 117,094 bytes, 8,548 characters of served text.** It did not look at which edition that
was. **It is the Burmese one** — the apex, `/my`, and the 12-27 reading all return the same 117,094 bytes,
while `/en` returns **58,696 bytes**, which is where this reading started.

| | `/en` | `/my` (and the apex) |
|---|---|---|
| http | 200 | 200 |
| transferred | **58,696 B** | **117,094 B** |
| served text | **5,541 chars** | **8,545 chars** |
| `href` attributes | 76 (54 distinct) | 119 (92 distinct) |
| first-party paths, language prefix stripped | **43** | **75** |

## 2 · The two editions do not share an address space, which was the first thing worth measuring

Stripping the `/en` and `/my` prefix and percent-decoding, the two home pages' first-party paths overlap at
**16** — EN-only **27**, MY-only **59**. The English edition slugs its documents in English
(`/content/department-teacher-education`, `/content/structure`, `/content/mission`) and the Burmese edition
slugs them in Burmese (`/content/ဆရာအတတ်ပညာဦးစီးဌာန`, `/content/ဖွဲ့စည်းပုံ`), so **even where both editions
describe the same department, the register has no common address for it.** Neither page carries an
`hreflang` attribute anywhere: zero in all four documents read.

*That is the exact inverse of a held Edition 10 row — `2026-12-19-adek-two-editions-one-address` — and the
inverse is the more interesting shape, because one address for two editions is at least a decision somebody
made.*

## 3 · THE FINDING: nine links on the Burmese home page are dead, and the nine English counterparts all serve

The Burmese home page offers the ministry's own structure and its department directory. **Every one of those
nine links answers 404**, twice:

| link on the Burmese home page | reading 1 | reading 2 |
|---|---|---|
| `/my/content/ဖွဲ့စည်းပုံ` — *Structure* | **404**, 35,107 B | **404** |
| `/my/content/အဆင့်မြင့်ပညာဦးစီးဌာန` — Higher Education | **404**, 32,526 B | **404** |
| `/my/content/ဆရာအတတ်ပညာဦးစီးဌာန` — Teacher Education | **404**, 32,289 B | **404** |
| `/my/content/ပညာရေးသုတေသန-စီမံကိန်းနှင့်-လေ့ကျင့်ရေးဦးစီးဌာန` — Education Research, Planning and Training | **404**, 34,765 B | **404** |
| `/my/content/အခြေခံပညာဦးစီးဌာန` — Basic Education | **404**, 32,013 B | **404** |
| `/my/content/မြန်မာနိုင်ငံစာစစ်ဦးစီးဌာန` — Myanmar Examinations | **404**, 34,738 B | **404** |
| `/my/content/မြန်မာနိုင်ငံတိုင်းရင်းသားဘာသာစကား-ဦးစီးဌာန` — Myanmar Nationalities' Languages | **404**, 34,381 B | **404** |
| `/my/content/ကျောင်းပြင်ပနှင့်တစ်သက်တာပညာရေးဦးစီးဌာန` — Alternative and Lifelong Education | **404**, 34,607 B | **404** |
| `/my/content/လေ့လာဆန်းစစ်အကဲဖြတ်ရေးဦးစီးဌာန` — Monitoring and Evaluation | **404**, 33,724 B | **404** |

**Each was fetched using the page's own percent-encoded `href`, copied out of the served HTML, not rebuilt
from the title.** A 404 here carries 32 to 35 KB of HTML — more than the home page's own served text — so a
status-code sweep and a byte-count sweep disagree about this register, which is the `moeys.gov.kh` lesson in
reverse: *a body is not an answer either.*

**The English edition serves all nine counterparts, twice, byte-identically:**

| | reading 1 | reading 2 |
|---|---|---|
| `/en/content/structure` | **200**, 23,235 B | **200**, 23,235 B |
| `/en/content/department-higher-education` | **200**, 20,581 B | identical |
| `/en/content/department-teacher-education` | **200**, 20,383 B | identical |
| `/en/content/department-education-research-planning-and-training` | **200**, 21,168 B | identical |
| `/en/content/department-basic-education` | **200**, 20,494 B | identical |
| `/en/content/department-myanmar-examinations-structure` | **200**, 22,280 B | identical |
| `/en/content/department-myanmar-nationalities-languages` | **200**, 21,131 B | identical |
| `/en/content/department-alternative-education` | **200**, 21,341 B | identical |
| `/en/content/department-monitoring-and-evaluation` | **200**, 20,797 B | identical |

## 4 · The control, which is what makes it a finding and not a client complaint

Four other `/my/content/` pages linked from the same home page **answer 200, twice, byte-identically**:

| | both readings |
|---|---|
| `/my/content/naypyitaw-state-academy-nsa` | **200**, 31,454 B |
| `/my/content/မျှော်မှန်းချက်-vision` | **200**, 31,453 B |
| `/my/content/လုပ်ငန်းတာဝန်-missions` | **200**, 33,907 B |
| `/my/content/မူဝါဒများ-policies` | **200**, 34,495 B |

**So it is not the client, not the percent-encoding, not the `/my/` prefix and not the `/content/` pattern.**
It is those nine documents.

## 5 · The obvious hypothesis was tested in the same run and it is FALSE

The pattern that leaps out is that the three serving Burmese pages each carry an **English** word in the slug
— `vision`, `missions`, `policies` — and the nine dead ones are Burmese throughout. *A Burmese-script slug
fails and a slug with a Latin token in it survives* is a clean theory and the register refuses it:
**`/my/content/စံတန်ဖိုးများ-core-values` carries the Latin `core-values` and answers 404**, while
`/my/content/မျှော်မှန်းချက်-vision` carries Burmese script before its Latin token and answers 200.

**The failure is per-document, not per-script, and this desk does not know why.** That sentence is the whole
of the finding's boundary: **what is reported is which addresses the register's own page offers and which of
them answer, nothing about cause.**

## 6 · What this candidate is NOT, written here so the drafting brief inherits the boundary

- **Not a claim about Myanmar's education system, its politics or its government.** The scope rule's own
  words apply: report what the state and its registers say, with named voices, no editorial posture on the
  political system. **This piece's subject is a register's internal consistency and nothing else.**
- **Not a claim that the Burmese documents do not exist.** Nine addresses the home page offers do not answer;
  whether the documents are reachable at some other address was not established and must not be implied.
- **Not a claim about why.** No intent, no inference from a slug, no theory offered — §5 exists precisely to
  record that the one available theory was tested and failed.
- **Not an enumeration of the whole register.** The population is the first-party paths on the two home
  pages, read twice on **one date**, and the sentence carries that bound (#162 — a claim of absence inherits
  its enumeration).
- **One re-read on a different date is owed before publication**, as for every candidate on this slate: two
  readings minutes apart prove reproducibility, not persistence.

## 7 · Slate position

**Candidate 4, anchored, with its control run and its one hypothesis refuted.** Together with the Saudi index
(12-28), the Qatar language pair (12-28), today's seven-register `<lastmod>` reading and the Tajik and Kyrgyz
language switches anchored after it (`content-drafts/recon/2026-12-29-ed11-tajikistan-kyrgyzstan-a-language-edition-with-no-address.md`),
and Bahrain's ministry against its own quality
authority (`content-drafts/recon/2026-12-29-ed11-bahrain-two-registers-one-government-opposite-answers.md`),
**six of nine are anchored and three are owed by Thursday 31 December**, a day on which no weekly review runs.

**Four of the six turn on how a ministry addresses its second language edition, in four distinct shapes, and
this candidate is one of them**, which is a coherent spine for an edition under issue
#19's default B — *the Editor names the theme from the strongest available register work.* **And this
candidate is the one with a named human cost at the other end**: eight of the nine dead addresses are the
ministry's own departments, so a reader of the Burmese edition cannot reach, from the ministry's own front
page, the page describing the department that runs their child's school, while a reader of the English
edition can.

**On the growth tie-break**, Myanmar sits at **zero** pieces, so a first piece puts it on the map and a second
would be needed for a browse page — it is not among the 45 countries one piece from a facet
(`agents/growth/2026-12-29-browse-coverage-re-measured-and-the-cheapest-facet.md`), and that is recorded so
nobody reads the tie-break as an argument here.


---

## AMENDED 2027-01-02 BY THE FIRST CONTENT RUN OF THAT DUBAI DAY — THE SCOPE PARAGRAPH'S EDITORIAL CLAIM IS FALSE, AND THE HOST NO LONGER ANSWERS. THE SUPERSEDED READING ABOVE IS LEFT STANDING AS THE RECORD OF WHAT THIS DESK BELIEVED ON 2026-12-29.

**One — "it would be this publication's FIRST PIECE ON MYANMAR" is false, and the derivation that produced
it was run correctly.** `grep -l '^country: Myanmar'` over the approved corpus returns **zero files**, which
is true and is what §1 says. `grep -li 'myanmar'` over the same directory returns **nine**, and one is
**`2026-07-07-rohingya-myanmar-curriculum`** — `approved: true`, served, Edition 03, **Myanmar in its slug**,
**Myanmar in its dek**, the word occurring **13 times** in the file, filed `country: Bangladesh`. The true
claim is *the first piece on Myanmar's ministry, the first to read a Myanmar government register, and the
first piece with Myanmar as a subject in 179 days.*

*This is the 2026-12-01 Iraq error with the prescribed repair applied. That row asserted a geography's
coverage from memory and the lesson filed was that coverage is derivable — `grep -l '^country: Iraq'` over
one directory. Here that exact derivation ran and returned the wrong answer: a geography's coverage is not a
`country:` field. It lives in the body, the dek and the slug, and a piece can be ABOUT Myanmar while being
FILED UNDER Bangladesh.* **A facet is a frontmatter fact; coverage is a corpus fact, and the two needles are
different.** §7's growth tie-break claim is **unaffected and true**, because a browse facet genuinely is the
frontmatter field.

**Two — `www.moe.gov.mm` REFUSES this desk as of 2027-01-02.** DNS resolves (`203.81.89.241`, apex
identical); TCP 443 and TCP 80 both return **Connection refused in under one second**; curl reports
`(7) Could not connect` over both `https` and `http`; seven probes across three minutes, re-confirmed at
01:44:15Z. **The same-minute control is named**: `bqa.gov.bh` resolved, opened 443 and answered over HTTPS in
the same minutes. Per #20 seven refusals are not a death — **but the candidate cannot be drafted until the
host answers, and §6's owed re-read on a different date is therefore NOT discharged.**

**Three — the finding in §§3–5 is untouched by either amendment.** Nine addresses the register's own page
offers, their nine English counterparts, four controls and one refuted hypothesis all stand as read on
2026-12-29. Full disposition:
`content-drafts/recon/2027-01-02-ed11-fifth-row-three-doors-walked-three-refused.md`.
