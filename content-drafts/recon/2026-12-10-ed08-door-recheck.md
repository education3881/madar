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
