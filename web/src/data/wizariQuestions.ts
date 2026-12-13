import { QuizQuestion } from '../types';

export const WIZARI_QUESTIONS: QuizQuestion[] = [
  // ======================= CHAPTER 1 (12 real Wizari questions) =======================
  {
    id: 'w-1-1', chapterId: 1, sectionId: '1-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'equation', difficulty: 'مامناوەند',
    question: 'کام جووت لەم جووتە گیراوانە بە تێکەڵکردنیان نیشتوو پێکدێنن؟',
    options: ['$\\ce{NH4Cl}$ و $\\ce{NaOH}$', '$\\ce{KCl}$ و $\\ce{Na2SO4}$', '$\\ce{Fe(NO3)3}$ و $\\ce{KCl}$', '$\\ce{NH4Cl}$ و $\\ce{AgNO3}$'],
    correctIndex: 3,
    solutionSteps: [
      'بە تێکەڵکردنی $\\ce{NH4Cl}$ و $\\ce{AgNO3}$ دوو بەرهەم پێکدێن: $\\ce{NH4NO3(aq)}$ و $\\ce{AgCl(s)}$.',
      'بەپێی ڕێسای ٣ی خشتەی توانەوەیێتی: $\\ce{AgCl}$ کلۆریدێکی ناتواوەیە و نیشتووی سپی دروست دەکات!',
    ],
    trapWarning: 'خوێیەکانی $\\ce{Na+, K+, NH4+, NO3-}$ هەرگیز نیشتوو پێکناهێنن!',
  },
  {
    id: 'w-1-2', chapterId: 1, sectionId: '1-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان', diagramId: 'diag-1-1',
    question: 'ئاوەگیراوەی فلۆریدی هایدرۆجین ($\\ce{HF}$) تەزووی کارەبا بە لاوازی دەگەیەنێت چونکە:',
    options: ['بە بەشەکی دەئایۆنرێت', 'بەندی هایدرۆجین–فلۆر بەهێزە', 'بەندی هایدرۆجین–فلۆر لاوازە', 'هەردوو (A و B) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'بەندی $\\ce{H-F}$ زۆر بەهێزە، بۆیە ئاو بە ئاسانی ناتوانێت بیشکێنێت.',
      'لە ئەنجامدا تەنها بە بەشەکی دەئایۆنرێت و ئایۆنی کەم پەیدا دەکات $\\leftarrow$ گەیەنەری لاوازە.',
    ],
  },
  {
    id: 'w-1-3', chapterId: 1, sectionId: '1-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'ئاسان',
    question: 'چەند مۆڵ ئایۆنی نیترات پەیدا دەبێت بە توانەوەی $0.15\\text{ mol}$ لە نیتراتی زینک لە ئاودا؟',
    options: ['$0.30$', '$0.15$', '$0.45$', '$2.0$'],
    correctIndex: 0,
    solutionSteps: [
      'شێوگی نیتراتی زینک: $\\ce{Zn(NO3)2(s) ->[H2O] Zn^{2+}(aq) + 2NO3-(aq)}$.',
      '$n(\\ce{NO3-}) = 0.15 \\times 2 = 0.30\\text{ mol}$.',
    ],
    trapWarning: 'پرسیار داوای تەنها مۆڵی نیتراتی کردووە ($2\\times$) نەک کۆی گشتی ئایۆنەکان ($3\\times = 0.45$)!',
  },
  {
    id: 'w-1-4', chapterId: 1, sectionId: '1-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان',
    question: 'مۆلالە جێگیری پلەی کوڵان ($K_b$) پشت دەبەستێت بە:',
    options: ['سروشتی تواوە', 'ژمارەی مۆڵی توێنەر', 'سروشتی توێنەر', 'خەستی تواوە'],
    correctIndex: 2,
    solutionSteps: [
      'جێگیرەکانی $K_b$ و $K_f$ تایبەتن بە هەر توێنەرێک و تەنها پشت بە «سروشتی توێنەر» دەبەستن.',
    ],
    trapWarning: 'تێکەڵی مەکە لەگەڵ ڕەوشە کۆکارییەکان ($\\Delta t_b, \\Delta t_f$) کە پشت بە خەستی تەنۆکەکانی تواوە دەبەستن!',
  },
  {
    id: 'w-1-5', chapterId: 1, sectionId: '1-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'مامناوەند',
    question: 'کام لەم ئاوەگیراوانە بە هەمان خەستی مۆلالی «بەرزترین هەڵمەپەستان»ی هەیە؟',
    options: ['$\\ce{AlCl3}$', '$\\ce{NaNO3}$', '$\\ce{C6H12O6}$', '$\\ce{CaCl2}$'],
    correctIndex: 2,
    solutionSteps: [
      'ژمارەی تەنۆکەکان ($i$): $\\ce{AlCl3}=4$، $\\ce{CaCl2}=3$، $\\ce{NaNO3}=2$، $\\ce{C6H12O6}=1$.',
      'هەرچەند ژمارەی تەنۆکە کەمتر بێت، هەڵمەپەستان کەمتر دادەبەزێت $\\implies \\ce{C6H12O6}$ بەرزترین هەڵمەپەستانی هەیە!',
    ],
  },
  {
    id: 'w-1-6', chapterId: 1, sectionId: '1-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'سەخت',
    question: 'لە بەراوردی پلەی بەستنی پێشبینیکراو و کردەیی گیراوەی $1.0\\text{ m}$ لە $\\ce{MgI2}$دا، ئەگەر پلەی بەستنی کردەیی $-4.78\\,^\\circ\\text{C}$ و $K_f = -1.86\\,^\\circ\\text{C/m}$ بێت، کامیان ڕاستە؟',
    options: ['پێشبینیکراو یەکسانە بە کردەیی', 'پێشبینیکراو نزمترە لە کردەیی', 'پێشبینیکراو بەرزترە لە کردەیی', 'هیچیان'],
    correctIndex: 1,
    solutionSteps: [
      '$\\ce{MgI2 -> Mg^{2+} + 2I-}$ ($i = 3$).',
      '$T_{f,\\text{پێشبینیکراو}} = 3 \\times (-1.86) \\times 1.0 = -5.58\\,^\\circ\\text{C}$.',
      'چونکە $-5.58 < -4.78$، پلەی بەستنی پێشبینیکراو نزمترە لە کردەیی!',
    ],
  },
  {
    id: 'w-1-7', chapterId: 1, sectionId: '1-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'گەردێکە ئایۆن پێکدێنێت بە کاری توێنەر:',
    options: ['$\\ce{KF}$', '$\\ce{F2}$', '$\\ce{HF}$', '$\\ce{CH3OH}$'],
    correctIndex: 2,
    solutionSteps: [
      '$\\ce{KF}$ ئاوێتەی ئایۆنییە (لێکهەڵوەشان)، $\\ce{F2}$ بێجەمسەرە، $\\ce{CH3OH}$ نائەلیکترۆلیتە.',
      'تەنها $\\ce{HF}$ ئاوێتەی گەردی ئەلیکترۆلیتە و لە ئاودا ئایۆنین دەکات!',
    ],
  },
  {
    id: 'w-1-8', chapterId: 1, sectionId: '1-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'پڕژاندنی هەمان ژمارەی مۆڵ لە کام خوێ بەسەر ڕێگای بەستوودا کاریگەرترە بۆ توانەوەی سەهۆڵ؟',
    options: ['$\\ce{NaNO3}$', '$\\ce{CaCl2}$', '$\\ce{KCl}$', '$\\ce{NH4NO3}$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\ce{CaCl2}$ بڕی ٣ مۆڵ ئایۆن دەدات ($i=3$)، بەڵام ئەوانی تر تەنها ٢ مۆڵ ئایۆن دەدەن ($i=2$).',
    ],
  },
  {
    id: 'w-1-9', chapterId: 1, sectionId: '1-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'دوو مۆڵ تواوەی نائەلیکترۆلیت لە $1\\text{ kg}$ توێنەرێکی نەناسراودا تواوەتەوە و گیراوەکە $7.8\\,^\\circ\\text{C}$ لە ژێر پلەی بەستنی ئاسایی خۆی دەیبەستێت؛ توێنەرەکە چییە؟',
    options: ['ترشی سرکە ($K_f=-3.90$)', 'فینۆڵ ($K_f=-7.40$)', 'ئیتەر ($K_f=-1.79$)', 'کافور ($K_f=-39.7$)'],
    correctIndex: 0,
    solutionSteps: [
      '$m = \\frac{2\\text{ mol}}{1\\text{ kg}} = 2.0\\text{ m}$.',
      '$K_f = \\frac{\\Delta t_f}{m} = \\frac{-7.8}{2.0} = -3.90\\,^\\circ\\text{C/m}$ $\\implies$ ترشی سرکە (خشتەی ١-٢)!',
    ],
  },
  {
    id: 'w-1-10', chapterId: 1, sectionId: '1-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'کۆی ژمارەی مۆڵی ئایۆنە پەیدابووەکان لە لێکهەڵوەشانی $500\\text{ mL}$ ئاوەگیراوەی گۆگرداتی سۆدیۆم ($\\ce{Na2SO4}$) دەکاتە $0.36\\text{ mol}$؛ مۆلارێتی گیراوەکە چەندە؟',
    options: ['$0.24\\text{ M}$', '$0.12\\text{ M}$', '$0.36\\text{ M}$', '$0.72\\text{ M}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\ce{Na2SO4 -> 2Na+ + SO4^{2-}}$ ($i = 3$).',
      '$n(\\ce{Na2SO4}) = 0.36 / 3 = 0.12\\text{ mol}$.',
      '$M = \\frac{0.12\\text{ mol}}{0.5\\text{ L}} = 0.24\\text{ M}$.',
    ],
  },
  {
    id: 'w-1-11', chapterId: 1, sectionId: '1-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'concept', difficulty: 'مامناوەند',
    question: 'ئایۆنێکە نیشتوو پێکدێنێت لەگەڵ گۆگردات ($\\ce{SO4^{2-}}$)، بەڵام نیشتوو پێکناهێنێت لەگەڵ گۆگردید ($\\ce{S^{2-}}$):',
    options: ['$\\ce{Mg^{2+}}$', '$\\ce{Ca^{2+}}$', '$\\ce{Pb^{2+}}$', '$\\ce{Al^{3+}}$'],
    correctIndex: 1,
    solutionSteps: [
      'بەپێی ڕێسای ٤: $\\ce{CaSO4}$ ناتواوەیە (نیشتووە!).',
      'بەپێی ڕێسای ٦: $\\ce{CaS}$ تواوەیە (نیشتوو پێکناهێنێت!).',
    ],
    trapWarning: '$\\ce{Pb^{2+}}$ لەگەڵ هەردوو $\\ce{SO4^{2-}}$ و $\\ce{S^{2-}}$ نیشتوو دەدات!',
  },
  {
    id: 'w-1-12', chapterId: 1, sectionId: '1-2', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'calculation', difficulty: 'سەخت',
    question: 'چەند مۆڵ $\\ce{MgCl2}$ پێویستە لە $500\\text{ g}$ ئاودا تا پلەی کوڵانی پێشبینیکراوی ببێتە $103.06\\,^\\circ\\text{C}$؟ ($K_b = 0.51\\,^\\circ\\text{C/m}$)',
    options: ['$0.5\\text{ mol}$', '$1.0\\text{ mol}$', '$2.0\\text{ mol}$', '$1.5\\text{ mol}$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\Delta t_b = 103.06 - 100 = 3.06\\,^\\circ\\text{C}$.',
      '$i \\cdot m = 3.06 / 0.51 = 6.0\\text{ m} \\implies m = 6.0 / 3 = 2.0\\text{ m}$.',
      '$n = m \\times \\text{kg} = 2.0 \\times 0.5 = 1.0\\text{ mol}$.',
    ],
  },

  // ======================= CHAPTER 2 (12 real Wizari questions) =======================
  {
    id: 'w-2-1', chapterId: 2, sectionId: '2-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'مامناوەند',
    question: 'ئانایۆنی ئەو ترشەی کە گەدە بەرهەمی دەهێنێت:',
    options: ['تفتێکی هاوەڵی بەهێزە', 'ڕەفتاری ئەمفۆتیری دەکات', 'ترشێکی هاوەڵی لاوازە', 'ئارەزوویەکی کەمی هەیە بۆ ڕاکێشانی پرۆتۆن'],
    correctIndex: 3,
    solutionSteps: [
      'گەدە ترشی بەهێزی $\\ce{HCl}$ دروست دەکات؛ ئانایۆنەکەی $\\ce{Cl-}$ تفتێکی هاوەڵی زۆر لاوازە.',
      'تفتی هاوەڵی لاواز ئارەزوویەکی زۆر کەمی هەیە بۆ وەرگرتنی پرۆتۆن!',
    ],
  },
  {
    id: 'w-2-2', chapterId: 2, sectionId: '2-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان', diagramId: 'diag-2-2',
    question: 'کاتێک گەردی ئەمۆنیا ($\\ce{NH3}$) لەگەڵ ئایۆنی هایدرۆجین (پرۆتۆن $\\ce{H+}$) کارلێک دەکات:',
    options: ['گەردی ئەمۆنیا وەرگری جووتە ئەلیکترۆنە', 'ئەمۆنیا وەک تفتی ئەرهینیۆس کاردەکات', 'پرۆتۆن وەک ترشی لویس کاردەکات', 'هەردوو (A و C) ڕاستن'],
    correctIndex: 2,
    solutionSteps: [
      'لە $\\ce{H+ + NH3 -> NH4+}$دا: $\\ce{NH3}$ «بەخشەری» جووتە ئەلیکترۆنە (تفتی لویس) و $\\ce{H+}$ «وەرگری» جووتە ئەلیکترۆنە (ترشی لویس)!',
    ],
    trapWarning: 'ئەمۆنیا بەخشەرە نەک وەرگر، و لە نەبوونی ئاودا بە ئەرهینیۆس دانانرێت!',
  },
  {
    id: 'w-2-3', chapterId: 2, sectionId: '2-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'equation', difficulty: 'مامناوەند',
    question: 'خوێی گۆگرداتی کالیسیۆم ($\\ce{CaSO4}$) لە کارلێکی نێوان کامانە پێکدێت؟',
    options: ['$\\ce{Ca}$ و $\\ce{H2SO4}$', '$\\ce{Ca(OH)2}$ و $\\ce{H2SO4}$', '$\\ce{Ca(OH)2}$ و $\\ce{H2SO3}$', 'هەردوو (A و B) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'کانزا + ترش: $\\ce{Ca + H2SO4 -> CaSO4 + H2}$.',
      'تفت + ترش: $\\ce{Ca(OH)2 + H2SO4 -> CaSO4 + 2H2O}$.',
    ],
  },
  {
    id: 'w-2-4', chapterId: 2, sectionId: '2-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'equation', difficulty: 'مامناوەند',
    question: 'لە کارلێکی $\\ce{Al(s) + H2SO4(aq)}$دا، کام لەمانە ئایۆنە هاوکێشەی پەتییە؟',
    options: [
      '$\\ce{H3O+(aq) + OH-(aq) -> 2H2O(l)}$',
      '$\\ce{2Al(s) + 6H3O+(aq) -> 2Al^{3+}(aq) + 9H2(g)}$',
      '$\\ce{2Al(s) + 6H3O+(aq) -> 2Al^{3+}(aq) + 6H2O(l) + 3H2(g)}$',
      'هیچیان',
    ],
    correctIndex: 2,
    solutionSteps: [
      'ئایۆنی $\\ce{SO4^{2-}}$ سەیرکەرە؛ هەر $6\\ce{H3O+}$ دەبێتە $6\\ce{H2O}$ و $3\\ce{H2}$، و بارگە ($+6 = +6$) و گەردیلەکان هاوسەنگن!',
    ],
  },
  {
    id: 'w-2-5', chapterId: 2, sectionId: '2-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'equation', difficulty: 'ئاسان',
    question: 'لە کارلێکی ئایۆنەکانی $\\ce{NO2-}$ لەگەڵ ئاودا، کام جووتە جووتی هاوەڵی ترش–تفتە؟',
    options: ['$\\ce{H2O}$ و $\\ce{H3O+}$', '$\\ce{HNO2}$ و $\\ce{NO2-}$', '$\\ce{H2O}$ و $\\ce{OH-}$', 'هەردوو (B و C) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      '$\\ce{NO2- + H2O <=> HNO2 + OH-}$. هەردوو جووتی ($\\ce{HNO2/NO2-}$) و ($\\ce{H2O/OH-}$) پەیدا دەبن!',
    ],
  },
  {
    id: 'w-2-6', chapterId: 2, sectionId: '2-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'equation', difficulty: 'ئاسان',
    question: 'لە قۆناغی دووەمی ئایۆنینی ترشی فۆسفۆریکدا لە ئاوەگیراوەکەیدا .......... بەرهەم دێن.',
    options: ['$\\ce{HPO4^{2-}}$ و $\\ce{H3O+}$', '$\\ce{H2PO4-}$ و $\\ce{H3O+}$', '$\\ce{PO4^{3-}}$ و $\\ce{H3O+}$', 'هەموویان'],
    correctIndex: 0,
    solutionSteps: [
      'قۆناغی ٢: $\\ce{H2PO4- + H2O <=> HPO4^{2-} + H3O+}$.',
    ],
  },
  {
    id: 'w-2-7', chapterId: 2, sectionId: '2-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'کام لەم گیراوانە بە خەستی $0.1\\text{ M}$ کەمترین خەستی ئایۆنی هایدرۆکسیدی ($\\ce{OH-}$) تێدایە؟',
    options: ['$\\ce{HCl}$', '$\\ce{KOH}$', '$\\ce{NH3}$', '$\\ce{HF}$'],
    correctIndex: 0,
    solutionSteps: [
      'کەمترین $[\\ce{OH-}]$ = بەرزترین $[\\ce{H3O+}]$ = بەهێزترین ترش ($\\ce{HCl}$)!',
    ],
  },
  {
    id: 'w-2-8', chapterId: 2, sectionId: '2-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'لە کارلێکی ئایۆنەکانی ئەمۆنیۆم ($\\ce{NH4+}$) لەگەڵ گەردی ئاودا کامیان «بەرهەم نایەت»؟',
    options: ['$\\ce{NH3}$', '$\\ce{OH-}$', '$\\ce{H3O+}$', 'هیچیان'],
    correctIndex: 1,
    solutionSteps: [
      '$\\ce{NH4+ + H2O <=> NH3 + H3O+}$؛ کەواتە $\\ce{OH-}$ بەرهەم نایەت!',
    ],
  },
  {
    id: 'w-2-9', chapterId: 2, sectionId: '2-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'equation', difficulty: 'مامناوەند',
    question: 'لە کارلێکی $\\ce{Mg(s) + H2SO4(aq)}$دا، کام لەمانە ئایۆنی سەیرکەرە؟',
    options: ['$\\ce{Mg^{2+}}$', '$\\ce{SO4^{2-}}$', '$\\ce{H3O+}$', 'هەردوو (A و B)'],
    correctIndex: 1,
    solutionSteps: [
      '$\\ce{Mg(s)}$ دەبێتە $\\ce{Mg^{2+}(aq)}$ (گۆڕانی بەسەردا هاتووە)، تەنها $\\ce{SO4^{2-}}$ وەک خۆی دەمێنێتەوە!',
    ],
  },
  {
    id: 'w-2-10', chapterId: 2, sectionId: '2-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'ئاوێتەیەکی کیمیاییە بۆ هەموو جۆرە پاککردنەوەیەکی گشتی سوودبەخشە و ئایۆنین دەکات:',
    options: ['$\\ce{NH3}$', '$\\ce{NaHCO3}$', '$\\ce{NaOH}$', 'هەردوو (A و C)'],
    correctIndex: 0,
    solutionSteps: [
      'ئەمۆنیا ($\\ce{NH3}$) گەردە و لە ئاودا ئایۆنین دەکات و لە پاککەرەوە گشتییەکاندا بەکاردێت ($\\ce{NaOH}$ ئایۆنییە و لێکهەڵدەوەشێت، نەک ئایۆنین!).',
    ],
  },
  {
    id: 'w-2-11', chapterId: 2, sectionId: '2-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'سەخت',
    question: 'ئانایۆنی ترشی میثانۆیک ($\\ce{HCOO-}$) لە ئاوەگیراوەکەیدا:',
    options: ['ئەمفۆتیرییە', 'ئارەزوویەکی کەمی بۆ ڕاکێشانی پرۆتۆن هەیە', 'تفتی برۆنشتد–لۆرییە', 'تفتی ئەرهینیۆسە'],
    correctIndex: 2,
    solutionSteps: [
      'ترشی میثانۆیک ($\\ce{HCOOH}$) لاوازە $\\leftarrow \\ce{HCOO-}$ تفتێکی هاوەڵی بەهێزی برۆنشتد–لۆرییە و ناتوانێت پرۆتۆن ببەخشێت (ئەمفۆتیری نییە).',
    ],
  },
  {
    id: 'w-2-12', chapterId: 2, sectionId: '2-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'concept', difficulty: 'ئاسان',
    question: 'هێزی ترشێک پشت دەبەستێت بە:',
    options: ['ژمارەی گەردیلەکانی $\\ce{H}$ لە شێوگەکەیدا', 'خەستی ترشەکە', 'جەمسەردارێتی و وزەی بەند', 'هەموویان'],
    correctIndex: 2,
    solutionSteps: [
      'هەرچەند بەندی هایدرۆجین جەمسەردارتر بێت و وزەی بەندەکە کەمتر بێت، ترشەکە بەهێزترە.',
    ],
  },

  // ======================= CHAPTER 3 (11 real Wizari questions) =======================
  {
    id: 'w-3-1', chapterId: 3, sectionId: '3-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان', diagramId: 'diag-3-2',
    question: 'لە کردەی سەنگاندنی ترش و تفتدا، پنتی هاوهێزی بە .......... دیاری دەکرێت:',
    options: ['ناسەرەوەی گونجاو', '$\\text{pH}$پێو', 'بواری گواستنەوە', 'هەردوو (A و B) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'پنتی هاوهێزی دەتوانرێت بە ناسەرەوەی گونجاو یان بە ئامێری $\\text{pH}$پێو (بە وردترین شێوە) دیاری بکرێت.',
    ],
  },
  {
    id: 'w-3-2', chapterId: 3, sectionId: '3-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'سەخت',
    question: 'لە هاوسەنگی خۆئایۆنینی ئاودا: $\\ce{2H2O(l) + \\text{وزە} <=> H3O+(aq) + OH-(aq)}$، بە کەمکردنەوەی پلەی گەرمی کامیان «هەڵەیە»؟',
    options: ['بەهای $\\text{pH}$ زیاد دەکات', 'بەهای $\\text{pOH}$ کەم دەکات', 'بەهای $K_w$ کەم دەکات', 'هیچیان'],
    correctIndex: 1,
    solutionSteps: [
      'کەمکردنەوەی پلەی گەرمی هاوسەنگی بەرەو چەپ دەبات $\\leftarrow K_w$ و $[\\ce{H3O+}]$ و $[\\ce{OH-}]$ کەم دەکەن.',
      'بۆیە هەردوو $\\text{pH}$ و $\\text{pOH}$ پێکەوە «زیاد دەکەن»! کەواتە B هەڵەیە!',
    ],
    trapWarning: 'زۆر قوتابی وا دەزانن ئەگەر $\\text{pH}$ زیاد بکات ئەوا $\\text{pOH}$ کەم دەکات — ئەمە تەنها کاتێکە کە $T$ نەگۆڕ بێت!',
  },
  {
    id: 'w-3-3', chapterId: 3, sectionId: '3-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'مامناوەند',
    question: 'گریمان $15\\text{ mL}$ لە $0.025\\text{ M } \\ce{H2SO4}$ پێویست بوو بۆ هاوکێشکردنی $10\\text{ mL}$ لە $\\ce{KOH}$؛ مۆلارێتی تفتەکە چەندە؟',
    options: ['$0.025\\text{ M}$', '$0.0125\\text{ M}$', '$0.075\\text{ M}$', '$0.0075\\text{ M}$'],
    correctIndex: 2,
    solutionSteps: [
      '$(M V n_{\\ce{H+}})_a = (M V n_{\\ce{OH-}})_b$',
      '$0.025 \\times 15 \\times 2 = M_b \\times 10 \\times 1 \\implies M_b = 0.075\\text{ M}$.',
    ],
  },
  {
    id: 'w-3-4', chapterId: 3, sectionId: '3-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'مامناوەند',
    question: 'ئەگەر $[\\ce{H3O+}]$ی ئاوەگیراوەی $\\ce{Ca(OH)2}$ یەکسان بێت بە $1.0\\times 10^{-8}\\text{ M}$، مۆلارێتی $\\ce{Ca(OH)2}$ چەندە؟',
    options: ['$1.0\\times 10^{-6}\\text{ M}$', '$5.0\\times 10^{-7}\\text{ M}$', '$1.0\\times 10^{-8}\\text{ M}$', '$2.0\\times 10^{-6}\\text{ M}$'],
    correctIndex: 1,
    solutionSteps: [
      '$[\\ce{OH-}] = 10^{-14} / 10^{-8} = 1.0\\times 10^{-6}\\text{ M}$.',
      '$M(\\ce{Ca(OH)2}) = [\\ce{OH-}] / 2 = 5.0\\times 10^{-7}\\text{ M}$.',
    ],
  },
  {
    id: 'w-3-5', chapterId: 3, sectionId: '3-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان', diagramId: 'diag-3-1',
    question: 'ترشێتی کام لەم گیراوانە لە $25\\,^\\circ\\text{C}$دا بەرزترینە؟',
    options: ['$\\text{pOH} = 13$', '$[\\ce{H3O+}] = 1.0\\times 10^{-7}\\text{ M}$', '$[\\ce{OH-}] = 1.0\\times 10^{-4}\\text{ M}$', '$\\text{pH} = 12$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\text{pOH} = 13 \\implies \\text{pH} = 1$ (زۆرترین ترشێتی!).',
    ],
  },
  {
    id: 'w-3-6', chapterId: 3, sectionId: '3-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'سەخت', diagramId: 'diag-3-3',
    question: 'لە سەنگاندنێکدا بە بەکارهێنانی فینۆڵفثالین ($\\text{pH} = 8.0–10.0$)، $0.5\\text{ mol}$ لە کام ترش $0.5\\text{ mol}$ لە $\\ce{NaOH}$ هاوکێش دەکات؟',
    options: ['$\\ce{H3PO4}$', '$\\ce{HF}$', '$\\ce{HCl}$', 'هەردوو (A و B)'],
    correctIndex: 1,
    solutionSteps: [
      'بۆ هاوکێشبوونی $0.5\\text{ mol} : 0.5\\text{ mol}$ پێویستە تاک‌پرۆتۆن بێت ($\\ce{H3PO4}$ ناگونجێت).',
      'بۆ فینۆڵفثالین ($8.0–10.0$) پێویستە ترشەکە لاواز بێت ($\\ce{HCl}$ بەهێزە) $\\implies$ تەنها $\\ce{HF}$!',
    ],
  },
  {
    id: 'w-3-7', chapterId: 3, sectionId: '3-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'چەند گرام لە $\\ce{Ba(OH)2}$ ($M_w = 171\\text{ g/mol}$) پێویستە لە $200\\text{ mL}$ ئاودا بتوێنرێتەوە بۆ پێکهێنانی گیراوەیەک کە $\\text{pH} = 13$ بێت؟',
    options: ['$3.42\\text{ g}$', '$1.71\\text{ g}$', '$17.1\\text{ g}$', '$34.2\\text{ g}$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\text{pOH} = 1 \\implies [\\ce{OH-}] = 0.1\\text{ M} \\implies M(\\ce{Ba(OH)2}) = 0.05\\text{ M}$.',
      '$m = 0.05 \\times 0.2 \\times 171 = 1.71\\text{ g}$.',
    ],
  },
  {
    id: 'w-3-8', chapterId: 3, sectionId: '3-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'لە گیراوەی $0.5\\text{ M } \\ce{H2SO4}$دا (بە گریمانەی ئایۆنینی تەواو):',
    options: ['$\\text{pH} = 0.3$', '$\\text{pH} = 0$', '$\\text{pOH} = 14$', 'هەردوو (B و C) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      '$[\\ce{H3O+}] = 2 \\times 0.5 = 1.0\\text{ M} \\implies \\text{pH} = -\\log(1) = 0$ و $\\text{pOH} = 14$.',
    ],
  },
  {
    id: 'w-3-9', chapterId: 3, sectionId: '3-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'concept', difficulty: 'مامناوەند',
    question: 'کام لەمانە لە «هەموو» پلەکانی گەرمیدا بۆ ئاوی خاوێن ڕاستە؟',
    options: ['$K_w = [\\ce{H3O+}][\\ce{OH-}]$', '$[\\ce{H3O+}][\\ce{OH-}] = 1\\times 10^{-14}$', '$[\\ce{H3O+}] = [\\ce{OH-}] = 1\\times 10^{-7}\\text{ M}$', 'هەموویان'],
    correctIndex: 0,
    solutionSteps: [
      'ژمارەکانی $10^{-14}$ و $10^{-7}$ تەنها لە $25\\,^\\circ\\text{C}$دا ڕاستن؛ بەڵام یاسای $K_w = [\\ce{H3O+}][\\ce{OH-}]$ لە هەموو پلەیەکی گەرمیدا ڕاستە!',
    ],
  },
  {
    id: 'w-3-10', chapterId: 3, sectionId: '3-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'ئەگەر $\\text{pH}$ی ئاوی دەریا لە $25\\,^\\circ\\text{C}$دا یەکسان بێت بە $8.3$، کامیان ڕاستە؟',
    options: ['$[\\ce{OH-}] = 2.0\\times 10^{-6}\\text{ M}$', 'ئاوی دەریا تفتە', '$[\\ce{OH-}] = 5.0\\times 10^{-9}\\text{ M}$', 'هەردوو (A و B) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      '$\\text{pH} = 8.3 > 7$ (تفتە)؛ $\\text{pOH} = 14 - 8.3 = 5.7 \\implies [\\ce{OH-}] = 10^{-5.7} = 2.0\\times 10^{-6}\\text{ M}$.',
    ],
  },
  {
    id: 'w-3-11', chapterId: 3, sectionId: '3-2', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'concept', difficulty: 'مامناوەند',
    question: 'لە سەنگاندنی $50\\text{ mL}$ ترشی لاوازی تاک‌پرۆتۆن $0.1\\text{ M}$ لەگەڵ $50\\text{ mL}$ لە $0.1\\text{ M } \\ce{KOH}$، کام خوێ دەکرێت پێکبێت؟',
    options: ['$\\ce{KNO3}$', '$\\ce{KF}$', '$\\ce{NaF}$', 'هەردوو (B و C)'],
    correctIndex: 1,
    solutionSteps: [
      'تفتەکە $\\ce{KOH}$ە ($\\ce{K+}$) و ترشەکە لاوازە (وەک $\\ce{HF} \\to \\ce{F-}$) $\\implies \\ce{KF}$! ($\\ce{HNO3}$ بەهێزە و $\\ce{Na+}$ بوونی نییە).',
    ],
  },

  // ======================= CHAPTER 4 (11 real Wizari questions) =======================
  {
    id: 'w-4-1', chapterId: 4, sectionId: '4-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'مامناوەند',
    question: 'بە بەکارهێنانی خشتەی گەرمی جۆری، $55\\text{ g}$ لە کام توخم $3.562\\text{ kJ}$ وزەی مژیوە کاتێک لە $22.4\\,^\\circ\\text{C}$وە گەرم کراوە بۆ $94.6\\,^\\circ\\text{C}$؟',
    options: ['$\\ce{Ca}$ ($0.647$)', '$\\ce{Al}$ ($0.897$)', '$\\ce{Fe}$ ($0.449$)', '$\\ce{Au}$ ($0.129$)'],
    correctIndex: 1,
    solutionSteps: [
      '$\\Delta T = 94.6 - 22.4 = 72.2\\text{ K}$، $q = 3562\\text{ J}$.',
      '$c_p = \\frac{3562}{55 \\times 72.2} = \\frac{3562}{3971} = 0.897\\text{ J/(g}\\cdot\\text{K)} \\implies \\ce{Al}$!',
    ],
  },
  {
    id: 'w-4-2', chapterId: 4, sectionId: '4-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'سەخت', diagramId: 'diag-4-2',
    question: 'لە کارلێکێکدا $\\Delta G^\\circ = 142.0\\text{ kJ/mol}$ و $\\Delta H^\\circ = 206.1\\text{ kJ/mol}$ لە پلەی گەرمی ژووردا؛ کامیان ڕاستە؟',
    options: ['ئینترۆپی کارلێککردووەکان گەورەترە', 'ئینترۆپی بەرهەمەکان گەورەترە', 'ئینترۆپی هەردوولا یەکسانە', 'هیچیان'],
    correctIndex: 1,
    solutionSteps: [
      '$T\\Delta S^\\circ = \\Delta H^\\circ - \\Delta G^\\circ = 206.1 - 142.0 = +64.1\\text{ kJ/mol} > 0$.',
      'چونکە $\\Delta S^\\circ > 0$، کەواتە $S_{\\text{بەرهەم}} > S_{\\text{کارلێککردوو}}$!',
    ],
  },
  {
    id: 'w-4-3', chapterId: 4, sectionId: '4-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان',
    question: 'لە هەمان بارودۆخدا $1\\text{ g}$ ئاسن $22.5\\text{ J}$ و $1\\text{ g}$ زیو $11.8\\text{ J}$ وزە دەگوازنەوە بۆ ئاوی گەرمیپێو؛ هۆکاری جیاوازییەکە دەگەڕێتەوە بۆ:',
    options: ['بارستەی ماددە', 'گۆڕانی پلەی گەرمی', 'سروشتی ماددە', 'هەموویان'],
    correctIndex: 2,
    solutionSteps: [
      'چونکە بارستە ($1\\text{ g}$) و گۆڕانی پلەی گەرمی ($100 \\to 50\\,^\\circ\\text{C}$) بۆ هەردووکیان یەکسانە، جیاوازییەکە تەنها لەبەر «سروشتی ماددە» ($c_p$)یە!',
    ],
  },
  {
    id: 'w-4-4', chapterId: 4, sectionId: '4-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'سەخت',
    question: 'کام لەم کارلێکانە «هەمیشە خۆییە»؟',
    options: [
      '$\\ce{C2H4(g) + H2(g) -> C2H6(g) + \\text{وزە}}$',
      '$\\ce{NH4Cl(s) -> NH3(g) + HCl(g)} \\; (\\Delta H > 0)$',
      '$\\ce{1/2 N2(g) + O2(g) + 33.2 kJ -> NO2(g)}$',
      'هیچیان',
    ],
    correctIndex: 3,
    solutionSteps: [
      'بۆ هەمیشە خۆییبوون پێویستە $\\Delta H < 0$ و $\\Delta S > 0$ بێت!',
      'A: $\\Delta H<0, \\Delta S<0$ (تەنها $T$ی نزم) | B: $\\Delta H>0, \\Delta S>0$ (تەنها $T$ی بەرز) | C: $\\Delta H>0, \\Delta S<0$ (هەرگیز). کەواتە: هیچیان!',
    ],
  },
  {
    id: 'w-4-5', chapterId: 4, sectionId: '4-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'ئەگەر $3.5\\text{ kJ}$ وزە بخرێتە سەر $28.1\\text{ g}$ ئاسن لە $20\\,^\\circ\\text{C}$ ($c_p = 0.449\\text{ J/(g}\\cdot\\text{K)}$)، پلەی گەرمی کۆتایی بە کلڤن چەندە؟',
    options: ['$570\\text{ K}$', '$470\\text{ K}$', '$277\\text{ K}$', '$550\\text{ K}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\Delta T = \\frac{3500}{28.1 \\times 0.449} \\approx 277\\text{ K}$.',
      '$T_f = (20 + 273) + 277 = 570\\text{ K}$.',
    ],
  },
  {
    id: 'w-4-6', chapterId: 4, sectionId: '4-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'مامناوەند',
    question: 'لە کارلێکی $\\ce{2C(\\text{گرافیت}) + 2O2(g) -> 2CO2(g) + 787 kJ}$دا کامیان ڕاستە؟',
    options: ['$\\Delta H_c^\\circ(\\text{گرافیت}) = -393.5\\text{ kJ/mol}$', '$\\Delta H^\\circ = \\Delta H_f^\\circ(\\ce{CO2})$', '$\\Delta H^\\circ = \\Delta H_c^\\circ(\\text{گرافیت})$', 'هەموویان'],
    correctIndex: 0,
    solutionSteps: [
      'هاوکێشەکە بۆ ٢ مۆڵە ($\\Delta H^\\circ = -787\\text{ kJ}$)، بۆیە بۆ ١ مۆڵ گرافیت $\\Delta H_c^\\circ = -787 / 2 = -393.5\\text{ kJ/mol}$!',
    ],
  },
  {
    id: 'w-4-7', chapterId: 4, sectionId: '4-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'لە کارلێکێکدا $\\Delta G^\\circ = -4.7\\text{ kJ/mol}$ و $\\Delta H^\\circ = -57.2\\text{ kJ/mol}$، بەهای $\\Delta S^\\circ$ لە پلەی گەرمی ژووردا چەندە؟',
    options: ['$-0.176\\text{ J/(mol}\\cdot\\text{K)}$', '$-0.176\\text{ kJ/(mol}\\cdot\\text{K)}$', '$+0.176\\text{ kJ/(mol}\\cdot\\text{K)}$', '$-2.1\\text{ kJ/(mol}\\cdot\\text{K)}$'],
    correctIndex: 1,
    solutionSteps: [
      '$\\Delta S^\\circ = \\frac{-57.2 - (-4.7)}{298} = \\frac{-52.5}{298} = -0.176\\text{ kJ/(mol}\\cdot\\text{K)}$.',
    ],
    trapWarning: 'وریای جیاوازی یەکەی $\\text{kJ}$ و $\\text{J}$ لە نێوان A و B بە!',
  },
  {
    id: 'w-4-8', chapterId: 4, sectionId: '4-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'لە $\\ce{CaCO3(s) + 179.2 kJ -> CaO(s) + CO2(g)}$دا بەهای $\\Delta H_f^\\circ(\\ce{CaO})$ چەندە؟ ($\\Delta H_f^\\circ$: $\\ce{CO2}=-393.5$، $\\ce{CaCO3}=-1207.6$)',
    options: ['$-814.1\\text{ kJ/mol}$', '$+814.1\\text{ kJ/mol}$', '$-634.9\\text{ kJ/mol}$', '$+634.9\\text{ kJ/mol}$'],
    correctIndex: 2,
    solutionSteps: [
      '$+179.2 = (x - 393.5) - (-1207.6) \\implies x = 179.2 - 814.1 = -634.9\\text{ kJ/mol}$.',
    ],
  },
  {
    id: 'w-4-9', chapterId: 4, sectionId: '4-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'calculation', difficulty: 'مامناوەند',
    question: 'بۆ $\\ce{NO(g) + 1/2 O2(g) -> NO2(g)}$ گەرمی سووتانی «٢ مۆڵ» $\\ce{NO}$ چەندە؟ ($\\Delta H_f^\\circ$: $\\ce{NO}=+90.3$، $\\ce{NO2}=+33.2$)',
    options: ['$-57.1\\text{ kJ}$', '$+114.2\\text{ kJ}$', '$-114.2\\text{ kJ}$', '$+57.1\\text{ kJ}$'],
    correctIndex: 2,
    solutionSteps: [
      'بۆ ١ مۆڵ: $\\Delta H^\\circ = 33.2 - 90.3 = -57.1\\text{ kJ}$.',
      'بۆ ٢ مۆڵ: $2 \\times (-57.1) = -114.2\\text{ kJ}$!',
    ],
  },
  {
    id: 'w-4-10', chapterId: 4, sectionId: '4-2', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'کارلێکی $\\ce{NH4Cl(s) + 176 kJ -> NH3(g) + HCl(g)}$ بە خۆیی ڕوودەدات کاتێک:',
    options: ['$T\\Delta S = 176\\text{ kJ}$', '$T\\Delta S > 176\\text{ kJ}$', '$T\\Delta S < 176\\text{ kJ}$', 'لە هەموو پلەیەکی گەرمیدا'],
    correctIndex: 1,
    solutionSteps: [
      '$\\Delta G = 176 - T\\Delta S < 0 \\implies T\\Delta S > 176\\text{ kJ}$!',
    ],
  },
  {
    id: 'w-4-11', chapterId: 4, sectionId: '4-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'concept', difficulty: 'مامناوەند',
    question: 'لە کارلێکی $\\ce{2H2(g) + CO(g) -> CH3OH(g) + 90.7 kJ}$دا بەهای $-90.7\\text{ kJ}$ گوزارشتە لە:',
    options: ['ئینساڵپی کارلێک', 'گەرمی سووتانی هایدرۆجین', 'گەرمی پێکهاتنی میثانۆڵ', 'هەردوو (A و C)'],
    correctIndex: 0,
    solutionSteps: [
      'چونکە $\\ce{CO}$ ئاوێتەیە نەک توخمی سەرەتایی، $-90.7\\text{ kJ}$ تەنها ئینساڵپی کارلێکە نەک گەرمی پێکهاتنی میثانۆڵ!',
    ],
  },

  // ======================= CHAPTER 5 (11 real Wizari questions) =======================
  {
    id: 'w-5-1', chapterId: 5, sectionId: '5-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'equation', difficulty: 'ئاسان',
    question: 'لە ڕێبازی هەڵوەشانی $\\ce{2H2O2 -> 2H2O + O2}$دا: هەنگاوی ١: $\\ce{H2O2 + I- -> H2O + IO-}$، هەنگاوی ٢: $\\ce{H2O2 + IO- -> H2O + O2 + I-}$؛ ماددەی ناوەندەیی کامەیە؟',
    options: ['$\\ce{I-}$', '$\\ce{H2O}$', '$\\ce{IO-}$', 'هەردوو (A و C)'],
    correctIndex: 2,
    solutionSteps: [
      '$\\ce{IO-}$ لە هەنگاوی ١ دروست دەبێت و لە هەنگاوی ٢ بەکاردەبرێت (ماددەی ناوەندەیی)، بەڵام $\\ce{I-}$ هاندەرە!',
    ],
  },
  {
    id: 'w-5-2', chapterId: 5, sectionId: '5-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'سەخت',
    question: 'کارلێکی یەک هەنگاوی $\\ce{A + B <=> 2C}$: جێگیری خێرایی پاشینە چەندە کاتێک $[C] = 0.015\\text{ M}$ و خێرایی $= 1.1\\times 10^{-3}\\text{ M/s}$ بێت؟',
    options: ['$4.9\\text{ M}^{-1}\\text{s}^{-1}$', '$4.9\\text{ s}^{-1}$', '$0.2\\text{ M}^{-1}\\text{s}^{-1}$', '$0.2\\text{ s}^{-1}$'],
    correctIndex: 0,
    solutionSteps: [
      '$R_r = k_r [C]^2 \\implies k_r = \\frac{1.1\\times 10^{-3}}{(0.015)^2} = 4.9\\text{ M}^{-1}\\text{s}^{-1}$.',
    ],
  },
  {
    id: 'w-5-3', chapterId: 5, sectionId: '5-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'ئاسان',
    question: 'یاسای خێرایی کارلێکێک $R = k[X][Y]^2$ە؛ ئەگەر $[Y]$ سێ هێندە بکرێت خێرایی چەند هێندە دەبێت؟',
    options: ['$3$', '$6$', '$27$', '$9$'],
    correctIndex: 3,
    solutionSteps: [
      'چونکە پلەی $Y$ دووە: $3^2 = 9$ هێندە!',
    ],
  },
  {
    id: 'w-5-4', chapterId: 5, sectionId: '5-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'diagram', difficulty: 'ئاسان', diagramId: 'diag-5-2',
    question: 'لە هێڵکاری وزەی کارلێکێکدا پێش هاندەر $E_a = 100\\text{ kJ/mol}$ بوو؛ پاش بەکارهێنانی هاندەر بەهای $E_a$ دەبێتە:',
    options: ['یەکسان بە $100\\text{ kJ/mol}$', 'گەورەتر لە $100\\text{ kJ/mol}$', 'کەمتر لە $100\\text{ kJ/mol}$', 'دیاری ناکرێت'],
    correctIndex: 2,
    solutionSteps: [
      'هاندەر ڕێڕەوێکی نوێ بە وزەی چالاککردنی کەمتر دابین دەکات $\\implies E_a < 100\\text{ kJ/mol}$.',
    ],
  },
  {
    id: 'w-5-5', chapterId: 5, sectionId: '5-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان',
    question: 'هەموو ئەمانە کاردەکەنە سەر خێرایی کارلێکی نێوان گازی هایدرۆجین و گازی کلۆر جگە لە:',
    options: ['ڕووبەری ڕوو', 'پلەی گەرمی', 'بوونی هاندەر', 'خەستی'],
    correctIndex: 0,
    solutionSteps: [
      'هەردوو ماددەکە گازن (کارلێکی چوونیەک)، بۆیە ڕووبەری ڕوو کاریگەری نییە!',
    ],
  },
  {
    id: 'w-5-6', chapterId: 5, sectionId: '5-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'مامناوەند',
    question: 'ئەگەر بەکارهێنانی هاندەر وزەی چالاککردنی پێشینە بە $10\\text{ kJ/mol}$ کەم بکاتەوە، کامیان بە هەمان بڕ کەم دەکات؟',
    options: ['گۆڕانی ئینساڵپی ($\\Delta H$)', 'وزەی چالاککردنی پاشینە ($E_a\'$)', 'ئاستی وزەی کارلێککردوو', 'هەردوو (A و C)'],
    correctIndex: 1,
    solutionSteps: [
      'هاندەر تەنها لوتکەی ئاڵۆزی چالاککراو بە $10\\text{ kJ/mol}$ دادەبەزێنێت $\\implies$ هەردوو $E_a$ و $E_a\'$ بە هەمان بڕ کەم دەکەن!',
    ],
  },
  {
    id: 'w-5-7', chapterId: 5, sectionId: '5-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'بەهای جێگیری خێرایی دیاریکراو ($k$) زیاد دەکات بە:',
    options: ['بەکارهێنانی هاندەر', 'زیادکردنی خەستی کارلێککردوو', 'بەرزکردنەوەی پلەی گەرمی', 'هەردوو (A و C) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'تەنها بەرزکردنەوەی پلەی گەرمی و بوونی هاندەر بەهای $k$ زیاد دەکەن!',
    ],
  },
  {
    id: 'w-5-8', chapterId: 5, sectionId: '5-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'خێرایی کارلێکی $\\ce{Zn(s) + 2HCl(aq) -> ZnCl2(aq) + H2(g)}$ زیاد دەکات بە:',
    options: ['زیادکردنی پەستان', 'زیادکردنی خەستی $\\ce{HCl}$', 'زیادکردنی ڕووبەری ڕووی $\\ce{Zn}$', 'هەردوو (B و C) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'کارلێکەکە لە نێوان ڕەق و ئاوەگیراوەیە (هیچ کارلێککردوویەکی گازی نییە)، بۆیە زیادکردنی خەستی $\\ce{HCl}$ و وردکردنی $\\ce{Zn}$ خێرای دەکەن!',
    ],
  },
  {
    id: 'w-5-9', chapterId: 5, sectionId: '5-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'equation', difficulty: 'مامناوەند',
    question: 'کارلێکی $\\ce{2NO + 2H2 -> N2 + 2H2O}$ بە دوو هەنگاو ڕوودەدات؛ هەنگاوی ١: $\\ce{2NO + H2 -> N2 + H2O2}$، هەنگاوی ٢ کامەیە؟',
    options: ['$\\ce{NO + H2O2 -> NO3 + H2}$', '$\\ce{H2 + H2O2 -> 2H2O}$', '$\\ce{NO + H2O -> H2 + NO2}$', 'هیچیان'],
    correctIndex: 1,
    solutionSteps: [
      'لێکدەرکردنی گشتی کەم هەنگاوی ١: یەک $\\ce{H2}$ لە چەپ ماوە، $\\ce{H2O2}$ ناوەندەییە دەبێت لە چەپی هەنگاوی ٢ بێت، و $2\\ce{H2O}$ لە ڕاست $\\implies \\ce{H2 + H2O2 -> 2H2O}$!',
    ],
  },
  {
    id: 'w-5-10', chapterId: 5, sectionId: '5-2', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'concept', difficulty: 'سەخت',
    question: 'بۆ $\\ce{NO2 + CO -> NO + CO2}$: هەنگاوی ١ (خاو): $\\ce{2NO2 -> NO3 + NO}$، هەنگاوی ٢ (خێرا): $\\ce{CO + NO3 -> CO2 + NO2}$؛ ئەگەر $[\\ce{CO}]$ دووهێندە بکرێت خێرایی کارلێک چەند هێندە دەبێت؟',
    options: ['$2$', '$4$', '$8$', 'خێرایی کارلێک ناگۆڕێت'],
    correctIndex: 3,
    solutionSteps: [
      'یاسای خێرایی لە هەنگاوە خاوەکەوە دەنووسرێت: $R = k[\\ce{NO2}]^2$؛ $\\ce{CO}$ تێدا نییە بۆیە خێرایی ناگۆڕێت!',
    ],
  },
  {
    id: 'w-5-11', chapterId: 5, sectionId: '5-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'equation', difficulty: 'مامناوەند',
    question: 'لە کارلێکی $\\ce{2NO + O2 -> 2NO2}$دا هەنگاوی خێرا $\\ce{NO3 + NO -> 2NO2}$ە؛ کامیان ڕاستە؟',
    options: ['$\\ce{NO}$ ناوەندەییە', '$\\ce{NO3}$ ناوەندەییە', '$R = k[\\ce{NO}][\\ce{O2}]$', 'هەردوو (B و C) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'هەنگاوی خاو = گشتی کەم خێرا = $\\ce{NO + O2 -> NO3}$ $\\implies \\ce{NO3}$ ناوەندەییە و یاسای خێرایی لە هەنگاوی خاوەوە $R = k[\\ce{NO}][\\ce{O2}]$!',
    ],
  },

  // ======================= CHAPTER 6 (13 real Wizari questions) =======================
  {
    id: 'w-6-1', chapterId: 6, sectionId: '6-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'سەخت',
    question: 'ئەگەر بڕێکی کەم $\\ce{HCl}$ بخرێتە ناو گیراوەی $\\ce{HNO2}$ و $\\ce{KNO2}$، کامیان کەم دەکات؟',
    options: ['$\\text{pH}$', 'ئایۆنینی $\\ce{HNO2}$', '$[\\ce{OH-}]$', 'هەموویان ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'زیادکردنی ترش $[\\ce{H3O+}]$ کەمێک زیاد دەکات $\\leftarrow$ $\\text{pH}$ و $[\\ce{OH-}]$ کەم دەکەن و بە ئایۆنی هاوبەش ئایۆنینی $\\ce{HNO2}$ بەرەو چەپ دەبات و کەمی دەکات!',
    ],
  },
  {
    id: 'w-6-2', chapterId: 6, sectionId: '6-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'equation', difficulty: 'مامناوەند',
    question: 'کام لەم کارلێکانە گوزارشتە لە شیبوونەوەی ئاوی (Hydrolysis)؟',
    options: [
      '$\\ce{H2CO3(aq) + H2O(l) <=> HCO3-(aq) + H3O+(aq)}$',
      '$\\ce{CH3NH2(aq) + H2O(l) <=> CH3NH3+(aq) + OH-(aq)}$',
      '$\\ce{NH4+(aq) + H2O(l) <=> NH3(aq) + H3O+(aq)}$',
      'هەموویان',
    ],
    correctIndex: 2,
    solutionSteps: [
      'شیبوونەوەی ئاوی کارلێکی «ئایۆنێک»ە لەگەڵ ئاو؛ تەنها C کارلێکی ئایۆنی $\\ce{NH4+}$ە لەگەڵ ئاو!',
    ],
  },
  {
    id: 'w-6-3', chapterId: 6, sectionId: '6-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'مامناوەند',
    question: 'لە ئاوەگیراوەی $\\ce{KCN}$دا، ئاو لەگەڵ .......... کارلێک دەکات:',
    options: ['$\\ce{K+}$ و تفتی بەهێز پێکدێنێت', '$\\ce{K+}$ و تفتی لاواز پێکدێنێت', '$\\ce{CN-}$ و ترشی بەهێز پێکدێنێت', '$\\ce{CN-}$ و ترشی لاواز پێکدێنێت'],
    correctIndex: 3,
    solutionSteps: [
      '$\\ce{K+}$ شیبوونەوەی ئاوی ناکات؛ $\\ce{CN- + H2O <=> HCN + OH-}$ ترشی لاوازی $\\ce{HCN}$ پێکدەهێنێت!',
    ],
  },
  {
    id: 'w-6-4', chapterId: 6, sectionId: '6-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'مامناوەند',
    question: 'لە $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ لە $425\\,^\\circ\\text{C}$دا: $[\\ce{H2}]=1.83\\times 10^{-3}$، $[\\ce{I2}]=3.13\\times 10^{-3}$، $[\\ce{HI}]=1.77\\times 10^{-2}$؛ کامیان ڕاستە؟',
    options: ['کارلێککردووەکان باڵادەستن', 'بڕێکی کەم گۆڕاوە بۆ بەرهەم', 'بەرهەمەکان باڵادەستن', 'هەردوو (A و B) ڕاستن'],
    correctIndex: 2,
    solutionSteps: [
      '$K = \\frac{(1.77\\times 10^{-2})^2}{(1.83\\times 10^{-3})(3.13\\times 10^{-3})} = 54.7 \\gg 1 \\implies$ بەرهەمەکان باڵادەستن!',
    ],
  },
  {
    id: 'w-6-5', chapterId: 6, sectionId: '6-4', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'concept', difficulty: 'ئاسان',
    question: 'لە گیراوەیەکی تێردا خەستی ..........:',
    options: ['هەمیشە بەرزە', 'هەمیشە نزمە', 'دەشێت بەرز یان نزم بێت بەپێی توانەوەیێتی تواوەکە', 'دیاری ناکرێت'],
    correctIndex: 2,
    solutionSteps: [
      'گیراوەی تێری شەکر خەستییەکەی زۆر بەرزە، بەڵام گیراوەی تێری $\\ce{AgCl}$ خەستییەکەی زۆر نزمە!',
    ],
  },
  {
    id: 'w-6-6', chapterId: 6, sectionId: '6-4', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'calculation', difficulty: 'سەخت',
    question: 'خەستی ئایۆنەکانی فلۆرید ($\\ce{F-}$) لە گیراوەی تێری $\\ce{CaF2}$دا بدۆزەرەوە ئەگەر $K_{sp} = 5.3\\times 10^{-9}$ بێت:',
    options: ['$2.2\\times 10^{-3}\\text{ M}$', '$1.1\\times 10^{-3}\\text{ M}$', '$1.325\\times 10^{-5}\\text{ M}$', '$1.1\\times 10^{-4}\\text{ M}$'],
    correctIndex: 0,
    solutionSteps: [
      '$4s^3 = 5.3\\times 10^{-9} \\implies s = 1.1\\times 10^{-3}\\text{ M} \\implies [\\ce{F-}] = 2s = 2.2\\times 10^{-3}\\text{ M}$.',
    ],
  },
  {
    id: 'w-6-7', chapterId: 6, sectionId: '6-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'calculation', difficulty: 'مامناوەند',
    question: 'تێکەڵەیەکی هاوسەنگی $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$ خەستییەکانی بریتین لە: $[\\ce{PCl3}]=6.4\\times 10^{-3}$، $[\\ce{Cl2}]=2.5\\times 10^{-2}$، $[\\ce{PCl5}]=4.0\\times 10^{-3}$؛ بەهای $K$ چەندە؟',
    options: ['$25$', '$0.04$', '$0.4$', '$2.5$'],
    correctIndex: 1,
    solutionSteps: [
      '$K = \\frac{(6.4\\times 10^{-3})(2.5\\times 10^{-2})}{4.0\\times 10^{-3}} = 1.6 \\times 2.5\\times 10^{-2} = 0.04$.',
    ],
  },
  {
    id: 'w-6-8', chapterId: 6, sectionId: '6-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'ئایۆنێکە شیبوونەوەی ئاوی ناکات:',
    options: ['$\\ce{NO2-}$', '$\\ce{CH3COO-}$', '$\\ce{ClO4-}$', '$\\ce{NH4+}$'],
    correctIndex: 2,
    solutionSteps: [
      '$\\ce{ClO4-}$ ئانایۆنی ترشی بەهێزی $\\ce{HClO4}$ە بۆیە شیبوونەوەی ئاوی ناکات.',
    ],
  },
  {
    id: 'w-6-9', chapterId: 6, sectionId: '6-4', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'calculation', difficulty: 'سەخت', diagramId: 'diag-6-2',
    question: 'پاش تێکەڵکردنی $[\\ce{Ca^{2+}}] = 2.4\\times 10^{-4}\\text{ M}$ و $[\\ce{CO3^{2-}}] = 1.2\\times 10^{-4}\\text{ M}$، کامیان ڕاستە؟ ئەگەر توانەوەیێتی $\\ce{CaCO3}$ لە گیراوەی تێردا $5.3\\times 10^{-5}\\text{ mol/L}$ بێت:',
    options: ['ئەنجامی ئایۆنی $> K_{sp}$', 'ئەنجامی ئایۆنی $< K_{sp}$', 'ئەنجامی ئایۆنی $= K_{sp}$', 'نیشتوو پێکنایەت'],
    correctIndex: 0,
    solutionSteps: [
      '$K_{sp} = s^2 = (5.3\\times 10^{-5})^2 = 2.8\\times 10^{-9}$.',
      '$Q = (2.4\\times 10^{-4})(1.2\\times 10^{-4}) = 2.88\\times 10^{-8} > 2.8\\times 10^{-9} \\implies Q > K_{sp}$ (نیشتوو پێکدێت!).',
    ],
  },
  {
    id: 'w-6-10', chapterId: 6, sectionId: '6-2', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'concept', difficulty: 'مامناوەند',
    question: 'لە سیستەمی $\\ce{2CO2(g) + 167 kJ <=> 2CO(g) + O2(g)}$دا کامیان ڕاستە؟',
    options: ['$K$ لە $500\\,^\\circ\\text{C}$ گەورەترە لە $700\\,^\\circ\\text{C}$', '$K$ لە هەردوو پلەکەدا یەکسانە', '$K$ لە $500\\,^\\circ\\text{C}$ بچووکترە لە $700\\,^\\circ\\text{C}$', 'هیچیان'],
    correctIndex: 2,
    solutionSteps: [
      'کارلێک گەرمیمژە ($+167\\text{ kJ}$ لە چەپ) $\\implies$ بەرزبوونەوەی پلەی گەرمی $K$ زیاد دەکات $\\implies K(500) < K(700)$!',
    ],
  },
  {
    id: 'w-6-11', chapterId: 6, sectionId: '6-3', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'concept', difficulty: 'ئاسان',
    question: 'خوێی ترشی لاواز و تفتی لاواز گیراوەی «تفت» دروست دەکات ئەگەر:',
    options: ['$K_a = K_b$', '$K_a > K_b$', '$K_b > K_a$', '$[\\ce{H3O+}] > [\\ce{OH-}]$'],
    correctIndex: 2,
    solutionSteps: [
      'کاتێک $K_b > K_a$ بێت، تفتە لاوازەکە لە ترشە لاوازەکە بەهێزترە (یان ئانایۆن بەهێزتر شیدەبێتەوە) $\\implies$ گیراوە تفتە!',
    ],
  },
  {
    id: 'w-6-12', chapterId: 6, sectionId: '6-4', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'calculation', difficulty: 'مامناوەند',
    question: 'پاش تێکەڵکردنی $\\ce{Pb(NO3)2}$ و $\\ce{KCl}$، $[\\ce{Pb^{2+}}]=1.6\\times 10^{-3}\\text{ M}$ و $[\\ce{Cl-}]=1.2\\times 10^{-3}\\text{ M}$؛ ئەنجامی ئایۆنی $Q$ چەندە و ئایا نیشتوو دروست دەبێت؟ ($K_{sp}(\\ce{PbCl2}) = 1.6\\times 10^{-5}$)',
    options: ['$2.3\\times 10^{-9}$ — نەخێر', '$2.3\\times 10^{-9}$ — بەڵێ', '$3.1\\times 10^{-9}$ — نەخێر', '$1.9\\times 10^{-5}$ — بەڵێ'],
    correctIndex: 0,
    solutionSteps: [
      '$Q = [\\ce{Pb^{2+}}][\\ce{Cl-}]^2 = (1.6\\times 10^{-3})(1.2\\times 10^{-3})^2 = 2.3\\times 10^{-9} < 1.6\\times 10^{-5}$ $\\implies$ نیشتوو دروست نابێت!',
    ],
  },
  {
    id: 'w-6-13', chapterId: 6, sectionId: '6-2', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'concept', difficulty: 'سەخت',
    question: 'لە $\\ce{2SO2 + O2 <=> 2SO3 + \\text{وزە}}$دا لە هاوسەنگیدا $[\\ce{SO2}]=1.5\\text{ M}$، $[\\ce{O2}]=1.25\\text{ M}$، $K=4.36$؛ بە کەمکردنەوەی پلەی گەرمی کامیان ڕاستە؟',
    options: ['$[\\ce{SO3}] > 3.5\\text{ M}$', '$K > 4.36$', '$[\\ce{SO2}] > 1.5\\text{ M}$', 'هەردوو (A و B) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'لە سەرەتادا: $[\\ce{SO3}] = \\sqrt{4.36 \\times (1.5)^2 \\times 1.25} = \\sqrt{12.26} = 3.5\\text{ M}$.',
      'ساردکردنەوەی کارلێکی گەرمیدەر بەرەو ڕاست دەیبات $\\implies K > 4.36$ و $[\\ce{SO3}] > 3.5\\text{ M}$!',
    ],
  },

  // ======================= CHAPTER 9 (10 real Wizari questions) =======================
  {
    id: 'w-9-1', chapterId: 9, sectionId: '9-4', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'مامناوەند',
    question: 'هەموو ئەمانە دەکرێت ئەلکین و ئەلکانی ئەڵقەیی بن جگە لە:',
    options: ['$\\ce{C3H6}$', '$\\ce{C2H4}$', '$\\ce{C5H10}$', '$\\ce{C4H8}$'],
    correctIndex: 1,
    solutionSteps: [
      'ئەڵقە لانیکەم ٣ گەردیلەی کاربۆنی دەوێت؛ بۆیە $\\ce{C2H4}$ تەنها ئەلکینە و ئەلکانی ئەڵقەیی نییە!',
    ],
  },
  {
    id: 'w-9-2', chapterId: 9, sectionId: '9-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'مامناوەند',
    question: 'کام لەمانە ڕاستە؟',
    options: ['پلەی کوڵانی پێنتان گەورەترە لە ٢-مەثیل بیوتان', 'دووڕەگبوونی کاربۆن لە $\\ce{C2H2}$دا $sp^2$ە', 'گرافیت گەیەنەری باشی گەرمییە', 'شێوگی گەردیی مەثیل بەنزین $\\ce{C6H8}$ە'],
    correctIndex: 0,
    solutionSteps: [
      'پێنتان زنجیرەی ڕاستە بۆیە پلەی کوڵانی لە ئایزۆمەرە لقدارەکەی (٢-مەثیل بیوتان) بەرزترە!',
      'تێبینی: $\\ce{C2H2}$ جۆری $sp$ە، گرافیت گەیەنەری کارەبایە، مەثیل بەنزین $\\ce{C7H8}$ە.',
    ],
  },
  {
    id: 'w-9-3', chapterId: 9, sectionId: '9-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'سەخت', diagramId: 'diag-9-1',
    question: 'هایدرۆکاربۆنێکە ئەلیکترۆنی ناجێگیری تێدایە:',
    options: ['گرافیت', 'بەنزین', 'سایکلۆهیکسان', 'هەردوو (A و B)'],
    correctIndex: 1,
    solutionSteps: [
      'گرافیت توخمە (تەنها کاربۆن) نەک هایدرۆکاربۆن؛ بەنزین ($\\ce{C6H6}$) هایدرۆکاربۆنی خاوەن ئەلیکترۆنی ناجێگیرە!',
    ],
  },
  {
    id: 'w-9-4', chapterId: 9, sectionId: '9-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'مامناوەند',
    question: 'ناوی دروست بەپێی سیستەمی IUPAC بۆ ئاوێتەی (١-ئەثیل-٣-مەثیل پرۆپان) بریتییە لە:',
    options: ['هیکسان', '٢-مەثیل پێنتان', '٣-مەثیل پێنتان', '٢،٣-دووانەمەثیل بیوتان'],
    correctIndex: 0,
    solutionSteps: [
      'بە کێشانی کاربۆنەکان، ٦ کاربۆنی بەردەوامی بێ لق دروست دەبێت = هیکسان!',
    ],
  },
  {
    id: 'w-9-5', chapterId: 9, sectionId: '9-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'ئاسان', diagramId: 'diag-9-2',
    question: 'کام جۆرە نواندنەی گەرد «ناتوانێت» جیاوازی نێوان ئایزۆمەرەکان پیشان بدات؟',
    options: ['شێوگی گەردی', 'وێنە یان نموونەی سێدووری', 'شێوگی پێکهاتنی', 'هەردوو (B و C)'],
    correctIndex: 0,
    solutionSteps: [
      'ئایزۆمەرەکان هەمان شێوگی گەردییان هەیە (وەک $\\ce{C4H10}$)، بۆیە شێوگی گەردی جیایان ناکاتەوە.',
    ],
  },
  {
    id: 'w-9-6', chapterId: 9, sectionId: '9-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'organic', difficulty: 'ئاسان',
    question: 'بیوتان و ٢-مەثیل پرۆپان لە هەموو ئەمانەدا لەیەک دەچن جگە لە:',
    options: ['شێوگی گەردی', 'یاسای گشتی', 'مۆڵەبارستە', 'پلەی کوڵان'],
    correctIndex: 3,
    solutionSteps: [
      'ئایزۆمەرە پێکهاتنییەکان هەمان شێوگی گەردی و بارستەیان هەیە بەڵام پلەی کوڵانیان جیاوازە!',
    ],
  },
  {
    id: 'w-9-7', chapterId: 9, sectionId: '9-4', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'organic', difficulty: 'سەخت',
    question: 'کام لەمانە دەکرێت هایدرۆکاربۆنێکی «تێر» بێت؟',
    options: ['$\\ce{C3H6}$', '$\\ce{C5H8}$', '$\\ce{C7H8}$', 'هیچیان'],
    correctIndex: 0,
    solutionSteps: [
      '$\\ce{C3H6}$ دەکرێت «سایکلۆپرۆپان» (ئەلکانی ئەڵقەیی = هەموو بەندەکانی تاکن = تێر!) بێت!',
    ],
    trapWarning: 'ئەمە یەکێک بوو لە زیرەکترین تەڵەکانی وزاری ٢٠٢٥–٢٠٢٦ خ٢!',
  },
  {
    id: 'w-9-8', chapterId: 9, sectionId: '9-4', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'organic', difficulty: 'ئاسان',
    question: 'بەرهەمی سووتانی تەواوی ١ مۆڵ لە سادەترین ئەلکاین ($\\ce{C2H2}$) بریتییە لە:',
    options: ['$\\ce{2CO2 + H2O}$', '$\\ce{CO2 + 2H2O}$', '$\\ce{2CO2 + 2H2O}$', '$\\ce{4CO2 + 5H2O}$'],
    correctIndex: 0,
    solutionSteps: [
      '$\\ce{C2H2 + 5/2 O2 -> 2CO2 + H2O}$.',
    ],
  },
  {
    id: 'w-9-9', chapterId: 9, sectionId: '9-3', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'organic', difficulty: 'ئاسان',
    question: 'زیادکردنی ڕێژەی ئەلکانە لقدارەکان لە گازۆلیندا دەبێتە هۆی:',
    options: ['زیادبوونی ئۆکتانە ژمارە', 'کەمبوونەوەی ئۆکتانە ژمارە', 'بەرزبوونەوەی پلەی کوڵان', 'هەردوو (A و C)'],
    correctIndex: 0,
    solutionSteps: [
      'ئەلکانە لقدارەکان ئۆکتانە ژمارە زیاد دەکەن و پلەی کوڵان نزم دەکەنەوە!',
    ],
  },
  {
    id: 'w-9-10', chapterId: 9, sectionId: '9-4', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'organic', difficulty: 'ئاسان',
    question: 'کام لەم هایدرۆکاربۆنە ناتێرانە کەمترین چالاکی کیمیایی هەیە؟',
    options: ['ئارۆماتی (بەنزین)', 'ئەلکین', 'ئەلکاین', 'ئەلکان'],
    correctIndex: 0,
    solutionSteps: [
      'بەنزین (ئارۆماتی) لەبەر ئەلیکترۆنە ناجێگیرەکانی لە نێوان هایدرۆکاربۆنە ناتێرەکاندا کەمترین چالاکی هەیە (تێبینی: ئەلکان تێرە!).',
    ],
  },

  // ======================= CHAPTER 10 (11 real Wizari questions) =======================
  {
    id: 'w-10-1', chapterId: 10, sectionId: '10-4', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'ئاسان', diagramId: 'diag-10-2',
    question: 'کام لەم ئاوێتانە «ناتوانێت» مۆنۆمەری پۆلیمەری زیادکردن بێت؟',
    options: ['$\\ce{C2H4}$', '$\\ce{CH3COOH}$', '$\\ce{C2F4}$', '$\\ce{CH2=CH-CH3}$'],
    correctIndex: 1,
    solutionSteps: [
      'مۆنۆمەری پۆلیمەری زیادکردن دەبێت بەندی دووانی $\\ce{C=C}$ی تێدا بێت؛ $\\ce{CH3COOH}$ نییەتی!',
    ],
  },
  {
    id: 'w-10-2', chapterId: 10, sectionId: '10-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'مامناوەند',
    question: 'یەکێک لەمانە «ناتوانێت» ئایزۆمەری $\\ce{C3H8O}$ بێت:',
    options: ['٢-پرۆپانۆڵ', '١-پرۆپانۆڵ', 'ئەثیل مەثیل ئیتەر', '٢-پرۆپانۆن'],
    correctIndex: 3,
    solutionSteps: [
      '٢-پرۆپانۆن (ئەسیتۆن) شێوگەکەی $\\ce{C3H6O}$ە نەک $\\ce{C3H8O}$!',
    ],
  },
  {
    id: 'w-10-3', chapterId: 10, sectionId: '10-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'مامناوەند',
    question: 'کام لەم ئاوێتانە لەگەڵ ئاو بەندی هایدرۆجینی پێکدێنن؟',
    options: ['ئیتەرەکان', 'بەنزین', 'کحولەکان', 'هەردوو (A و C) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'هەردوو کحول و ئیتەر لەگەڵ گەردی ئاو بەندی هایدرۆجینی دروست دەکەن و لە ئاودا دەتوێنەوە.',
    ],
  },
  {
    id: 'w-10-4', chapterId: 10, sectionId: '10-3', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'ئاسان', diagramId: 'diag-10-1',
    question: 'کارلێکی $\\ce{CH2=CH-CH3 + HCl -> 2\\text{-کلۆرۆ پرۆپان}}$ پێی دەوترێت:',
    options: ['جێگۆڕینەوە', 'زیادکردن', 'چڕبوونەوە', 'لێکردنەوە'],
    correctIndex: 1,
    solutionSteps: [
      'شکاندنی بەندی دووانی و زیادکردنی $\\ce{HCl}$ بۆ پێکهێنانی یەک بەرهەم = زیادکردن!',
    ],
  },
  {
    id: 'w-10-5', chapterId: 10, sectionId: '10-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ١', category: 'organic', difficulty: 'ئاسان',
    question: 'لە تاقیگەکانی زیندەزانیدا وەک ماددەی پارێزەر بۆ گیانەوەری مردوو بەکاردێت:',
    options: ['میثانۆڵ', 'ترشی سرکە', 'میثاناڵ', 'مەثیل ئەماین'],
    correctIndex: 2,
    solutionSteps: [
      'میثاناڵ (فۆرمالدیهاید $\\ce{HCHO}$) بۆ پاراستنی نموونە لە تاقیگەی زیندەزانی بەکاردێت.',
    ],
  },
  {
    id: 'w-10-6', chapterId: 10, sectionId: '10-1', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'organic', difficulty: 'ئاسان',
    question: 'ئاوێتەی فریۆن-١١ پێی دەوترێت:',
    options: ['سیانەکلۆرۆفلۆرۆمیثان', 'دووانەکلۆرۆدووانەفلۆرۆمیثان', 'کلۆرۆسیانەفلۆرۆمیثان', '٣-کلۆرۆ-١-فلۆرۆمیثان'],
    correctIndex: 0,
    solutionSteps: [
      'فریۆن-١١ = $\\ce{CCl3F}$ = سیانەکلۆرۆفلۆرۆمیثان.',
    ],
  },
  {
    id: 'w-10-7', chapterId: 10, sectionId: '10-4', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'organic', difficulty: 'ئاسان',
    question: 'تێفلۆن نموونەی پۆلیمەری زیادکردنە، مۆنۆمەرەکەی بریتییە لە:',
    options: ['$\\ce{C2F2}$', 'CFCs', '$\\ce{C2F4}$', 'MTBE'],
    correctIndex: 2,
    solutionSteps: [
      'تێفلۆن لە پۆلیمەراندنی $\\ce{CF2=CF2}$ ($\\ce{C2F4}$) پێکدێت.',
    ],
  },
  {
    id: 'w-10-8', chapterId: 10, sectionId: '10-2', yearTag: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢', category: 'organic', difficulty: 'ئاسان',
    question: 'کامیان شێوگی گشتی ئەماینی دووەمییە؟',
    options: ['$\\ce{R2N-H+}$', '$\\ce{R-NH2}$', '$\\ce{R-NH-R\'}$', 'هیچیان'],
    correctIndex: 2,
    solutionSteps: [
      'یەکەمی: $\\ce{R-NH2}$ | دووەمی: $\\ce{R-NH-R\'}$ | سێیەمی: $\\ce{R3N}$.',
    ],
  },
  {
    id: 'w-10-9', chapterId: 10, sectionId: '10-2', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'organic', difficulty: 'مامناوەند',
    question: 'بەپێی سیستەمی IUPAC ناوی ئاوێتەی $\\ce{CH3-CH2-CH2-CHO}$ چییە؟',
    options: ['١-بیوتانۆڵ', 'پرۆپاناڵ', 'بیوتانۆن', 'بیوتاناڵ'],
    correctIndex: 3,
    solutionSteps: [
      '٤ گەردیلە کاربۆن (لەگەڵ کاربۆنی ناو $-\\ce{CHO}$) + کۆمەڵەی ئەلدیهاید $\\implies$ بیوتاناڵ!',
    ],
  },
  {
    id: 'w-10-10', chapterId: 10, sectionId: '10-4', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ٢', category: 'organic', difficulty: 'مامناوەند', diagramId: 'diag-10-2',
    question: 'لە کردەی ڤەڵکەنایزکردندا کام ماددە لەگەڵ گەردیلەی گۆگرد گەرم دەکرێت؟',
    options: ['ئایزۆپرین', 'نیۆپرین', 'پۆلی‌ئایزۆپرین', '٢-مەثیل-١،٣-بیوتادایین'],
    correctIndex: 2,
    solutionSteps: [
      'پۆلیمەری «پۆلی‌ئایزۆپرین» لەگەڵ گۆگرد گەرم دەکرێت بۆ پێکداچوونی زنجیرەکان!',
    ],
  },
  {
    id: 'w-10-11', chapterId: 10, sectionId: '10-1', yearTag: 'وزاری ٢٠٢٤–٢٠٢٥ خ١', category: 'organic', difficulty: 'ئاسان',
    question: 'کام لەم ئاوێتە ئەندامییانە بۆ بەرزکردنەوەی ئۆکتانە ژمارە لە سووتەمەنی ئۆتۆمۆبیلدا بەکاردێن؟',
    options: ['ئیتانۆڵ', 'گلیسرۆڵ', 'MTBE', 'هەردوو (A و C) ڕاستن'],
    correctIndex: 3,
    solutionSteps: [
      'هەردوو ئیتانۆڵ و MTBE (مەثیل سێیەمی-بیوتیل ئیتەر) ئۆکتانە ژمارە بەرز دەکەنەوە و سووتان باشتر دەکەن.',
    ],
  },
];
