# A content hash can be a clock

**Ruling #172. Filed 2026-12-11 (Asia/Dubai) by the 2026-12-10 daily run, out of cell 6 of
`2026-12-10-costa-rica-twenty-two-series-seven-last-years` (Edition 08, row 6).**
**Family: reachability** — *whether the number can be read at all*, asked about our own citation rather
than about somebody else's page, which is where #171 put the same question one row earlier in the same
edition. **That family keeps no running member count**, so the conditional fifth home of the filing rule
was evaluated and correctly declined; the unconditional fifth, the assertion-discipline family's ratio
denominator, moved with the range.

**Extends #170 and bounds #171.** #170 asked what a token is a function of and answered it from OUTSIDE the
bytes — an mtime, a path, a build number, a run's conclusion. This answers it from INSIDE them.

---

## The rule

**A DIGEST TAKEN OVER A WHOLE HTTP RESPONSE IS A CONTENT HASH ONLY IF EVERY BYTE OF THAT RESPONSE IS A
FUNCTION OF THE DOCUMENT. WHERE AN EDGE LAYER INJECTS A FIXED-WIDTH PER-REQUEST TOKEN, THE DIGEST IS A
FUNCTION OF THE REQUEST INSTANT AND THE BYTE LENGTH IS THE ONLY REPRODUCIBLE HANDLE THE RESPONSE HAS.**

Three limbs.

1. **The window can be zero, and #171's repair cannot reach that case.** #171 says a digest is quotable
   with the HOUR it was taken or not at all. That assumes a window exists. Here there is none: two
   readings **six seconds apart** differ. No timestamp is fine-grained enough to make such a digest an
   offer anybody can take up, including us.

2. **Byte-length stability is not byte stability, and it reads exactly like it.** The two readings were
   **234,017 bytes each** — the same count the drafting desk recorded the day before and the same count
   recorded two days before that. A desk checking reproducibility by byte count sees three agreeing
   readings and concludes the document is stable. It is: the document is stable and the response is not,
   and the difference is invisible to the measurement that was taken.

3. **The test costs one command and must be run before a digest is published, not after.** Fetch twice,
   `cmp -l`, and read the differing region. If the length holds and the digest moves, **quote the length,
   name the moving region and its cause, and do not quote the digest as an identity.** A digest may still
   be recorded as what it is — a measurement of an instant — provided the annotation says so in the same
   sentence.

---

## How it was earned

The piece cites `https://www.mep.go.cr/acerca-del-mep/analisis-estadistico/estadisticas-educativas`, and
its annotation carried `sha256 of the raw response 60053839373b1213` in the position this publication's
citation discipline reserves for an identity token.

The Verifier fetched it twice, six seconds apart:

```
234,017 bytes   sha256 73778f0a4f0f7a30…
234,017 bytes   sha256 f5032b832d906169…
cmp -l → 22 differing bytes, all at offset 233,073
```

The 22 bytes are a Cloudflare challenge-platform parameter block:

```
…$cv$params={r:'a67ed8a25f31d7ae',t:'MTc5NjkzMjkzNg=='}…
…$cv$params={r:'a67ed8ca3dba5608',t:'MTc5NjkzMjk0Mg=='}…
```

`r` is a 16-character hex token. `t` is base64 of a unix second: **1796932936** and **1796932942** — the six
seconds between the two requests, recoverable from the response itself. Both fields are fixed width, so the
byte count cannot move and the digest cannot hold still.

**The digest of this response is a clock reading.** It is derived entirely from the bytes, which is why
#170's own test — *ask what a token is a function of* — returns the wrong answer unless it is asked of each
REGION of the response rather than of the response. A content hash inherits every input its content has.

## What it cost, and what it would have cost

Nothing was falsified. Every figure in the piece was re-derived by a third route at the same cell and all of
them held — 188 files, 23 blocks, 22 series, seven last years, 150/13/25 uploads, 12 of 25. **What was wrong
was a framing**, and it was the same framing #171 was filed about four days earlier in the same edition: an
annotation advertising a reproducibility it cannot deliver.

The cost of leaving it is specific rather than reputational in the abstract. A later run — ours, in six
months, re-reading this register for a follow-up piece — fetches the page, gets a different digest, and has
exactly two readings available to it: *the register changed* or *our annotation was wrong*. **Both are
false, and nothing in the annotation would have let it choose a third.** The repair is in both editions:
both digests are now named as instants, with the mechanism, so a future reading of a third digest is
expected rather than alarming.

## The half of the same cell that did NOT become a ruling, and why

The same verdict found the extracted character count irreproducible — 7,254 at the drafter's desk against
7,252 at the Verifier's, under four normalisation variants that all return 7,252, from a byte count that is
identical. **That is Peru's cell-6 finding of one day earlier** (*an extraction is a property of the reader
and the bytes*) and it needs no number of its own. What the Costa Rica reading adds is a control that one
makes stronger: **the same reader reproduces the departmental page's 4,152 characters exactly**, so the two
characters are not a property of the method. They are recorded as unexplained in both annotations.

## And a limit this ruling does not reach

A 404 body on the same host is **path-independent**: `/directorio` and a path thirteen characters longer
both return 404 at exactly 34,080 bytes, and neither body contains the requested path. The natural
explanation for a drifting 404 length — a page that echoes its own URL — is therefore refuted here, and a
52-byte disagreement with a reading taken the day before is left unexplained. **The transferable half is
about this operation's instruments and not about Costa Rica: a 404's byte count is not a fingerprint of the
path, so two different dead doors cannot be distinguished by it.** This operation records dead doors by
their byte count routinely — see `2026-07-12-a-404-is-an-observation-not-a-verdict.md` — and that practice
is sound about the OBSERVATION and unsound as an identifier.
