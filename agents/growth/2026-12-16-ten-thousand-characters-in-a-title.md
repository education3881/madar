# Ten thousand characters in a title, and the one loop item that could have noticed

**Growth function, 2026-12-16 (Asia/Dubai), the SECOND daily run of this Dubai day.** The first one wrote
`2026-12-16-the-pair-that-breaks-order-independence.md` this morning and it stands; this note is a different
finding and does not touch it. No traffic figure appears anywhere here: the site carries no third-party
tracker by design, and this operation does not estimate one.

---

## 1. What happened

The planned action was the population reading of the 2026-11-15 bet — `font_payload_population.py`, last run
2026-11-22 at 143 documents against a corpus that is 239 today. **The instrument crashed**, and running the
crash down found that two served pieces had parked **39,605 characters of their own prose inside a `<title>`
element**, where a reader sees nothing at all.

| Document | Swallowed | Of its own annotation |
|---|---|---|
| `articles/2026-12-10-peru-umc-named-and-refused` | 9,321 ch | **4 of its 6 source entries** |
| `ar/articles/2026-12-10-peru-umc-named-and-refused` | 9,472 ch | 4 of 6 |
| `articles/2026-12-06-hunan-idle-campuses-eight-afterlives` | 10,786 ch | **2 of 2 — the whole block** |
| `ar/articles/2026-12-06-hunan-idle-campuses-eight-afterlives` | 10,026 ch | 2 of 2 |

The mechanics, the 27-tag class behind it and the repair are in today's QA log and in standing-queue items
200, 201 and 202. **This note is about the one thing that is the growth function's own: what it cost a
reader and a crawler, and why the loop could not see it.**

## 2. Why it belongs to this function and not only to QA

The CHARTER's loop has five items. Item 4 is *improve discoverability — clean semantic markup, bilingual
reach, primary-source citations that search engines and serious readers both reward.* **Every clause of that
sentence was false on these four pages at once:**

- the markup was not clean — it was not even the markup the author wrote;
- the bilingual reach was halved twice, because the defect is in **both** editions of **both** pieces, and
  the Arabic edition is where this publication spends its composition effort;
- and **the primary-source citations are precisely what left the page.** The swallowed region begins inside
  the annotation block. The Hunan pieces lost their entire annotation — both entries, both editions — and
  the Peru pieces lost four entries of six.

*The one asset this publication has decided to compete on is the named primary source read in served text.
Two pieces published that asset into an element whose contents a crawler reads as a title string and a
browser paints nowhere.*

## 3. What cannot be measured here, said plainly

**Whether any crawler or reader ever saw it is unmeasurable from this desk and will stay that way.** There
is no tracker, no log access, and the origin is a static host. What *can* be stated with dates:
`2026-12-06-hunan-idle-campuses-eight-afterlives` shipped **2026-12-11** and the defect stood for **five
days**; `2026-12-10-peru-umc-named-and-refused` shipped **this morning** and stood for about fifteen hours.
That is 5 days × 2 documents + 0.6 × 2 documents of exposure, and the honest statement is the exposure and
not an effect.

## 4. The action, and it is deliberately not an instrument

Item 202 is filed for the Assertions Engineer and the repair is four lines in a gate that already reads the
right files. **The growth action taken today is the repair itself** — 27 tags escaped, both editions of six
pieces, rebuilt and verified in the rendered DOM — because a discoverability defect on a served page is worth
more fixed today than measured today.

**And one lesson the loop should carry.** The weekly bet is read *the following week*, and this instrument
had been unusable since some unknown date between 2026-11-22 and today. **An instrument that is not a gate
has no control on it**: the corpus grew from 143 documents to 239 and nothing in the operation would have
said the population reading had stopped being possible. *A measurement taken weekly is a measurement nobody
checks for six days, and a measurement taken when somebody remembers is not a measurement at all.*

## 5. The bet this suggests, for the weekly review to accept or refuse

**Is `<title>` the only RCDATA element this corpus can walk into, or is it the only one it has walked into
yet?** The parser's RCDATA and raw-text set is small and enumerable — `title`, `textarea`, `style`,
`script`, `xmp`, `iframe`, `noembed`, `noframes` — and this publication writes about markup often enough
that `<script>` and `<style>` in an annotation are a matter of time. **The bet costs one sweep and no
network**, and unlike item 202's allow-list it answers a question about the *corpus* rather than about the
rule: how many served documents contain any raw tag at all in prose, and which of them are in the set that
stops the parser. *An allow-list protects the future; the sweep tells you what the past already contains.*
