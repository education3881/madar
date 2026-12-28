# Edition 11 — the door census, taken three days before the slate is owed

**2026-12-28, daily run, after the day's third ship.** Every figure below was read from this runner today,
with a generic browser client name, and every status code is paired with the body behind it.

**WHY THIS ARTEFACT EXISTS AND WHY IT NAMES NO THEME.** The plan's recon rule owes Edition 11 a slate of nine
candidates by **Thursday 31 December**, and the window opens **Monday 4 January**. Issue **#19** asks the
founder what Edition 11 is an edition of; its stated default is **B** — the Editor names the theme from the
strongest available register work — applied on 31 December if the issue is silent. **Under B the recon comes
before the theme, which inverts the usual order and is the right order:** a slate built from what the
registers can actually support is the evidence the theme is chosen from. So this census measures **doors**,
not angles, and it is useful under A, B or C.

**NO WEEKLY REVIEW RUNS ON 31 DECEMBER.** The obligation therefore falls to a daily or content run, and this
is the first instalment of it.

## 1 · The doors, walked

Twelve education ministries and authorities across the in-scope perimeter — the GCC six carry the calendar
weight, the non-GCC MENA six are fully in scope. Each row: the apex or the stated default page, followed
with redirects, 30-second ceiling, body measured in **binary** and served text extracted by stripping
`script`, `style`, `noscript`, `template` and comments, replacing every remaining tag with nothing, then
unescaping entities and collapsing whitespace.

| Register | Address walked | http | bytes | served text | reading |
|---|---|---|---|---|---|
| **Saudi MoE** | `moe.gov.sa/en/Pages/default.aspx` → `moe.gov.sa/en` | **200** | **468,650** | **26,774 chars** | **the deepest door in the census, and it answers in English** |
| **Bahrain MoE** | `www.moe.gov.bh/` → `moe.gov.bh/` | **200** | **449,752** | **14,097 chars** | whole, Arabic |
| **Syria MoE** | `moed.gov.sy/` | **200** | **174,397** | **65 chars** | **a client-rendered shell** — the whole served text is «بوابة الخدمات الحكومية / جاري تحميل البيانات / الرجاء الانتظار لحظات...» |
| **Bahrain BQA** | `www.bqa.gov.bh/En/Pages/default.aspx` → apex | **200** | **136,506** | **2,595 chars** | whole, English |
| **Qatar MoEHE** | `www.edu.gov.qa/en/Pages/default.aspx` | **404** | **527** | **27 chars** | the English default page is **dead**; see row below |
| **Qatar MoEHE** | `www.edu.gov.qa/` → **`/ar/`** | **200** | **122,962** | — | **the apex redirects to the ARABIC edition**, so the register's default language is Arabic and its English default path 404s |
| **Kuwait MoE** | `www.moe.edu.kw/` | **200** | **247,679** | **8,585 chars** | whole, Arabic |
| **Lebanon MEHE** | `www.mehe.gov.lb/` → **`/ar`** | **200** | **116,761** | **7,013 chars** | whole, Arabic; the apex redirects to the Arabic edition |
| **Oman MoE** | `www.moe.gov.om/` → `moe.gov.om/` | **200** | **77** | **ZERO chars** | **a 200 that is not an answer.** `/sitemap.xml` and `/en/home` both **404 at 1,245 bytes** |
| **Egypt MoE** | `moe.gov.eg/` | **403** | **581** | 66 chars | *403 Forbidden · Microsoft-Azure-Application-Gateway/v2* — refused with a browser client name, so it is not the client name |
| **Iraq MoE** | `www.moedu.gov.iq/` — no DNS record; `moedu.gov.iq/` | **403** | 4,553 | — | **redirected OFF the ministry's domain** to `securegateway.com/msg/sg_err.php?err=14` — refused by an intermediary and not by the ministry |
| **Saudi ETEC** | `etec.gov.sa/en` | **timeout** | 0 | — | 25 s and 30 s, **two probes** |
| **Jordan MoE** | `moe.gov.jo/`, then `/ar` | **timeout** | 0 | — | 25 s and 30 s, **two probes** |

**Four shapes this operation already has names for recur here, which is the census's cheapest yield.**
Oman is the `moeys.gov.kh` shape — *a status code is not an answer, a body is* — and the third register in
this operation's record to serve a 200 with under a hundred characters behind it, after `abegs.org` at 79
and `gcc-sg.org` at 589. Syria is the `eec.mn` and `moe.gov.cn` shape — **a front-page keyword sweep would
call this register empty, and its own index says otherwise two sections below.** Egypt and Iraq are
refusals, and the Iraq one is worth separating: the ministry's own domain hands this runner to a third-party
gateway, so **the refusal is an intermediary's and the register has not been reached at all.**
**Two timeouts are not two deaths** (#20) and are recorded as two probes, not as a disposition.

## 2 · The machine-readable indices

| Register | `/sitemap.xml` | bytes | `<url>` | distinct `<loc>` | `<lastmod>` |
|---|---|---|---|---|---|
| **Saudi MoE** | **200** | **1,367,105** | **6,013** | **6,013** | **5,048** |
| **Bahrain MoE** | **200** | 25,551 | **148** | 148 | **148** |
| **Kuwait MoE** | **200** | 6,648 | **43** | 43 | **1** |
| **Syria MoE** | **200** | 2,768 | **18** | 18 | **18** |
| **Lebanon MEHE** | **404** | **43,954** | **0** | 0 | 0 |
| **Oman MoE** | **404** | 1,245 | — | — | — |

**TWO OF THESE ROWS REPRODUCE A FIGURE THIS PUBLICATION ALREADY SERVES, WHICH IS THE CONTROL AND NOT THE
FINDING.** `2026-12-02-gcc-three-ministries-none-of-eleven-tables` read Bahrain at **148 declared** and
Kuwait at **43**, four weeks ago. **Both reproduce exactly today** — and the new fact sits beside Kuwait's:
**42 of its 43 declared addresses carry no `<lastmod>` at all**, where Bahrain's 148 carry 148.

**Lebanon's is a 404 that serves 43,954 bytes and contains zero `<url>`, zero `<loc>` and zero `<sitemap>`
elements** — an HTML error page under an `.xml` path. *A register that answers a machine-readable request
with a human-readable refusal has not declined; it has answered the wrong question.*

**And Syria's shell declares eighteen addresses with eighteen dates.** A register whose entire front page is
sixty-five characters of *loading, please wait* publishes a machine-readable index of itself. *The door that
looks shut from the front is open from the side, which is #163 with a different instrument: the front page's
silence is a property of the renderer, not of the register.*

## 3 · The strongest candidate the census found, anchored and controlled today

**`moe.gov.sa/sitemap.xml` declares 6,013 addresses and NOT ONE OF THEM RESOLVES.**

| measured | |
|---|---|
| served from | `https://moe.gov.sa/sitemap.xml`, **http 200, 1,367,105 bytes** |
| declared addresses | **6,013 `<url>` blocks, 6,013 distinct `<loc>`** |
| scheme | **`http` on 6,013 of 6,013 — zero `https`** |
| host | **`portal-new.moe.gov.sa` on 6,013 of 6,013 — zero on the host that serves the index** |
| that host | **NO DNS RECORD from this runner.** Control: `moe.gov.sa` resolves, `www.moe.gov.sa` resolves, `portal-new.moe.gov.sa` and `portal.moe.gov.sa` do not |
| language split | **5,585 under `/ar` against 428 under `/en`** — **thirteen Arabic addresses for every English one**, 92.9% to 7.1% |
| dated | **5,048 of 6,013 carry a `<lastmod>`; 965 carry none** |
| the dates | **2008-05-28 to 2026-12-22**, eighteen and a half years in one index — and **2020 holds 54** against 2019's 540 and 2021's 490, a one-tenth trough in the pandemic year |

**THE CONTROL THAT MAKES IT A FINDING RATHER THAN A DNS COMPLAINT WAS RUN BEFORE THIS WAS WRITTEN DOWN.**
Eight declared addresses were sampled at random with a fixed seed, four `/en` and four `/ar`. **All eight
fail to resolve at the declared host. All eight of the SAME PATHS answer 200 on the host that serves the
index**, `https://moe.gov.sa`, at 222,665 to 234,673 bytes each, in both languages. **So the documents
exist and the index points at none of them: it is right about every path and wrong about the host and the
scheme in all 6,013 entries.**

*A ministry's machine-readable index is the one document that tells a machine where everything is, and this
one sends it to a host that does not exist. Nothing a reader does reveals that, and nothing a front-page
sweep reveals it either — the apex answers 200 with 26,774 characters of English.*

**What it is NOT, stated so the drafting brief inherits the boundary:** this is **not** a claim that the
register is unreachable, and **not** a claim about why the host is named. The 6,013 paths serve on the apex;
no intent is inferred from a hostname; and the `portal-new` prefix is reported as the string the index
carries, nothing more. **It is also not yet a claim about the English share of the register** — 428 of 6,013
is a property of the INDEX, and whether the apex serves more English than its own index declares is a second
measurement this census did not take.

## 4 · What the slate still owes

**Two candidates are anchored** — the Saudi index above, and the Qatar pair whose apex redirects to Arabic
while the English default path 404s. **Seven are still owed by Thursday.** Nothing is blocked by a theme.

Three doors need one more probe each before any candidate rests on them: **Saudi ETEC** and **Jordan MoE**
(two timeouts each, so a third probe decides), and **Egypt MoE** (403 from a gateway — worth one attempt at a
sub-path, since the apex refusal may not be the register's).

**Three doors are shut for now and should not be planned against:** Oman (200 at 77 bytes, both alternative
paths 404), Iraq (handed to a third-party gateway), and Lebanon's machine-readable half (a 404 with 44 KB
behind it) — though Lebanon's **human** half answers at 7,013 characters and is a usable register.

*Pick the candidate whose sources are already open. A blocked source is a reason to swap, not to wait.*
