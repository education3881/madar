#!/usr/bin/env python3
"""post_ship_changes — how many SERVED bodies differ from the body that shipped.

WHY THIS EXISTS, AND WHY IT IS NOT AN ASSERTION
===============================================
Raised as the growth bet of the 2026-11-29 weekly review. The 2026-11-29 daily run
ended its status log with: *"this corpus has no correction surface. Five pieces
changed today, three served, and nothing on any page says a piece was corrected or
when."* This measures that, over the population, on the unit that makes it decidable.

THE UNIT IS THE BODY, NOT THE FILE. A served piece's file changes for many innocent
reasons: `related:` rails are added by later pieces at cell 8 (the 2026-11-12 rule),
taxonomy migrates, `approved` flips. None of those changes a sentence a reader has
read. 90 of 106 served article FILES have changed since they shipped and only 41 of
106 have a changed BODY — so the file-level figure overstates the subject by more
than two to one, and this publication's whole discipline is choosing the unit that
is actually the claim (#111's denominator lesson, #114's exact boundary).

SHIP DATE IS A GIT EVENT, NEVER `date:`. The commit that introduced `approved: true`
is the ship (`CLAUDE.md`'s own derivation, corrected there on 2026-11-17 after the
frontmatter reading returned a dateline seventeen days early). The body that shipped
is that commit's version of the file.

IT ASSERTS NOTHING, per #93. A post-ship body change is not a defect — most of them
are repairs that made a piece MORE true, and ruling #163's five corrections on
2026-11-29 are the clearest case: three served pieces stopped printing a falsehood.
A floor at zero would red the build on the day an editor improves a sentence, and a
floor anywhere else would be arbitrary. What is missing is a **surface**, not a
prohibition, so this prints and the editorial gate decides. When a correction surface
exists, the assertable claim is the pair — *a changed body carries a correction row* —
and that one can gate, because it fails the pair of edits rather than the first.

NO NETWORK, NO `dist`. Reads `web/src/content/**` and `git`. ~3 s over 106 documents.
"""
from __future__ import annotations
import argparse, difflib, glob, json, os, re, subprocess, sys
from pathlib import Path

EDITIONS = (("en", "web/src/content/articles"), ("ar", "web/src/content/articles-ar"))


def git(root: Path, *a: str) -> str:
    r = subprocess.run(["git", "-C", str(root), *a], capture_output=True, text=True)
    return r.stdout


def body_of(text: str) -> str:
    """Everything after the frontmatter. Split on the closing fence, not the first."""
    parts = text.split("\n---\n")
    return parts[-1] if len(parts) > 1 else text


def rows(root: Path):
    out = []
    for lang, d in EDITIONS:
        for f in sorted(glob.glob(str(root / d / "*.md"))):
            rel = os.path.relpath(f, root)
            cur = Path(f).read_text(encoding="utf-8")
            if not re.search(r"^approved: true", cur, re.M):
                continue          # a held piece is invisible and has not shipped
            log = git(root, "log", "-S", "approved: true", "--diff-filter=AM",
                      "--format=%H %ad", "--date=short", "--", rel).strip()
            if not log:
                continue
            sha, ship = log.split("\n")[-1].split()[:2]
            then = git(root, "show", f"{sha}:{rel}")
            if not then:
                continue
            b0, b1 = body_of(then).strip(), body_of(cur).strip()
            ed = re.search(r"^edition: (\d+)", cur, re.M)
            out.append({
                "file": rel, "lang": lang, "slug": os.path.basename(f)[:-3],
                "edition": int(ed.group(1)) if ed else None,
                "shipped": ship, "ship_sha": sha[:8],
                "body_changed": b0 != b1,
                "file_changed": then != cur,
                "drift_pct": round((1 - difflib.SequenceMatcher(None, b0, b1).quick_ratio()) * 100, 1)
                             if b0 != b1 else 0.0,
                "post_ship_commits": len([l for l in git(
                    root, "log", "--format=%h", f"{sha}..HEAD", "--", rel).strip().split("\n") if l]),
            })
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("root", nargs="?", default=".")
    ap.add_argument("--json", default=None, help="write the full register here")
    ap.add_argument("--edition", type=int, action="append", default=None,
                    help="restrict the headline figure to these editions")
    a = ap.parse_args()
    root = Path(a.root).resolve()
    rs = rows(root)
    if not rs:
        print("post_ship_changes — REFUSED: no approved documents found. Wrong root?")
        return 4

    chg = [r for r in rs if r["body_changed"]]
    fm = [r for r in rs if r["file_changed"] and not r["body_changed"]]
    print("post_ship_changes — served bodies against the body that shipped")
    print(f"  population ................. {len(rs)} served article document(s), both editions")
    print(f"  BODY differs from ship ..... {len(chg)}  ({100*len(chg)/len(rs):.1f}%)")
    print(f"  frontmatter only ........... {len(fm)}  (rails, taxonomy, flags — not a correction)")
    print(f"  unchanged .................. {len(rs)-len(chg)-len(fm)}")
    print(f"  disclosed on the page ...... 0 — there is no correction surface in either edition")
    if a.edition:
        sub = [r for r in rs if r["edition"] in a.edition]
        sc = [r for r in sub if r["body_changed"]]
        eds = ", ".join(str(e) for e in sorted(a.edition))
        print(f"  edition {eds} subset ............ {len(sc)} of {len(sub)} changed")
    print()
    print("  largest drift (rough % of body characters):")
    for r in sorted(chg, key=lambda r: -r["drift_pct"])[:10]:
        print(f"    {r['slug'][:58]:<58} {r['lang']}  ~{r['drift_pct']}%  shipped {r['shipped']}")
    print()
    print("  Printed, not asserted (#93): a post-ship body change is usually a repair that")
    print("  made a piece more true. The missing thing is a surface, not a prohibition.")
    if a.json:
        Path(a.json).write_text(json.dumps(
            {"population": len(rs), "body_changed": len(chg), "frontmatter_only": len(fm),
             "disclosed": 0, "rows": rs}, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"  register written ........... {a.json}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
