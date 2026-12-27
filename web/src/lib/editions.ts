/**
 * Edition registry — the canonical metadata for each monthly issue of Madār.
 *
 * Articles carry an `edition` number in their frontmatter; this file holds the
 * editorial framing (period, theme) and the visual identity (ground wash,
 * accent, motif) that the /editions/ pages render. Keep article body pages
 * untouched — this is presentation metadata only.
 */

export interface Edition {
  number: number;
  periodEn: string;
  periodAr: string;
  themeEn: string;
  themeAr: string;
  /** Subtle background wash for the edition block. */
  ground: string;
  /** Accent colour for the numeral, kickers and rule. */
  accent: string;
  /** Motif key — 'horizon' (macron-style rule), 'thread' (two joined nodes), or
   *  'throughline' (a continuous rule absorbing a shock). */
  motif: string;
  /** Cover SVG filename under /public/covers/ — inlined onto pages. */
  cover: string;
  status: 'current' | 'closed';
}

// AR: signed off by the Arabic Editor 2026-06-14. Rulings: "placement" → «التوزيع»
// (deployment/matching), not «الإسناد» (which reads as attribution); «البيداغوجيا»
// retained for consistency with the shipped Husseiny caption; the page uses «إصدار»
// throughout (never «عدد»), per the founder's Editions/الإصدارات naming choice.
export const editions: Edition[] = [
  {
    number: 1,
    periodEn: 'May 2026',
    periodAr: 'مايو ٢٠٢٦',
    themeEn: 'The founding survey — systems across the map, two languages, one question.',
    themeAr: 'المسح التأسيسي — أنظمةٌ من مختلف البلدان، بلغتين، وسؤالٌ واحد.',
    ground: '#E8E2D0',
    accent: '#D94F2A',
    motif: 'horizon',
    cover: 'edition-01.svg',
    status: 'closed',
  },
  {
    number: 2,
    periodEn: 'June 2026',
    periodAr: 'يونيو ٢٠٢٦',
    themeEn: 'The instrument in use — pedagogy and deployment, measured.',
    themeAr: 'الأداة في الاستخدام — البيداغوجيا والتوزيع، بالقياس.',
    ground: '#FAFAF7',
    accent: '#2F6F6A',
    motif: 'thread',
    cover: 'edition-02.svg',
    status: 'closed',
  },
  {
    number: 3,
    periodEn: 'July 2026',
    periodAr: 'يوليو ٢٠٢٦',
    themeEn: 'Continuity under disruption — how school systems keep their promises through war, disaster and collapse.',
    themeAr: 'الاستمرارية رغم الاضطراب — كيف تُبقي الأنظمةُ التعليميةُ مدارسَها عاملةً في الحرب والكارثة والانهيار.',
    ground: '#EAEEF1',
    accent: '#2E4C63',
    motif: 'throughline',
    cover: 'edition-03.svg',
    status: 'closed',
  },
  {
    number: 4,
    periodEn: 'August 2026',
    periodAr: 'أغسطس ٢٠٢٦',
    themeEn: 'The measurement question — what a score actually measures, and who defines, moves and defends the thresholds that turn a child’s work into a label.',
    themeAr: 'سؤال القياس — ماذا تقيس الدرجةُ فعلًا، ومَن يحدِّد العتباتِ التي تحوِّل عملَ الطفل إلى تصنيف، ومَن يحرِّكها ومَن يدافع عنها.',
    ground: '#E9E5DB',
    accent: '#9C5B3A',
    motif: 'horizon',
    cover: 'edition-04.svg',
    status: 'closed',
  },
  // Ed05: the period label names the month the issue reaches readers, not the
  // span of its datelines — the convention every row above already follows
  // (Ed04 is 'August 2026' over pieces dated 07-07 to 07-28). This wave's six
  // pieces are dated 2026-08-25 to 2026-09-27 and ship in October; there was no
  // September edition, and the gap is honest rather than hidden.
  {
    number: 5,
    periodEn: 'October 2026',
    periodAr: 'أكتوبر ٢٠٢٦',
    themeEn: 'Africa entire — six systems, each read on the instrument it chose for itself.',
    themeAr: 'أفريقيا بأكملها — ستةُ أنظمة، كلٌّ منها يُقرأ بالأداةِ التي اختارها لنفسه.',
    ground: '#E4E8DF',
    accent: '#2D6A4F',
    motif: 'thread',
    cover: 'edition-05.svg',
    // CLOSED 2026-10-31. It was closed on 2026-10-13 - twelve flags in one
    // commit - and `content-drafts/_EDITION_05_STATUS.md` has said so in its
    // first line ever since, while this field went on saying 'current' for
    // eighteen days and the home pages printed the kicker "Current edition"
    // over it in both languages. Two files in this repository disagreed about
    // one fact and the served bytes carried the wrong one. Standing-queue item
    // 45 named the PERIOD LABEL going stale on 2026-11-01 as the defect; the
    // label is the issue's name and names do not expire (Ed04 is 'August 2026'
    // over pieces dated July). The defect was this flag, and it was already
    // served. What is NOT decided here, and is not ours, is what the next
    // edition is: GitHub issue #13, stated default 2026-11-08.
    status: 'closed',
  },
  // Ed06 (founder directive, 2026-11-26): the first WEEKLY edition. Editions 06
  // to 10 run one a week, so the period label is the edition's own date span
  // rather than a month. Opened the day its first piece shipped.
  {
    number: 6,
    periodEn: '26 November – 6 December 2026',
    periodAr: '٢٦ نوفمبر – ٦ ديسمبر ٢٠٢٦',
    themeEn: 'PISA 2025, read system by system, with every claim carrying its own span of years.',
    themeAr: 'بيزا ٢٠٢٥، نظامًا نظامًا، وكلُّ قولٍ يحمل مدّته من السنين.',
    ground: '#ECEDF3',
    accent: '#3D4F8F',
    motif: 'throughline',
    cover: 'edition-06.svg',
    status: 'closed',
  },
  // Ed07 (founder directive, 2026-11-26): China. Row composed at the 2026-12-06
  // weekly review and build-tested there; `accent` and `ground` are READ off
  // edition-07.svg rather than chosen (qa_composition limb 2 asserts the accent
  // against the inlined cover's kicker fill), and `themeEn` is the cover's own
  // <desc> closing sentence, because an asset's description and the registry are
  // two statements of one fact. Moved to 'current' on 2026-12-08 in the flip
  // commit of this edition's first two pieces.
  // Moved to 'closed' on 2026-12-14 in the flip commit of Edition 08's first
  // two pieces, at EIGHT pieces against the plan's floor of six - owed rather
  // than conditional, and in the same commit by necessity: qa_selector_coverage
  // limb 2 reds on a registry with no 'current' edition at all.
  {
    number: 7,
    periodEn: '7 – 13 December 2026',
    periodAr: '٧ – ١٣ ديسمبر ٢٠٢٦',
    themeEn: 'China, read stage by stage from the registers that define each stage.',
    themeAr: 'الصين، مرحلةً مرحلةً، من السجلّات التي تُحدّد كلّ مرحلة.',
    ground: '#F0EBE1',
    accent: '#6B5B3E',
    motif: 'thread',
    cover: 'edition-07.svg',
    status: 'closed',
  },
  // Ed08 (founder directive, 2026-11-26): Latin America, public education. Row
  // composed on 2026-12-09 by the daily run, build-tested on four trees that
  // week and on a full worktree rehearsal on 2026-12-13. `accent` and `ground`
  // are READ off edition-08.svg rather than chosen - the cover's own .kick rule
  // declares fill:#7A3B4E and its ground rect fill="#F3EEE9", and
  // qa_composition limb 2 asserts the accent against the inlined cover's kicker
  // fill - and `themeEn` is the cover's own <desc> closing sentence, because an
  // asset's description and the registry are two statements of one fact. The
  // literal was EXTRACTED mechanically from the single `ts` block in
  // _STANDING_LEDGER.md's Edition 08 section and never retyped: the 2026-12-08
  // transfer of the Ed07 row was retyped from the eye and the two differed by
  // one tanwin. Moved to 'current' on 2026-12-14 in the flip commit of this
  // edition's first two pieces, which the registry row's floor of two demands
  // rather than the board choosing - qa_selector_coverage limb 1 reds on a
  // 'current' edition holding exactly one approved piece and limb 2 on one
  // holding none. Moved to 'closed' on 2026-12-21 in the flip commit of Edition
  // 09's first two pieces, at NINE pieces against the plan's floor of six - the
  // count read off the corpus at that commit rather than carried from prose,
  // and every one of the window's seven days served.
  {
    number: 8,
    periodEn: '14 – 20 December 2026',
    periodAr: '١٤ – ٢٠ ديسمبر ٢٠٢٦',
    themeEn: "Latin America's public systems, and the year each register's own record of itself stops.",
    themeAr: 'أنظمةُ أمريكا اللاتينيّةِ العامّة، والسنةُ التي يتوقّفُ عندها سِجِلُّ كلِّ جهةٍ عن نفسِها.',
    ground: '#F3EEE9',
    accent: '#7A3B4E',
    motif: 'horizon',
    cover: 'edition-08.svg',
    status: 'closed',
  },
  // Ed09 (founder directive, 2026-11-26): special and sponsored education
  // programmes, Entreculturas the highlight. Row composed 2026-12-15 by the
  // daily run, six days before the window, off a cover drawn in the same run.
  // `accent` and `ground` are READ off edition-09.svg rather than chosen - the
  // cover's own .kick rule declares fill:#5B3A6E and its ground rect
  // fill="#EFEAF0", and qa_composition limb 2 asserts the accent against the
  // inlined cover's kicker fill - and `themeEn` is the cover's own <desc>
  // closing sentence, all three re-read off the SVG's own bytes at this splice.
  // The literal was EXTRACTED from the one fenced `ts` block in
  // _STANDING_LEDGER.md that declares this edition's own ordinal, found by
  // parsing the fenced blocks and never by grepping the file, and it was not
  // retyped; the en-dashes were READ off the Edition 07 row's own periodEn and
  // asserted to be U+2013, because the ledger's literal carries a plain hyphen
  // and a row pasted unaltered would disagree with its eight neighbours in the
  // one channel no reading cell checks. NOTE, and it cost this flip its first
  // build: the first draft of this comment wrote those two ordinals out in the
  // registry's own field syntax, and qa_composition limb 2 parses this file
  // with a plain `number:` pattern - it read ELEVEN rows against nine accents
  // and REFUSED, correctly. Prose about a literal, written into the file the
  // gate string-searches, is indistinguishable from a literal. Do not name a
  // field and its value in that form anywhere in this file. Moved to 'current' on 2026-12-21 in the
  // flip commit of this edition's first two pieces, which the registry row's
  // floor of two demands rather than the board choosing - qa_selector_coverage
  // limb 1 reds on a 'current' edition holding exactly one approved piece and
  // limb 2 on one holding none. Moved to 'closed' on 2026-12-28 in the flip
  // commit of Edition 10's first two pieces, at EIGHT pieces against the
  // plan's floor of six - the count read off the corpus at that commit
  // rather than carried from prose, and every one of the window's seven
  // days served, each ship date derived in the Dubai clock from the commit
  // that introduced the flag and never from a dateline.
  {
    number: 9,
    periodEn: '21 – 27 December 2026',
    periodAr: '٢١ – ٢٧ ديسمبر ٢٠٢٦',
    themeEn: 'Programmes funded by foundations, NGOs and donors, and the two places each register counts itself.',
    themeAr: 'البرامجُ التي تُديرها أو تُموّلها المؤسّساتُ والجمعيّاتُ والمانحون، والموضعانِ اللذانِ يَعُدُّ فيهما كلُّ سِجِلٍّ نفسَه.',
    ground: '#EFEAF0',
    accent: '#5B3A6E',
    motif: 'thread',
    cover: 'edition-09.svg',
    status: 'closed',
  },
  // Ed10 (founder directive, 2026-11-26): the UAE, with the focus on Abu Dhabi.
  // Cover drawn 2026-12-24 by the daily run, four days before the window, and
  // the row composed in the same run off that cover's own bytes. The accent is
  // the hex the cover's .kick rule declares and the ground is the hex its
  // ground rect declares - both READ rather than chosen, because
  // qa_composition limb 2 asserts the accent against the inlined cover's
  // kicker fill - and the English theme is the cover's own <desc> closing
  // sentence, extracted from the file and never retyped. The literal was
  // EXTRACTED from the one fenced ts block in _STANDING_LEDGER.md's Edition 10
  // section, found by parsing the fenced blocks and never by grepping the
  // file. The en-dash is U+2013 with a space either side, read off the four
  // weekly rows above. DO NOT write a field name followed by its value
  // anywhere in this comment: limb 2 string-searches this file and prose about
  // a literal is indistinguishable from a literal, which cost the Edition 09
  // opening its first build. Moves to the open state in the flip commit of
  // this edition's first two pieces and never at a review, because
  // qa_selector_coverage limb 1 reds on an open edition holding exactly one
  // approved piece and limb 2 on a registry with none open at all. That is
  // what happened: moved to the open state on 2026-12-28 in the flip commit
  // of this edition's first two pieces, by the first content run of the Dubai
  // day, with the block above EXTRACTED unaltered rather than retyped - which
  // is why the four sentences before this one are still written forward.
  {
    number: 10,
    periodEn: '28 December 2026 – 3 January 2027',
    periodAr: '٢٨ ديسمبر ٢٠٢٦ – ٣ يناير ٢٠٢٧',
    themeEn: "Abu Dhabi's Department of Education and Knowledge, read through the index it declares of itself, and the places its own two editions disagree.",
    themeAr: 'دائرةُ التعليم والمعرفة في أبوظبي، مقروءةً من الفهرس الذي تُعلنه عن نفسها، والمواضعُ التي تختلف فيها نسختاها.',
    ground: '#EFEDE6',
    accent: '#1F5C63',
    motif: 'throughline',
    cover: 'edition-10.svg',
    status: 'current',
  },
];

/**
 * Whether any edition is actually open. TRUE from 2026-11-26, when the founder
 * directive of that date set Editions 06 to 10 and answered issue #13; Edition
 * 07 carried it from 2026-12-08, Edition 08 from 2026-12-14, Edition 09
 * from 2026-12-21 and Edition 10 from 2026-12-28. Consumers must not print the word
 * "current" over the fallback, which is why this is derived and never stated.
 */
export const hasOpenEdition: boolean = editions.some((e) => e.status === 'current');

/**
 * The edition to feature. The one marked 'current' if there is one, otherwise
 * the highest-numbered - which is the LATEST edition and not the current one.
 * Read `hasOpenEdition` before labelling it.
 */
export const currentEdition: Edition =
  editions.find((e) => e.status === 'current') ??
  editions.reduce((a, b) => (b.number > a.number ? b : a));

/** Look up an edition by its number. */
export function getEdition(n: number): Edition | undefined {
  return editions.find((e) => e.number === n);
}
