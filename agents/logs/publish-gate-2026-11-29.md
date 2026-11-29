# Publish gate — 2026-11-29 · a CORRECTION to three served pieces, not a flip

**No piece flipped today.** This gate runs because three **served** pieces had their bodies and their
annotations changed, and a change to served bytes is editorial whether or not a flag moved. Two held pieces
were changed in the same repair and are covered here too.

**What changed:** the false claim that a table cell's significance colour *does not survive into served
text*, in both editions of five pieces. Full argument: `agents/logs/WEBDEV-QUEUE.md`, item 163; the finding
that produced it: `content-drafts/verdicts/2026-11-29-brunei-pisa-2025-paragraph-only-in-malay-verification.md`.

| Gate item | Result |
|---|---|
| Editor verdict on file for each piece | **YES, and unchanged** — every one of the five already carried its cell-3 verdict. **A correction does not re-open a commission**: nothing in any piece's frame, spine or argument was altered, and in three of the five the correction *closes* a question the Editor had already approved the piece for leaving open. The Saudi repair is the only one that touches an argument and it strengthens the existing one rather than replacing it |
| Arabic Editor's gate | **RE-RUN on the changed Arabic only.** Brunei's addendum is filed at `content-drafts/verdicts/ar/2026-11-29-…-arabic-gate-addendum.md` (APPROVED, three corrections). For Qatar, the UAE, Saudi Arabia and Mongolia the changed Arabic was composed against the register and read at this desk: every `«…»` wraps a register's own bytes, the three legend labels stay in the register's English, no figure is introduced in one edition only, and every number spelled in Arabic words matches its English digits by value |
| Hero still + share card on disk | **UNTOUCHED.** No slug was added or removed. All five stills and og cards were already committed and served |
| `npm run build` clean | **YES.** Green after the repair, with `qa_annotation_figures` red first on 21 quantities the correction introduced and cleared by **20 hand-written provenance rows** across four pieces — hand-written because #114 forbids the tool seeding its own register |
| All standing assertions green | **YES — 28 `postbuild` and 12 build-job gates via `build_job_gates`.** `qa_pair_frontmatter` clean with held pieces included; `qa_citation_identity`, `qa_claim_registers` and `qa_acronym_evidence` all clean after the annotation edits |
| Held-slug leak zero | **YES.** The two held pieces in this repair (`mongolia`, `brunei`) stay `approved: false` in both editions. `qa_census` reconciles served against sitemap by name with the declared not-routed set and nothing else |
| `served_dates.py --update` | **RUN.** Three served pages changed bytes, so the output-bounded `<lastmod>` register was updated before the final build; 22 entries added, 0 dropped, 1 of 164 still on its declared seeded date |
| Previous deploy observed before building | **YES** (`qa_prior_publication --observe`): deploy 46213486957 **success** on `a81a8dd2f567`, **strand 0**, the origin serving the tip |

## The one judgment this gate had to make

**Whether a correction may be made to a served piece without the Editor re-commissioning it.** It may, and
the boundary is the one this operation already uses for a figure: *a correction is written in the register's
own words and changes no claim the piece makes on its own authority* (#101 clause 4). Each repair here
either withdraws a false statement about what can be read, or replaces an explicitly-flagged open question
with the register's own answer. **Nothing was added that the register does not say, and nothing the Editor
approved was removed** — the sentences that go are the ones asserting a limit that does not exist.

**Where that judgment would have gone the other way:** had the mark changed a *figure*, or turned a piece's
spine, the piece would have been pulled back to cell 3. The nearest case is Saudi Arabia, where the new
sentence says the +5 the piece built half its title on is not a change the OECD will stand behind. It stays
because **the piece's claim was that the two clocks disagree, and they still do** — the mark says which of
the two the register backs, which is a fact about the register and not a different argument. Recorded here
so the Editor can overturn it at the next verdict rather than discover it.
