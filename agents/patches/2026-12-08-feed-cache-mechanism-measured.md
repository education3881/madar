# The feed-cache step's mechanism, measured — a companion to `2026-09-20-verify-feed-cache-retry.patch`

**Raised 2026-12-08 by the daily run, after the step failed the deploy for the THIRD time
(`astro-pages.yml` run 48012619142, `ba8d12d`, 07:42Z, on `ar/rss.xml`).** The staged patch remains the
right remedy and is **not** withdrawn. This note refreshes its reasoning, under the queue's own standing
rule that every open patch is re-read against current state and refreshed or withdrawn rather than left to
rot.

**Why this is a separate file and not an edit to the `.patch`:** editing a patch's added lines means
recomputing its hunk header, and a staged patch that no longer applies is worse than one whose comment is
out of date. The remedy is unchanged; apply the patch as it stands, and **replace the two prose passages
named at the bottom of this note** when you do.

## What the patch says, and what was actually wrong with saying it

The patch's comment states, in writing, that its mechanism is *"inferred from timing and from the recovery,
not observed"*, and offers this account:

> The origin is not one server. … a deploy reaches its nodes at different moments, so in the seconds after
> a publish the HEAD that FETCHES the validator and the GET that PRESENTS it can be answered by two nodes
> holding two versions — which is a 200, correctly.

**That is right in shape and wrong in its noun, and the wrong noun is load-bearing.** The two nodes do not
hold two *versions*. They hold **the same bytes under two different validators**, and the condition does
not resolve with time.

## The measurement

GitHub Pages serves an ETag of the form `hex(mtime)-hex(size)`. Over one day, with **one** deploy, this
operation observed **two validators for each feed, differing only in the mtime half, the size half never
moving** — and they **exchanged files** between morning and afternoon:

| when | `rss.xml` | `ar/rss.xml` |
|---|---|---|
| 07:42:39Z, the failing step | `"6b17b4e5-d578"` · mtime 07:42:**29** | `"6b17b4e7-fdd2"` · mtime 07:42:**31** |
| 15:40Z | `"6b17b4e5-d578"` · 07:42:**29** | `"6b17b4e5-fdd2"` · 07:42:**29** |
| 15:55Z | `"6b17b4e7-d578"` · 07:42:**31** | `"6b17b4e5-fdd2"` · 07:42:**29** |

The two seconds are the gap between the English feed and the Arabic feed being written during artefact
extraction.

**Proved both ways, with an injection made of bytes this origin itself issued rather than an invented
token:**

- **Control.** The current validator revalidates **304, six of six, on both feeds**, and
  `agents/tools/qa_feed_validators.py` reports fetches across twenty-seven distinct Fastly edge nodes
  returning **one** distinct validator per feed and **one** body each, all revalidating.
- **Bite.** Present the *other* validator, the one this origin served earlier the same day, and each feed
  answers **200, six of six** — `rss.xml` rejects `"6b17b4e5-d578"`, `ar/rss.xml` rejects
  `"6b17b4e7-fdd2"`, each honouring exactly one of its own two.

So the estate holds **one authoritative validator per file at any instant, and that validator changes
without the bytes changing.** At 07:42:43 the HEAD was answered by the copy whose mtime read 07:42:31 and
the conditional GET four tenths of a second later by the copy whose mtime read 07:42:29 — a **correct** 200,
because the presented validator was not that copy's own.

## What follows for the patch

1. **The retry is still the remedy**, and now for a different reason: it works by **re-rolling which copy
   answers**, not by waiting for propagation to finish. Both validators stayed live for eight hours.
2. **Delete the propagation account.** Replace *"two nodes holding two versions"* with *two copies of the
   same bytes under validators written seconds apart*, and delete *"the byte-compare above already assumes
   this and spends up to 5 minutes converging"* as an analogy — the byte-compare really does converge
   because its subject really does propagate; this does not converge at all.
3. **The error message is the part that would do damage.** As staged it reads:
   *"never honored its own ETag across 10 attempts over ~100s — this is not propagation, the validator is
   genuinely not honored."* The first clause is now known to be true and the second is the wrong
   conclusion to draw from it: the feed **is** honouring a validator, just not the one it handed out four
   tenths of a second earlier. Replace it with a message that prints **both** validators — the one
   presented and the one the answering node holds, read from the 200's own `ETag` response header — so the
   next failure is self-diagnosing instead of needing a day of probing. *The old step captured no headers,
   which is why two failures were undiagnosable; capturing the wrong conclusion in words is the same defect
   one layer up.*
4. **What must NOT change:** the step still gates. The property is real and worth asserting — a polling
   reader must be able to revalidate cheaply, and today's measurement shows it can, twenty-seven edges out
   of twenty-seven. *What was never a fair question is the instant, and what is now known is that the
   instant is unfair for a reason no amount of waiting fixes.*

**General form, and it is this operation's own house lesson pointed at a cache header:** a validator is a
claim that two bytes are the same, and this one is derived from a file's mtime rather than from its
content — so it is a claim about *when a copy was written*, not about *what it contains*. **An identity
token that is not a function of the thing it identifies will disagree with itself whenever the thing is
copied**, and no retry, no delay and no number of attempts can make it a content hash.
