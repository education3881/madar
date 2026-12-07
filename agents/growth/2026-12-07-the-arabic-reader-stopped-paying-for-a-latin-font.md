# Growth — 2026-12-07. The Arabic reader stopped paying for a Latin font

**One action, taken and shipped this run, with every figure measured by render rather than by
inspection: every Arabic page on this site now transfers 33,820 fewer bytes of webfont, and every
English page is byte-identical.**

## What the reader gets

| page | before | after | change |
|---|---|---|---|
| `/ar/` | 261,892 B over 6 fetches | **228,072 B over 5** | **−33,820, −12.9%** |
| `/ar/articles/<slug>/` | 261,892 B over 6 | **228,072 B over 5** | **−33,820, −12.9%** |
| `/ar/editions/` | 334,888 B over 8 | **301,068 B over 7** | **−33,820, −10.1%** |
| every English page | — | — | **unchanged, byte for byte** |

**And two files left the repository**, `cairo-normal-400-700var-latin.woff2` and its `-latin-ext`
twin, so the saving is a smaller deploy as well as a smaller page.

## Why it is a growth action and not a QA repair

**It is both, and the order matters: it was found as a blocker and it is kept as a reduction.**
`qa_font_payload` limb 2 — a gate — was going to red Edition 07's registry move, and the diagnosis
is in `content-drafts/verdicts/2026-12-07-ed07-registry-move-font-blocker.md`. The repair could
have been an exemption. It is a deletion instead, because the measurement said the fetch buys the
reader **at most twenty punctuation marks and not one letter**: 33,820 bytes to draw a handful of
digits and brackets that the Arabic bundle already paints.

*A gate that reds on a page nobody wants is a gate reporting an opportunity.*

## The honest half

**This publication carries no third-party tracker by design, so this note cannot tell you whether
one more reader finished one more piece.** There is no visit count here to move and none will be
estimated. What is claimed is exactly what was measured: the bytes a browser actually requests to
paint these pages, read four ways under a headless Chrome, before and after, with the English
control unchanged. **Whether that reaches a reader is a question this operation has deliberately
made itself unable to answer.**

The arguable gain is stated as an argument: Arabic pages are the half of this corpus served to the
audience with the thinnest connections, and a 12.9% cut in font transfer on first paint is the
cheapest kind of improvement there is — **nothing was removed from the page, only from the wire.**
