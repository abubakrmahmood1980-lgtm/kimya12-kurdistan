import { ChapterId, QuizQuestion } from '../types';
import { WIZARI_QUESTIONS } from './wizariQuestions';
import { PREDICTED_2026_2027 } from './predicted2026_2027';

export { WIZARI_QUESTIONS, PREDICTED_2026_2027 };

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...WIZARI_QUESTIONS,
  ...PREDICTED_2026_2027,
];

/**
 * Exact verified post-omission KRG Ministerial Exam blueprint (Chapters 7 & 8 omitted)
 * Verified across 2024-2025 X1/X2 and 2025-2026 X1/X2 official exams:
 * Total = 50 questions × 2 marks = 100 marks
 */
export const WIZARI_CHAPTER_BLUEPRINT: Record<ChapterId, number> = {
  1: 6,
  2: 7,
  3: 6,
  4: 6,
  5: 6,
  6: 7,
  9: 6,
  10: 6,
};

export interface WizariTrendInsight {
  title: string;
  chapterId: ChapterId;
  frequency: string;
  pattern: string;
  tip2027: string;
}

export const WIZARI_ANALYTICS = {
  examTotalQuestions: 50,
  marksPerQuestion: 2,
  examTotalMarks: 100,
  examDurationMinutes: 210, // 3.5 hours
  includedChaptersCount: 8,
  omittedNote: 'بەندی ٧ (ئۆکسان و لێکردنەوە) و بەندی ٨ (کیمیای کارەبایی) بە فەرمی تەرک کراون و هەموو ٥٠ پرسیارەکە لەسەر ٨ بەندەکەی تر دابەش کراون.',
  categoryDistribution: [
    { label: 'پرسیاری چەمک و یاسا و بەراوردکاری', percent: 44, color: '#10b981' },
    { label: 'پرسیاری بیرکاری و ژماردنی هەنگاوبەهەنگاو', percent: 30, color: '#06b6d4' },
    { label: 'هاوکێشە، سەنگاندن و کارلێکە ئەندامییەکان', percent: 18, color: '#f59e0b' },
    { label: 'وێنە، چەماوە و هێڵکارییەکانی کتێب', percent: 8, color: '#ec4899' },
  ],
  topRepeatedPatterns: [
    {
      title: 'نیشتووەکان و ئایۆنە سەیرکەرەکان (خشتەی توانەوەیێتی ١-١)',
      chapterId: 1 as ChapterId,
      frequency: '١٠٠٪ لە هەموو خولەکاندا (١–٢ پرسیار)',
      pattern: 'پێدانی جووتە خوێ بۆ دۆزینەوەی نیشتوو ($\\ce{AgCl, BaSO4, CdS, PbCl2}$) یان ژمارەی مۆڵی ئایۆنەکان لە گیراوەدا.',
      tip2027: 'لە ٢٠٢٦–٢٠٢٧دا تیشک بخەرە سەر ئاوارتەکانی $\\ce{PbCl2}$ لە ئاوی گەرم، $\\ce{CaS/SrS}$ تواوە، و ژماردنی مۆڵی ئایۆن بە شێوەی پێچەوانە!',
    },
    {
      title: 'پلەی بەستن و کوڵانی ئەلیکترۆلیتەکان (کاریگەری $i$)',
      chapterId: 1 as ChapterId,
      frequency: '١٠٠٪ لە هەموو خولەکاندا (٢ پرسیار)',
      pattern: 'بەراوردی نزمترین پلەی بەستن یان بەرزترین پلەی کوڵان بە لێکدانی $m \\times i$، یان دۆزینەوەی مۆلالێتی لە $\\Delta t_f$ و $K_f$.',
      tip2027: 'ئاگاداربە: بۆ $\\ce{Al2(SO4)3}$ بەهای $i=5$ و بۆ $\\ce{C6H12O6}$ بەهای $i=1$؛ لە کۆتاییدا $T_f = 0 - \\Delta t_f$ بە نیشانەی سالب!',
    },
    {
      title: 'سێ بیردۆزەکەی ترش و تفت + بەهێزی ترشەکان و تفتە هاوێڵەکان',
      chapterId: 2 as ChapterId,
      frequency: '١٠٠٪ (٢–٣ پرسیار)',
      pattern: 'ناسینەوەی ترش و تفتی لویس ($\\ce{BF3, NH3}$)، ماددەی ئەمفۆتێری ($\\ce{HSO4-, HCO3-, H2O}$)، و پێچەوانەیی هێزی ترش و تفتی هاوێڵ.',
      tip2027: 'پرسیاری دڵنیای ٢٠٢٦–٢٠٢٧: پێکهاتەکانی ناو بوتڵی $\\ce{H2SO4}$ (بێ گەردی $\\ce{H2SO4}$!) و ئاراستەی کارلێکی ترش-تفت بەرەو لای لاوازتر.',
    },
    {
      title: 'ژماردنی $\\text{pH}$ و هاوکێشەی سەنگاندن + هەڵبژاردنی ناسەرەوە',
      chapterId: 3 as ChapterId,
      frequency: '١٠٠٪ (٣–٤ پرسیار)',
      pattern: 'تێکەڵکردنی $M_a V_a n_a = M_b V_b n_b$ بەتایبەت کاتێک $\\ce{H2SO4}$ یان $\\ce{Ba(OH)2}$ بەکاردێت ($n=2$!)، لەگەڵ بواری فینۆڵفثالین ($8.0–10.0$).',
      tip2027: 'ڕاهێنان لەسەر دۆزینەوەی بارستەی $\\ce{NaOH}$ یان $\\ce{Ca(OH)2}$ لە $\\text{pH}$ێکی دیاریکراوەوە بکە — زۆرترین چانسی هەیە!',
    },
    {
      title: 'گەرمی جۆری $q=mc_p\\Delta T$، یاسای هێس و چوار دۆخەکەی گیبس',
      chapterId: 4 as ChapterId,
      frequency: '١٠٠٪ (٣–٤ پرسیار)',
      pattern: 'دۆزینەوەی $\\Delta H_{\\text{rxn}} = \\sum \\Delta H_f^\\circ(\\text{P}) - \\sum \\Delta H_f^\\circ(\\text{R})$ و خۆییبوون لە پلە گەرمییە نزم و بەرزەکاندا.',
      tip2027: 'لە یاسای $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$دا هەمیشە $\\Delta S^\\circ$ لە $\\text{J/mol}\\cdot\\text{K}$ەوە دابەشی $1000$ بکە بۆ $\\text{kJ}$ و $T$ بە کێلڤن دابنێ!',
    },
    {
      title: 'یاسای خێرایی $R=k[A]^n[B]^m$، هێڵکاری $E_a$ و هاندەرەکان',
      chapterId: 5 as ChapterId,
      frequency: '١٠٠٪ (٣–٤ پرسیار)',
      pattern: 'گۆڕانی خێرایی کاتێک خەستی دوو هێندە یان نیوە دەکرێت، پەیوەندی $E_a - E_a\' = \\Delta H$، و ناسینی هەنگاوی دیاریکەری خێرایی (هێواشترین).',
      tip2027: 'جیاوازی نێوان «هاندەر» (لە هەنگاوی ١ بەکاردێت و لە کۆتاییدا دەردەچێتەوە) و «ماددەی ناوەندەیی» (دروست دەبێت و لە هەنگاوی دواتردا نامێنێت) بزانە!',
    },
    {
      title: 'پڕەنسیپی لۆشاتلیێ، شیبوونەوەی ئاوی خوێ، گیراوەی ڕێکخەر و $K_{sp}$',
      chapterId: 6 as ChapterId,
      frequency: '١٠٠٪ (٤–٥ پرسیار — گەورەترین بەش!)',
      pattern: 'دیاریکردنی $K$ (بەبێ ڕەق و شلی خاوێن!)، ترشی/تفتی/هاوکێشی خوێیەکان، بەراوردی $Q$ لەگەڵ $K_{sp}$ بۆ نیشتن، و گۆڕانی هاوسەنگی بە گەرمی و پەستان.',
      tip2027: 'لە ٢٠٢٦–٢٠٢٧دا پرسیاری دۆزینەوەی $K_{sp}$ بۆ خوێی $\\ce{AB2}$ ($4s^3$) و کاریگەری ئایۆنی هاوبەش لەسەر کەمکردنەوەی توانەوە پێشبینی دەکرێت!',
    },
    {
      title: 'دووڕەگبوون، ناونانی IUPAC، ئایزۆمەری ئەندازەیی (ل/د) و کۆمەڵە فەرمانییەکان',
      chapterId: 9 as ChapterId,
      frequency: '١٠٠٪ (٨–١٠ پرسیار لە بەندی ٩ و ١٠ پێکەوە!)',
      pattern: 'ڕاستکردنەوەی ناوی هەڵەی IUPAC، جیاوازی ئەلکین و ئەلکانی ئەڵقەیی ($\\ce{C3H6}$)، بەندی هایدرۆجینی کحول و ئیتەر، سادەترین ئێستەر ($\\ce{HCOOCH3}$) و پۆلیمەرەکان.',
      tip2027: 'مۆنۆمەر و جۆری پۆلیمەرەکان (تێفلۆن، نایلۆن-٦٦، PET، ڤەڵکەنایزکردنی پۆلی‌ئایزۆپرین) و چوار جۆرە کارلێکە ئەندامییەکە بە تەواوی لەبەر بکە!',
    },
  ] as WizariTrendInsight[],
};
