# An instrument's silence about a property it does not extract is not evidence that the property is absent

**Ruling #163 · filed 2026-11-29 by the daily run · assertion-discipline family, sixty-sixth member.**

## What happened

Five pieces of Edition 06 printed, in both editions, that the OECD's *PISA 2025 Results (Volume I)*
Chapter 2 marks statistical significance **by the colour of a table cell**, and that therefore **a colour
does not survive into served text**. Three of the five were served — Qatar from 26 November, the UAE from
28 November, Saudi Arabia from 28 November — and each used the claim to decline a question in print:

- **Qatar** would not call its flat three years a success or a stall.
- **The UAE** left a twelve-against-eight gap open, saying *which four is not readable from what this
  register serves*.
- **Saudi Arabia** would not say whether it was one of the chapter's eight improvers.
- **Mongolia** (held) said *nothing here says that any Mongolian movement is or is not significant*.
- **Brunei** (held) built its third section on the same limit, to decline the one narrowing that could
  reconcile the ministry's *four* with the chapter's *six*.

**The second half of the claim is false.** Every figure cell in that chapter declares its own colour inline:

```
<td style="text-align:center;background-color:#DAE9F8;"><p style="text-align: center;">72</p></td>
```

Eleven of the chapter's fourteen tables carry those declarations. The three that do not — I.2.2, I.2.7,
I.2.14 — are the three with no significance to mark.

## The cause, which is the ruling

Nobody was careless, no desk skipped a step, and **no gate failed**. Four cells of the Brunei gate agreed
with each other, the Editor verified figures against this chapter personally at two verdicts in one day,
and the claim survived all of it — because **every desk read this chapter through a table parser that
extracts cell text.** A parser that extracts text cannot see an attribute. It does not report the
attribute as absent; it reports nothing about it at all, and nothing is what *absent* looks like from the
inside.

> **The claim `a colour is not text` was never a reading of the register's bytes. It was a reading of the
> parser's output.**

So the general form:

> **An instrument's silence about a property it does not extract is not evidence that the property is
> absent — and a published claim of absence that rests on that silence is a claim about the instrument,
> wearing the grammar of a claim about the world.**

**Where this sits.** #57 says *a section claiming no count cannot be caught claiming a wrong one* — a
register's silence reading as agreement. #162 says *a claim of absence inherits the edge of the
enumeration behind it* — the drafter's reading list, unstated. **This is the same defect with the silence
relocated one step further back, from the document and from the reading to the TOOL**, and it is the worst
of the three positions, because the enumeration a parser performs is invisible even to the person running
it. #101's acronym defect had the same shape on a name: the annotation's silence read as agreement because
there was nothing to re-read. Here there was something to read, in the bytes we had already hashed six
times, and no desk's instrument was pointed at it.

## What the correction bought, because this is not only a corrected sentence

The colour-to-meaning **mapping** is genuinely not in text: the legend's three swatches — *Positive
change*, *Non-significant change*, *Negative change* — are `image2.png`, `image3.png` and `image4.png`. So
the mapping was **derived from the table instead of read off the legend**, and the derivation is
exceptionless. Over Table I.2.9's **216** figure cells:

| Cell style | cells | > 0 | = 0 | < 0 |
|---|---|---|---|---|
| `#DAE9F8` | 33 | **33** | 0 | 0 |
| `#D9D9D9` | 133 | 0 | 0 | **133** |
| none | 50 | 17 | 3 | 30 |

Only one assignment fits 216 cells and a three-entry legend in that order. **And then the mapping
reproduced a figure the register prints in words**, which is what lifts it from a consistent inference to a
validated one: applied to Table I.2.6 it returns **eight** systems positive and marked significant in all
three subjects — Georgia, Cambodia, Jordan, Montenegro, the United Arab Emirates, Thailand, Türkiye and the
Philippines — against the chapter's own sentence, *"as shown in Table I.2.6, it is equally relevant to note
that eight countries and economies improved their performance in all three subjects."*

Three published open questions therefore closed, two of them in the subject's favour: **the UAE is one of
the eight**; **Saudi Arabia is not** (its +23 marked, its +5 and +1 unmarked); **none of Qatar's three
cells is marked**, so its caution was right and the register says so in its own apparatus. Brunei's six
becomes **five**, Chinese Taipei dropping out on a mathematics trend of +9 that carries no mark.

## Binding

1. **A published claim that a register does not carry something is a claim about the register's BYTES, and
   is made only after the bytes have been looked at by something other than the extractor the piece's
   figures came from.** Text extraction is one channel. `grep` the raw document for the thing you are about
   to say is not there.
2. **Where a register carries meaning in a non-text channel — a style attribute, a `data-` attribute, a
   class, an image's `alt`, a cell's position — the piece states the channel and the method by which it was
   read**, so a reader can repeat it. The method is part of the citation, exactly as #159 made a
   normalisation ledger part of a comparison count.
3. **A mapping recovered from presentation is declared with its validation.** Sign consistency over a
   whole table is the floor; agreement with a count the owner states in words is the bar, and where the
   owner states one, it is cited.
4. **A correction of this class is recorded in the piece's own annotation for the register concerned**, not
   only in a log — the convention this corpus already uses (the Kenya precedent, #101 clause 4).

## The forward edge, named because it is bigger than this chapter

Twice in five days, in one edition, a cited register said something load-bearing in a channel no instrument
of ours reads: today the OECD's significance marks, and on 2026-11-28 `eec.mn` serving an entire page's text
inside ten percent-encoded `data-advanced-source` attributes, where `pisa` occurs 283 times in the document
and 0 times in its extracted text. **Every citation instrument this operation owns compares text against
text.** Standing-queue item **164** asks for the census before the instrument: how many of the 385 cited
registers carry a load-bearing channel outside their extracted text, and how many served *we cannot read
it* claims rest on our extraction rather than on the document.
