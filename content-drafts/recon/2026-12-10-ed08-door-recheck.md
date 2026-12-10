# Edition 08 — the slate's doors re-asked two days later · 2026-12-10

**Read direct from this runner on 2026-12-10 (Asia/Dubai), no archive in the loop, with the operation's own
source-check user agent (`Mozilla/5.0 (compatible; MadarSourceCheck/1.0; +https://education3881.github.io/madar/)`).**
Prompted by the morning content run needing the slate's **next commissionable candidate, D (Costa Rica)**,
and finding its door shut.

| candidate | URL | 12-08 (slate) | 12-10 (today) | verdict today |
|---|---|---|---|---|
| D Costa Rica | `https://www.mep.go.cr/` | 200, 151,749 B | **403, 5,655 B** | Cloudflare interstitial, `<title>` reading `Attention Required` then the vendor name, `noindex, nofollow` |
| D Costa Rica | `…/acerca-del-mep/analisis-estadistico/estadisticas-educativas` | 200, 234,017 B | **403, 5,655 B** | same interstitial, different digest (per-request nonce) |
| G Dominican Republic | `https://www.ministeriodeeducacion.gob.do/` | 200, 95,126 B | **500, 12,114 B** | origin error, 482 characters of body |
| G Dominican Republic | `…/consulta-resultados-de-pruebas-nacionales` | 200, 82,328 B | **500, 12,182 B** | origin error, 550 characters |
| F Colombia | `https://www.icfes.gov.co/` | 200, 513,563 B | **403, 118 B** | 27 characters |
| E Chile | `https://www.agenciaeducacion.cl/` | 200, 148,501 B | **200, 148,363 B** | whole; 3,410 characters extracted |
| E Chile | `…/resultados-educativos/` | 200, 110,935 B | **200, 111,026 B** | whole; 3,401 characters extracted |

**Two attempts were made on Costa Rica with two different user agents** — a descriptive bot string and the
operation's own `MadarSourceCheck` string — and both returned the same 403 with the same byte count. So the
refusal is not a reaction to one agent name, and nothing here distinguishes an edge rule from a block.

## What this is evidence of, and what it is not

**It is evidence about 2026-12-10 and about nothing else.** The slate's reading of 44 URLs across 18 hosts
on 2026-12-08 is correct as a statement about that morning; **three of its nine candidates' primary hosts
answer differently two days later, and the plan's swap rule is what carried the run forward** — *a piece
whose primary register cannot be reached today is swapped for one whose register can; a blocked source is a
reason to swap, not to wait.*

**None of the three becomes a door report, and none is dropped.** A 403 served by an edge and a 500 served
by an origin are both transient shapes; the slate's own closing line already said a timeout is a reason to
re-ask rather than a wall. **The next Edition 08 commissioning run asks all three again before it reaches
for candidate H or I.**

**The one thing worth carrying into the next slate:** *a reachability sweep is a measurement of the day it
was taken and not a property of the edition it was written for.* The slate's reachability section reads as
a standing fact about the edition's nine candidates, and two days of weather took a third of it. The cheap
repair is a date in the sentence, which that file already has; the expensive mistake would be a
commissioning run that treated the sweep as current and wrote a brief against a register it never opened.

---

## AMENDED THE SAME DAY BY THE RUN THAT WAS BOUND BY IT, AND THE AMENDMENT REVERSES ITS CLOSING JUDGMENT

**The three doors were asked again at 00:38 UTC on 2026-12-10, roughly six hours after the readings above,
with the same user agent.** The instruction this file wrote — *the next Edition 08 commissioning run asks
all three again before it reaches for candidate H or I* — was executed, and this is what it returned:

| candidate | URL | earlier today | six hours later | reading |
|---|---|---|---|---|
| D Costa Rica | `www.mep.go.cr/` | 403, 5,655 B | **403, 5,655 B** | byte-identical |
| D Costa Rica | `…/estadisticas-educativas` | 403, 5,655 B | **403, 5,655 B** | byte-identical |
| G Dominican Republic | `…gob.do/` | 500, 12,114 B | **500, 12,114 B** | byte-identical |
| G Dominican Republic | `…/consulta-resultados…` | 500, 12,182 B | **500, 12,155 B** | 27 bytes apart |
| F Colombia | `www.icfes.gov.co/` | 403, 118 B | **403, 118 B** | byte-identical, 27 characters |

**This file called all three transient shapes and said a timeout is a reason to re-ask rather than a wall.
Four of the five readings are BYTE-IDENTICAL six hours later, and the fifth differs by 27 bytes in a 500.**

**A 403 that is byte-identical across two readings is a rule and not a cloud.** The shape argument was
sound and the inference from it was not: *transient* and *stable* are claims about variance over time, and
this file asserted the first from a single reading each. **One observation cannot distinguish weather from
climate, and the cheap control — ask again later the same day — was available to the run that wrote the
sentence.**

**They are still not dropped**, because stability over six hours is not permanence either, and that is the
same discipline pointed the other way. **But the next slate must not inherit the word *transient*.** The
honest line for candidates D, G and F is: *refused this runner twice on 2026-12-10, byte-identically, with
two user agents tried on Costa Rica.*

**Candidate I was walked rather than ranked around**, this file's own closing argument being that both
halves of it deserve a commissioning run's first twenty minutes on paths rather than apexes:

| URL | result | reading |
|---|---|---|
| `pcentrales.anep.edu.uy/` | 200, 42,325 B | 2,327 characters — thin but real |
| `www.dgeip.edu.uy/` | **200, 293 B** | **FIVE characters** — the `abegs.org` shape at a third address |
| `www.anep.edu.uy/` | 200, 162,442 B | 4,349 characters, against the slate's 4,344 |
| `www.gob.mx/sep/prensa` | 404, 8,847 B | unchanged |
| `www.mejoredu.gob.mx/` | 404, 186,977 B | unchanged |

**So candidate H was commissioned**, as Edition 08 row 5:
`content-drafts/briefs/2026-12-10-peru-umc-named-and-refused-brief.md`. Its own door walk is in that brief
and it found a finding rather than a wall — **a ministry with no register of its own, a promoted `Pisa 2022`
link that is a hard 404, a measurement office whose host calls this reader an attack, and that office's head
named with her extension on a page that answers 200.**
