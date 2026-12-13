export interface KeywordRule {
  phrase: string;       // وشەی کلیل لە پرسیاردا
  meaning: string;      // واتا و هاوکێشە بە KaTeX
  tip: string;          // ڕوونکردنەوەی خێرا بۆ قوتابی
}

export interface ConceptualQA {
  question: string;     // پرسیاری تێگەیشتن/هۆکار/بەراورد
  answer: string;       // وەڵامی تەواو، سادە و زانستی بە کوردی
}

export interface CheckpointQuestion {
  id: string;
  sectionId: string;
  difficulty: 'ئاسان' | 'مامناوەند' | 'تەڵەی وزاری';
  question: string;
  hint: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface SectionSelfStudyGuide {
  sectionId: string;
  studyMinutes: number;
  fromZeroStory: string;
  keywordDecoder: KeywordRule[];
  howToChooseFormula: string[];
  whyAndHowQA: ConceptualQA[];
  checkpoints: CheckpointQuestion[];
}
