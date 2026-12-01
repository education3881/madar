# Growth — 2026-12-02. The rail cap is now binding, and it is binding by arithmetic

**One metrics read, taken from this repository with nobody's permission needed, as the CHARTER asks.**

## What was measured

Every served Edition 06 piece's `related:` block, read off disk after this morning's Brunei flip.

```
Ed06 served pieces ..................................... 10
unordered pairs within the edition ..................... 45
pairs with NO rail in either direction ................. 17   (38%)
pieces AT the proven cap of six rails ..................  7 of 10
pieces with room ....................................... UAE 5, Mongolia 5, Uruguay 4
total rails in the served corpus ....................... 239 over 55 pieces
```

## What it means, and the number that makes it a finding rather than a complaint

On **2026-11-27** the growth function amended the gate's rail step and measured the edition at **0 of 12
ordered pairs without a direct rail**. That was true, and the edition had five pieces. It now has ten, and
**38% of its internal pairs have no direct edge.**

**Nothing broke.** The arithmetic was always going to do this. Each piece carries at most **six** rails and
must spend some of them pointing *out* of the edition — at the older corpus, which is what a rail is
mostly for. Ten pieces on one subject in one week need 45 edges to be mutually railed and have 60 slots
total, most of them already committed. **Seven of the ten are full.**

The consequence is dated and concrete: **the next piece to flip,
`2026-11-30-georgia-pisa-2025-rank-not-in-the-chapter`, will find only three of its six targets able to
take a reciprocal edge** — and after that, essentially none. This morning's flip already paid it: Brunei
wrote 3 reciprocal edges and **declined 3 at the cap**, against Mongolia's 2-and-2 yesterday. *The decline
ratio is getting worse on every ship and it is the only trend on this board moving in the wrong direction.*

## The half that stops this being an alarm

**Every one of the 17 unconnected pairs is reachable in two clicks.** The editions hub at `/editions/`
links all ten Edition 06 pieces from one page, verified in this build's own `dist`. So what the cap costs
is a **direct edge**, not **reachability** — a reader who wants the Qatar piece from the Jordan piece
goes through the hub, and a crawler following the hub reaches all ten from any one of them in two hops.

*That distinction is the whole value of this read: a 38% figure about missing rails would be alarming if
rails were the only path, and they are not. The honest statement is that the edition is fully connected
through a hub and 62% connected directly.*

## What is NOT recommended, and why the restraint is the point

**Do not raise the cap.** Six was proved against a reader's attention, not against a graph's tidiness, and
a piece carrying ten rails serves a worse page to buy a better adjacency matrix. **Do not delete published
edges** to make room, which is the only other way a full piece takes a new rail — a published cross-link
is a promise.

**What is handed over, and to whom:** the cap is the **Editor's** to re-read, not Growth's to move. The
question for the Editor, stated so it can be answered by looking: *inside an edition that ships ten pieces
on one subject, is a rail to a sibling worth the same as a rail to the older corpus?* If it is not — and
the hub finding above suggests it is not — then the right rule is a **split allowance** (so many
within-edition rails, so many outward) rather than a bigger number. Raised here; not decided here.

## What this does not claim

No traffic figure. The site carries no third-party tracker by design, so this read is about the graph and
not about anybody's behaviour in it. Two clicks is a property of the markup, measured in `dist`; whether a
reader takes them is unmeasured and is said to be unmeasured.
