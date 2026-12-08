# Ruling #170 — an identity token that is not derived from content is not an identity token, and it disagrees with itself whenever the content is copied

**Filed 2026-12-08 (Asia/Dubai) by the daily run, out of the day's first priority: a red deploy whose
bytes had already reached the reader. Family: assertion discipline.**

## The ruling

**AN IDENTITY TOKEN IS A CLAIM THAT TWO BYTE SEQUENCES ARE THE SAME. A TOKEN DERIVED FROM ANYTHING BUT
THE BYTES — A MODIFICATION TIME, A PATH, A BUILD NUMBER, A ROW ID — MAKES A CLAIM ABOUT *WHEN OR WHERE A
COPY WAS MADE* INSTEAD, AND IT WILL THEREFORE DISAGREE WITH ITSELF WHENEVER THE SAME CONTENT IS COPIED
TWICE. NO RETRY, NO DELAY AND NO NUMBER OF ATTEMPTS CAN CONVERT SUCH A TOKEN INTO A CONTENT HASH, SO A
CHECK THAT COMPARES TWO READINGS OF ONE IS MEASURING THE COPIES AND NOT THE CONTENT.**

Three obligations follow:

1. **Before asserting that two tokens must agree, ask what each is a function of.** If the answer is not
   *the bytes*, the assertion has a second subject nobody declared.
2. **A disagreement between two non-content tokens is not evidence that the content differs** — and the
   inverse is the dangerous half: their agreement is not evidence that it is the same.
3. **Where the token is somebody else's, this is not fixable from here and must not be written up as
   transient.** Name it as a property of the token's definition, and build the check around re-rolling the
   copy rather than around waiting for convergence.

## What earned it, and the numbers

`astro-pages.yml` run 48012619142 on `ba8d12d` concluded **failure** at 07:42Z on 2026-12-08, red on one
step of the `verify` job — *Feed cache validators work for a polling reader* — with this line:

> `feed ar/rss.xml conditional GET returned 200, expected 304 — validator not honored`

The `build` job was green, the `deploy` job was green, and the byte-compare **in the same job** had already
passed. Verified here rather than assumed: **all six bridge members of this tree's `dist` are
byte-identical to the live origin**, the live sitemap carries the 206 `<loc>` this tree builds, both pieces
that shipped that day answer 200 in both editions, and all three held slugs occur zero times in the live
sitemap. **The publication was current and correct throughout.** That much is ruling #63.

**What is new is the mechanism, and it had been inferred and not observed for 79 days.** The remedy has
been staged at `agents/patches/2026-09-20-verify-feed-cache-retry.patch` since 2026-09-20, unapplied
because it writes `.github/workflows/**`, and its own comment says so in writing: *"The mechanism above is
inferred from timing and from the recovery, not observed."* Its account was that *a deploy reaches its
nodes at different moments, so … the HEAD that FETCHES the validator and the GET that PRESENTS it can be
answered by two nodes holding two versions.*

GitHub Pages serves an ETag of the form **`hex(mtime)-hex(size)`**. Over one day, with **one** deploy, this
operation observed **two validators for each feed, differing only in the mtime half, the size half never
moving** — and they **exchanged files** between morning and afternoon:

| when | `rss.xml` | `ar/rss.xml` |
|---|---|---|
| 07:42:39Z, the failing step | `"6b17b4e5-d578"` · mtime 07:42:**29** | `"6b17b4e7-fdd2"` · mtime 07:42:**31** |
| 15:40Z | `"6b17b4e5-d578"` · 07:42:**29** | `"6b17b4e5-fdd2"` · 07:42:**29** |
| 15:55Z | `"6b17b4e7-d578"` · 07:42:**31** | `"6b17b4e5-fdd2"` · 07:42:**29** |

The two seconds are the gap between the English feed and the Arabic feed being written during artefact
extraction. **The estate holds one authoritative validator per file at any instant, and that validator
changes without the bytes changing.**

**Proved both ways, and the injection is made of bytes this origin itself issued rather than an invented
token** — which is the 2026-09-14 rule about bites injected against the served shape, honoured here for
free:

- **Control.** The current validator revalidates **304, six of six, on both feeds**, and
  `qa_feed_validators` reports **28 fetches over 27 distinct Fastly edge nodes, one distinct validator per
  feed, one body each, all revalidating**. A polling reader can revalidate cheaply today, which is the
  property the step exists to assert.
- **Bite.** Present the *other* validator — the one this same origin served earlier the same day — and each
  feed answers **200, six of six**: `rss.xml` rejects `"6b17b4e5-d578"`, `ar/rss.xml` rejects
  `"6b17b4e7-fdd2"`, each honouring exactly one of its own two.

So at 07:42:43 the HEAD was answered by the copy whose mtime read 07:42:31 and the conditional GET four
tenths of a second later by the copy whose mtime read 07:42:29 — **a correct 200**, because the presented
validator was not that copy's own.

## Why the inference being wrong costs something

**It is not propagation and it does not converge.** Both validators stayed live for eight hours and then
swapped files. A retry works by **re-rolling which copy answers**, not by waiting for anything to finish.
So the staged patch's error message — *"never honored its own ETag across 10 attempts over ~100s — this is
not propagation, the validator is genuinely not honored"* — gets its first clause right and draws the wrong
conclusion from it: the feed **is** honouring a validator, just not the one it handed out four tenths of a
second earlier. **A remedy can be correct while its stated reason is wrong, and the wrong reason is what
the next failure will be read through.** That is #169 one week old and pointed at a cache header: the
instance was repaired by a retry nobody could apply, and the *name* — propagation — was a hypothesis that
went unmeasured for 79 days. Refreshed at
`agents/patches/2026-12-08-feed-cache-mechanism-measured.md` rather than left under its green light,
because **what the operation owns is the reasoning, and the reasoning was free.**

## Where else this operation holds a non-content token, enumerated rather than asserted

The discipline this ruling asks for is cheap only if the population is named, so it is named:

| token | a function of | safe? |
|---|---|---|
| `qa_served_manifest`'s per-URL fingerprint | **the served bytes** | yes, by construction |
| `served_dates.py`'s register | **the page's own normalised served bytes** | yes — this is why `<lastmod>` became output-bounded |
| the `verify` job's byte-compare | **the bytes, both sides** | yes |
| a cited register's `sha256` in `sources[]` | the bytes **at a stated hour** | yes, and #167 already rules on what expires |
| **GitHub Pages' feed ETag** | **an mtime** | **NO — this ruling** |
| **`qa_prior_publication`'s strand** | **a workflow RUN's conclusion** | **NO, and it bit on the same day** |

**The last row is the second exhibit and it arrived in the same hour.** `qa_prior_publication --observe`
reported **10 commits on `main` that no successful deploy has carried** — while the `deploy` job of that
"failed" run had succeeded and the bytes were, as measured above, already served. **The strand is 10 and it
is also 0, and the difference is that its unit is the run and the thing anybody cares about is the bytes.**
A run whose publication reached the reader and whose cache-header check then flaked is **indistinguishable,
in that register, from a run that never published at all.** The register is not wrong and is correctly
printed-not-asserted (#93); what is wrong is reading it as a claim about the publication. *Two instruments,
one morning, both keyed on something adjacent to the bytes rather than on the bytes — which is why this is
a family rule and not an anecdote about Fastly.*

## The general form

#167 says a digest is an **offer to reproduce** and a document that moves cannot keep it. This is the other
half: **a token that never described the document cannot keep that offer even when the document does not
move.** #166 says a sweep's zero is a claim about its needle; this says an identity check's *match* is a
claim about its token. **Ask what the token is a function of, before asking whether two of them agree.**
