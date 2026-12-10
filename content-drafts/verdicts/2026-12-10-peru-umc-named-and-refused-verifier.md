# Verifier — `2026-12-10-peru-umc-named-and-refused`

**Verdict: PASS WITH TWO DEFECTS, both corrected in-run.** Edition 08, row 5, cell 6.

Drafted by the **morning content run**; verified by the **evening content run**, so the 2026-09-06
rule is honoured — the drafter is not the verifier. The Arabic composition and its gate were this
run's, which makes this cell's independence partial and worth stating: **this desk verified a body it
did not write and an Arabic edition it did.** Where the two could disagree, the English body and the
registers were the operands.

Every figure below was re-derived from the captures at `/tmp/v4data`, not re-read from the draft.

---

## The chapter: eight claims, eight exact

| Claim in the body | Independently derived | Verdict |
|---|---|---|
| Peru named in **22** of the chapter's **3,772** table cells | 3,772 `<td>`/`<th>`; 22 contain `Peru` | **exact** |
| Science mean **406** | `406` | **exact** |
| Mean-score table holds **92 table rows and 91 data rows** | 92 `<tr>`, 91 after the header | **exact** |
| in descending order | monotone non-increasing across all 91 | **exact** |
| **69** systems score above 406 | 69 | **exact** |
| the 406 is Peru's alone | exactly one row at 406 | **exact** |
| Peru stands **70th of 91** | 69 + 1 = 70 of 91 | **exact** |
| not statistically different: *Colombia, Cyprus, Azerbaijan, Brazil, Jordan* | the cell reads `Colombia, Cyprus, Azerbaijan, Brazil, Jordan` | **verbatim** |

**AND THE RANK WAS DERIVED THE WAY THE GEORGIA ROW'S LESSON REQUIRES — by counting rows, not by
searching for a string.** The table's first column is the mean and the second is the system, so a
parser that assumes name-then-number returns nothing at all; the first pass here did exactly that and
reported Peru absent from a table Peru is in. *#163's family: an instrument's silence about a column
order it does not know is not evidence.*

**The chapter's one prose sentence naming Peru is verbatim and occurs exactly ONCE**, and the
surrounding clause was read rather than assumed: *"in science, the inter-decile range widened
significantly in 24 countries and economies; narrowed significantly in one (Peru); and did not change
significantly in the remaining countries/economies for which comparable data for 2022 and 2025 are
available"*. The body's rendering of the third limb — *did not change significantly in the rest of
those with comparable 2022 and 2025 data* — carries the hedge the chapter carries. **Twenty-four
widened, one narrowed, and the OECD puts the name in parentheses: all three true.**

## The registers: every figure checked

**The directory of officials.** `Andrea Nieto García` ×1; `Jefa de la Oficina de Medición de la
Calidad de los Aprendizajes` ×1; `21212` ×1; `José Antonio Chang Escobedo` ×1; `Ministro de Educación`
×1; `21001` **×2**; `Directorio completo` ×1. **Nineteen post strings, and each is printed exactly
once — verified as full STRINGS and not as post words**, which matters because `Jefa` occurs six times
and `Jefe` seven: the nineteen are nineteen distinct offices, enumerated. **The nine/ten split holds**
— feminine *Viceministra* 1 + *Secretaria* 2 + *Jefa* 6 = 9; masculine *Ministro* 1 + *Viceministro* 1
+ *Secretario* 1 + *Jefe* 7 = 10. **Twenty `Anexo` labels for nineteen people, and `21001` appearing
twice is why** — the body's explanation of its own surplus is correct.

**The 404.** Status 404; 34,833 bytes; **530 characters**; `Lo sentimos`, `La página que buscas no
existe`, `Puede que hayas escrito mal la dirección` and `cambiado o eliminado` each ×1; `<title>` is
`Plataforma del Estado Peruano`. Both channels say it, as the body says.

**The 403.** 19,283 bytes, **161 characters**, and the 161 read in full:
`Attack blocked by web application protection Check Point's CloudGuard WAF has detected an attack and
blocked it Incident Id: b64efabe-73e9-47ed-8f7e-e1cda4fe8ddf`. The body quotes three fragments of it
and invents none. **The https form returning nothing at a thirty-second timeout is recorded as its own
observation and not folded into the 403** — correct, and the distinction is the piece's own.

**The promoted link.** `href="/27264"` occurs **3 + 2 + 2 = 7** across the three pages, with visible
text `Pisa 2022` on all seven. **The body's judgment that seven occurrences are ONE link printed by a
duplicated menu is the right call and the right one to state.**

**The 1986 promise.** `desde el año 1986` ×3 on the front page and ×2 on the Estudiantes page.

## The corpus claims, derived rather than remembered

- **`grep -rl '^country: Peru'` over both collections returns NOTHING**, so *the first piece this
  publication has written about Peru* is true as a claim about subject country.
- The June mention is real and the file is named: `2026-06-08-sierra-leone-tsc-teacher-matching.md`
  carries `Ecuador, Peru, Chile and Brazil`.

*This is the check the Iraq row failed in the other direction — five artefacts called that piece the
first on Iraq while `2026-05-28-iraq-mosul-library` had shipped 187 days earlier. A geography's
coverage is derivable, and here it was derived.*

---

## Defect 1 — a five-figure character count a second reader does not reproduce

The body states the ministry's front page extracting to **15,195** characters on the first reading and
**15,147** on the second. **A second reader of the identical 298,871 bytes returns 15,139**, and three
normalisations of those same bytes give 15,139 / 14,896 / 16,096 — none of them 15,147.

The piece already knows this quantity is reader-dependent: **it says so, of a different page**, giving
the directory as *8,523 characters by one of this publication's readers and 8,491 by another*. This
desk's reader returns **8,491** on that page — reproducing one of the two exactly — and both of the
body's figures run **higher** than this reader's, by 32 and by 8. So the account is coherent: two
readers, consistently different, and the draft discloses it in one sentence and not in the other.

**Corrected in both editions** by carrying the disclosure to the sentence that lacked it: both counts
are now attributed to one reader with the second reader's 15,139 beside them. **The figure sets of the
two bodies were re-compared after the write — the AR now carries zero figures the EN does not.**

*An extraction is not a property of the bytes; it is a property of the reader and the bytes. A
publication that states character counts to five significant figures has made its own normalisation
a citable instrument, and the only honest handling is to name whose reading it is — which this piece
did once and now does twice.*

## Defect 2 — the hand-off disagreed with the body it hands off

Two figures in the HAND-OFF section were the pre-correction ones:

- *the directory's **seventeen*** and *it now says **seventeen** officials on that page carry a post*
  — where the body says **nineteen**, and nineteen is right.
- *The **five** occurrences of `Pisa 2022`* — where the body says **seven**, and seven is right.

**The body's own arithmetic is internally consistent at nineteen** (1+1+1+2+1+6+7, and 9+10), so the
hand-off is the stale artefact and not the prose. Corrected, with the correction marked as one.

**The hand-off is dropped at cell 7 and reaches no reader**, which is exactly why this is worth a
numbered defect rather than a note: **it is the artefact cells 6, 7 and 8 read, and three cells
downstream of a stale hand-off inherit its numbers.** This is the second hand-off defect of this class
today — the Costa Rica row's quoted a word count and a title length that had not been measured, and
this row's own first line records the same error being made and caught in the same field this morning.
*A hand-off is written mid-cell and the body keeps moving under it; the only cheap discipline is to
measure the hand-off last, which this piece's first bullet says in its own words and the bullets below
it did not do.*

---

## What did NOT need correcting, and is worth saying

- **No figure in the body is composed, averaged or carried from a summary.** 18 claimed, 18 checked.
- **The absence discipline held.** The piece says nothing about what the UMC publishes, and the
  sentence that does the work — *a refusal is a fact about a door* — is the correct scope for a 403.
  **A 403 licenses a claim about a door and nothing about what is behind it**, and no sentence here
  crosses that line.
- **#86 is satisfied by the register's own `Jefa`** rather than by inference from a name, and the
  gloss *head of the Office of Measurement of Learning Quality* is a translation of the register's own
  post string.
- **The bounded total held.** The body says nineteen officials *on that page* and names the
  `Directorio completo` it did not open, so no complement is implied.
- **Ruling #28a is satisfied in the Arabic** — `UMC`'s expansion is the register's own Spanish post
  title, and the Arabic carries it in `<em lang="es">`.

## What cell 7 inherits

- **The rail bill is already measured and has a margin of four**: one permissible reciprocal rail,
  `2026-07-07-nz-ncea-corequisite` at **free 4**, and four to decline at the cap. Re-check from disk at
  cell 8 anyway — this run's own Costa Rica sweep disagreed with the morning's by two pieces.
- **The twelve-oversubscribed measurement in the hand-off is the MORNING's figure.** This run's sweep,
  taken over `web/src/content/articles` at 67 approved and 8 held, returned **ten, with Oman at −1**.
  Two runs, two populations, no reconciliation attempted. Cell 8 should take its own.
- **No still exists yet.** The one asset-prose rule this edition keeps learning: a `<desc>` is the only
  served prose no editorial cell is pointed at, and six of the last ten cell-7s found a defect in one.
