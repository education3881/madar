# Edition 08, candidate G — Dominican Republic: a dated door-walk, and a candidate NOT commissioned

Walked by the **evening content run of 2026-12-10**, in the last half-hour of its envelope, after the
board's other six rows were all past cell 4 and none of their next cells was available to this run.
**The candidate is NOT commissioned and the reason is in section 4.**

## 1. Every door, with today's numbers

| route | status | bytes | extracted characters |
|---|---|---|---|
| `https://www.ministeriodeeducacion.gob.do/` | **200** | 94,567 | 6,931 |
| `…/servicios/padres-y-alumnos/consulta-resultados-de-pruebas-nacionales` | **200** | 82,476 | 6,393 |
| `…/comunicaciones/noticias` (the news index) | **200** | 73,092 | — |
| `…/comunicaciones/noticias/<slug>` × 3 tested | **200** | 85,469 / 86,331 / 88,181 | — |
| `…/transparencia` | **301** | 263 | 69 — `301 Moved Permanently … The document has moved here` |
| `…/noticias` | **404** | 57,551 | 3,724 |

**The register is healthy on every route it actually uses.** The apex carries **eight**
`/comunicaciones/noticias/` links, seven items and a `/todas`, and the three tested all answer 200.
The slate's 12-08 reading at 95,126 bytes is 559 bytes from today's 94,567, so the page is live and
moving.

## 2. The Editor's standing condition is MET here, which no other Edition 08 row can say

`De Camps` appears in the apex's bytes twice, in the link and title of
*Presidente Abinader y ministro De Camps comparten almuerzo navideño con 400 estudiantes del Gran
Santo Domingo*. **Six rows of this edition have hunted a named human with a post and four of them
failed** — Costa Rica walked seven paths on `mep.go.cr` and found none, and Peru found two only
because `gob.pe` hosts a directory of officials. This register names its minister on its front page.

*A named official in a story about a Christmas lunch is the DECORATIVE presence Test 2 excludes, so
this is not yet the condition met — it is the condition reachable, which is more than four rows of
this edition had.*

## 3. Three times my own instruments were wrong about this register in twenty minutes

**(a) I reported the front page as navigation furniture with no dated items.** 6,931 characters, zero
occurrences of `diciembre`, zero of `De Camps` — against the slate's reading of dated items on five
December dates. **The slate was right and my reader was wrong:** the news items' text lives in `title=`
attributes and in `href` slugs, and a tag-stripper removes both by design. *#163 pointed at my own
code for the fourth time today: an instrument's silence about a property it does not extract is not
evidence the property is absent. The slate's own 12-08 entry warned, in writing, that no candidate may
rest on a boolean a run wrote in the same minute it believed it — and this run wrote one anyway.*

**(b) I then reported that the news INDEX 404s while items are linked from the apex**, which would
have been a structural finding, with `/noticias` answering 404 at 57,551 bytes. **`/noticias` is not
the register's news path.** The real route is `/comunicaciones/noticias`, which answers **200 at
73,092 bytes**.

**(c) And I tested one item page at the wrong path and got 404 at the same 57,551 bytes**, which read
exactly like confirmation of (b). The correct routes answer 200 at 85–88 KB. **A fabricated defect
reads exactly like a found one**, and this one was self-reinforcing: a wrong path produces a soft 404
of identical size on every route, so two readings AGREED with each other and both were measurements of
my own URL.

*Three defects, one cause: a path asserted from a link's visible shape rather than copied from the
link. The repair each time was to read the `href` out of the bytes.*

## 4. Why it is NOT commissioned

**No finding is isolated.** The slate said so on 12-08 — *the register is rich and the angle is not
chosen* — and twenty minutes of walking has not chosen one. What this run has is a healthy register
with a `3ra convocatoria` thread, a `Calendario Escolar 2026-2027` PDF this runner cannot read as
text, and a minister named in a Christmas-lunch headline.

**With 28 minutes of envelope left, a commission here would be a brief written to fit the time
remaining.** The non-negotiable is *hold a piece rather than ship it thin*, and a brief is the cell
that decides what every later cell is allowed to say: **a thin cell 1 is not a cheap cell 1, it is a
constraint on seven cells that cost more.**

So this is recon and not a commission, and the next commissioning run gets a **dated** reading rather
than a two-day-old slate claim plus three of this desk's own fabrications.

## 5. What the next run should do with it

1. **Read `/comunicaciones/noticias` and `/comunicaciones/noticias/todas` in full.** Seven items on
   the apex is a front-page window, not the register's population; the index will give the publication
   cadence the slate was reaching for.
2. **Pull the `3ra convocatoria` thread.** `consulta-resultados-de-pruebas-nacionales` carries
   `convocatoria` four times and `3ra convocatoria` once. If the national examination has three
   sittings a year, how the register describes the differences between them is a piece.
3. **Do not cite anything inside the school-calendar PDF.** This runner has no PDF extraction, which
   is the same risk the slate attached to Colombia. A figure inside an unread 2.2 MB object is a
   figure composed from a filename.
4. **Copy every path out of an `href`.** Three of this run's twenty minutes went on a URL this desk
   inferred from a slug.
