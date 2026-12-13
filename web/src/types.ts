// Active KRG Grade 12 Scientific Chemistry chapters (Chapters 7 & 8 are officially omitted!)
export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6 | 9 | 10;

export const INCLUDED_CHAPTER_IDS: ChapterId[] = [1, 2, 3, 4, 5, 6, 9, 10];

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  variables: string;
  unit: string;
  equivalentUnits?: string[];
  proportions?: string[];
  trap?: string;
}

export interface SolvedExample {
  id: string;
  title: string;
  problem: string;
  givens: string[];
  steps: string[];
  answer: string;
  source?: string; // e.g., "نموونەی کتێب" or "شێوازی وزاری"
}

export interface ScienceHighlight {
  title: string;
  summary: string;
  keyFacts: string[];
}

export interface SectionData {
  id: string; // e.g. "1-1", "9-4", "10-3"
  title: string;
  pages: string;
  goldenIntuition: string; // فیکرەی زێڕین
  coreConcepts: {
    heading: string;
    points: string[];
  }[];
  formulas: FormulaItem[];
  wizariTraps: string[]; // تەڵە وزارییەکان
  solvingStrategy: string[]; // هەنگاوەکانی شیکار
  examples: SolvedExample[];
  highlights?: ScienceHighlight[]; // خوێندنەوەیەکی زانستییانە / کردە چالاکی خێرا
  relatedDiagrams: string[]; // Diagram IDs
  relatedSimulations: string[]; // Simulation IDs
}

export interface ChapterData {
  id: ChapterId;
  numberLabel: string;
  title: string;
  subtitle: string;
  pages: string;
  wizariWeightPercent: number;
  wizariAvgQuestions: string;
  color: string;
  accentGradient: string;
  overview: string;
  sections: SectionData[];
  summaryPoints: string[];
}

export interface DiagramHotspot {
  id: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  label: string;
  detail: string;
  formula?: string;
}

export interface DiagramMeta {
  id: string;
  chapterId: ChapterId;
  sectionId: string;
  figureNumber: string; // e.g. "شێوەی ١-٣"
  title: string;
  subtitle: string;
  wizariFocus: string; // چۆن پرسیاری وزاری لەسەر دێتەوە؟
  keyTakeaways: string[];
  hotspots: DiagramHotspot[];
  quizQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export type FlashcardCategory =
  | 'diagram'
  | 'definition'
  | 'equation'
  | 'constant'
  | 'organic'
  | 'trap';

export interface FlashcardItem {
  id: string;
  chapterId: ChapterId;
  sectionId: string;
  category: FlashcardCategory;
  front: string;
  frontLatex?: string;
  diagramId?: string;
  back: string;
  backLatex?: string;
  hint?: string;
  frequencyTag?: string;
}

export type QuestionCategory = 'concept' | 'calculation' | 'diagram' | 'equation' | 'organic';

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  sectionId: string;
  yearTag: string; // e.g. "وزاری ٢٠٢٥-٢٠٢٦ خ١" or "پێشبینی ٢٠٢٦-٢٠٢٧"
  isPredicted2026_2027?: boolean;
  predictionProbability?: number; // 75..98
  predictionReason?: string;
  category: QuestionCategory;
  difficulty: 'ئاسان' | 'مامناوەند' | 'سەخت';
  question: string;
  questionLatex?: string;
  diagramId?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  solutionSteps: string[];
  trapWarning?: string;
}

export interface ChemicalEquationRef {
  id: string;
  chapterId: ChapterId;
  name: string;
  category: string;
  latex: string;
  meaning: string;
  wizariNote?: string;
}

export interface InfographicData {
  chapterId: ChapterId;
  title: string;
  centralConcept: string;
  branches: {
    title: string;
    color: string;
    items: string[];
  }[];
  decisionTree: {
    question: string;
    yesPath: string;
    noPath: string;
  }[];
  comparisonTable: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  proportions: {
    law: string;
    relation: string;
    effect: string;
  }[];
}

export interface CardReviewState {
  interval: number; // days
  easeFactor: number;
  repetitions: number;
  nextReview: number; // timestamp ms
  lastRating?: 1 | 2 | 3 | 4;
}

export interface ExamHistoryItem {
  id: string;
  date: number;
  mode: string;
  score: number;
  total: number;
  percentage: number;
  chapterScores: Record<number, { correct: number; total: number }>;
}

export type ThemeId = 'glass-dark' | 'academic-paper' | 'blueprint-chalk' | 'gamified-vivid';

export type AmbientMode = 'off' | 'rain' | 'brown' | 'alpha';

export interface UserProgress {
  completedSections: string[];
  bookmarkedQuestions: string[];
  cardStates: Record<string, CardReviewState>;
  examHistory: ExamHistoryItem[];
  wrongQuestionIds: string[];
  theme: ThemeId;
  fontScale: number;
  sidebarCollapsed: boolean;
  soundEnabled: boolean;
  ambientMode: AmbientMode;
  ambientVolume: number;
  xp: number;
  streakDays: number;
  lastStudyDate: string;
  sectionNotes: Record<string, string>;
  blitzHighScore: number;
  examTargetDate: string;
  plannerDailyHours: number;
  plannerCheckedDays: string[];
  unlockedBadges: string[];
  feynmanChecked: string[];
  studyMinutes: number;
}
