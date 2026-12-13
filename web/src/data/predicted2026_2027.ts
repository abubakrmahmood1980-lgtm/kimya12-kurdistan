import { QuizQuestion } from '../types';

/**
 * 50 High-Probability Predicted Questions for 2026-2027 KRG Ministerial Exam
 * Following the EXACT post-omission blueprint (Ch 7 & 8 omitted):
 * Ch1: 6 | Ch2: 7 | Ch3: 6 | Ch4: 6 | Ch5: 6 | Ch6: 7 | Ch9: 6 | Ch10: 6 = 50 Questions (100 Marks!)
 */
export const PREDICTED_2026_2027: QuizQuestion[] = [
  // ================= CHAPTER 1 (6 Predicted) =================
  {
    id: 'p-1-1', chapterId: 1, sectionId: '1-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 94,
    predictionReason: 'پرسیاری دۆزینەوەی ژمارەی مۆڵی ئایۆنەکان لە گۆگرداتی ئەلەمنیۆم یان فۆسفاتی سۆدیۆم هەموو ساڵێک بە شێوازی پێچەوانە دووبارە دەبێتەوە.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'بە توانەوەی بڕێک فۆسفاتی سۆدیۆم ($\\ce{Na3PO4}$) لە $250\\text{ mL}$ ئاودا، $0.60\\text{ mol}$ لە ئایۆنەکانی $\\ce{Na+}$ پەیدا بوو؛ کۆی مۆڵی هەموو ئایۆنەکان و مۆلارێتی خوێیەکە چەندە؟',
    options: ['$0.80\\text{ mol}$ و $0.80\\text{ M}$', '$0.80\\text{ mol}$ و $0.20\\text{ M}$', '$0.20\\text{ mol}$ و $0.80\\text{ M}$', '$0.60\\text{ mol}$ و $2.4\\text{ M}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\ce{Na3PO4 -> 3Na+ + PO4^{3-}}$ $\\implies n(\\ce{Na3PO4}) = 0.60 / 3 = 0.20\\text{ mol}$.',
      'کۆی مۆڵی ئایۆنەکان: $0.20 \\times 4 = 0.80\\text{ mol}$.',
      'مۆلارێتی خوێیەکە: $M = 0.20 / 0.25\\text{ L} = 0.80\\text{ M}$.',
    ],
  },
  {
    id: 'p-1-2', chapterId: 1, sectionId: '1-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 92,
    predictionReason: 'ڕێسای ٣ و ٤ و ٦ی خشتەی توانەوەیێتی (ئاوارتەکانی $\\ce{PbCl2}$ لە ئاوی گەرم، $\\ce{SrS}$ و $\\ce{BaSO4}$) هەموو خولێک پرسیارێکی لەسەرە.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'کام ڕستەیە بەپێی ڕێسا گشتییەکانی توانەوەیێتی (خشتەی ١-١) «ڕاستە»؟',
    options: ['$\\ce{PbCl2}$ لە ئاوی سارد و گەرمیشدا ناتوێتەوە', '$\\ce{SrS}$ و $\\ce{CaS}$ لە ئاودا تواوەن', '$\\ce{CaSO4}$ لە ئاودا بە باشی دەتوێتەوە', '$\\ce{(NH4)3PO4}$ نیشتووە'],
    correctIndex: 1,
    solutionSteps: [
      'بەپێی ڕێسای ٦: $\\ce{CaS}$ و $\\ce{SrS}$ تواوەن! (تێبینی: $\\ce{PbCl2}$ لە ئاوی گەرمدا دەتوێتەوە، $\\ce{CaSO4}$ ناتواوەیە، خوێی ئەمۆنیۆم هەمیشە تواوەیە).',
    ],
  },
  {
    id: 'p-1-3', chapterId: 1, sectionId: '1-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 89,
    predictionReason: 'تەڵەی پێکهاتەی پرۆتۆنی ئاوێنراو ($\\ce{H3O+, H5O2+, H7O3+, H9O4+}$) لە کتێبدا هەیە و زۆر شیاوە بۆ ٢٠٢٦–٢٠٢٧.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'کام لەم ئایۆنانە «ناتوانێت» پرۆتۆنی ئاوێنراو بێت لە ئاوەگیراوەی ترشەکاندا؟',
    options: ['$\\ce{H3O+}$', '$\\ce{H7O3+}$', '$\\ce{H9O4+}$', '$\\ce{H4O2+}$'],
    correctIndex: 3,
    solutionSteps: [
      'شێوگی گشتی پرۆتۆنی ئاوێنراو $\\ce{H+(H2O)_n} = \\ce{H_{2n+1}O_n+}$ە؛ بۆ $n=2$ دەبێتە $\\ce{H5O2+}$ نەک $\\ce{H4O2+}$!',
    ],
  },
  {
    id: 'p-1-4', chapterId: 1, sectionId: '1-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 93,
    predictionReason: 'بەراوردی جیاوازی بەهای پێشبینیکراو و کردەیی بەپێی بارگەی ئایۆن ($\\ce{MgSO4}$ بەرامبەر $\\ce{KCl}$) و خەستی ($0.01\\text{ m}$ بەرامبەر $1\\text{ m}$) زۆر گرنگە.',
    category: 'concept', difficulty: 'سەخت',
    question: 'لە کام ئاوەگیراوەی خوارەوەدا جیاوازی نێوان پلەی بەستنی کردەیی و پێشبینیکراو «کەمترینە» (نزیکترینن لەیەک)؟',
    options: ['$1.0\\text{ m } \\ce{MgSO4}$', '$0.1\\text{ m } \\ce{MgSO4}$', '$0.1\\text{ m } \\ce{KCl}$', '$0.01\\text{ m } \\ce{KCl}$'],
    correctIndex: 3,
    solutionSteps: [
      'هەرچەند بارگەی ئایۆن نزمتر بێت ($+1,-1$ی $\\ce{KCl}$ لەجیاتی $+2,-2$ی $\\ce{MgSO4}$) و خەستی کەمتر بێت ($0.01\\text{ m}$)، ئایۆنەکان دوورترن و ڕاکێشانیان کەمترە!',
    ],
  },
  {
    id: 'p-1-5', chapterId: 1, sectionId: '1-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 90,
    predictionReason: 'ڕێژەی نێوان $\\Delta t_f$ و $\\Delta t_b$ بەبێ زانینی خەستی و بەراوردی چەند گیراوەی نەناسراو X, Y, Z داهێنانێکی نوێی وزارییە.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'ئاوەگیراوەیەکی $\\ce{KNO3}$ لە پلەی $-1.86\\,^\\circ\\text{C}$ دەیبەستێت؛ بە هەمان خەستی، پلەی کوڵانی پێشبینیکراوی چەندە؟ ($K_f=-1.86, K_b=0.51$)',
    options: ['$100.51\\,^\\circ\\text{C}$', '$101.02\\,^\\circ\\text{C}$', '$0.51\\,^\\circ\\text{C}$', '$100.255\\,^\\circ\\text{C}$'],
    correctIndex: 0,
    solutionSteps: [
      '$i \\cdot m = \\frac{-1.86}{-1.86} = 1.0\\text{ m}$ (خەستی گشتی ئایۆنەکان).',
      '$\\Delta t_b = 0.51 \\times 1.0 = 0.51\\,^\\circ\\text{C} \\implies T_b = 100.0 + 0.51 = 100.51\\,^\\circ\\text{C}$!',
    ],
    trapWarning: 'هەرگیز دووبارە لێکدانی $2$ مەکە چونکە $i \\cdot m$ پێکەوە یەکسانە بە $1.0$!',
  },
  {
    id: 'p-1-6', chapterId: 1, sectionId: '1-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 86,
    predictionReason: 'پرسیاری کردەی دەڵاندن لەسەر خانە زیندەوەرەکان و یەکسانبوونی تێکڕای تێپەڕینی ئاو کاتێک دەڵاندن دەوەستێت لە ٢٠٢٥–٢٠٢٦ نەهاتووەتەوە.',
    category: 'diagram', difficulty: 'ئاسان', diagramId: 'diag-1-3',
    question: 'لە کردەی دەڵاندندا، کاتێک ئاستی گیراوە خەستترەکە لە بەرزبوونەوە دەوەستێت:',
    options: ['تێپەڕینی ئاو بە تەواوی دەوەستێت', 'تێکڕای تێپەڕینی ئاو لە هەردوو دیو یەکسان دەبێت', 'تەنۆکەکانی شەکر دەپەڕنەوە', 'پەستانی دەڵاندن دەبێتە سفر'],
    correctIndex: 1,
    solutionSteps: [
      'لە هاوسەنگی دەڵاندندا جووڵەی ئاو ناوەستێت، بەڵکو تێکڕای چوون و هاتنی گەردەکانی ئاو لە هەردوو دیوی پەردەکە یەکسان دەبێت.',
    ],
  },

  // ================= CHAPTER 2 (7 Predicted) =================
  {
    id: 'p-2-1', chapterId: 2, sectionId: '2-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 91,
    predictionReason: 'ترشی نایتریک ($\\ce{HNO3}$ — پڕۆتین زەرد دەکات) و ترشی گۆگردیک (ئاومژ) دوو ساڵە لە خولەکانی یەکەم نەهاتوونەتەوە!',
    category: 'concept', difficulty: 'ئاسان',
    question: 'شلێکی فڕۆک و ناجێگیرە، ڕەنگی زەرد بە پڕۆتینەکان دەبەخشێت و لە دروستکردنی تەقەمەنی و پلاستیکدا بەکاردێت:',
    options: ['$\\ce{H2SO4}$', '$\\ce{HNO3}$', '$\\ce{H3PO4}$', '$\\ce{HCl}$'],
    correctIndex: 1,
    solutionSteps: [
      'ئەمە تایبەتمەندی ڕاستەوخۆی ترشی نایتریک ($\\ce{HNO3}$)ە لە لاپەڕە ٧٠ی کتێبدا (شێوەی ٢-٤: پەڕی باڵندە زەرد دەکات).',
    ],
  },
  {
    id: 'p-2-2', chapterId: 2, sectionId: '2-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 88,
    predictionReason: 'ناونانی ئۆکسیترشەکان (پێرکلۆریک، کلۆریک، کلۆرۆز، هایپۆکلۆرۆز) و بەراوردی جەمسەردارێتی بەندی $\\ce{O-H}$ دڵنیا دەگەڕێتەوە.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'بەپێی جەمسەردارێتی بەندی $\\ce{O-H}$، کام لەم ترشانە «بەهێزترینە»؟',
    options: ['$\\ce{HClO}$', '$\\ce{HClO2}$', '$\\ce{HClO3}$', '$\\ce{HClO4}$'],
    correctIndex: 3,
    solutionSteps: [
      '$\\ce{HClO4}$ (ترشی پێرکلۆریک) ٣ گەردیلەی ئۆکسجینی بێ هایدرۆجینی تێدایە کە بەندی $\\ce{O-H}$ زۆر جەمسەردار و ئاسان بۆ شکاندن دەکەن.',
    ],
  },
  {
    id: 'p-2-3', chapterId: 2, sectionId: '2-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 92,
    predictionReason: 'لە هەر خولێکدا پرسیارێک لەسەر کارلێکی لویسی وەک $\\ce{AlCl3 + Cl- -> AlCl4-}$ یان $\\ce{BF3 + F- -> BF4-}$ دێتەوە.',
    category: 'equation', difficulty: 'ئاسان', diagramId: 'diag-2-2',
    question: 'لە کارلێکی $\\ce{AlCl3 + Cl- -> AlCl4-}$دا، ڕۆڵی $\\ce{AlCl3}$ و $\\ce{Cl-}$ بەدوای یەکدا چییە؟',
    options: ['تفتی لویس ، ترشی لویس', 'ترشی لویس ، تفتی لویس', 'ترشی برۆنشتد ، تفتی برۆنشتد', 'تفتی ئەرهینیۆس ، ترشی ئەرهینیۆس'],
    correctIndex: 1,
    solutionSteps: [
      '$\\ce{AlCl3}$ جووتێک ئەلیکترۆن وەردەگرێت (ترشی لویس) و ئانایۆنی $\\ce{Cl-}$ جووتێک ئەلیکترۆن دەبەخشێت (تفتی لویس).',
    ],
  },
  {
    id: 'p-2-4', chapterId: 2, sectionId: '2-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 90,
    predictionReason: 'تەڵەی جیاوازی نێوان جووتی هاوەڵ (جیاوازی تەنها یەک $\\ce{H+}$!) زۆر شیاوە بۆ ٢٠٢٦–٢٠٢٧.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'کام لەم جووتانەی خوارەوە «جووتی هاوەڵی ترش–تفت نین»؟',
    options: ['$\\ce{H2SO4 / HSO4-}$', '$\\ce{HSO4- / SO4^{2-}}$', '$\\ce{H2SO4 / SO4^{2-}}$', '$\\ce{NH4+ / NH3}$'],
    correctIndex: 2,
    solutionSteps: [
      'جیاوازی نێوان جووتی هاوەڵ دەبێت ڕێک «یەک» پرۆتۆن ($\\ce{H+}$) بێت؛ نێوان $\\ce{H2SO4}$ و $\\ce{SO4^{2-}}$ دوو پرۆتۆنە!',
    ],
  },
  {
    id: 'p-2-5', chapterId: 2, sectionId: '2-3', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 93,
    predictionReason: 'ناسینەوەی ماددە ئەمفۆتیرییەکان (بەتایبەت $\\ce{Cr(OH)3}$ و $\\ce{HCO3-}$ و $\\ce{H2PO4-}$) لە ٢٠٢٥–٢٠٢٦ بە ڕاستەوخۆ نەهاتووەتەوە!',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'هەموو ئەمانە دەتوانن ڕەفتاری ئەمفۆتیری بکەن (هەم ترش و هەم تفت بن) جگە لە:',
    options: ['$\\ce{HCO3-}$', '$\\ce{H2PO4-}$', '$\\ce{H2O}$', '$\\ce{CO3^{2-}}$'],
    correctIndex: 3,
    solutionSteps: [
      '$\\ce{CO3^{2-}}$ هیچ هایدرۆجینێکی نییە تا وەک ترش بیبەخشێت؛ تەنها وەک تفت کار دەکات!',
    ],
  },
  {
    id: 'p-2-6', chapterId: 2, sectionId: '2-3', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 89,
    predictionReason: 'بەکارهێنانی یاسای ئاراستەی کارلێکی ترش–تفت (بەرەو پێکهێنانی ترش و تفتی لاوازتر) هەلی هاتنەوەی زۆر بەرزە.',
    category: 'equation', difficulty: 'سەخت',
    question: 'لە کارلێکی $\\ce{CH3COOH(aq) + F-(aq) <=> CH3COO-(aq) + HF(aq)}$دا، ئەگەر $\\ce{HF}$ لە $\\ce{CH3COOH}$ بەهێزتر بێت، کام لایەن باڵادەستە؟',
    options: ['بەرهەمەکان (ڕاست)', 'کارلێککردووەکان (چەپ)', 'هەردوولا یەکسانن', 'کارلێک ڕوونادات'],
    correctIndex: 1,
    solutionSteps: [
      'ئاراستەی کارلێکی ترش–تفت هەمیشە بەرەو پێکهێنانی ترش و تفتی «لاوازتر» دەڕوات؛ چونکە $\\ce{CH3COOH}$ لە $\\ce{HF}$ لاوازترە، لای چەپ (کارلێککردووەکان) باڵادەستە!',
    ],
  },
  {
    id: 'p-2-7', chapterId: 2, sectionId: '2-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 87,
    predictionReason: 'خوێندنەوەی زانستی دژەترشێتییەکانی گەدە ($\\ce{Mg(OH)2, NaHCO3}$) و ئایۆنینی $\\ce{H2SO4}$ هەمیشە جێی بایەخن.',
    category: 'diagram', difficulty: 'ئاسان', diagramId: 'diag-2-1',
    question: 'لە ئاوەگیراوەی ترشی گۆگردیکدا ($\\ce{H2SO4}$) کام جۆرە بە هیچ شێوەیەک بوونی نییە؟',
    options: ['$\\ce{H3O+}$', '$\\ce{HSO4-}$', '$\\ce{SO4^{2-}}$', '$\\ce{H2SO4}$'],
    correctIndex: 3,
    solutionSteps: [
      'قۆناغی یەکەمی ئایۆنینی $\\ce{H2SO4}$ ١٠٠٪ تەواوە، بۆیە هیچ گەردێکی $\\ce{H2SO4}$ نامێنێتەوە!',
    ],
  },

  // ================= CHAPTER 3 (6 Predicted) =================
  {
    id: 'p-3-1', chapterId: 3, sectionId: '3-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 95,
    predictionReason: 'گەرمکردنی ئاوی خاوێن (پێچەوانەی پرسیاری ساردکردنەوەی ٢٠٢٥–٢٠٢٦ خ١!) ئەگەری هاتنەوەی زۆر بەرزە.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'بە بەرزکردنەوەی پلەی گەرمی ئاوی خاوێن لە $25\\,^\\circ\\text{C}$ەوە بۆ $60\\,^\\circ\\text{C}$، کام لەمانە «ڕاستە»؟',
    options: ['ئاوەکە دەبێتە ترش و $\\text{pH} < 7$', '$K_w$ زیاد دەکات و $\\text{pH} < 7$ و ئاوەکە هەر هاوکێشە', '$K_w$ نەگۆڕە و $\\text{pH} = 7$', '$\\text{pH}$ زیاد دەکات و $\\text{pOH}$ کەم دەکات'],
    correctIndex: 1,
    solutionSteps: [
      'گەرمکردن خۆئایۆنین زیاد دەکات $\\implies K_w \\uparrow$، $[\\ce{H3O+}] = [\\ce{OH-}] > 10^{-7}$ $\\implies \\text{pH} < 7$ بەڵام هەر هاوکێشە!',
    ],
  },
  {
    id: 'p-3-2', chapterId: 3, sectionId: '3-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 92,
    predictionReason: 'حیساباتی بارستەی $\\ce{Ca(OH)2}$ یان $\\ce{HCl}$ لە $\\text{pH}$ێکی پۆینتدارەوە هەموو ساڵێک بە گۆڕینی ژمارە دێتەوە.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'چەند گرام لە $\\ce{Ca(OH)2}$ ($M_w = 74\\text{ g/mol}$) پێویستە لە $500\\text{ mL}$ ئاودا بۆ دروستکردنی گیراوەیەک بە $\\text{pH} = 12$؟',
    options: ['$0.185\\text{ g}$', '$0.37\\text{ g}$', '$1.85\\text{ g}$', '$0.74\\text{ g}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\text{pOH} = 14 - 12 = 2 \\implies [\\ce{OH-}] = 0.01\\text{ M}$.',
      '$M(\\ce{Ca(OH)2}) = 0.01 / 2 = 0.005\\text{ M}$.',
      '$m = 0.005 \\times 0.5 \\times 74 = 0.185\\text{ g}$.',
    ],
  },
  {
    id: 'p-3-3', chapterId: 3, sectionId: '3-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 90,
    predictionReason: 'دۆزینەوەی $\\text{pH}$ بە لۆگاریتمی سادە ($\\log 2 = 0.30$) بۆ گیراوەی $\\ce{Ca(OH)2}$ یان $\\ce{H2SO4}$ ستانداردێکی بەهێزە.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'بەهای $\\text{pH}$ بۆ ئاوەگیراوەیەکی $0.001\\text{ M}$ لە $\\ce{Ca(OH)2}$ لە $25\\,^\\circ\\text{C}$دا چەندە؟ ($\\log 2 = 0.3$)',
    options: ['$11.0$', '$11.3$', '$2.7$', '$10.7$'],
    correctIndex: 1,
    solutionSteps: [
      '$[\\ce{OH-}] = 2 \\times 0.001 = 2\\times 10^{-3}\\text{ M}$.',
      '$\\text{pOH} = 3 - \\log(2) = 3 - 0.3 = 2.7 \\implies \\text{pH} = 14 - 2.7 = 11.3$!',
    ],
  },
  {
    id: 'p-3-4', chapterId: 3, sectionId: '3-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 94,
    predictionReason: 'پرسیاری سەنگاندن بە دۆزینەوەی «بارستە» یان «قەبارە» بۆ ترشی دووانەپرۆتۆن و تفتی دووانەهایدرۆکسید هەموو ساڵێک دێتەوە.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'ئەگەر $25\\text{ mL}$ لە $0.04\\text{ M } \\ce{Ba(OH)2}$ پێویست بوو بۆ هاوکێشکردنی $20\\text{ mL}$ لە گیراوەی $\\ce{HNO3}$، مۆلارێتی $\\ce{HNO3}$ چەندە؟',
    options: ['$0.05\\text{ M}$', '$0.10\\text{ M}$', '$0.025\\text{ M}$', '$0.20\\text{ M}$'],
    correctIndex: 1,
    solutionSteps: [
      '$M_a \\times 20 \\times 1 = 0.04 \\times 25 \\times 2 = 2.0 \\implies M_a = 2.0 / 20 = 0.10\\text{ M}$.',
    ],
  },
  {
    id: 'p-3-5', chapterId: 3, sectionId: '3-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 91,
    predictionReason: 'هەڵبژاردنی شینی برۆمۆثیمۆڵ یان پرتەقاڵی مەثیل (دوای ئەوەی فینۆڵفثالین لە ٢٠٢٥–٢٠٢٦ خ١ هاتەوە!).',
    category: 'diagram', difficulty: 'ئاسان', diagramId: 'diag-3-3',
    question: 'بۆ دیاریکردنی پنتی هاوهێزی سەنگاندنی ترشی بەهێز ($\\ce{HCl}$) لەگەڵ تفتی لاواز ($\\ce{NH3}$)، کام ناسەرەوە گونجاوترینە؟',
    options: ['فینۆڵفثالین ($8.0–10.0$)', 'سووری فینۆڵ ($6.4–8.0$)', 'پرتەقاڵی مەثیل ($3.1–4.4$)', 'هیچ ناسەرەوەیەک ناگونجێت'],
    correctIndex: 2,
    solutionSteps: [
      'لە سەنگاندنی ترشی بەهێز + تفتی لاوازدا پنتی هاوهێزی ترشە ($\\text{pH} < 7$)، بۆیە پرتەقاڵی مەثیل ($3.1–4.4$) گونجاوترینە!',
    ],
  },
  {
    id: 'p-3-6', chapterId: 3, sectionId: '3-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 85,
    predictionReason: 'پێناسەی «ماددەی پێوانەیی سەرەتایی» و «قسڵ لە خاکی هەرێمی کوردستاندا» لە کتێبدا زەقن و ئەگەری پرسیاریان بەرزە.',
    category: 'concept', difficulty: 'ئاسان',
    question: 'ئاوێتەیەکی ڕەقی خاوێنکراوەی تا پلەیەکی بەرزە کە بۆ دڵنیابوون لە خەستی وردی گیراوەی پێوانەیی بەکاردێت:',
    options: ['ناسەرەوەی گشتی', 'ماددەی پێوانەیی سەرەتایی', 'گیراوەی ڕێکخەر', 'هاندەری ناچوونیەک'],
    correctIndex: 1,
    solutionSteps: [
      'لە لاپەڕە ١١٣ی کتێب: ماددەی پێوانەیی سەرەتایی (Primary standard) ئاوێتەیەکی ڕەقی زۆر خاوێنە بۆ پێوانەکردنی وردی خەستی گیراوەی پێوانەیی.',
    ],
  },

  // ================= CHAPTER 4 (6 Predicted) =================
  {
    id: 'p-4-1', chapterId: 4, sectionId: '4-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 94,
    predictionReason: 'پرسیاری دۆزینەوەی $q$ یان $c_p$ بە یاسای $q = m c_p \\Delta T$ لە هەموو خولێکی بێجیاوازی وزاری دێتەوە!',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'چەند کیلۆجوول ($\\text{kJ}$) وزە پێویستە بۆ بەرزکردنەوەی پلەی گەرمی $500\\text{ g}$ ئاو لە $20\\,^\\circ\\text{C}$ەوە بۆ $70\\,^\\circ\\text{C}$؟ ($c_p(\\ce{H2O}) = 4.18\\text{ J/(g}\\cdot\\text{K)}$)',
    options: ['$104.5\\text{ kJ}$', '$104500\\text{ kJ}$', '$41.8\\text{ kJ}$', '$20.9\\text{ kJ}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\Delta T = 70 - 20 = 50\\,^\\circ\\text{C}$.',
      '$q = 4.18 \\times 500 \\times 50 = 104\\,500\\text{ J} = 104.5\\text{ kJ}$.',
    ],
  },
  {
    id: 'p-4-2', chapterId: 4, sectionId: '4-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 93,
    predictionReason: 'یاسای هێس بۆ سووتانی هایدرۆکاربۆنێک (وەک میثان یان پرۆپان یان پێنتان) یەکێکە لە پرسیارە دووبارەکان.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'گەرمی سووتانی میثان ($\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$) بدۆزەرەوە ئەگەر $\\Delta H_f^\\circ$ بۆ ($\\ce{CH4, CO2, H2O(l)}$) بەدوای یەکدا ($-74.9, -393.5, -285.8$) $\\text{kJ/mol}$ بێت:',
    options: ['$-890.2\\text{ kJ/mol}$', '$-604.4\\text{ kJ/mol}$', '$+890.2\\text{ kJ/mol}$', '$-965.1\\text{ kJ/mol}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\Delta H_c^\\circ = [(-393.5) + 2(-285.8)] - [-74.9 + 0]$',
      '$= (-393.5 - 571.6) + 74.9 = -965.1 + 74.9 = -890.2\\text{ kJ/mol}$.',
    ],
  },
  {
    id: 'p-4-3', chapterId: 4, sectionId: '4-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 89,
    predictionReason: 'بەراوردی جێگیری ئاوێتەکان بەپێی بەهای $\\Delta H_f^\\circ$ (وەک فلیمیناتی جیوە $+270$ بەرامبەر $\\ce{CO2}$ $-393.5$) لە کتێبدا گرنگی پێدراوە.',
    category: 'concept', difficulty: 'ئاسان',
    question: 'بەپێی بەهاکانی گەرمی پێکهاتنی پێوانەیی ($\\Delta H_f^\\circ$)، کام لەم ئاوێتانە «جێگیرترینە»؟',
    options: ['$\\ce{HI}$ ($+26.5\\text{ kJ/mol}$)', '$\\ce{C2H2}$ ($+228.2\\text{ kJ/mol}$)', '$\\ce{CO2}$ ($-393.5\\text{ kJ/mol}$)', '$\\ce{H2O(l)}$ ($-285.8\\text{ kJ/mol}$)'],
    correctIndex: 2,
    solutionSteps: [
      'هەرچەند $\\Delta H_f^\\circ$ سالبتر و گەورەتر بێت، ئاوێتەکە جێگیرترە! ($-393.5$ سالبترینە).',
    ],
  },
  {
    id: 'p-4-4', chapterId: 4, sectionId: '4-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 95,
    predictionReason: 'دۆزینەوەی پلەی گەرمی سنووری خۆییبوون ($T = \\Delta H / \\Delta S$) لەگەڵ گۆڕینی $\\text{J}$ بۆ $\\text{kJ}$ لە ٢٠٢٥–٢٠٢٦ نەهاتووەتەوە و ئەگەری زۆر بەرزە!',
    category: 'calculation', difficulty: 'سەخت', diagramId: 'diag-4-2',
    question: 'لە کارلێکێکدا $\\Delta H^\\circ = +120\\text{ kJ/mol}$ و $\\Delta S^\\circ = +300\\text{ J/(mol}\\cdot\\text{K)}$؛ لە چ پلەیەکی گەرمیدا کارلێکەکە خۆییە؟',
    options: ['$T < 400\\text{ K}$', '$T > 400\\text{ K}$', '$T > 0.4\\text{ K}$', 'لە هەموو پلەیەکی گەرمیدا'],
    correctIndex: 1,
    solutionSteps: [
      '$\\Delta S^\\circ = 300 / 1000 = 0.300\\text{ kJ/(mol}\\cdot\\text{K)}$.',
      '$T = 120 / 0.300 = 400\\text{ K}$؛ چونکە هەردوو $\\Delta H$ و $\\Delta S$ موجەبن، لە $T > 400\\text{ K}$ خۆییە!',
    ],
  },
  {
    id: 'p-4-5', chapterId: 4, sectionId: '4-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 88,
    predictionReason: 'بڕگەی «ئایا ئەڵماس تا هەتایە بە ئەڵماسی دەمێنێتەوە؟» لە لاپەڕە ١٤٥ی کتێبدا پرسیارێکی نایابی تێگەیشتنە.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'هەرچەندە گۆڕانی ئەڵماس بۆ گرافیت لە $25\\,^\\circ\\text{C}$دا $\\Delta G^\\circ = -3\\text{ kJ/mol}$ (خۆییە)، بەڵام ئەڵماس ناگۆڕێت بۆ گرافیت چونکە:',
    options: ['$\\Delta H$ موجەبە', 'خێرایی کارلێکەکە زۆر زۆر خاوە', 'ئینترۆپی ئەڵماس گەورەترە', 'فشارەکەی نزمە'],
    correctIndex: 1,
    solutionSteps: [
      '$\\Delta G < 0$ تەنها شیاوی خۆییبوون پیشان دەدات، بەڵام خێرایی گۆڕانی ئەڵماس بۆ گرافیت نزیکەی سفرە و هەستی پێناکرێت!',
    ],
  },
  {
    id: 'p-4-6', chapterId: 4, sectionId: '4-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 86,
    predictionReason: 'خوێندنەوەی زانستی ژەمە خۆگەرمکەرەوەکان ($\\ce{Mg + 2H2O}$) لە کتێبدا تا ئێستا کەم پرسیاری لێ هاتووەتەوە.',
    category: 'concept', difficulty: 'ئاسان',
    question: 'لە ژەمە خۆگەرمکەرەوەکاندا، گەرمی لە کارلێکی گەرمیدەری نێوان ئاو و کام کانزا بەرهەم دێت؟',
    options: ['مس ($\\ce{Cu}$)', 'مەگنیسیۆم ($\\ce{Mg}$)', 'زێڕ ($\\ce{Au}$)', 'زیو ($\\ce{Ag}$)'],
    correctIndex: 1,
    solutionSteps: [
      '$\\ce{Mg(s) + 2H2O(l) -> Mg(OH)2(s) + H2(g) + \\text{گەرمی}}$.',
    ],
  },

  // ================= CHAPTER 5 (6 Predicted) =================
  {
    id: 'p-5-1', chapterId: 5, sectionId: '5-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 96,
    predictionReason: 'دۆزینەوەی یاسای خێرایی و پلەی گشتیی کارلێک لە خشتەی تاقیکردنەوەوە ستوونی سەرەکی بەندی ٥ە لە وزاری.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'بۆ کارلێکی $\\ce{A + B -> C}$: کاتێک $[A]$ دووهێندە کرا (بە نەگۆڕی $[B]$) خێرایی ٤ هێندە بوو؛ کاتێک $[B]$ دووهێندە کرا (بە نەگۆڕی $[A]$) خێرایی ٢ هێندە بوو. یاسای خێرایی و یەکەی $k$ کامەیە؟',
    options: ['$R = k[A]^2[B]$ و $\\text{M}^{-2}\\text{s}^{-1}$', '$R = k[A][B]^2$ و $\\text{M}^{-2}\\text{s}^{-1}$', '$R = k[A]^2[B]$ و $\\text{M}^{-1}\\text{s}^{-1}$', '$R = k[A][B]$ و $\\text{s}^{-1}$'],
    correctIndex: 0,
    solutionSteps: [
      '$2^n = 4 \\implies n = 2$؛ $2^m = 2 \\implies m = 1$ $\\implies R = k[A]^2[B]$ (پلەی گشتی $P = 3$).',
      'یەکەی $k = \\text{M}^{1-3}\\text{s}^{-1} = \\text{M}^{-2}\\text{s}^{-1}$!',
    ],
  },
  {
    id: 'p-5-2', chapterId: 5, sectionId: '5-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 93,
    predictionReason: 'هەژمارکردنی $E_a, E_a\', \\Delta H$ لە یەکترەوە هەموو خولێک دێتەوە.',
    category: 'calculation', difficulty: 'مامناوەند', diagramId: 'diag-5-2',
    question: 'لە کارلێکێکی گەرمیدەردا $\\Delta H = -45\\text{ kJ/mol}$ و وزەی چالاککردنی پێشینە $E_a = 60\\text{ kJ/mol}$ە؛ وزەی چالاککردنی پاشینە ($E_a\'$) چەندە؟',
    options: ['$15\\text{ kJ/mol}$', '$105\\text{ kJ/mol}$', '$-105\\text{ kJ/mol}$', '$45\\text{ kJ/mol}$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\Delta H = E_a - E_a\' \\implies -45 = 60 - E_a\' \\implies E_a\' = 60 + 45 = 105\\text{ kJ/mol}$.',
    ],
  },
  {
    id: 'p-5-3', chapterId: 5, sectionId: '5-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 91,
    predictionReason: 'ڕەوەتەکانی هەڵوەشانی $\\ce{H2O2}$ (شێوەی ٥-٩: جیاوازی هاندەری چوونیەکی $\\ce{I-}$ و ناچوونیەکی $\\ce{MnO2}$ و ئەنزایم $E_a=4$) زۆر گرنگە.',
    category: 'diagram', difficulty: 'ئاسان', diagramId: 'diag-5-2',
    question: 'لە هەڵوەشانی $\\ce{H2O2(aq)}$دا، کام هاندەر بە «هاندەری ناچوونیەک» دادەنرێت و کامیان کەمترین $E_a$ ($4\\text{ kJ/mol}$) دەدات؟',
    options: ['$\\ce{MnO2}$ و ئەنزایم', '$\\ce{I-}$ و $\\ce{MnO2}$', 'ئەنزایم و $\\ce{I-}$', '$\\ce{I-}$ و ئەنزایم'],
    correctIndex: 0,
    solutionSteps: [
      '$\\ce{MnO2(s)}$ ڕەقە لەناو شلدا (هاندەری ناچوونیەک)؛ و هاندەری ئەندامی (ئەنزایم) $E_a$ دادەبەزێنێت بۆ $4\\text{ kJ/mol}$!',
    ],
  },
  {
    id: 'p-5-4', chapterId: 5, sectionId: '5-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 89,
    predictionReason: 'بەراوردی بیردۆزی پێکداکەوتن (وێنەی ٥-٣: وزە + ئاراستە) و ئاڵۆزی چالاککراو ($\\ce{BrNO}$) بە بەردەوامی دەگەڕێتەوە.',
    category: 'diagram', difficulty: 'ئاسان', diagramId: 'diag-5-1',
    question: 'بەپێی بیردۆزی پێکداکەوتن، بۆ ڕوودانی پێکداکەوتنی کارا لە نێوان دوو گەرددا چی پێویستە؟',
    options: ['تەنها خێرایی بەرز', 'تەنها ئاراستەی گونجاو', 'هەردوو وزەی پێویست ($\\ge E_a$) و ئاراستەی گونجاو', 'تەنها بوونی هاندەر'],
    correctIndex: 2,
    solutionSteps: [
      'بۆ پێکداکەوتنی کارا هەردوو مەرجی وزەی تەواو و ئاراستەی ئەندازەیی گونجاو پێکەوە پێویستن.',
    ],
  },
  {
    id: 'p-5-5', chapterId: 5, sectionId: '5-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 88,
    predictionReason: 'ئەگەر یەکەی $k$ درابێت و داوای پلەی گشتی کارلێک بکرێت، شێوازێکی زیرەکانەی وزارییە!',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'ئەگەر یەکەی جێگیری خێرایی دیاریکراو ($k$) بۆ کارلێکێک $\\text{s}^{-1}$ بێت، پلەی گشتیی کارلێکەکە چەندە؟',
    options: ['سفر ($0$)', 'یەکەم ($1$)', 'دووەم ($2$)', 'سێیەم ($3$)'],
    correctIndex: 1,
    solutionSteps: [
      'یەکەی $k = \\text{M}^{1-P}\\cdot\\text{s}^{-1}$؛ کاتێک $1 - P = 0 \\implies P = 1$ (پلەی یەکەم)!',
    ],
  },
  {
    id: 'p-5-6', chapterId: 5, sectionId: '5-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 84,
    predictionReason: 'بگۆڕە هاندەرەکانی گزۆزی ئۆتۆمۆبیل (پلاتین، پالادیۆم، ڕۆدیۆم) خوێندنەوەی زانستیی سەرەکی بەندی ٥ە.',
    category: 'concept', difficulty: 'ئاسان',
    question: 'لە بگۆڕە هاندەرەکانی ئۆتۆمۆبیلدا، کام لەمانە وەک هاندەری ناچوونیەک بۆ گۆڕینی گازە ژەهراوییەکان بەکاردێت؟',
    options: ['سۆدیۆم و پۆتاسیۆم', 'پلاتین و پالادیۆم و ڕۆدیۆم', 'کلۆر و فلۆر', 'ئەلەمنیۆم و گۆگرد'],
    correctIndex: 1,
    solutionSteps: [
      'بگۆڕە هاندەرەکان کانزاکانی پلاتین، پالادیۆم و ڕۆدیۆم بەکاردەهێنن بۆ گۆڕینی $\\ce{CO, NO_x}$ بۆ $\\ce{CO2, N2, H2O}$.',
    ],
  },

  // ================= CHAPTER 6 (7 Predicted) =================
  {
    id: 'p-6-1', chapterId: 6, sectionId: '6-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 95,
    predictionReason: 'دۆزینەوەی خەستی یەکێک لە ماددەکان لە هاوسەنگیدا کاتێک $K$ و خەستی ئەوانی تر دراوە زۆر شیاوە بۆ ٢٠٢٦–٢٠٢٧.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'لە هاوسەنگی $\\ce{H2(g) + I2(g) <=> 2HI(g)}$دا $K = 50$، $[\\ce{H2}] = 0.2\\text{ M}$ و $[\\ce{I2}] = 0.1\\text{ M}$؛ خەستی $[\\ce{HI}]$ لە هاوسەنگیدا چەندە؟',
    options: ['$1.0\\text{ M}$', '$0.5\\text{ M}$', '$2.0\\text{ M}$', '$10.0\\text{ M}$'],
    correctIndex: 0,
    solutionSteps: [
      '$K = \\frac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]} \\implies 50 = \\frac{[\\ce{HI}]^2}{0.2 \\times 0.1} = \\frac{[\\ce{HI}]^2}{0.02}$.',
      '$[\\ce{HI}]^2 = 50 \\times 0.02 = 1.0 \\implies [\\ce{HI}] = 1.0\\text{ M}$.',
    ],
  },
  {
    id: 'p-6-2', chapterId: 6, sectionId: '6-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 94,
    predictionReason: 'کردەی هابەر ($\\ce{N2 + 3H2 <=> 2NH3 + 92 kJ}$) گرنگترین نموونەی لۆشاتلیێیە لە کتێبدا.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'لە کردەی هابەردا $\\ce{N2(g) + 3H2(g) <=> 2NH3(g) + 92 kJ}$، کام دۆخە بڕی بەرهەمی ئەمۆنیا ($\\ce{NH3}$) و بەهای $K$ پێکەوە زیاد دەکات؟',
    options: ['بەرزکردنەوەی پلەی گەرمی', 'دابەزاندنی پلەی گەرمی', 'زیادکردنی پەستان', 'زیادکردنی هاندەری ئاسن'],
    correctIndex: 1,
    solutionSteps: [
      'زیادکردنی پەستان تەنها $\\ce{NH3}$ زیاد دەکات و $K$ ناگۆڕێت؛ تەنها «دابەزاندنی پلەی گەرمی» هەم بەرەو ڕاست دەیبات و هەم $K$ زیاد دەکات!',
    ],
    trapWarning: 'وریای وشەی «بەهای $K$یش زیاد دەکات» بە — تەنها پلەی گەرمی $K$ دەگۆڕێت!',
  },
  {
    id: 'p-6-3', chapterId: 6, sectionId: '6-3', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 93,
    predictionReason: 'جیاکردنەوەی گیراوەی ڕێکخەر (Buffer) و تێکەڵەی ترشی بەهێز+خوێیەکەی هەمیشە پرسیاری دڵنیای وزارییە.',
    category: 'concept', difficulty: 'ئاسان',
    question: 'هەموو ئەم جووتانە دەتوانن گیراوەی ڕێکخەر (Buffer) پێکبهێنن جگە لە:',
    options: ['$\\ce{CH3COOH}$ و $\\ce{CH3COONa}$', '$\\ce{NH3}$ و $\\ce{NH4Cl}$', '$\\ce{HNO3}$ و $\\ce{KNO3}$', '$\\ce{HF}$ و $\\ce{NaF}$'],
    correctIndex: 2,
    solutionSteps: [
      '$\\ce{HNO3}$ ترشێکی بەهێزە؛ گیراوەی ڕێکخەر تەنها لە ترش یان تفتی «لاواز» لەگەڵ خوێیەکەی دروست دەبێت!',
    ],
  },
  {
    id: 'p-6-4', chapterId: 6, sectionId: '6-3', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 92,
    predictionReason: 'ڕیزکردنی خوێیەکان بەپێی $\\text{pH}$ یان $[\\ce{H3O+}]$ تەواوکەری پرسیارەکەی ٢٠٢٤–٢٠٢٥ خ٢یە.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'ڕیزبەندی دروست بەپێی «بەرزبوونەوەی $\\text{pH}$» (لە نزمەوە بۆ بەرز) بۆ گیراوەکانی $0.1\\text{ M}$ لە ($\\ce{NaF, KCl, NH4Cl}$) کامەیە؟',
    options: ['$\\ce{NH4Cl < KCl < NaF}$', '$\\ce{NaF < KCl < NH4Cl}$', '$\\ce{KCl < NH4Cl < NaF}$', '$\\ce{NH4Cl < NaF < KCl}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\ce{NH4Cl}$ خوێی ترشە ($\\text{pH}<7$)، $\\ce{KCl}$ هاوکێشە ($\\text{pH}=7$)، $\\ce{NaF}$ تفتە ($\\text{pH}>7$) $\\implies \\ce{NH4Cl < KCl < NaF}$.',
    ],
  },
  {
    id: 'p-6-5', chapterId: 6, sectionId: '6-4', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 95,
    predictionReason: 'دۆزینەوەی $K_{sp}$ لە توانەوەیێتی بە گرام/لیتر (نموونەی لاپەڕە ٢٠٤ی کتێب: $\\ce{CuCl}$ یان $\\ce{Ag2SO4}$) ئەگەری زۆر بەرزە بۆ ٢٠٢٦–٢٠٢٧!',
    category: 'calculation', difficulty: 'سەخت',
    question: 'ئەگەر توانەوەیێتی $\\ce{AgCl}$ ($M_w = 143.5\\text{ g/mol}$) لە ئاودا $1.92\\times 10^{-3}\\text{ g/L}$ بێت، بەهای $K_{sp}$ نزیکەی چەندە؟',
    options: ['$1.8\\times 10^{-10}$', '$1.34\\times 10^{-5}$', '$3.7\\times 10^{-6}$', '$7.2\\times 10^{-10}$'],
    correctIndex: 0,
    solutionSteps: [
      'توانەوەیێتی مۆلاری: $s = \\frac{1.92\\times 10^{-3}}{143.5} = 1.34\\times 10^{-5}\\text{ mol/L}$.',
      '$K_{sp} = s^2 = (1.34\\times 10^{-5})^2 = 1.8\\times 10^{-10}$!',
    ],
  },
  {
    id: 'p-6-6', chapterId: 6, sectionId: '6-4', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 90,
    predictionReason: 'پرسیاری کاریگەری ئایۆنی هاوبەش لەسەر توانەوەیێتی خوێیەکی کەم‌تواوە ($\\ce{AgCl}$ + $\\ce{NaCl}$) بێ گۆڕینی $K_{sp}$.',
    category: 'concept', difficulty: 'مامناوەند',
    question: 'بە زیادکردنی بڕێک $\\ce{NaCl}$ بۆ گیراوەی تێری $\\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$ لە هەمان پلەی گەرمیدا چی ڕوودەدات؟',
    options: ['توانەوەیێتی $\\ce{AgCl}$ زیاد دەکات و $K_{sp}$ زیاد دەکات', 'توانەوەیێتی $\\ce{AgCl}$ کەم دەکات و $K_{sp}$ ناگۆڕێت', 'هەردوو توانەوەیێتی و $K_{sp}$ کەم دەکەن', 'هیچ گۆڕانێک ڕوونادات'],
    correctIndex: 1,
    solutionSteps: [
      'ئایۆنی هاوبەشی $\\ce{Cl-}$ هاوسەنگی بەرەو چەپ دەبات (زیاتر $\\ce{AgCl}$ دەنیشێت $\\implies$ توانەوەیێتی کەم دەکات)، بەڵام $K_{sp}$ تەنها بە پلەی گەرمی دەگۆڕێت!',
    ],
  },
  {
    id: 'p-6-7', chapterId: 6, sectionId: '6-3', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 87,
    predictionReason: 'خاڵی ٢ و ٣ لەسەر شێوەی ٦-١١ی کتێب (ناوچەی ڕێکخەر و پنتی هاوهێزی $\\ce{CH3COOH + NaOH}$) پرسیاری وێنەیی زۆر شیاون.',
    category: 'diagram', difficulty: 'مامناوەند', diagramId: 'diag-6-2',
    question: 'لە چەماوەی سەنگاندنی $0.1\\text{ M } \\ce{CH3COOH}$ لەگەڵ $0.1\\text{ M } \\ce{NaOH}$دا (شێوەی ٦-١١)، لە ناوچەی کاری گیراوەی ڕێکخەردا (خاڵی ٢) کام جۆرانە پێکەوە هەن؟',
    options: ['تەنها $\\ce{CH3COOH}$', 'هەردوو $\\ce{CH3COOH}$ و $\\ce{CH3COO-}$', 'تەنها $\\ce{CH3COO-}$', 'تەنها زیادەی $\\ce{OH-}$'],
    correctIndex: 1,
    solutionSteps: [
      'لە خاڵی ٢دا بەشێک لە ترشەکە هاوکێش بووە بۆ $\\ce{CH3COO-}$ و بەشێکیشی وەک $\\ce{CH3COOH}$ ماوە $\\implies$ تێکەڵەی ڕێکخەرە!',
    ],
  },

  // ================= CHAPTER 9 (6 Predicted) =================
  {
    id: 'p-9-1', chapterId: 9, sectionId: '9-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 93,
    predictionReason: 'پرسیاری جۆری دووڕەگبوون و گۆشەی بەندەکان لە $\\ce{C2H6, C2H4, C2H2, HCN}$ هەموو خولێک ڕێژەی هاتنەوەی زۆر بەرزە.',
    category: 'diagram', difficulty: 'ئاسان', diagramId: 'diag-9-1',
    question: 'لە گەردی ئێثین ($\\ce{C2H4}$)دا دووڕەگبوونی کاربۆن و گۆشەی نێوان بەندەکان چەندە؟',
    options: ['$sp^3$ و $109.5^\\circ$', '$sp^2$ و $120^\\circ$', '$sp$ و $180^\\circ$', '$sp^2$ و $109.5^\\circ$'],
    correctIndex: 1,
    solutionSteps: [
      'ئێثین بەندی دووانی $\\ce{C=C}$ی هەیە $\\implies$ دووڕەگبوونی $sp^2$ و شێوەی سێگۆشەی تەخت بە گۆشەی $120^\\circ$.',
    ],
  },
  {
    id: 'p-9-2', chapterId: 9, sectionId: '9-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 92,
    predictionReason: 'دیاریکردنی ژمارەی ئایزۆمەرە پێکهاتنییەکانی پێنتان ($\\ce{C5H12}$) و جیاکردنەوەی (ل) و (د) لە ٢-پێنتیندا.',
    category: 'organic', difficulty: 'ئاسان',
    question: 'چەند ئایزۆمەری پێکهاتنی بۆ پێنتان ($\\ce{C5H12}$) هەیە؟',
    options: ['٢ ئایزۆمەر', '٣ ئایزۆمەر', '٤ ئایزۆمەر', '٥ ئایزۆمەر'],
    correctIndex: 1,
    solutionSteps: [
      '٣ ئایزۆمەر: ١) پێنتان، ٢) ٢-مەثیل بیوتان، ٣) ٢،٢-دووانەمەثیل پرۆپان.',
    ],
  },
  {
    id: 'p-9-3', chapterId: 9, sectionId: '9-3', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 95,
    predictionReason: 'ڕاستکردنەوەی ناوێکی هەڵەی IUPAC هەموو ساڵێک بە دڵنیایی دێتەوە!',
    category: 'organic', difficulty: 'مامناوەند',
    question: 'ناوی دروست بەپێی IUPAC بۆ ئاوێتەی (٢-ئەثیل پرۆپان) چییە؟',
    options: ['٢-مەثیل بیوتان', 'پێنتان', '٢-مەثیل پرۆپان', '٢،٢-دووانەمەثیل پرۆپان'],
    correctIndex: 0,
    solutionSteps: [
      'بە کێشانی $\\ce{CH3-CH(C2H5)-CH3}$: درێژترین زنجیرە ٤ کاربۆنە (بیوتان) لەگەڵ یەک لقی مەثیل لەسەر کاربۆنی ٢ $\\implies$ ٢-مەثیل بیوتان!',
    ],
  },
  {
    id: 'p-9-4', chapterId: 9, sectionId: '9-4', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 90,
    predictionReason: 'ناونانی ئاوێتەیەکی دایین یان بەنزینی دوولقدار بە ڕیزبەندی ئەلفوبێ (ethyl پێش methyl!).',
    category: 'organic', difficulty: 'مامناوەند',
    question: 'ناوی دروست بۆ ئەڵقەیەکی بەنزین کە کۆمەڵەیەکی ئەثیل و کۆمەڵەیەکی مەثیل بەرامبەر یەک (لە شوێنی ١ و ٤) پێوەی بەسترابن چییە؟',
    options: ['١-مەثیل-٤-ئەثیل بەنزین', '١-ئەثیل-٤-مەثیل بەنزین', '١-ئەثیل-٤-مەثیل سایکلۆهیکسان', '٤-ئەثیل-١-مەثیل بەنزین'],
    correctIndex: 1,
    solutionSteps: [
      'چونکە ژمارەکان یەکسانن ($1,4$)، بەپێی ئەلفوبێی ئینگلیزی (ethyl پێش methyl) ئەثیل ژمارە ١ وەردەگرێت $\\implies$ ١-ئەثیل-٤-مەثیل بەنزین!',
    ],
  },
  {
    id: 'p-9-5', chapterId: 9, sectionId: '9-4', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 89,
    predictionReason: 'بەراوردی شێوگی گشتی ئەلکاین ($\\ce{C_nH_{2n-2}}$) و ڕێژەی ئۆکسجین لە سووتانی تەواودا.',
    category: 'calculation', difficulty: 'مامناوەند',
    question: 'لە سووتانی تەواوی ١ مۆڵ پرۆپان ($\\ce{C3H8}$)دا چەند مۆڵ $\\ce{O2}$ پێویستە و چەند مۆڵ $\\ce{CO2}$ و $\\ce{H2O}$ بەرهەم دێت؟',
    options: ['$5\\,\\ce{O2} \\to 3\\,\\ce{CO2} + 4\\,\\ce{H2O}$', '$4\\,\\ce{O2} \\to 3\\,\\ce{CO2} + 4\\,\\ce{H2O}$', '$5\\,\\ce{O2} \\to 3\\,\\ce{CO2} + 3\\,\\ce{H2O}$', '$3\\,\\ce{O2} \\to 3\\,\\ce{CO2} + 4\\,\\ce{H2O}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$ (کۆی ئۆکسجینی لای ڕاست: $3\\times 2 + 4 = 10 \\implies 5\\,\\ce{O2}$).',
    ],
  },
  {
    id: 'p-9-6', chapterId: 9, sectionId: '9-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 88,
    predictionReason: 'مەرجی هەبوونی ئایزۆمەری ئەندازەیی لە ئەلکینەکاندا (١-بیوتین بەرامبەر ٢-بیوتین).',
    category: 'diagram', difficulty: 'مامناوەند', diagramId: 'diag-9-2',
    question: 'بۆچی ١-بیوتین ($\\ce{CH2=CH-CH2-CH3}$) ئایزۆمەری ئەندازەیی (ل و د)ی نییە، بەڵام ٢-بیوتین هەیەتی؟',
    options: ['چونکە ١-بیوتین بەندی دووانی نییە', 'چونکە لە ١-بیوتیندا کاربۆنی ١ دوو گەردیلەی $\\ce{H}$ی هاوتای پێوەیە', 'چونکە ٢-بیوتین ئەڵقەییە', 'چونکە ١-بیوتین تێرە'],
    correctIndex: 1,
    solutionSteps: [
      'بۆ ئایزۆمەری ئەندازەیی دەبێت هەر کاربۆنێکی بەندە دووانییەکە دوو کۆمەڵەی «جیاواز»ی پێوە بێت؛ لە ١-بیوتیندا کاربۆنی ١ دوو $\\ce{H}$ی هاوتای هەیە!',
    ],
  },

  // ================= CHAPTER 10 (6 Predicted) =================
  {
    id: 'p-10-1', chapterId: 10, sectionId: '10-1', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 94,
    predictionReason: 'کاریگەری ژمارەی کۆمەڵەکانی $-\\ce{OH}$ لەسەر پلەی کوڵان (١-پرۆپانۆڵ بەرامبەر ١،٢-پرۆپان دایۆڵ و گلیسرۆڵ).',
    category: 'organic', difficulty: 'ئاسان',
    question: 'کام لەم ئاوێتانە «بەرزترین پلەی کوڵان»ی هەیە؟',
    options: ['پرۆپان', 'ئەثیل مەثیل ئیتەر', '١-پرۆپانۆڵ', '١،٢،٣-پرۆپان ترایۆڵ (گلیسرۆڵ)'],
    correctIndex: 3,
    solutionSteps: [
      'گلیسرۆڵ ٣ کۆمەڵەی $-\\ce{OH}$ی تێدایە و زۆرترین بەندی هایدرۆجینی نێوان گەردەکانی دروست دەکات $\\implies$ بەرزترین پلەی کوڵان!',
    ],
  },
  {
    id: 'p-10-2', chapterId: 10, sectionId: '10-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 92,
    predictionReason: 'ناونانی ئێستەر و ناسینەوەی ئایزۆمەرە فەرمانییەکان ($\\ce{C4H8O2}$: ترشی بیوتانۆیک و ئەثیل ئێثانوات).',
    category: 'organic', difficulty: 'مامناوەند',
    question: 'کام جووتە ئاوێتە ئایزۆمەری فەرمانی یەکترن بە شێوگی گەردیی $\\ce{C3H6O2}$؟',
    options: ['ترشی پرۆپانۆیک و مەثیل ئێثانوات', 'پرۆپانۆڵ و ئەثیل مەثیل ئیتەر', 'پرۆپاناڵ و ٢-پرۆپانۆن', 'ترشی ئێثانۆیک و ئەثیل ئێثانوات'],
    correctIndex: 0,
    solutionSteps: [
      'ترشی کاربۆکسیلی و ئێستەر هاوئایزۆمەرن ($\\ce{C_nH_{2n}O2}$): ترشی پرۆپانۆیک ($\\ce{C2H5COOH}$) و مەثیل ئێثانوات ($\\ce{CH3COOCH3}$) هەردووکیان $\\ce{C3H6O2}$ن!',
    ],
  },
  {
    id: 'p-10-3', chapterId: 10, sectionId: '10-3', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 95,
    predictionReason: 'کارلێکی لێکردنەوە (Elimination: $\\ce{C2H5OH -> C2H4 + H2O}$) و جێگۆڕینەوە لە ٢٠٢٥–٢٠٢٦ نەهاتوونەتەوە و نۆرەیانە بۆ ٢٠٢٦–٢٠٢٧!',
    category: 'organic', difficulty: 'ئاسان', diagramId: 'diag-10-1',
    question: 'ئەم کارلێکە: $\\ce{CH3-CH2-OH ->[H2SO4] CH2=CH2 + H2O}$ پێی دەوترێت کارلێکی:',
    options: ['زیادکردن', 'چڕبوونەوە', 'جێگۆڕینەوە', 'لێکردنەوە (سڕینەوە)'],
    correctIndex: 3,
    solutionSteps: [
      'لابردنی گەردێکی بچووکی ئاو لە گەردێک و دروستبوونی بەندی دووانی $\\ce{C=C}$ = کارلێکی لێکردنەوە (Elimination)!',
    ],
  },
  {
    id: 'p-10-4', chapterId: 10, sectionId: '10-2', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 89,
    predictionReason: 'بۆنە سروشتییەکانی شێوەی ١٠-٤ (سینامالدیهاید، ڤانیلین، بەنزالدیهاید) و نیمچە ئەلکالییەکان (مۆرفین ئەماینی سێیەمییە).',
    category: 'organic', difficulty: 'ئاسان',
    question: 'سینامالدیهاید (بۆنی دارچینی) و ئەسیتۆن ($2$-پرۆپانۆن) بەدوای یەکدا سەر بە کام دوو پۆلەن؟',
    options: ['کیتۆن و ئەلدیهاید', 'ئەلدیهاید و کیتۆن', 'ئێستەر و کحول', 'ئەماین و ئیتەر'],
    correctIndex: 1,
    solutionSteps: [
      'سینامالدیهاید ئەلدیهایدە ($\\ce{-CHO}$) و ئەسیتۆن ($2$-پرۆپانۆن) سادەترین کیتۆنە ($\\ce{CH3COCH3}$).',
    ],
  },
  {
    id: 'p-10-5', chapterId: 10, sectionId: '10-4', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 93,
    predictionReason: 'جیاوازی مەرجی پۆلیمەری زیادکردن ($\\ce{C=C}$) و پۆلیمەری چڕبوونەوە (دوو کۆمەڵەی فەرمانی، وەک نایلۆن-٦،٦).',
    category: 'organic', difficulty: 'مامناوەند', diagramId: 'diag-10-2',
    question: 'بۆ پێکهێنانی پۆلیمەری «چڕبوونەوە» (وەک نایلۆن-٦،٦ و پۆلی‌ئێستەر)، پێویستە مۆنۆمەرەکان چییان تێدا بێت؟',
    options: ['بەندی دووانی $\\ce{C=C}$', 'لانیکەم دوو کۆمەڵەی فەرمانی (کارا)', 'تەنها گەردیلەی فلۆر', 'تەنها گەردیلەی گۆگرد'],
    correctIndex: 1,
    solutionSteps: [
      'پۆلیمەری زیادکردن بەندی دووانی $\\ce{C=C}$ی دەوێت، بەڵام پۆلیمەری چڕبوونەوە پێویستی بە «دوو کۆمەڵەی فەرمانی» هەیە لە هەر مۆنۆمەرێکدا!',
    ],
  },
  {
    id: 'p-10-6', chapterId: 10, sectionId: '10-4', yearTag: 'پێشبینی ٢٠٢٦–٢٠٢٧', isPredicted2026_2027: true, predictionProbability: 91,
    predictionReason: 'جیاوازی لاستیکی سروشتی (ئایزۆپرین) و لاستیکی دەستکرد (نیۆپرین: ٢-کلۆرۆ-١،٣-بیوتادایین) پرسیاری کلاسیکی پۆلیمەرەکانە.',
    category: 'organic', difficulty: 'مامناوەند',
    question: 'مۆنۆمەری لاستیکی دەستکردی «نیۆپرین» بریتییە لە:',
    options: ['٢-مەثیل-١،٣-بیوتادایین (ئایزۆپرین)', '٢-کلۆرۆ-١،٣-بیوتادایین', 'چوارەفلۆرۆ ئێثین ($\\ce{C2F4}$)', 'ئێثین ($\\ce{C2H4}$)'],
    correctIndex: 1,
    solutionSteps: [
      'لاستیکی سروشتی لە ئایزۆپرین ($2$-مەثیل-$1,3$-بیوتادایین) و لاستیکی دەستکردی نیۆپرین لە $2$-کلۆرۆ-$1,3$-بیوتادایین دروست دەبێت!',
    ],
  },
];
