# Edition 11, the sixth row — eight doors walked, six refused, two answered

**Run:** the DAILY run of 2027-01-02 (Asia/Dubai). **Purpose:** commission Edition 11's sixth and last row
against the edition's floor of six. **Method:** every address fetched direct from this runner, each status
code paired with the length of the body behind it, no archive and no third-party summary in the path. Each
host was asked for its apex, its `robots.txt` and its `sitemap.xml`, and every host was asked in both its
bare and its `www.` form, so each register below was probed **six** times unless stated.

## 0 · WHY DOORS WERE WALKED AT ALL

`content-drafts/recon/2026-12-31-ed11-slate.md` delivered nine candidates and **has no spare left**.
Candidates 1, 2 and 3 are spent on singles; 6, 7, 8 and 9 are this edition's rows 4, 1, 2 and 3; candidate 4
is blocked on reachability and candidate 5's Tajik limb times out, both re-confirmed by the first content
run of this same Dubai day. Candidate 3's unspent six-register comparison is now spoken for in six of its
seven registers, row 5 having taken the seventh. **So the sixth row had to come from a door walked in this
run**, which is the argument that run made in writing.

## 1 · THE CENSUS

| Register | Apex | `/robots.txt` | `/sitemap.xml` | What answered |
|---|---|---|---|---|
| `moe.gov.jo` · `www.moe.gov.jo` | 000 | 000 | 000 | **nothing.** Six probes, 25 s each, no reply |
| `moe.gov.ae` · `www.moe.gov.ae` | 000 | 000 | 000 | **nothing.** Six probes |
| `moe.gov.lk` · `www.moe.gov.lk` | 000 | 000 | 000 | **nothing.** Six probes |
| `moe.gov.eg` | 403 · 581 | 403 · 581 | 403 · 581 | `Microsoft-Azure-Application-Gateway/v2` |
| `www.moe.gov.eg` | 301 · 195 | 301 · 195 | 301 · 195 | redirect to the apex form on all three paths |
| `epedu.gov.iq` · `www.epedu.gov.iq` | 403 · 5,662 | 403 · 4,548 | 403 · 5,662 | Cloudflare *Attention Required!* |
| `deped.gov.ph` · `www.deped.gov.ph` | 403 · 317 | 403 · 317 | 403 · 317 | identical 317 bytes on all six |
| **`www.moe.gov.bn`** | **200** | **404 · 548** | **301 → /wp-sitemap.xml** | **the register** |
| **`eec.mn`** | **200** | **200 · 1,248** | **404 · 8,388** | **the register** |

**Six refused, two answered.** Lengths in this table are single readings on one date and are recorded as
evidence of what refused, not published as properties of anything (#184).

## 2 · THE TWO REFUSALS THAT ARE NOT ONE REFUSAL

**A silence and a refusal are different facts about a host, and every door census this operation has ever
run prints both as a blank cell** — the first content run of this same day filed that sentence, and this
census is the first to act on it. Three registers returned **nothing**: no TCP reply within 25 seconds,
repeated six times each. Four returned a **403 with a body**, and the bodies differ in kind: Egypt's is a
gateway's own six-line error document, Iraq's is a challenge page whose length moves per request, the
Philippines' is an identical 317 bytes every time.

**And the Egyptian refusal was tested for a client-name cause and survives it.** `moe.gov.eg` answers 403 to
a browser client name at 581 bytes, **and 403 at 179 bytes to a client sending no name at all and to one
naming itself `curl`** — the length moves with the client and the refusal does not. That is the Bahraini
control of 2027-01-01 run in the opposite direction: there a client name turned a 403 into a 200, here it
turns a 581-byte refusal into a 179-byte one. **A client-name test is worth running on every 403, and it
answers differently on different hosts.**

## 3 · WHAT WAS COMMISSIONED

`2027-01-02-brunei-mongolia-index-and-instruction`, Edition 11's sixth row, at cell 1.
Brief: `content-drafts/briefs/2027-01-02-brunei-mongolia-index-and-instruction-brief.md`.
The two registers that answered hold **one half each of the pair a machine is given by convention** — Brunei
an index of 215 addresses with no instruction file, Mongolia an instruction file of 1,248 bytes with no
instruction in it and no index. Every figure, every control and every bound is in the brief.

## 4 · WHAT THIS CENSUS DOES NOT ESTABLISH

1. **Not that any refused register is unreachable in general.** Each is a reading from one runner on one
   date. A host that refuses this client may answer another.
2. **Not that any refused register lacks any file.** Nothing was read, so nothing is known.
3. **Not a ranking of registers by openness**, and no such sentence may reach a served body out of this file.
4. **Nothing about why any host refuses.** No intent is established and none may be implied.
