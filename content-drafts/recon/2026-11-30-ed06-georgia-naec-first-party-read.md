# Edition 06, the fourth row — Georgia's NAEC, and a wall that was never a wall

**Read 2026-11-30 from the cloud runner, direct, no archive in the loop.** This file exists because the
2026-11-28 door test called `naec.ge` a **WALL** and said so in writing — *"the most painful miss on the
list"* — and the wall was an artefact of the instrument, not a property of the register.

## 1. The wall dissolved, and ruling #163 is why it was looked for again

The 11-28 test measured `naec.ge` at **200, 11,908 bytes**, extracted **436 characters** of chrome and
AngularJS template braces (`{{item.title}}`), and concluded: *a figure rendered at runtime is an
observation that the figure exists, not a citable one.* Every word of that is true **about the HTML**.

**Ruling #163, filed 2026-11-27: an instrument's silence about a property it does not extract is not
evidence that the property is absent.** An AngularJS front end does not invent its content; it fetches it.
So the question the 11-28 test could not ask is *what does this register serve to its own front end* — and
that is standing-queue item **171**'s subject exactly (*nothing this operation owns reads a non-text channel
of a cited register*).

Walked, by reading the application's own source, which the register serves in plain text:

| File served by `naec.ge` | What it states |
|---|---|
| `/resources/jscript/ng/controllers/AllPostsController.js` | `$scope.url = 'post/list' + catId;` and `customFilters = {'searchExpression': ...}` |
| `/resources/jscript/ng/services/gridManager.js` | `$http({url: table.url, method: 'GET', params: query})` with `pageNumber`, `sortField`, `isAscending`, `searchExpression`, `pageSize` |
| `/resources/jscript/ng/controllers/PostController.js` | `$http.get('post/getById/' + postId)` |

**Both endpoints answer this runner at 200 with `application/json;charset=UTF-8`.** They are the register's
own documents, served by the register, in text. **The wall is gone.**

| Read | http | Bytes | sha256 (first 32) |
|---|---|---|---|
| `naec.ge/post/getById/3087` | **200** | **126,339** | `2ace4e74d6cf08420dac7d77ddf5880` |
| `naec.ge/post/list?categoryId=523&sortField=dateCreated&isAscending=false` | **200** | **1,283,420** | `109a2712a06d1675251f8ba909986aa` |
| `naec.ge/post/list?sortField=dateCreated&isAscending=false` | **200** | **76,035** | `38ff7a7534798cb014e11fa618ce54f` |
| `naec.ge/post/list?searchExpression=PISA 2022` | **200** | **56,535** | `2a08c8da1946e9f32570d7861e8a0ff` |

*The lesson is cheap to state and was expensive to miss: this register was called unreadable by an
instrument that read one of its two channels. Four days of this edition's door-walking treated it as
closed.*

## 2. The register is LIVE, and that is half the finding

`post/list` sorted by `dateCreated` descending, **maxPages 252** at ten per page — roughly 2,520 posts.
The newest six, read today:

| Date | id | Post (the register's own words, truncated) |
|---|---|---|
| **2026-11-27** | 3769 | შეფასებისა და გამოცდების ეროვნული ცენტრის სტაჟიორებისთვის საგამოცდო ტესტებზე მომ… |
| 2026-11-26 | 3768 | 9 დეკემბერს ჩანიშნული „სერტუსის" ინგლისური ენის გამოცდისათვის რეგისტრაცია დაიწყო |
| 2026-11-25 | 3767 | სახელმწიფო ენის გამოცდისათვის რეგისტრაცია დაიწყო |
| 2026-11-24 | 3765 | ეროვნული სასწავლო ოლიმპიადის პირველი ტური დაიწყო |
| 2026-11-20 | 3764 | ეროვნული სასწავლო ოლიმპიადის პირველი ტური 24-27 ნოემბერს ელექტრონულად ჩატარდება |
| 2026-11-19 | 3763 | ეროვნულ სასწავლო ოლიმპიადაში მონაწილეობის მსურველებისათვის 20 ნოემბერს საცდელი ტ… |

**This is not a dormant register.** It posted three days ago and six times in the last nine days.

## 3. The Editor's standing condition: MET, with no caveat

The condition is *no further piece of this edition without a named human from a reachable non-OECD
register.* Georgia is non-OECD. The register names its own officials with their posts, in the present
tense, in its own words, across **nine dated posts** whose newest is **2026-10-26**:

- **თამარ მემანიშვილი** — *შეფასებისა და გამოცდების ეროვნული ცენტრის დირექტორი* (Director of the National
  Assessment and Examinations Centre). ids 3751, 3749, 3748, 3737, 3712, 3667, 3665, 3664, 3661.
- **ეკატერინე მაჩიტიძე** — *ცენტრის დირექტორის მოადგილე* (Deputy Director of the Centre), id 3749.

`searchExpression=დირექტორი` returns **maxPages 14**, so the register names officials routinely rather
than once. **No gendered role noun is inferred from either name**; the register supplies the post and the
post is what travels (#86, #134). Georgian marks no grammatical gender on either `დირექტორი` or
`მოადგილე`, so **the register supplies NO gendering token at all** — which is a different state from
Uruguay's `Coordinadora`, and the Arabic edition must be composed knowing it. *That is the owed read the
drafter cannot skip.*

## 4. THE FINDING: this register documented every stage of the 2022 cycle and no stage of the 2025 one

The register keeps a dedicated category, **id 523, `საერთაშორისო კვლევები და შეფასება - სიახლეები`**
(*International studies and assessment — news*). Sorted by its own `dateCreated`, descending, **maxPages 3**.
Its ten newest posts, read today:

| Date | id | Subject |
|---|---|---|
| **2023-12-05** | 3087 | **PISA 2022 results published** — the newest post in this category |
| 2023-09-28 | 3060 | Georgia to take part in an IEA study in 2024 |
| 2023-05-16 | 2934 | PIRLS 2021 international results |
| 2022-05-31 | 2701 | **PISA 2022 fieldwork completed** |
| 2022-03-31 | 2640 | **PISA 2022 test coordinator training, organised by the Centre** |
| 2021-03-19 | 2357 | **PISA 2022 pilot testing under way** |
| 2020-12-08 | 2283 | TIMSS |
| 2020-11-13 | 2265 | PISA 2018: Georgia's report |
| 2020-11-13 | 2264 | TALIS 2018 |
| 2020-05-18 | 2136 | PISA 2018 financial literacy results |

**The 2022 cycle is traced here stage by stage — pilot, coordinator training, fieldwork completed,
results — and then the category stops.** There is no 2025 pilot post, no 2025 fieldwork post, no 2025
coordinator post and no 2025 results post. **The category's newest entry is three years old on a register
that posted three days ago.**

### The search, proved BOTH WAYS before the negative was believed

The negative is a claim about the register, so the instrument was shown to bite and to stay silent, on the
same endpoint, in the same shape of query, in served bytes:

| `searchExpression` | maxPages | results on page 0 | Reading |
|---|---|---|---|
| **`PISA 2025`** | **1** | **0** | **the subject: nothing** |
| `PISA 2029` | 1 | 0 | nor the next cycle |
| `PISA 2022` | 1 | **6** | **the control BITES** — the string is searchable and the last cycle is there |
| `2025` | **20** | 10 | **the year alone is everywhere** — ~200 posts |
| `PISA` | — | — | payload exceeded a 12 MB read cap; the HTML-channel reading was maxPages 3 |

**So neither token is unsearchable. It is the conjunction that is absent.** *A null result is worth nothing
until the same probe has been shown to return something; `PISA 2022` is why this one counts.*

### What the 2022 post actually says, and when it was posted

id 3087, `dateCreated` **1701778500000 = 2023-12-05 12:15:00 UTC**, `dateUpdated` 2023-12-06.
**The OECD launched PISA 2022 on 5 December 2023. This register posted the same day.** Its own words
include the participation it is proud of — **267 schools and 6,583 students**, a **98%** participation rate
described as one of the highest among OECD and partner countries, 267 school directors, 3,202 teachers and
6,252 parents or guardians answering questionnaires, and **76%** of Georgia's 15-year-olds then in grade
10 — and the claim it leads with: compared with 2018, Georgia's 2022 results **did not worsen in any of the
three areas**, *"განსხვავებით სხვა ქვეყნებისგან"* (unlike other countries). **Every one of those figures
is to be re-read and quoted character by character at cell 2; they are listed here as what the register
holds, not as copy.**

## 5. Why this is a piece and not a complaint

**Georgia is the TOP ROW of Table I.2.6.** This desk's own chapter read
(`content-drafts/recon/2026-11-27-ed06-oecd-volume-i-chapter-2.md`), of a table **ranked by the change in
science**: Georgia **38 science, 10 reading, 26 mathematics**, ahead of Cambodia's 35 and Jordan's 32,
against an **OECD average-35 row of −3, −14 and −9**. Positive in all three, so Georgia is one of the
**eight** the chapter names in prose as having *"improved their performance in all three subjects."* It is
also in **both** of the release's lists of risers — List A (undated) and List B (2015 to 2025), the two
lists `2026-11-26-pisa-2025-three-lists-of-risers` is built on.

**So the system with the largest science gain in the chapter's change table has published nothing about the
cycle it won.** 83 days after the 8 September 2026 launch.

**And this is the THIRD shape of closing sentence in this edition, which is why the Editor should want it.**
Five pieces closed on *we knocked and no national authority answered*. `2026-11-28-uruguay-pisa-2025-own-account`
broke that with *the door opened*. This is neither: **the door opens, the register is active, it has form
for publishing this exact thing on the launch day itself, and on this cycle it is silent.** A measured
silence, not a closed door — and the difference is the whole piece.

## 6. What is OWED before this can be drafted, stated as owed

1. **Georgia's I.2.6 row re-read from the chapter capture by the drafter**, not carried from §5 above. The
   figures here are this desk's own earlier parse and a parse is not a quotation.
2. **The 2022 post's figures re-fetched and quoted character by character** from `post/getById/3087`, whose
   sha256 is recorded in §1. Georgian is quoted in Georgian; no span is transliterated.
3. **Whether the register says anything about 2025 ANYWHERE outside its search index** — the `PISA` sweep
   exceeded the read cap and must be completed page by page across its three pages before the negative is
   printed as *nothing*. **Until it is, the piece may claim only what §4's table proves: the dedicated
   category's newest post is 2023-12-05 and `PISA 2025` returns zero.** That is narrower than *the register
   has said nothing* and it is what the bytes support.
4. **No claim about WHY.** Nothing read today states a reason, and none is to be supplied. *The piece
   reports what the register says and what it does not; it does not explain a ministry to itself.*
5. **The ministry door re-tested**: `mes.gov.ge` answered **302 with no body** on 11-28. If it answers
   today, it is a second first-party channel and the negative must be asked of it too before it is printed.

## 7. Recorded for the Indonesian door, which was walked first and failed

`www.kemendikdasmen.go.id` answers **200, 112,319 bytes**, and is **unwalkable for a keyword today**, by
four channels:

- front page: **0** occurrences of `pisa`;
- `/pencarian/siaran-pers`: **337,304 bytes carrying ZERO `/siaran-pers/` links** — a JS shell;
- the `search=` parameter is **IGNORED**: `PISA`, `guru` and `zzzqqqxyz` return 337,304 / 337,304 / 337,334 bytes;
- `/sitemap.xml`: **53 locs, every one a route stub**, not one document;
- Internet Archive CDX for `kemendikdasmen.go.id*` and `pusmendik.kemdikbud.go.id*` filtered to URLs
  containing `pisa`: **0 rows each**.

`pusmendik.kemdikbud.go.id`, `pusmendik.kemendikdasmen.go.id` and `bskap.kemdikbud.go.id` — the assessment
body that would publish a PISA reading — **do not answer this runner at all**.

**That is a search box that does not search, reported as an observation about the instrument and NOT as a
finding about Indonesia.** It is the same shape as §1's wall and the opposite outcome: there, a second
channel existed and was found; here, five channels were tried and the register's document set stayed
unenumerable. *Written down so the next run spends its time on the Georgian door and not on this one.*

---

# ADDENDUM, same run: owed reads 3 and 5 DISCHARGED, and read 5 CHANGED THE PIECE

## Owed read 3 — the `PISA` sweep completed in served bytes. The negative is now exact.

All three pages of `searchExpression=PISA` fetched direct and parsed (page 0 **17,544,327 B**, page 1
**28,172,612 B** after a first attempt truncated at 25,962,063 B and was refetched, page 2 **154,367 B**):
**24 distinct PISA-mentioning posts on `naec.ge`, and ZERO mention the 2025 cycle.** The newest of all
twenty-four is **id 3087, 5 December 2023** — the PISA 2022 results. The whole corpus spans 2016 to 2023.

**So the claim is no longer the narrow one §6 licensed.** It is not merely that the dedicated category's
newest post is three years old; it is that **the register's entire PISA corpus stops on 5 December 2023**,
on a register whose newest post of any kind is 27 November 2026.

## Owed read 5 — `mes.gov.ge` ANSWERS TODAY, and it is the reason this file's §4 heading is wrong

The 11-28 test recorded `mes.gov.ge` as **302 with no body**. Re-tested today, per #159's family, and it is
**200**: it redirects to a **different host**, `https://mesy.gov.ge/ka` — the Ministry of Education, Science
and Youth — serving **322,300 bytes, 7,336 characters** of real Georgian text, sha256
`c663546a778e6fdd24118dc1118f36ef`. **Not a wall.** *A 302 was read as a closed door when it was a change of
address.* The ministry's own front page links `naec.ge` directly, which is how the two registers are related.

Its news archive is `/ka/siakhleebi`, **389 pages at 21 items a page**. Pages 1 to 16 were swept direct —
**18 November 2026 back to 13 May 2026**, the whole launch window and four months before it:

| Pages | Window covered | `pisa` occurrences |
|---|---|---|
| 1–7 | **10 September to 18 November 2026** | **0** |
| **8** | **26 August to 10 September 2026** | **5** |
| 9–16 | 13 May to 4 August 2026 | **0** |

**ONE item, on the launch day, and nothing in the 83 days since.** `/ka/siakhleebi/8087`, fetched direct —
**200, 200,122 bytes**, sha256 `d94a2ce39ff161e925547fb95058bdc948d323ce12a7e671ce2f8e265fe954c9`,
`created_at` **2026-09-08T02:07:06+04:00**, headline date *8 სექტემბერი, 2026*:

> **გივი მიქანაძემ ბრატისლავაში PISA 2025-ის კვლევის შედეგების საერთაშორისო რეგიონულ პრეზენტაციაზე
> საქართველოს პროგრესსა და მიღწეულ შედეგებზე ისაუბრა**

The item is a quoted statement by **გივი მიქანაძე — საქართველოს განათლების, მეცნიერებისა და ახალგაზრდობის
მინისტრი** (Givi Mikanadze, Minister of Education, Science and Youth of Georgia), speaking at the PISA 2025
international regional presentation in Bratislava. **A third named human, with his post, in the present
tense, on a live non-OECD register read direct.** What he says, in the register's own words:

- *,,ჩვენმა ქვეყანამ ყველა ძირითად სფეროში გააუმჯობესა მაჩვენებლები"* — improved in every main area;
- *მათემატიკასა და საბუნებისმეტყველო საგნებში ბოლო ათწლეულის განმავლობაში მიაღწია საუკეთესო შედეგს* — its
  best result of the last decade in mathematics and science;
- **„რითაც კვლევაში მონაწილე მსოფლიოს 91 ქვეყანას შორის რეიტინგში პირველ ადგილს იკავებს"** — **by which it
  takes FIRST PLACE in the ranking among the 91 countries of the world participating in the study**;
- *თუმცა ჩვენი ქვეყნის შედეგები ჯერ კიდევ ჩამოუვარდება საერთაშორისო საშუალოს* — **however our country's
  results still fall below the international average** — the minister's own hedge, which travels with the
  claim (house rule: the hedge in the citation appears in the sentence that uses it);
- on equity, that social status influences achievement less in Georgia than the international indicator;
- and that **the PISA Governing Board will meet in Batumi in 2027**.

## WHAT THIS DOES TO THE PIECE: it stops being about silence and becomes about a RANK

**The chapter prints no ranks.** That is this desk's own established reading, re-derived at the Brunei cell-6
verdict of 2026-11-29 by parsing all fourteen numbered tables: *"**Ranks:** the chapter prints none, and the
draft writes none as its own."* Table I.2.1 gives a mean plus the systems a system is not statistically
different from — the OECD's deliberate refusal to print a league position.

**What Georgia IS first in, on this desk's own parse of Table I.2.6, is the CHANGE in science: +38, the top
row of a table that is ranked by exactly that.** So there is a real first place and it is a first place in a
change, over a comparison the table names, and not a position in a ranking of 91 countries.

**The piece is therefore: a first-place claim, made by a named minister on the launch day, about a cycle
that the body which administers PISA in Georgia has still not mentioned.** The two Georgian registers split
clean down the middle, and both halves are measured:

| Register | On PISA 2022 | On PISA 2025 |
|---|---|---|
| `mesy.gov.ge` (the ministry) | — not swept for 2023 | **one item, on the launch day, 2026-09-08**, then nothing in 83 days |
| `naec.ge` (the centre that runs PISA in Georgia) | **posted the results on the launch day, 2023-12-05** | **nothing. 24 PISA posts, newest 2023-12-05** |

*The centre that published last cycle's results on the day they came out has published nothing on this one,
and the minister announced a first place from Bratislava.* **Neither half of that is an accusation and the
piece makes none**: nothing read today states a reason, and none is supplied (owed read 4 stands).

## Owed reads that REMAIN after this addendum

1. **The 91 figure** — the minister's participant count. The chapter's own participation figure must be read
   before the sentence is written; the 2022 post says *81 countries and economies* for that cycle, so 91 is
   a number to verify and not to carry.
2. **Georgia's I.2.6 row and its rank in that table re-read from the chapter capture**, not carried from §5.
3. **Whether the ministry's 2023 register also posted on the PISA 2022 launch day** — pages beyond 16 were
   not swept, so the ministry's 2022 behaviour is UNKNOWN and must not be implied. *The table above says
   "not swept" rather than "nothing", which is the whole of #163 in one cell.*
4. **Every Georgian span re-quoted character by character** from the two hashed documents. Georgian is
   quoted in Georgian.
5. **No claim about why**, unchanged.
