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
