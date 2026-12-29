# Edition 11 candidate 6 — one government, two registers, and opposite answers about the same second edition

**Read at this desk on 2026-12-29 (Asia/Dubai), 17:4x–17:5x +04. Anchored. Sixth of nine.**
Registers: `https://moe.gov.bh/` (Ministry of Education, Kingdom of Bahrain) and
`https://www.bqa.gov.bh/` (Education & Training Quality Authority, Kingdom of Bahrain).

## 0. What this is

Both registers belong to one government, both publish in Arabic and English, and both give each edition its
own address. **They disagree about whether to say so.**

- **The Ministry of Education serves two editions at two addresses and declares neither from the other.**
  `hreflang` occurs **zero** times in both its Arabic and its English home page.
- **The Quality Authority serves two editions at two addresses and declares the pair in both.**
  `hreflang` occurs **twice** in each of its two home pages.

This is the third shape of one question now standing on this slate, and it is the only one with a positive
control inside the same jurisdiction: not a register that fails, but two registers of one state, one of
which does the thing the other omits.

## 1. The Ministry of Education

| | Arabic edition | English edition |
|---|---|---|
| Address | `https://moe.gov.bh/ar/` | `https://moe.gov.bh/en/` |
| HTTP | 200 | 200 |
| bytes | 449,469 | 338,458 |
| `<html lang>` | `ar-BH` | `en-US` |
| served text (entities decoded) | 14,051 chars | 15,434 chars |
| Arabic characters | 11,269 | 14 |
| Latin letters | 174 | 12,534 |
| `hreflang` | **0** | **0** |
| `<title>` | `وزارة التربية والتعليم \| مملكة البحرين` | `Ministry of Education \| Kingdom of Bahrain` |

The apex `https://www.moe.gov.bh/` serves the Arabic edition (identical bytes to `/ar/`), and the `www.`
host 301s to the bare host on every path tried. Both editions are therefore addressable, linkable and
archivable — this is **not** the Tajik shape of candidate 5. What is absent is the declaration: each
document states its own language correctly in `<html lang>` and states nothing about the other.

## 2. The control, two registers along

| | BQA English | BQA Arabic |
|---|---|---|
| Address | `https://www.bqa.gov.bh/` | `https://www.bqa.gov.bh/ar/` |
| bytes | 136,494 | 162,281 |
| `<html lang>` | `en-US` | *(declared on the Arabic document)* |
| served text | 2,598 chars (2,139 Latin, 14 Arabic) | 2,336 chars (1,809 Arabic, 123 Latin) |
| `hreflang` | **2** | **2** |

The authority's own chrome carries `https://www.bqa.gov.bh/ar/` as a plain link, and both documents carry
two `hreflang` attributes. *So the omission at the ministry is not a constraint of the jurisdiction, the
platform or the language pair: another Bahraini education register, cited in two already-served pieces of
this publication, does it.*

## 3. The measurement artefact, which is half the candidate

**The ministry's Arabic edition encodes its Arabic as numeric character references.** Counted in the raw
bytes: **18,659** `&#xNNN;` references in the Arabic document, **79** in its English counterpart, and
**zero** in both BQA documents.

Undecoded, that Arabic home page reads as **73,134 characters of served text, of which 12,198 are Latin
letters and 1,433 are Arabic**. Decoded, it is **14,051 characters, 11,269 of them Arabic and 174 Latin**.
**The same document, read by two instruments that differ in one line, is five times longer and mostly
Latin.** This desk's first reading of it was the undecoded one, and the first draft of this candidate
would have reported a Bahraini ministry's Arabic home page as predominantly Latin.

*That is #163's family in the direction that manufactures a claim rather than hiding one: an instrument
blind to a property it does not decode does not report silence, it reports the wrong number with a
confident denominator.* It is also a real property of the register and belongs in the body, not only in
the method note — a reader's browser decodes it, and every machine that reads served text without a
decoder does not.

## 4. Reproducibility, with the variation named

All four documents were read twice, minutes apart. **BQA's two documents are byte-identical.** The
ministry's two are the same length both times and differ in **384 (Arabic) and 381 (English) byte
positions, in three runs each**, and the whole of every run is one ASP.NET `__RequestVerificationToken`
value repeated three times per document. The documents are unchanged.

**Across the five registers read today there are three distinct per-request fields**, and each one makes a
naive byte comparison report a register that did not change: a Livewire `data-csrf` token (Tajikistan, 40
bytes), a page-view counter (Kyrgyzstan, 2 bytes, incremented by this desk's own reads), and an ASP.NET
antiforgery token (Bahrain, 3 × ~128 bytes). *A byte-equality claim over a live register has to enumerate
the fields that are allowed to move, and the enumeration is per-register.*

## 5. The archive

Both apexes are snapshotted and both snapshots are of an addressed edition:
`moe.gov.bh` at **2026-11-19T21:44:14** and `www.bqa.gov.bh` at **2026-12-08T12:04:40**. **Unlike
candidate 5, nothing here is uncitable** — which is exactly why the two candidates belong on one slate
rather than one being a weaker copy of the other. Candidate 5 is about an edition with no address;
this one is about two addressed editions that do not point at each other, and the cost is smaller, more
common and entirely fixable.

## 6. What a drafting brief may NOT claim

1. **No claim about Bahrain's education system or its government.** The subject is two registers.
2. **No claim that the ministry's English edition is hard to find** — it is one click from the Arabic
   chrome and this desk reached it by guessing the path. The claim is about *declaration*, not
   *discoverability*, and the body must name that distinction in its own words.
3. **No claim that a missing `hreflang` harms any named reader.** What it does is leave two documents with
   no machine-readable statement that they are one page in two languages; the consequence for search and
   for this publication's own citation discipline may be stated, the consequence for a human may not.
4. **No claim about cause.** Why one Bahraini register declares the pair and the other does not is not
   knowable from outside.
5. **Population bounded**: four home pages, four 301 probes, two archive queries, all read twice on
   2026-12-29.
6. **One re-read on a different date is owed before publication**, and it must carry the §4 token
   enumeration or it will read as a change.

## 7. Scope and the growth tie-break

Bahrain is in scope without qualification. **The growth tie-break does not apply and the reason is the
opposite of candidates 4 and 5's**: Bahrain already carries **two served pieces** of its own
(`2026-05-26-bahrain-bqa-public-grades`, `2026-10-23-bahrain-bqa-five-cycles`) and appears in the GCC
piece's `countries`, so it is **already over the browse bar** and a third piece adds no facet. *Recorded
because a tie-break that is silent for two opposite reasons on one slate should say which reason applies
to which candidate.*

**Both BQA pieces cite this authority's register**, so this candidate is a third visit to a register this
publication already knows — and that is an argument for it rather than against it: the two prior pieces
read what the authority *published*, and this one reads how the authority *addresses* it, which neither
asked.

## 8. Slate position

**Candidate 6, anchored. Six of nine, three owed by Thursday 31 December.**

**Four of the six now turn on how a ministry addresses its second language edition**, and they are four
distinct shapes rather than four instances:

| # | Register | Shape |
|---|---|---|
| 2 | Qatar MoEHE | the language pair (anchored 12-28) |
| 4 | Myanmar MoE | two editions sharing **no address space at all**, nine Burmese links dead |
| 5 | Tajikistan / Kyrgyzstan | an **edition with no address**, and an **address with no edition** |
| 6 | Bahrain MoE / BQA | two addressed editions **not declared**, against a same-government control that declares them |

*That is a theme the Editor can name without stretching, and it is the first time this slate has had one
that four separately-anchored candidates arrived at independently.* The remaining three may be anchored on
the same spine or deliberately off it; nothing here forecloses that.
