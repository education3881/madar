# Edition 10 — the UAE door census, and ADEK's register read against itself

**2026-12-16 (Asia/Dubai), the DAILY run's content function. Edition 10 opens Monday 2026-12-28 and the
plan owes its slate by Thursday 2026-12-24.** This is not the slate. It is the half of the slate that must
come first and that no later run can shortcut: **which doors answer this runner at all**, measured today,
plus **one candidate anchored with its registers read in served text**. Every status, byte length and
character count below is this desk's own reading, taken direct with no archive and no third-party summary
in the loop.

**Scope, from the founder directive: public sources only.** ADEK public pages, published policies and
inspection frameworks, the Ministry of Education, the federal inspection framework, Bayanat and SCAD data,
WAM for dates. **No internal, unpublished or non-public material of any kind, ever.**

---

## 1. The door census — eleven addresses, and the two that matter most do not answer

| host / path | http | bytes | served text | reading |
|---|---|---|---|---|
| `www.scad.gov.ae/` | **200** | 526,063 | **28,574** | whole, and the richest body of the eleven |
| `bayanat.ae/` | **200** | 479,319 | 14,970 | whole |
| `www.khda.gov.ae/en/` | **200** | 254,046 | 10,606 | whole — **Dubai**, so a comparison and not the subject |
| `www.adek.gov.ae/` | **200** | 146,972 | **3,624** | **thin front page, whole interior** — see §2 |
| `www.adek.gov.ae/en/Media-Centre` | **200** | 145,612 | 4,179 | whole |
| `www.adek.gov.ae/Education-System/Private-Schools` | **200** | 134,250 | 4,446 | whole |
| `www.adek.gov.ae/en/Education-System/Education-Policies` | **200** | 132,508 | 3,794 | whole |
| `u.ae/en/information-and-services/education` | **200** | 58,430 | **1,517** | thin |
| `fcsc.gov.ae/en-us` | **403** | 0 | 0 | **walled** |
| `wam.ae/en` | **200** | 12,910 | **20** | **SHELL — twenty characters, and they are the agency's Arabic name** |
| **`www.moe.gov.ae/`** | **—** | 0 | 0 | **DOES NOT ANSWER — see §1b** |
| **`www.ese.gov.ae/`** | **—** | 0 | 0 | **DOES NOT ANSWER — see §1b** |

**The federal Ministry of Education and the Emirates Schools Establishment are the two registers this
edition most needs, and neither completes a connection from this runner.** That is the single most
important fact in this file and it is the reason it was written eight days before the slate is due.

### 1a. TWO OF THE NINE DOORS THAT ANSWERED CLOSED **DURING THIS RUN**, AND THEY ARE THE TWO THAT SHARE A PLATFORM

**The table above was taken at 00:3x–00:4x +04. It was re-taken at 01:2x, fifty minutes later, and two of
its rows had changed.**

| door | first reading, 00:4x | re-read, 01:2x (four times) |
|---|---|---|
| `bayanat.ae/` | **200, 479,319 bytes, 14,970 characters** | **`TimeoutError`, 0 bytes** — and `curl` exit 124 at 25 s |
| `u.ae/en/information-and-services/education` | **200, 58,430 bytes, 1,517 characters** | **`TimeoutError`, 0 bytes** |
| `www.scad.gov.ae/` | 200, 526,063 | **200, 526,071** — +8 bytes, a live document (#167) |
| `www.adek.gov.ae/` | 200, 146,972 | **200, 146,972** — unchanged |
| `www.khda.gov.ae/en/` | 200, 254,046 | **200, 258,160** |
| `wam.ae/en` | 200, 12,910 | **200, 12,910** — unchanged, still twenty characters |

**THE TWO THAT CLOSED ARE THE TWO THAT PRINTED THE SAME BOILERPLATE.** Both `bayanat.ae` and `u.ae` serve
the identical *UAE mGovernment … Google Translate Disclaimer* banner in their first 230 characters, and
neither SCAD, ADEK nor KHDA carries it. **So the signature is a shared platform going away together,
not two independent doors**, and the disposition follows from that rather than from either row: a run that
retries one of them learns the state of both, and a run that plans on either should plan on neither.

***A DOOR IS A PROPERTY OF THE DAY — AND THIS PAIR MAKES IT A PROPERTY OF THE HOUR.*** The 2026-12-10
door recheck earned the day-level version of that rule by reading three Latin-American doors six hours
apart and finding byte-identical refusals, which told it the shuts were structural rather than weather.
**This is the opposite finding from the same method: the census's own subject moved inside the run that
took it, in under an hour, in the direction that costs a plan.** *The only reason it is in this file as a
correction rather than in the next run's as a surprise is that the re-read was taken at all.*

**Corrected in `agents/guidebook/INDEX.md` row 161 in the same commit as this section.** The first
reading is kept above with its hour on it, because it is true of its hour and deleting it would hide the
very property this section exists to report.

### 1b. A FOURTH reachability signature, and it is not any of #54's three

Ruling #54 splits *unreachable* into three signatures — the 404, the wall, the dead certificate — and
these two are none of them:

| host | DNS | TCP / TLS | signature |
|---|---|---|---|
| `www.moe.gov.ae` | resolves, **5.195.26.49** | `curl` **exit 7**, connection failed after 9.88 s | the name is right and the host will not talk |
| `www.ese.gov.ae` | resolves, **79.98.127.83** | `curl` **exit 124**, timed out at 20 s | the name is right and the host does not reply |
| `www.adek.gov.ae` | resolves, 5.194.255.186 | **http 200 in 4.71 s** | the control: this runner's network reaches `.gov.ae` |

**Four forms were tried on the ministry — `https://www.`, `https://`, `http://www.` and `http://` — and
all four returned `URLError` with no status at all.** Not a 403, not a 404, not a redirect: no HTTP
transaction happened.

***AND THE ONE THING THIS RULES OUT IS THE FIRST THING A RUN WOULD TRY: A USER AGENT CANNOT CURE IT.***
The user agent is a request header, and a request header is sent **after** the TCP connection is
established. A failure at `curl` exit 7 or 124 happens before any header exists, so no amount of
browser-shaping can change the result — and a run that spends twenty minutes rotating user agents against
this door will learn nothing, because the door is shut one layer below the thing it is varying.

**The disposition for the slate, therefore, is not *try again tomorrow*; it is *build the edition on the
registers that answer*.** The plan's own rule says so in its own words: *a blocked source is a reason to
swap, not to wait.* **SCAD (28,574 characters), Bayanat (14,970) and ADEK's interior pages are the
edition's spine, and every candidate on the slate must rest on those** — with the ministry's door re-asked
once, early, by whichever run takes the slate, and not re-asked by every run after it.

---

## 2. Candidate A, anchored: ADEK's register read against itself

**Two registers read in served text, which is the plan's bar met in full.**

### Register 1 — `https://www.adek.gov.ae/robots.txt`, 200, 362 bytes, 352 characters

It names **SIX sitemaps, and THREE of them belong to a different organisation**: three on
`www.adek.gov.ae` and three on `www.abudhabichamber.ae`, the Abu Dhabi Chamber of Commerce, a body with no
education mandate at all. Of the chamber's three, **one answers 200 with 1,077 `<loc>` and two return
404.** So of the six sitemaps the education department declares, **one is somebody else's register, two do
not exist, and three are the same file** — which §2's second register proves.

### Register 2 — `https://www.adek.gov.ae/sitemap.xml`, 200, 193,378 bytes

**It is served byte-identical at all three of its declared addresses.** `/sitemap.xml`, `/en/sitemap.xml`
and `/ar-AE/sitemap.xml` return 193,378 bytes each with the **same sha256, `19692bde60095022…`** — one
file at three addresses, and the Arabic address serves the same file as the English one.

*(It is NOT, however, an English-only file, which this desk's first reading said it was and the second
disproved: of its 347 `<loc>`, **174 are under `/en` and 173 under `/ar-AE`** — it is one BILINGUAL
sitemap at three addresses, not an English sitemap at an Arabic address. The first reading was an
inference from the first `<loc>`; the second was a count. **#163 in the direction that costs a claim:
reading the head of a list is not reading the list.**)*

**What the one file says about the register it describes, all of it counted rather than sampled:**

| measurement | reading |
|---|---|
| `<loc>` entries | **347**, each with a `<lastmod>`, 347 of 347 |
| distinct `<loc>` | **343** — four entries are duplicated |
| the four duplicates | **two news items, each listed twice in BOTH languages** — `Khotwa-Opens-Registration-for-Second-Intake-Bound-for-Overseas-Studies` and `Abu-Dhabi-Private-Schools-Welcome-Return-of-Students-as-the-new-Academic-Year-Begins`. *One generator defect, four appearances, and the pairing across languages is what shows it is the generator and not an editor.* |
| distinct paths | **172 English, 171 Arabic** |
| the asymmetry | **`/Services` is listed in English and in no Arabic form** — one page of 172 |
| **paths whose two editions declare DIFFERENT `<lastmod>`** | **56 of the 171 shared paths — 32.7%** |
| the widest of those | **`/Education-System`: 2026-08-06 in English against 2019-09-18 in Arabic — seven years and one month apart** |
| the home page itself | **2026-09-17 in English against 2026-06-29 in Arabic** |
| distinct `<lastmod>` values | **80** |
| the most common one | **`2022-07-18` on 104 of 347 URLs — 30.0% of the register declares one day in July 2022** |
| range | **2019-04-23 to 2026-12-10** |
| news share | `/Media-Centre` appears in **246 of the 347** `<loc>` — **70.9%** |
| the word `Publication` | **zero occurrences** |
| the word `Irtiqaa` | **zero occurrences** |

**THE EDITORIAL SPINE THIS SUPPORTS, and it is one sentence:** the department's own machine-readable
account of itself declares one page's last change on two different dates depending on which language you
read it in, on a third of its shared pages, and dates nearly a third of everything it lists to a single
day in 2022 — while naming six sitemaps of which half belong to a chamber of commerce.

**WHAT THE PIECE MAY NOT SAY, written as a fence before any drafting begins:** a `<lastmod>` is a
declaration and not an observation, so **nothing here is evidence that any page did or did not change on
any date.** This publication's own ruling **#89** is the authority against itself here — an invariant
relating a declared date to a change in served bytes is checkable only where one place holds both, and
this desk holds one side. The piece reports what the register declares about itself and the disagreements
inside that declaration, and it stops there. *Two declared dates for one page cannot both describe the
same change, and that is a claim about the declaration, which is the only operand we have.*

---

## 2b. Candidate B, part-anchored: SCAD's education theme says TEN and serves none of them

`https://www.scad.gov.ae/education?ThemeID=213&tab=KSI` — **200, 448,844 bytes, 7,464 characters of served
text, a ratio of 1.66%** — and almost every one of those characters is navigation.

| measurement | reading |
|---|---|
| the page's own count | **`Showing 10 Indicators`, printed twice** |
| distinct `IndicatorID` values in the served bytes | **exactly 10** — 2574, 2582, 2671, 2978, 4389, 4391, 4392, 4393, 4394, 9492 |
| a figure for any of the ten, anywhere in the served text | **none** |
| distinct `IndicatorID` values on the register's HOME page | **22** |
| of those 22, how many are among the education page's ten | **ZERO** |

**AND THE HOME PAGE LINKS AN EDUCATION INDICATOR THE EDUCATION PAGE DOES NOT LIST.** Of the home page's
241 `href`s, exactly **two** match education at all, and both are
`/education?ThemeID=213&tab=KSI&IndicatorID=2623`. **`2623` is not one of the ten.** Fetched: that URL
answers 200 at 435,640 bytes, still prints `Showing 10 Indicators`, and still carries **the same ten** —
its markup holds eleven IDs only because its own URL's `2623` is echoed back 25 times. *An indicator the
front page files under education is not in education's list of ten, and the page reached by that link
agrees with the list rather than with the link.*

**The values arrive client-side, and this desk DECLINED to go and get them.** The page's module builds
`PROXY_BASE = themeDisplay.getPortalURL() + "/o/communication?url="` and calls
`Statistics/GetClickhouseKeyStatisticsIndicatorsOverview` through it. **That is a generic platform proxy
taking an arbitrary path in a query parameter, not a documented register channel**, and this publication
does not probe one. *The 2026-11-30 Georgia row reopened a door on a register's own JSON channel and that
precedent does not reach here: there the channel was the register's published API for its own content;
here it is a Liferay relay whose `url=` argument accepts whatever is put in it.* **The disposition is to
read SCAD's own `Statistical Publications` documents instead** — the register's published artefacts, which
is what the house standard means by served text.

**So candidate B is part-anchored: one register read whole, with its own count verified against its own
population, and the figures still owed from a second document.** It is not commissionable until a
publication with the values in it is read. *What is already publishable about it is the shape — a
statistics centre's education page that states how many indicators it has and serves none of them — and
that is a sentence about a register, which is this publication's subject.*

## 3. A near-miss manufactured and caught inside the hour, with the variable isolated

This desk recorded `adek.gov.ae/Media-Center/Publications` as **200 with 247 bytes of `Request Rejected`**
and was four minutes from writing it down as *the publications path is walled.* **It is not. The path this
desk typed is not the register's own path** — the sitemap spells it `Media-Centre` — and three controls
isolate the variable to one letter and one prefix:

| path | http | body |
|---|---|---|
| `/Media-Center` (no locale, American spelling) | **200** | 247 bytes, `Request Rejected`, support ID |
| `/Media-Center/Publications` (no locale, American) | **200** | 247 bytes, `Request Rejected`, support ID |
| `/en/Media-Center/Publications` (locale, American) | **404** | 0 bytes |
| `/Media-Centre/Publications` (no locale, British) | **404** | 0 bytes |
| `/en/Media-Centre/Publications` (locale, British — the canonical form) | **404** | 0 bytes |
| `/en/Media-Centre/madar-control-path-that-does-not-exist` | **404** | 0 bytes |
| `/en/About/About-Us` (the positive control) | **200** | 127,859 bytes, 2,780 characters |

**It reproduces, and the support ID is different on every request** — …423090354, …310246022,
…471240250 — so each is an independent block event and not one cached response. **A WAF rule on this host
answers 200 for a locale-less path whose first segment is `Media-Center`, and the host answers a clean 404
for every other non-existent form tried.** So on this register **a 200 is not evidence a path exists and a
404 is not evidence a WAF is absent**; both have to be read with the canonical spelling in hand.

*The sitemap is what supplied the canonical spelling. A door census that walks a host's paths from the
eye rather than from the host's own index manufactures exactly this.*

---

## 4. What the slate still owes, by 2026-12-24

- **Eight more candidates.** One is anchored here.
- **The ministry's door asked once more, early**, by the run that takes the slate — and **not** by every
  run after it, for the reason in §1b.
- **SCAD and Bayanat read for an education SERIES**, not for a front page: 28,574 and 14,970 characters of
  served text were measured today and not mined.
- **`2026-11-22-abu-dhabi-irtiqaa-biennial-yield`**, parked here by the directive at cells 1 and 2 filled
  and cell 3 RETURNED WITH NOTES on 2026-11-25, is Edition 10's first piece and its repairs belong to the
  lead-in week, which begins **2026-12-21**. Its prior reads are on file at
  `content-drafts/recon/2026-11-22-abu-dhabi-irtiqaa-candidate-recon.md`,
  `…2026-11-23-abu-dhabi-irtiqaa-owed-read-1-national-framework.md` and
  `…2026-11-25-uae-school-inspection-framework-first-party-read.md`. **Those three were read three weeks
  ago and a door is a property of the day** — re-ask them before drafting resumes.
