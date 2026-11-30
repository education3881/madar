# Ruling #164 — an observation register that gates nothing can still be served

**Filed 2026-11-30 by the daily run, out of the quality function.**
**Short form: A REGISTER THIS OPERATION WRITES FOR ITS OWN MEASUREMENT CAN BE A PUBLICATION INPUT, AND
THEN REFRESHING IT CHANGES SERVED BYTES WITH NO EDITORIAL ACT ANYWHERE.**

## What happened

Clearing a red gate for a **held** piece, this run ran `qa_claim_registers . --emit` — the network half of
assertion 35, the half whose own header says it *gates nothing*, because an archive.org outage must not stop
this publication deploying. It asked the archive about every cited register, found newer snapshots for some,
and wrote them to `agents/stats/claim-registers.json`.

`served_dates --update` then moved **152 of 168** page dates. The first reading was that the register had
gone wrong: one of the moved pages was fetched from the origin and compared against this build's bytes and
was **byte-identical**, so nothing about that page could have changed. The register was not wrong. It was
**behind**, and the cause is printed on the page:

```
- نسخة محفوظة، 2020-10-27
+ نسخة محفوظة، 2026-11-16
```

**Every article page prints, beside every citation, the date of the archive snapshot that register has.**
That date is read out of `claim-registers.json`. So the "measurement that gates nothing" is a **publication
input**, and the moment a run tops it up, the served bytes of every page citing a re-observed register
change. This run changed **96 served article pages that way** — 57% of the corpus, counted by comparing this
build's served manifest against the live origin's — while doing nothing editorial at
all — and it did it to clear a gate for a piece that is not even published.

## Why it was invisible

`CLAUDE.md` classifies every tool in `agents/tools/` along one axis: **does it gate the build?** Three
categories exist — gating assertion, non-gating assertion, and *measurement / register maintainer, not an
assertion*. `qa_claim_registers --emit`, `served_dates`, `post_ship_changes`, `font_payload_population` and
`annotation_claims` all sit in the third. **That axis does not ask the question this ruling is about.** A
tool can be powerless over the build and still be upstream of the bytes, and the classification that was
designed to say *this one is harmless* says nothing whatever about whether its output is read by a template.

*The categories were drawn around the gate because the gate was what kept breaking. A taxonomy inherits the
accident that made it.*

## What follows

1. **Every register under `agents/stats/` carries, in its own header, whether it is READ BY A TEMPLATE.**
   One line, two values. `claim-registers.json` is read by the article route and is a publication input;
   `served-dates.json` is read by `sitemapLastmod.mjs` and is a publication input; `run-turns.jsonl`,
   `run-envelope.jsonl` and `publication-observations.jsonl` are not.
2. **A run that refreshes a publication-input register says so in its brief, with the number of served
   pages whose bytes it moved.** It is not a correction and must never be reported as one, but it is a
   change to what a reader is served and it is made by a machine on this operation's behalf.
3. **"Bytes changed since the piece shipped" is NOT a correction detector**, and the correction surface the
   2026-11-29 forward question asks for may not be built on it. The split — body prose against archive-date
   spans — is mechanical and must be made first. *A notice that says "corrected" over a refreshed archive
   date is a lie told carefully.*
4. **A gate cleared for a held piece can still touch served pages.** Held-invisibility (#18) is a property
   of the piece's own bytes, not of the work done to prepare it; this is the first case on record of
   preparing a held piece changing what a reader is served.

## The general form

#163 said an instrument's silence about a property it does not extract is not evidence that the property is
absent. **This is its sibling on the output side: an instrument's inability to fail a build is not evidence
that its output is inert.** Both are mistakes about an instrument's reach — one about what it can see, one
about what it can move — and both were made by desks that had the right answer about the half of the tool
they were thinking of.

## Falsification

Any register under `agents/stats/` whose contents reach no template, and whose refresh is shown to leave the
served bytes of every page unchanged across two builds, is outside this ruling. The test is cheap and is the
one that found it: refresh the register, rebuild, and compare the normalised page hashes.
