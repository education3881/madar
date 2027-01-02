# Edition 11's fifth row — three candidates walked at cell 1, three dispositions, none commissioned

**2027-01-02 (Asia/Dubai), the first content run of the Dubai day, 01:1x–01:5xZ = 05:1x–05:5x +04.**
This run's content work after shipping Edition 10's tenth was to commission Edition 11's **fifth** row.
The board holds **four** Edition 11 rows against a floor of six — three at 7 of 8
(`2026-12-31-kuwait-moe-forty-two-routes-no-dates`, `2026-12-31-maldives-moe-ninety-four-years-seven-names`,
`2026-12-31-oman-moe-seventy-seven-bytes-two-versions`, all derived from disk, not recalled) and
`2027-01-01-bahrain-two-registers-opposite-halves` at 4 of 8 after this run's own cells 3 and 4.

**Three candidates were walked and every one of them refused at cell 1, each for a different reason, and
two of the three refusals were invisible to the slate four days ago.** Nothing was commissioned. The
evidence is here so the next run commissions in its first ten minutes instead of spending an hour
rediscovering two dead doors.

---

## 1 · THE HEADLINE: TWO OF THE THREE UNSPENT CANDIDATES REST ON REGISTERS THAT DO NOT OPEN A SOCKET TO THIS DESK

Both were anchored on **2026-12-29** with two readings each. Four days later neither answers, **and they fail
in two different ways that a status-code sweep records identically as nothing.**

| | `maorif.tj` (candidate 5) | `www.moe.gov.mm` (candidate 4) |
|---|---|---|
| DNS | **resolves**, A `217.11.187.206` | **resolves**, A `203.81.89.241` (apex identical) |
| TCP 443 | **TIMEOUT** — no response, exit 124 at 12 s | **REFUSED** — RST in **under 1 s** |
| TCP 80 | **TIMEOUT** | **REFUSED** |
| `https://` via curl | **timeout at 40 s, ×12 probes** | `(7) Could not connect`, 0.9–1.1 s, ×3 |
| `http://` via curl | not reached | `(7) Could not connect`, 0.8 s |
| probes | **14** across ~14 minutes | **7** across ~3 minutes |
| second probe, 01:44:15Z | status `000` | status `000` |

**The same-minute control is in both readings**: `bqa.gov.bh` resolved and opened TCP 443 immediately in the
same minute as each diagnosis, and answered 200/301 over HTTPS, so outbound networking from this runner was
working throughout. *The 12-29 readings were real; this is not a retraction of them.*

**AND THE DISTINCTION IS THE THING TO CARRY.** A **refusal** arrives in under a second and is a host that is
up and saying no — or an intermediary sending RST on its behalf. A **timeout** is no answer at all: nothing
on the other end completes a handshake. Both are reported by `curl -w '%{http_code}'` as `000` and by a
status-code sweep as a blank cell. *The 12-30 recon earned `a refusal that names a product is not the
register saying no`; this pair narrows it one turn further — a refusal and a silence are different facts
about a host, and the instrument that prints them both as nothing is the instrument every door census in
this operation has used.* Recorded because the 12-28 census's own standing rule — **two timeouts are not two
deaths** (#20) — cuts both ways: fourteen timeouts are not a death either, and what they are is *a candidate
that cannot be drafted today*.

### 1a · The Kyrgyz half, which DOES answer, and reproduces to the byte

Candidate 5 is two registers read against each other and its own §0 says neither half is a finding alone.
**The Kyrgyz half is confirmed on a different date and the confirmation is exact:**

| | 2026-12-29 | 2027-01-02 |
|---|---|---|
| `edu.gov.kg/` | 200, **62,135 B**, `lang="ky"` | 200, **62,135 B**, `lang="ky"` |
| title | `Кыргыз Республикасынын агартуу министрлиги` | identical |
| `hreflang` | **0** | **0** |
| distinct hrefs | 101 | **101** (118 total against 117) |
| «Башка тилде» dropdown | one entry, `Русский` → `/lang/ru/` | identical |
| `/lang/ru/`, `/lang/ky/`, `/lang/en/` | 302, 0-byte body, `Location: /` | **identical, all three** |
| cookie the **Russian** switch sets | `django_language=ky` | **`django_language=ky`** |
| apex after the Russian switch | 62,135 B, `lang="ky"` | **62,135 B, `lang="ky"`** |
| `Accept-Language: ru-RU` / `en-US` | 62,135 B | **62,135 B each** |
| `/sitemap.xml`, `/ru/`, `/ky/` | 404 at 29,264 B | **404 at 29,264 B each** |

**The 12-29 reading's own §3 caveat did not even bite**: that reading warned the byte count would differ by
the two bytes of a page-view counter, and today's is identical. *An equality claim that names what varies is
not weakened when nothing varies; it is the only kind of equality claim that can be checked at all.*

**So candidate 5 is HALF-ANCHORED AND NOT COMMISSIONABLE.** One register reproduces perfectly and the other
cannot be read. The finding is the inversion between them and half an inversion is not a finding.

---

## 2 · CANDIDATE 4's FRAMING IS FALSE, AND IT IS THE IRAQ ERROR WITH THE PRESCRIBED DERIVATION RUN CORRECTLY

Independent of reachability, the Myanmar candidate carries a claim three artefacts repeat — the slate's
state column, the recon's scope paragraph and its growth tie-break note: **"First piece on Myanmar — no
served piece carries that `country`."**

**The frontmatter half is TRUE and the editorial half is FALSE.**
`grep -l '^country: Myanmar' web/src/content/articles/` returns **zero files** — correct.
`grep -li 'myanmar' web/src/content/articles/` returns **nine**, and one of them is
**`2026-07-07-rohingya-myanmar-curriculum`**: `approved: true`, served, Edition 03, **Myanmar in its own
slug**, **Myanmar in its own dek** (*"Bangladesh chose Myanmar's curriculum for some 300,000 refugee
children"*), and the word occurring **13 times** in the file. Its `country` is **Bangladesh**.

So the true claim is: the first piece on **Myanmar's ministry**, the first to read a **Myanmar government
register**, and the first piece with Myanmar as a subject in **179 days**.

**THIS IS RULING-GRADE AND IT IS NOT THE IRAQ RULING REPEATED.** The Iraq row of 2026-12-01 asserted a
geography's coverage **from memory** and the lesson filed was that coverage *is derivable* — `grep -l
'^country: Iraq'` over one directory. **Here that exact prescribed derivation was run, and returned the
wrong answer**, because a geography's coverage is not a `country:` field: it lives in the body, the dek and
the slug, and a piece can be *about* Myanmar while being *filed under* Bangladesh. *The repair for an
assertion from memory was a derivation, and the derivation is narrower than the question it was prescribed
for.* **A facet is a frontmatter fact; coverage is a corpus fact, and the two needles are different.** The
growth tie-break's claim — Myanmar sits at zero pieces, so a first piece creates no browse facet — is
**unaffected and true**, because a facet genuinely is the frontmatter field.

**The finding itself is untouched**: nine Burmese addresses the ministry's own home page offers answer 404
while their nine English counterparts all serve, with four Burmese controls answering 200 and the one
available hypothesis refuted in the same run. When the host answers again, this candidate is commissionable
**with its framing corrected before it enters a brief**.

---

## 3 · PALESTINE MoEHE — REACHABLE, REPRODUCES TO THE BYTE, AND DECLINED ON THE CONDITION ITS OWN RECON SET

The 2026-12-30 sweep anchored `www.moe.edu.ps` with a condition written as a **commissioning** property:
*whoever commissions it re-reads the register's own news channel first and decides on what that channel says
on the day, not on this sweep's silence.* **This run is that run and the condition is now TESTED rather than
untested.**

**The 12-30 measurement reproduces exactly**: apex 200 at **14,315 bytes**, `lang="en"` **×2** over served
text that is entirely Arabic, `Mininstry` **×2** against `Ministry` **×1**.

**And the shell's 251 characters were a property of the shell, exactly as that recon predicted.** The apex is
a **splash page** — `landpageassets/`, `index.html`, an anchor `#clients` — offering two sector doors. The
ministry's real register is `https://www.moe.edu.ps/homemoe`: **200 at 27,574 bytes, 1,317 characters of
served text, and `<html lang="en">` again over wholly Arabic prose.** Two more findings arrive with it:
the apex's copyright line carries **no year** while `/homemoe`'s reads **`Copyright © 2025 moe.edu.ps`**, and
the contact block names **`moe.pna.ps`** — a different host — as «الموقع الالكتروني», the ministry's own
website.

**THE EDITORIAL READING, WITH BOTH HALVES OF THE EVIDENCE SO A LATER DESK CAN DISAGREE ON THE RECORD.**
The six most recent items in the register's own «الأخبار» channel, dated **2026-12-27 to 2026-12-30**, are
**ordinary ministry news** and **not one of them is a report of a child or a teacher killed**: a training on
access to inclusive and safe education, an educational leadership diploma, the honouring of retired staff,
the close of the first stage of a national knowledge competition in Gaza, a workshop series for new school
principals, and Arabic Language Day at a school. *So the 2026-12-04 objection's literal trigger — four of
five front-page items being such reports — does not recur.*

**It is declined anyway, and the reason is the chrome rather than the items.** `/homemoe` carries a standing,
labelled channel in its own front-page navigation — **«انتهاكات الاحتلال», *documentation and details of the
violations*, at `https://www.moe.edu.ps/prog/occupation-violations`** — and the candidate's finding is that
this ministry misspells its own name twice in a copyright line, declares English over Arabic, states a year
on one page and not another, and publishes no sitemap. **A piece resting on that page cannot carry that
finding and say nothing about what the same page's navigation is for.** That is the 2026-12-04 rule in its
own words: *the absence would be true and the sentence would be indecent* — and the rule's own second
sentence is that **tone is a commissioning property and not a review property**, which is why this is settled
here and not left for an Editor's verdict.

**This is not a closed door and it is not a retraction of the measurement.** The register answers, the
figures reproduce, and the material is real. What it needs is a **finding proportionate to the register**,
which is a different commission from this one — and the 12-04 precedent's own disposition applies: a
candidate of this kind is commissioned by a run that has it as its **first** job, not at minute fifty of one.

---

## 4 · DISPOSITION, AND WHAT THE NEXT RUN SHOULD DO FIRST

| candidate | state after today |
|---|---|
| **4 — Myanmar** | **BLOCKED ON REACHABILITY**, TCP refused, 7 probes. Framing corrected here; finding intact |
| **5 — Tajikistan / Kyrgyzstan** | **HALF-ANCHORED.** Kyrgyz half reproduces to the byte; Tajik half TCP timeout, 14 probes |
| **Palestine MoEHE** | **DECLINED AT COMMISSIONING** on tone, with the test run and both halves recorded |
| **3's six-register half** | **UNSPENT AND UNWALKED TODAY.** Now the only unspent candidate with no known obstacle |

**The fifth row's cheapest path is candidate 3's unspent six-register comparison** — the seven MENA
`<lastmod>` indices read against each other. Its obstacle is editorial rather than technical and is named
here rather than discovered later: **five of its seven registers are already the subject of a board row**
(`moe.gov.sa` → single S6, `edu.gov.qa` → S7, `moed.gov.sy` → S8, `moe.edu.kw` → Edition 11 row 1,
`moe.gov.bh` and `bqa.gov.bh` → Edition 11 row 4), so an Editor must decide whether a comparison across
seven indices is a finding of its own or a second reading of five pieces. **`mehe.gov.lb` is the only one of
the seven that no row touches.**

**A SIXTH row is also owed** and nothing on this slate is spare for it. **The honest report to the Editor is
that Edition 11's slate of nine has four unspent candidates on paper and, as of today, at most one that can
be drafted** — which is an argument for commissioning from a door walked this week rather than from a slate
anchored four days ago.

## 5 · What this file does NOT claim

1. **Not that either dead register is permanently dead.** Fourteen timeouts and seven refusals are this
   desk's observations across minutes on one date, with the control named. #20 binds here.
2. **Not that the 12-29 readings were wrong.** They were two readings each and this run's failure to
   reproduce them is a statement about reachability, not about what those bodies said.
3. **Not that the Palestinian register is unusable.** It answers, it reproduces, and the decline is about
   the proportion between a finding and its source, not about the source.
4. **Not a claim about any education system, any government or any political situation.** Every candidate's
   subject here is a register's account of itself.
