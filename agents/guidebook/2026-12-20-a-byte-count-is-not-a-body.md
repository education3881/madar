# A byte count is not a body — a register can change without changing length, and change length without changing

**Filed 2026-12-20 by the daily run.** Measured, not reasoned: six addresses walked for an unrelated
purpose (Edition 10's parked row), and the measurement fell out of the walk.

---

## The question this answers, and whose it was

Standing-queue item **204** has asked for three days: *of the 386 byte counts the served corpus publishes
about documents this operation does not control, how many name a URL that serves one body?* Its proposed
instrument is written into the row — **three requests per distinct cited URL, comparing the three
lengths** — and two constraints were already settled with it: three readings is the minimum that can see
a two-valued body and cannot see a three-valued one, and **the instrument must not gate** (#93, and
`qa_claim_registers`'s own split).

**The method was tested today on the first two registers a run happened to reach, and it produces a false
negative and a false positive at the same address.** That is not an answer to item 204's question. It is a
correction to item 204's instrument, which is worth more, because the instrument was about to be built.

---

## The two registers, three readings each

| address | read 1 | read 2 | read 3 | distinct digests |
|---|---|---|---|---|
| `www.adek.gov.ae/Media-Centre/News/Strengthening-Parent-Confidence-in-Quality-Education` | 128,722 | 128,722 | 128,722 | **1** |
| `web.khda.gov.ae/en/` | 259,719 | 259,720 | 259,720 | **3** |

**ADEK: one length, one digest, byte-identical across three readings.** Zero differing positions between
any pair. (The 12-18 observation of two ADEK news items serving two bodies in one minute was a *content*
rotation — a three-item related-news rail shifting one position — and it is not reproducing on this page
today. That mechanism is real and it is a different one.)

**KHDA: three digests, and this is the whole finding — reads 2 and 3 have IDENTICAL LENGTH and differ at
229 byte positions**, the first at offset 16,279 and the last at 258,340. The cause is named rather than
guessed, by diffing them:

```
<input type="hidden" name="__CMSCsrfToken" id="__CMSCsrfToken" value="G9/69733/jySkMAbln0ks+X/..." />
<input type="hidden" name="__VIEWSTATE"    id="__VIEWSTATE"    value="9eY+WrokhzFFNzqpk2bgaT6..." />
```

A per-request anti-forgery token and an ASP.NET view-state blob, both base64, both regenerated on every
response. **The document is one document. Its bytes are not.**

And the one-byte length wobble between read 1 and read 2 — 259,719 → 259,720 — has the same cause: base64
padding inside a token, not a word a reader could see. *(An earlier pair of readings of the same effective
address, two minutes before these, returned 258,036 and 258,037, so the length also drifts by ~1,680
bytes over minutes. None of that movement is content.)*

---

## The rule

**A length comparison over somebody else's register is wrong in both directions, and it is wrong in each
direction for a different reason:**

1. **FALSE NEGATIVE — a body can change without changing length.** 229 bytes moved and the length did
   not. Item 204's instrument, run on `web.khda.gov.ae/en/`, would compare 259,720 against 259,720 and
   report one body. *The case the instrument most wants to catch — a register quietly serving different
   text at one address — is precisely the case a length cannot see.*
2. **FALSE POSITIVE — a length can change without the body changing.** One byte of base64 padding reads
   as two bodies. On a corpus of 386 claims that is a stream of findings with nothing behind them, and a
   finding stream with nothing behind it is how a check gets switched off (the 09-13 rule).

**So the unit is not the length and it is not the digest either. It is the SERVED TEXT after the tokens
are gone** — which is the 2026-12-17 note's own conclusion arriving from the other side: *a byte count is
instrument-free and a character count is not.* That note made byte counts the trustworthy half.
**Today's measurement takes that back for any register that mints a token**, and the correct instrument
compares the extracted text, with the stripper named, exactly as that note requires for characters.

---

## What this costs the published corpus, stated as a bound and not as a defect

**386 byte counts stand in the served corpus and 188 more on the held board.** Nothing in them is wrong:
a byte count published as *read at this desk on <date>* is a claim about one response and is true of that
response. **But for any CMS-minted register the figure is not re-derivable** — a reader who fetches the
same address gets a different number for reasons that have nothing to do with the document — and
`qa_citation_identity` exists precisely because *a citation that dies softly at 200 reports healthy
forever*.

**The honest practice, and it is one clause:**

> Where a register mints a per-request token, publish the **served-text character count** with its
> stripper named, and publish a byte count only with the number of readings it survived.

This publication already does the second half on its strongest pieces — the Luminos home page is recorded
as *418,958 bytes on each of FIVE readings and carrying FIVE DISTINCT sha256 digests*, with the annotation
stating the length and claiming no digest. **That is the correct shape and it was reached by hand on one
piece.** It is now a rule.

---

## How to tell the two mechanisms apart, cheaply

Three readings, then:

- lengths differ **and** the bodies differ at many contiguous positions → **content rotation** (ADEK's
  related-news rail). Real, and a reader sees it.
- bodies differ at scattered positions inside `__CMSCsrfToken`, `__VIEWSTATE`, `__RequestVerificationToken`,
  a `nonce=`, or any base64 run inside a hidden `<input>` → **token minting.** Not content. Strip and
  re-compare before reporting anything.
- lengths identical and bodies identical → one body, and the claim is re-derivable.

**Grep for the token names before you trust a digest.** On `web.khda.gov.ae/en/` the two names are present
in all three readings and absent from all three ADEK readings, which is a one-line test that separates the
two mechanisms without diffing anything.

---

## Why this was found by a run that was not looking for it

The six addresses were walked because Edition 10's parked row un-parks on 2026-12-21 and *its three prior
reads are three and a half weeks old and a door is a property of the day*. Walking a door is a reachability
question; the token finding is a re-derivability question; and the second one fell out of the first because
**three readings cost nothing once you are already fetching.** *(The same walk found the ADEK Quality
Assurance Policy PDF serving 288,836 bytes against the 2,511,203 recorded on 2026-11-25 — a well-formed
12-page PDF, stable at one digest across three readings today, with the cause of the 8.7× disagreement
UNRESOLVED and recorded as unresolved. That is the re-derivability problem in its loudest form and it is a
different document-sized question, left for the run that resumes the row.)*

Item 204 is **not closed by this**. Its question — how many of the 386 name a URL that serves one body —
is still open and is still worth answering. **What is closed is the instrument it specified**, and the row
now carries the replacement.
