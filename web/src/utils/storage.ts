import { UserProgress, CardReviewState, ThemeId } from '../types';

const STORAGE_KEY = 'kimya12_kurdistan_offline_v1';

const VALID_THEMES: ThemeId[] = [
  'glass-dark',
  'academic-paper',
  'blueprint-chalk',
  'gamified-vivid',
];

export const DEFAULT_PROGRESS: UserProgress = {
  completedSections: [],
  bookmarkedQuestions: [],
  cardStates: {},
  examHistory: [],
  wrongQuestionIds: [],
  theme: 'glass-dark',
  fontScale: 1,
  sidebarCollapsed: false,
  soundEnabled: true,
  ambientMode: 'off',
  ambientVolume: 0.25,
  xp: 0,
  streakDays: 1,
  lastStudyDate: '',
  sectionNotes: {},
  blitzHighScore: 0,
  examTargetDate: '2027-06-05',
  plannerDailyHours: 2,
  plannerCheckedDays: [],
  unlockedBadges: [],
  feynmanChecked: [],
  studyMinutes: 0,
};

export const THEME_META_COLORS: Record<ThemeId, string> = {
  'glass-dark': '#061014',
  'academic-paper': '#f7f7f2',
  'blueprint-chalk': '#051629',
  'gamified-vivid': '#10122b',
};

export type HapticStyle = 'light' | 'medium' | 'success' | 'error';

export interface KimyaAndroidBridge {
  isAndroid?: () => boolean;
  setTheme?: (theme: string) => void;
  printPage?: (title: string) => void;
  exportBackup?: (json: string) => void;
  importBackup?: () => void;
}

export interface KimyaIOSBridge {
  isIOS?: () => boolean;
  setTheme?: (theme: string) => void;
  printPage?: (title: string) => void;
  exportBackup?: (json: string) => void;
  importBackup?: () => void;
  haptic?: (style: HapticStyle) => void;
}

export interface KimyaTVBridge {
  isTV?: () => boolean;
  setTheme?: (theme: string) => void;
  toggleCursorMode?: () => void;
  exitApp?: () => void;
}

declare global {
  interface Window {
    kimyaDesktop?: {
      isDesktop: boolean;
      loadProgress: () => Promise<UserProgress | null>;
      saveProgress: (data: UserProgress) => Promise<{ ok: boolean }>;
      exportProgress: (data: UserProgress) => Promise<{ ok: boolean; filePath?: string }>;
      importProgress: () => Promise<{ ok: boolean; data?: UserProgress }>;
      exportPdf?: (defaultFileName: string) => Promise<{ ok: boolean; filePath?: string }>;
    };
    kimyaAndroid?: KimyaAndroidBridge;
    kimyaIOS?: KimyaIOSBridge;
    kimyaTV?: KimyaTVBridge;
    __kimyaHandleBack?: () => boolean;
    __kimyaTVKey?: (action: string) => boolean;
    __kimyaOnAndroidBackupImported?: (jsonStr: string) => void;
    __kimyaOnIOSBackupImported?: (jsonStr: string) => void;
  }
}

export function triggerNativeHaptic(style: HapticStyle = 'light'): void {
  if (typeof window === 'undefined') return;
  try {
    window.kimyaIOS?.haptic?.(style);
  } catch {
    // Safe no-op outside native iOS container
  }
}

export function installNativeDesktopShim(): void {
  if (typeof window === 'undefined' || window.kimyaDesktop) return;

  const ios = window.kimyaIOS;
  if (ios?.isIOS?.()) {
    window.kimyaDesktop = {
      isDesktop: false,
      loadProgress: async () => null,
      saveProgress: async () => ({ ok: true }),
      exportProgress: async (data: UserProgress) => {
        try {
          ios.exportBackup?.(JSON.stringify(data, null, 2));
          return { ok: true };
        } catch {
          return { ok: false };
        }
      },
      importProgress: async () => {
        try {
          ios.importBackup?.();
          return { ok: false };
        } catch {
          return { ok: false };
        }
      },
      exportPdf: async (defaultFileName: string) => {
        try {
          const cleanTitle = defaultFileName.replace(/\.pdf$/i, '') || 'Kimya12-Kurdistan';
          if (ios.printPage) ios.printPage(cleanTitle);
          else window.print();
          return { ok: true };
        } catch {
          return { ok: false };
        }
      },
    };
    return;
  }

  const android = window.kimyaAndroid;
  if (!android?.isAndroid?.()) return;

  window.kimyaDesktop = {
    isDesktop: false,
    loadProgress: async () => null,
    saveProgress: async () => ({ ok: true }),
    exportProgress: async (data: UserProgress) => {
      try {
        android.exportBackup?.(JSON.stringify(data, null, 2));
        return { ok: true };
      } catch {
        return { ok: false };
      }
    },
    importProgress: async () => {
      try {
        android.importBackup?.();
        return { ok: false };
      } catch {
        return { ok: false };
      }
    },
    exportPdf: async (defaultFileName: string) => {
      try {
        const cleanTitle = defaultFileName.replace(/\.pdf$/i, '') || 'Kimya12-Kurdistan';
        if (android.printPage) {
          android.printPage(cleanTitle);
        } else {
          window.print();
        }
        return { ok: true };
      } catch {
        return { ok: false };
      }
    },
  };
}

export const installAndroidDesktopShim = installNativeDesktopShim;

export async function exportOrPrint(
  filename: string,
  title?: string
): Promise<{ ok: boolean; filePath?: string }> {
  if (typeof window === 'undefined') return { ok: false };
  try {
    if (window.kimyaIOS?.printPage) {
      window.kimyaIOS.printPage(title || filename.replace(/\.pdf$/i, '') || 'Kimya12');
      return { ok: true };
    }
    if (window.kimyaAndroid?.printPage) {
      window.kimyaAndroid.printPage(title || filename.replace(/\.pdf$/i, '') || 'Kimya12');
      return { ok: true };
    }
    if (window.kimyaDesktop?.exportPdf) {
      return await window.kimyaDesktop.exportPdf(filename);
    }
    window.print();
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export function migrateTheme(rawTheme: unknown): ThemeId {
  if (rawTheme === 'dark') return 'glass-dark';
  if (rawTheme === 'light') return 'academic-paper';
  if (typeof rawTheme === 'string' && (VALID_THEMES as string[]).includes(rawTheme)) {
    return rawTheme as ThemeId;
  }
  return 'glass-dark';
}

export function normalizeUserProgress(raw: Partial<UserProgress> & { theme?: unknown }): UserProgress {
  const merged: UserProgress = {
    ...DEFAULT_PROGRESS,
    ...raw,
    theme: migrateTheme(raw.theme),
    fontScale:
      typeof raw.fontScale === 'number' && Number.isFinite(raw.fontScale)
        ? Math.min(1.3, Math.max(0.85, raw.fontScale))
        : DEFAULT_PROGRESS.fontScale,
    ambientVolume:
      typeof raw.ambientVolume === 'number' && Number.isFinite(raw.ambientVolume)
        ? Math.min(1, Math.max(0, raw.ambientVolume))
        : DEFAULT_PROGRESS.ambientVolume,
    sectionNotes: raw.sectionNotes && typeof raw.sectionNotes === 'object' ? raw.sectionNotes : {},
    plannerCheckedDays: Array.isArray(raw.plannerCheckedDays) ? raw.plannerCheckedDays : [],
    unlockedBadges: Array.isArray(raw.unlockedBadges) ? raw.unlockedBadges : [],
    completedSections: Array.isArray(raw.completedSections) ? raw.completedSections : [],
    bookmarkedQuestions: Array.isArray(raw.bookmarkedQuestions) ? raw.bookmarkedQuestions : [],
    examHistory: Array.isArray(raw.examHistory) ? raw.examHistory : [],
    wrongQuestionIds: Array.isArray(raw.wrongQuestionIds) ? raw.wrongQuestionIds : [],
    feynmanChecked: Array.isArray(raw.feynmanChecked) ? raw.feynmanChecked : [],
    cardStates: raw.cardStates && typeof raw.cardStates === 'object' ? raw.cardStates : {},
  };
  return merged;
}

function formatLocalDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function updateStreak(prev: UserProgress): Partial<UserProgress> {
  const now = new Date();
  const today = formatLocalDate(now);
  if (prev.lastStudyDate === today) {
    return {
      streakDays: Math.max(1, prev.streakDays || 1),
      lastStudyDate: today,
    };
  }
  const yesterdayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterday = formatLocalDate(yesterdayDate);
  if (prev.lastStudyDate === yesterday) {
    return {
      streakDays: Math.max(1, (prev.streakDays || 0) + 1),
      lastStudyDate: today,
    };
  }
  return {
    streakDays: 1,
    lastStudyDate: today,
  };
}

export async function loadUserProgress(): Promise<UserProgress> {
  try {
    if (window.kimyaDesktop?.loadProgress) {
      const desk = await window.kimyaDesktop.loadProgress();
      if (desk) return normalizeUserProgress(desk);
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeUserProgress(JSON.parse(raw));
  } catch {
    // ignore corrupted storage
  }
  return { ...DEFAULT_PROGRESS };
}

export async function saveUserProgress(progress: UserProgress): Promise<void> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    if (window.kimyaDesktop?.saveProgress) {
      await window.kimyaDesktop.saveProgress(progress);
    }
  } catch {
    // ignore
  }
}

/**
 * SM-2 Spaced Repetition update
 * rating: 1=دیسان, 2=قورس, 3=باش, 4=ئاسان
 */
export function updateSM2(prev: CardReviewState | undefined, rating: 1 | 2 | 3 | 4): CardReviewState {
  const now = Date.now();
  const dayMs = 86400 * 1000;
  let ease = prev?.easeFactor ?? 2.5;
  let reps = prev?.repetitions ?? 0;
  let interval = prev?.interval ?? 0;

  if (rating === 1) {
    reps = 0;
    interval = 0.02;
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === 2) {
    reps = reps + 1;
    interval = reps === 1 ? 0.5 : Math.max(1, Math.round(interval * 1.2));
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === 3) {
    reps = reps + 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 4;
    else interval = Math.round(interval * ease);
  } else {
    reps = reps + 1;
    if (reps === 1) interval = 3;
    else if (reps === 2) interval = 7;
    else interval = Math.round(interval * ease * 1.3);
    ease = Math.min(3.0, ease + 0.15);
  }

  return {
    interval,
    easeFactor: Number(ease.toFixed(2)),
    repetitions: reps,
    nextReview: now + interval * dayMs,
    lastRating: rating,
  };
}
