# A digest is stable inside a window, and a window is not a handle

**Ruling #171. Filed 2026-12-09 (Asia/Dubai) by the daily run, out of cell 6 of
`2026-12-09-brazil-alfabetiza-four-dead-links` (Edition 08, row 3).**
**Family: reachability** — *whether the number can be read at all*, asked about our own citation rather
than about somebody else's page. **That family keeps no running member count**, so the conditional fifth
home of the filing rule was evaluated and correctly declined; the unconditional fifth, the
assertion-discipline family's ratio denominator, moved with the range.

**Extends ruling #167** — *a digest promises reproducibility and a page that moves cannot keep it* — in the
direction #167 did not look.

---

## The rule

**A DIGEST QUOTED BESIDE A CITATION IS AN OFFER TO REPRODUCE A FETCH, AND THE OFFER IS BOUNDED BY A
WINDOW THAT NOBODY MEASURED. STABILITY OBSERVED INSIDE ONE WINDOW IS A PROPERTY OF THE WINDOW AND NOT OF
THE HANDLE**, so a digest is quotable with the hour it was taken or it is not quotable at all.

Three limbs, and the second is the one with teeth.

1. **Narrowing the operand does not make a digest permanent.** #167's repair, adopted and working, is to
   quote a *region* of a page rather than the whole document when the document's length moves between
   readings. It is the right repair and it buys reproducibility **within a session**, not across days.
2. **When a re-measurement disagrees with a recorded one, clear your own instrument before you accuse the
   register, and clear it in two directions.** (a) Show the fresh readings agree *with each other* — if
   they do not, you have measured your own asking and not the document. (b) **Enumerate every candidate
   boundary definition of the region and show that none of them reproduces the recorded figure.** A region
   is cut by a desk, and two desks cutting the same element differently will disagree by a constant that
   looks exactly like a page that changed.
3. **Having established that it moved, do not then assert WHY.** Test the obvious mechanism, record the
   test, and stop. The absence of a located cause is a fact about the reading and is cheap to write down;
   a mechanism inferred from a delta is a claim about somebody else's deployment.

## The case

The piece is about a federal register whose own links do not reach its own content, and its method rests
on region digests, because every one of the seven pages behind it changes length between readings. Cells
2 and 3 measured six regions — **seven readings of the two central pages, on two independently routed
clients** — and every reading agreed, byte for byte. Both cells wrote the digests into the served
annotations in both editions, with the words *the region is stable in all seven*.

Cell 6 re-took them about twelve hours later. **All six had moved.**

| region | morning, 7 readings / 2 clients | evening, cell 6 | delta |
|---|---|---|---|
| area page | 32,297 B · `6902c7dbe02655e1` | **32,372 B · `89e9f9dd67e3bf82`** | +75 |
| news item | 17,426 B | **17,634 B** | +208 |
| method page | 11,176 B | **11,273 B** | +97 |
| results page | 10,122 B | **10,198 B** | +76 |
| FAQ | 16,087 B | **16,224 B** | +137 |
| leadership register | 335,464 B | **336,685 B** | +1,221 |

**Limb 2(a).** Four fresh readings of the area page one minute apart: **32,372 bytes and one digest,
four times.** The evening figure is as stable inside its window as the morning figure was inside its own,
which is what makes the finding a statement about windows rather than about noise.

**Limb 2(b), and it is the limb that nearly produced a false report.** The region is `<main
id="main-content">` … `</main>`, and three desks could cut it three ways. Computed on the same bytes: the
opening tag is **24** bytes and the closing **7**, giving **32,341** (inner text only), **32,348** (inner
plus the closing tag) and **32,372** (the element entire). The morning figure is **32,297**. *No boundary
definition reproduces it*, so the difference is not an artefact of where this desk cuts the element — and
a verdict that skipped this step would have been a coin toss between *the register moved* and *my
extraction is not theirs*, with nothing in the output to tell them apart.

**Limb 3.** The obvious mechanism — a site-wide template change inside `main`, adding a constant per
element — was tested and **rejected**: the delta is **2.7 to 9.7 bytes per anchor** and **0.37 to 1.56
bytes per tag** across the six regions, neither of which is a constant. The regions carry no nonce, no
`data-cfemail` payload and no build token of the kind Edition 08's row 1 found on a different
government register. **So what changed inside the region was not located, and both editions now say so.**
Nothing the piece claims is falsified by any of it: the four date stamps did not move, every quoted span
still fires, and the link population is unchanged.

## What was wrong, exactly

Not a figure. **A framing.** An annotation that calls a digest *stable in all seven readings* invites the
reader to re-take it, and a reader re-taking it the next day gets a different number and concludes the
publication misreported its own fetch. The repair, applied in both editions in the run that found it, is
to carry the re-measurement **with its hour**, to keep the morning figures as the record of the morning,
and to say in the annotation that the handle is dated.

## What this does NOT claim

- **Not that region digests should be dropped.** They are the only reproducible operand these seven pages
  offer, and within a session they reproduce across two clients. The claim is about their advertised
  scope.
- **Not that this register is unreliable.** Its dates, its quotations and its link structure all
  reproduced exactly at a second desk twelve hours later. Only the byte counts moved.
- **Not a rule about how often to re-measure.** One re-reading at the next cell is what caught this, and
  that is already the pipeline's shape; nothing here asks for a schedule.

## Where it binds

- **Any annotation that quotes a digest** — EN or AR — carries the hour of the reading, not only the day.
- **Any cell that re-takes a recorded digest** runs limb 2 before writing a disagreement down.
- **Any run tempted to explain a delta** writes the test it ran and the hypothesis it rejected, and stops
  there.
