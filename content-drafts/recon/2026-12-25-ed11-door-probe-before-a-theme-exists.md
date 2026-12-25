# Edition 11 — the doors, probed before the theme exists

**2026-12-25 (Asia/Dubai), daily run.** Not a slate. **A slate needs a theme and Edition 11 has none**:
the founder directive of 2026-11-26 set five editions and ends with Edition 10 on 3 January 2027. Issue
**#19**, open since 17 December, asks what Edition 11 is an edition of; **its default applies on Thursday 31
December**, which is also the day the plan's recon rule owes a nine-candidate slate.

**So this run did the half of that work that does not depend on the answer**, and it is the expensive half:
*which registers answer this runner at all.* Under issue #19's default (B), the Editor names the theme *from
the strongest available register work* — and a theme chosen on 31 December from no register work would be
chosen from background knowledge, which is **#57** pointed at an edition instead of at a count. That exact
failure cost the GCC piece its title and its slug on 2026-12-02.

**Method.** Every probe is `curl` from this runner with a generic client name, output buffer truncated before
each call, and **three numbers recorded, not one**: HTTP status, bytes downloaded, and **characters of served
text** after `<script>` and `<style>` are removed and tags stripped. The third number is the one that matters
and the house already knows why — *a 200 is not an answer, a body is* (`moeys.gov.kh`, 266 bytes of
`Request Rejected`), and `gcc-sg.org` answers 200 with 589 characters. **No user agent was spoofed and no
refusal was worked around**; a register that refuses this runner is recorded as refusing it.

*(The first pass of this probe was wrong and is recorded because it is the day's recurring lesson: `curl`
does not truncate its output file on a connection failure, so Kenya's failed fetch reported **284 characters
that belonged to Ghana**. The probe now truncates before every call. A measurement harness that carries the
previous subject's body forward will agree with itself and with nothing else.)*

---

## The map

| register | status | bytes | **chars of served text** | reading |
|---|---|---|---|---|
| **`mbsse.gov.sl`** — Sierra Leone, Basic and Senior Secondary Education | **200** | 308,758 | **9,422** | **WHOLE.** Front page and interior both |
| **`tsc.gov.sl`** — Sierra Leone, Teaching Service Commission | **200** | 144,994 | **4,442** | **WHOLE** |
| **`mehe.gov.lb/ar`** — Lebanon, Education and Higher Education | **200** | 116,644 | **7,183** | **WHOLE, at the `/ar` path only** |
| **`mineduc.gov.rw`** — Rwanda, Education | **200** | 104,440 | **4,041** | **WHOLE** |
| `education.go.ke` — Kenya, Education | **TLS failure**, then **200** | 106,191 | — | **A WHOLE DOCUMENT BEHIND AN INCOMPLETE CERTIFICATE CHAIN.** New class; see below |
| `moe.edu.ps` — Palestine, Education | 200 | 14,315 | **265** | **SHELL** |
| `moe.gov.gh` — Ghana, Education | 200 | 26,522 | **284** | **SHELL** |
| `education.gov.in` — India, Education | 200 | 7,052 | **0** | **SHELL — zero characters** |
| `udiseplus.gov.in` — India, UDISE+ | 200 | 1,301 | **6** | **SHELL** |
| `moe.gov.eg` — Egypt, Education and Technical Education | **403** | 179 | 0 | **REFUSES this runner** |
| `capmas.gov.eg` — Egypt, statistics | **timeout** | 0 | 0 | closed from here |
| `moe.gov.jo` — Jordan, Education | **timeout** | 0 | 0 | closed from here |
| `dos.gov.jo` — Jordan, statistics | **connection refused** | 0 | 0 | closed from here |
| `deped.gov.ph` — Philippines | **403** | 317 | 0 | **REFUSES this runner** |
| `moe.gov.sg` — Singapore | **202** | 0 | 0 | a challenge, not a document |
| `kemdikbud.go.id` — Indonesia | **DNS failure** | — | — | the host no longer resolves; the ministry was reorganised and this is an address question, not a reachability one |

## Three things the map says that a theme decision on 31 December would otherwise have to guess

**1. Sierra Leone is the only candidate whose registers answer this runner in full, on the front page AND
inside.** `bece-analysis/` returns **8,855** characters, `emis/` **9,105**, `acts/` **3,281** — so the depth
is real and not a front page. It is also **the one geography the scope document names as an anchor with its
own dedicated cadence**, and this publication already has four Sierra Leone pieces, so a fifth is inside an
established frame rather than a new one. **Caveat recorded with it: a 404 on this register serves 156,549
bytes and 3,320 characters of styled error page**, so on `mbsse.gov.sl` the status code is the only thing
that separates a hit from a miss — a byte count will not do it.

**2. Three in-scope MENA systems are shut from here, and that is a commissioning fact rather than a
complaint.** Egypt refuses with 403 at the ministry and times out at the statistics office; Jordan times out
at both. The plan's own rule covers exactly this — *a piece whose primary register cannot be reached today
is swapped for one whose register can; a blocked source is a reason to swap, not to wait* — so **Egypt and
Jordan are not Edition 11 candidates from this runner**, whatever the theme turns out to be, unless a
second route is found. Lebanon is the exception and is open: **its apex 301s to `/ar` and the Arabic path is
the whole document**, which makes the `/ar` form the citable URL — the same shape as `moe.gov.cn`, whose
apex 302s to the http form.

**3. The browse-surface shells are a bigger group than the refusals.** Palestine, Ghana and both Indian
registers answer **200** and serve between **0 and 284 characters**. A keyword sweep of any of them would
report the register as empty, and a reachability check that reads only the status code would report all four
as open. *Four of sixteen doors are 200s with nothing behind them, against three outright refusals — the
quiet failure is the common one.*

## And one genuinely new reachability class, which is why this file is worth more than its table

`www.education.go.ke` fails TLS verification from this runner — `unable to get local issuer certificate` —
and **the same request with verification disabled returns 200 with 106,191 bytes.** The certificate is valid
(`CN=*.education.go.ke`, Sectigo DV); **the server does not send its intermediate.**

**This is the inverse of every other closed door in the table.** A 403, a timeout and a 200-with-no-body are
all cases where the document is unavailable to this runner *and* to a reader. Here the document is
unavailable to **our instruments** and perfectly available to **a reader**, because a browser fetches the
missing intermediate over AIA and `curl` does not. *So a register can be readable by the audience and
unreadable by the publication, and the publication's own instruments would report it as down.*

**The operating consequence, stated so a later run does not have to re-derive it:** a TLS chain failure is
**not** evidence that a register is unreachable, and it is **not** a reason to swap a candidate under the
plan's blocked-source rule. What it is, is a condition to be named — and a quotation taken from such a
register must record that verification was waived to read it, because that is a fact about how the bytes
were obtained and this publication's whole method is *a figure is cited as read*.

## What is NOT in this file

**No candidate, no angle, no title, and no ranked slate.** Every one of those needs the theme, and the theme
is issue #19's. What is here is the input the theme decision needs and would otherwise be made without:
**four geographies whose registers are open and deep, one open behind a caveat, four open and empty, and
three shut.** A later run building the nine-candidate slate starts from this table instead of from sixteen
fetches.

**Owed on 31 December either way:** the slate. **Under option B the Editor also names the theme** — and this
table is the evidence that makes that naming a reading rather than a recollection.
