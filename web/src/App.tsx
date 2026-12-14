import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlaskConical,
  Home,
  BookOpen,
  Atom,
  Table2,
  Image as ImageIcon,
  PlayCircle,
  Calculator,
  Layers,
  Sparkles,
  Award,
  CalendarDays,
  Search,
  WifiOff,
  PanelRightClose,
  PanelRightOpen,
  Menu,
  Volume2,
  VolumeX,
  Flame,
  Wrench,
  CloudRain,
  Waves,
  Radio,
  Palette,
  Check,
  X,
  Type,
  Tv,
} from 'lucide-react';
import { CHAPTERS } from './data/chapters';
import { DIAGRAMS_META } from './data/diagramsMeta';
import { FLASHCARDS } from './data/flashcards';
import { ALL_QUESTIONS } from './data/questions';
import { CHEMICAL_EQUATIONS } from './data/chemReferenceData';
import { DashboardPage } from './pages/DashboardPage';
import { ChaptersPage } from './pages/ChaptersPage';
import { ChemFoundationsPage } from './pages/ChemFoundationsPage';
import { EquationsAndTablesPage } from './pages/EquationsAndTablesPage';
import { DiagramsPage } from './pages/DiagramsPage';
import { MotionLabPage } from './pages/MotionLabPage';
import { ChemSolverPage } from './pages/ChemSolverPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { WizariAndPredictionsPage } from './pages/WizariAndPredictionsPage';
import { ExamSimulatorPage } from './pages/ExamSimulatorPage';
import { StudyPlannerPage } from './pages/StudyPlannerPage';
import { StudyToolsDrawer } from './components/StudyToolsDrawer';
import {
  DEFAULT_PROGRESS,
  THEME_META_COLORS,
  installAndroidDesktopShim,
  loadUserProgress,
  normalizeUserProgress,
  saveUserProgress,
  updateSM2,
  updateStreak,
} from './utils/storage';
import { playClick, setAmbientSound } from './utils/soundEngine';
import { detectSmartTVMode, installTVRemoteController } from './utils/tvNavigation';
import { AmbientMode, ChapterId, ExamHistoryItem, ThemeId, UserProgress } from './types';

// Install native Android -> kimyaDesktop adapter immediately on Android WebView
installAndroidDesktopShim();

type TabKey =
  | 'dashboard'
  | 'chapters'
  | 'foundations'
  | 'equations'
  | 'diagrams'
  | 'motion'
  | 'solver'
  | 'flashcards'
  | 'predictions'
  | 'exam'
  | 'planner';

const THEME_OPTIONS: { id: ThemeId; label: string; bg: string; accent: string }[] = [
  { id: 'glass-dark', label: 'تاقیگەی تاریک', bg: '#061014', accent: '#10b981' },
  { id: 'academic-paper', label: 'کاغەزی ئەکادیمی', bg: '#f7f6f2', accent: '#0f766e' },
  { id: 'blueprint-chalk', label: 'نەخشەی نیۆن', bg: '#051629', accent: '#22d3ee' },
  { id: 'gamified-vivid', label: 'بنەوشەیی زیندوو', bg: '#10122b', accent: '#10b981' },
];

const NAV_GROUPS: {
  label: string;
  items: { key: TabKey; label: string; icon: React.ReactNode; badge?: string }[];
}[] = [
  {
    label: 'سەرەکی و پڕۆگرام',
    items: [
      { key: 'dashboard', label: 'داشبۆرد و نەخشە', icon: <Home size={17} /> },
      { key: 'chapters', label: 'بەندەکانی کتێب (١–٦، ٩، ١٠)', icon: <BookOpen size={17} />, badge: '٢٣' },
      { key: 'foundations', label: 'بنچینە و خشتەی خولی', icon: <Atom size={17} /> },
      { key: 'equations', label: 'هاوکێشە و خشتەکان', icon: <Table2 size={17} /> },
    ],
  },
  {
    label: 'وێنە و تاقیگەی زیرەک',
    items: [
      { key: 'diagrams', label: 'وێنە HDکانی کتێب', icon: <ImageIcon size={17} />, badge: '١٨' },
      { key: 'motion', label: 'تاقیگەی مۆشن و ئینفۆگرافی', icon: <PlayCircle size={17} />, badge: '١٠' },
      { key: 'solver', label: 'شیکارکەری زیرەک', icon: <Calculator size={17} /> },
    ],
  },
  {
    label: 'فلاش کارت و وزاری',
    items: [
      { key: 'flashcards', label: 'فلاش کارت و ٦٠ چرکە', icon: <Layers size={17} /> },
      { key: 'predictions', label: 'وزاری و پێشبینی ٢٠٢٧', icon: <Sparkles size={17} />, badge: '٥٠' },
      { key: 'exam', label: 'تاقیکردنەوەی وزاری', icon: <Award size={17} /> },
      { key: 'planner', label: 'پلاندانەری خوێندن', icon: <CalendarDays size={17} /> },
    ],
  },
];

export function App() {
  const [tab, setTab] = useState<TabKey>('dashboard');
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  const [selectedChapterId, setSelectedChapterId] = useState<ChapterId>(1);
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [focusDiagramId, setFocusDiagramId] = useState<string | null>(null);
  const [focusSimId, setFocusSimId] = useState<string | null>(null);
  const [autoStartPredictedExam, setAutoStartPredictedExam] = useState(false);

  const [toolsOpen, setToolsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isTvMode, setIsTvMode] = useState<boolean>(() => detectSmartTVMode());
  const [toast, setToast] = useState<string | null>(null);

  const mainScrollRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200);
  };

  // Load saved offline progress on mount
  useEffect(() => {
    let alive = true;
    loadUserProgress().then((loaded) => {
      if (!alive) return;
      const streakPatch = updateStreak(loaded);
      setProgress({ ...loaded, ...streakPatch });
      setHydrated(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Persist progress + sync theme, font scale, Android status bar, and ambient audio
  useEffect(() => {
    if (!hydrated) return;
    saveUserProgress(progress);

    document.documentElement.setAttribute('data-theme', progress.theme);
    document.documentElement.style.setProperty('--font-scale', String(progress.fontScale));
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', THEME_META_COLORS[progress.theme] ?? '#061014');
    window.kimyaAndroid?.setTheme?.(progress.theme);
    window.kimyaIOS?.setTheme?.(progress.theme);
    window.kimyaTV?.setTheme?.(progress.theme);
  }, [progress, hydrated]);

  // Apply 10-foot Smart TV mode & 2D spatial D-Pad remote navigation
  useEffect(() => {
    document.documentElement.setAttribute('data-tv', isTvMode ? 'true' : 'false');
    if (!isTvMode) return;

    const tabOrder: TabKey[] = [
      'dashboard',
      'chapters',
      'foundations',
      'equations',
      'diagrams',
      'motion',
      'solver',
      'flashcards',
      'predictions',
      'exam',
      'planner',
    ];

    return installTVRemoteController({
      onBack: () => {
        if (window.__kimyaHandleBack?.()) return true;
        return false;
      },
      onChannelStep: (delta) => {
        setTab((cur) => {
          const i = tabOrder.indexOf(cur);
          const next = tabOrder[(i + delta + tabOrder.length) % tabOrder.length];
          mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
          return next;
        });
      },
      onQuickDigit: (digit) => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: String(digit), bubbles: true }));
      },
      onToggleTools: () => setToolsOpen((v) => !v),
      onToggleSearch: () => setSearchOpen((v) => !v),
    });
  }, [isTvMode]);

  useEffect(() => {
    if (!hydrated) return;
    setAmbientSound(progress.ambientMode, progress.ambientVolume);
    return () => {
      setAmbientSound('off', 0);
    };
  }, [progress.ambientMode, progress.ambientVolume, hydrated]);

  // Global keyboard shortcuts (Ctrl+K Search, Ctrl+T Tools)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setToolsOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setThemeMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Android Hardware Back Button & Android Backup Import Callbacks
  useEffect(() => {
    window.__kimyaHandleBack = () => {
      if (toolsOpen) { setToolsOpen(false); return true; }
      if (searchOpen) { setSearchOpen(false); return true; }
      if (mobileMenuOpen) { setMobileMenuOpen(false); return true; }
      if (themeMenuOpen) { setThemeMenuOpen(false); return true; }
      if (tab !== 'dashboard') { setTab('dashboard'); return true; }
      return false;
    };

    const handleNativeImport = (jsonStr: string) => {
      try {
        const parsed = JSON.parse(jsonStr);
        const normalized = normalizeUserProgress(parsed);
        setProgress(normalized);
        showToast('پێشکەوتنەکەت بە سەرکەوتوویی گەڕێندرایەوە!');
      } catch {
        showToast('فایلی Backup دروست نییە.');
      }
    };
    window.__kimyaOnAndroidBackupImported = handleNativeImport;
    window.__kimyaOnIOSBackupImported = handleNativeImport;
  }, [toolsOpen, searchOpen, mobileMenuOpen, themeMenuOpen, tab]);

  const navigate = (nextTab: TabKey) => {
    playClick(progress.soundEnabled);
    setTab(nextTab);
    setMobileMenuOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => updater(prev));
  };

  const handleToggleSectionComplete = (secId: string) => {
    updateProgress((prev) => {
      const exists = prev.completedSections.includes(secId);
      return {
        ...prev,
        completedSections: exists
          ? prev.completedSections.filter((s) => s !== secId)
          : [...prev.completedSections, secId],
        xp: exists ? prev.xp : prev.xp + 25,
      };
    });
  };

  const handleRateCard = (cardId: string, rating: 1 | 2 | 3 | 4) => {
    updateProgress((prev) => ({
      ...prev,
      cardStates: {
        ...prev.cardStates,
        [cardId]: updateSM2(prev.cardStates[cardId], rating),
      },
      xp: prev.xp + (rating >= 3 ? 8 : 3),
    }));
  };

  const handleFinishBlitz = (score: number, xpEarned: number) => {
    updateProgress((prev) => ({
      ...prev,
      blitzHighScore: Math.max(prev.blitzHighScore, score),
      xp: prev.xp + xpEarned,
    }));
  };

  const handleFinishExam = (item: ExamHistoryItem, wrongIds: string[], xpEarned: number) => {
    updateProgress((prev) => {
      const wrongSet = new Set(prev.wrongQuestionIds);
      for (const w of wrongIds) wrongSet.add(w);
      return {
        ...prev,
        examHistory: [item, ...prev.examHistory.slice(0, 29)],
        wrongQuestionIds: Array.from(wrongSet),
        xp: prev.xp + xpEarned,
      };
    });
  };

  const handleExportBackup = async () => {
    if (window.kimyaDesktop?.exportProgress) {
      const res = await window.kimyaDesktop.exportProgress(progress);
      if (res.ok) showToast('فایلی Backup بە سەرکەوتوویی پاشەکەوت کرا!');
      return;
    }
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kimya12-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('فایلی kimya12-backup.json دابەزێنرا!');
  };

  const handleImportBackup = async () => {
    if (window.kimyaDesktop?.importProgress) {
      const res = await window.kimyaDesktop.importProgress();
      if (res.ok && res.data) {
        setProgress(normalizeUserProgress(res.data));
        showToast('پێشکەوتنەکەت گەڕێندرایەوە!');
      }
      return;
    }
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json';
    inp.onchange = () => {
      const f = inp.files?.[0];
      if (!f) return;
      f.text().then((txt) => {
        try {
          setProgress(normalizeUserProgress(JSON.parse(txt)));
          showToast('پێشکەوتنەکەت گەڕێندرایەوە!');
        } catch {
          showToast('فایلەکە دروست نییە!');
        }
      });
    };
    inp.click();
  };

  // Global Search Results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: { type: string; title: string; subtitle: string; onOpen: () => void }[] = [];

    for (const ch of CHAPTERS) {
      for (const sec of ch.sections) {
        if (sec.title.toLowerCase().includes(q) || sec.id.includes(q) || sec.goldenIntuition.toLowerCase().includes(q)) {
          results.push({
            type: 'کەرتی کتێب',
            title: `${ch.numberLabel} — کەرتی ${sec.id}: ${sec.title}`,
            subtitle: sec.pages,
            onOpen: () => {
              setSelectedChapterId(ch.id);
              setSelectedSectionId(sec.id);
              setSearchOpen(false);
              navigate('chapters');
            },
          });
        }
      }
    }
    for (const d of DIAGRAMS_META) {
      if (d.title.toLowerCase().includes(q) || d.figureNumber.toLowerCase().includes(q)) {
        results.push({
          type: 'وێنەی HD',
          title: `${d.figureNumber}: ${d.title}`,
          subtitle: `بەندی ${d.chapterId}`,
          onOpen: () => {
            setFocusDiagramId(d.id);
            setSearchOpen(false);
            navigate('diagrams');
          },
        });
      }
    }
    for (const eq of CHEMICAL_EQUATIONS) {
      if (eq.name.toLowerCase().includes(q) || eq.meaning.toLowerCase().includes(q)) {
        results.push({
          type: 'هاوکێشە',
          title: eq.name,
          subtitle: `بەندی ${eq.chapterId} • ${eq.category}`,
          onOpen: () => {
            setSearchOpen(false);
            navigate('equations');
          },
        });
      }
    }
    for (const qq of ALL_QUESTIONS) {
      if (qq.question.toLowerCase().includes(q)) {
        results.push({
          type: qq.isPredicted2026_2027 ? 'پێشبینی ٢٠٢٧' : 'پرسیاری وزاری',
          title: qq.question.slice(0, 88),
          subtitle: `${qq.yearTag} • بەندی ${qq.chapterId}`,
          onOpen: () => {
            setSearchOpen(false);
            navigate('predictions');
          },
        });
      }
    }
    return results.slice(0, 14);
  }, [searchQuery]);

  const cycleAmbient = () => {
    const order: AmbientMode[] = ['off', 'rain', 'brown', 'alpha'];
    const next = order[(order.indexOf(progress.ambientMode) + 1) % order.length];
    updateProgress((p) => ({ ...p, ambientMode: next }));
    const labels: Record<AmbientMode, string> = {
      off: 'دەنگی ژینگەیی: کوژاوە',
      rain: 'دەنگی بارانی هێمن چالاک کرا',
      brown: 'دەنگی سەرنج (Brown Noise) چالاک کرا',
      alpha: 'شەپۆلی ئەلفا بۆ تەرکیز چالاک کرا',
    };
    showToast(labels[next]);
  };

  return (
    <div className={`app-shell ${progress.sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="no-print"
          onClick={() => setMobileMenuOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 45 }}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar no-print ${progress.sidebarCollapsed ? 'collapsed' : ''} ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="brand-box">
          <div className="brand-icon">
            <FlaskConical size={22} />
          </div>
          <div className="brand-text" style={{ minWidth: 0 }}>
            <div className="brand-title">کیمیای پۆلی ١٢</div>
            <div className="brand-sub">کوردستان • وزاری ٢٠٢٦–٢٠٢٧</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <span className="offline-pill">
            <WifiOff size={12} /> ١٠٠٪ ئۆفلاین (بەندی ٧ و ٨ تەرکن)
          </span>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="nav-section-label" style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-muted)', padding: '0 10px 6px' }}>
                {group.label}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {group.items.map((item) => {
                  const active = tab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      className={`nav-btn ${active ? 'active' : ''}`}
                      onClick={() => navigate(item.key)}
                      title={item.label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        padding: '9px 11px',
                        borderRadius: 'var(--radius-sm)',
                        background: active ? 'var(--accent-soft)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--text-secondary)',
                        borderRight: active ? '3px solid var(--accent)' : '3px solid transparent',
                        fontWeight: active ? 800 : 600,
                        fontSize: 13.3,
                        textAlign: 'right',
                        width: '100%',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                        <span className="nav-icon" style={{ display: 'inline-flex', flexShrink: 0 }}>{item.icon}</span>
                        <span className="nav-label" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="nav-badge" style={{ fontSize: 10.5, padding: '1px 7px', borderRadius: 99, background: active ? 'var(--accent)' : 'var(--surface-chip)', color: active ? '#061014' : 'var(--text-muted)', fontWeight: 800 }}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer-note" style={{ marginTop: 14, padding: '10px 11px', borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)', fontSize: 11.5, color: 'var(--text-muted)' }}>
          پلاتفۆڕمی ئۆفلاینی کیمیای پۆلی ١٢ • {FLASHCARDS.length} فلاش کارت • {ALL_QUESTIONS.length} پرسیار
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, height: '100vh', overflow: 'hidden' }}>
        {/* TOPBAR */}
        <header
          className="topbar no-print"
          style={{
            height: 60,
            padding: '0 18px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-topbar)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexShrink: 0,
            zIndex: 30,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn btn-ghost mobile-only-btn"
              style={{ padding: 7 }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              title="مێنیو"
            >
              <Menu size={20} />
            </button>
            <button
              type="button"
              className="btn btn-ghost desktop-only-btn"
              style={{ padding: 7 }}
              onClick={() => updateProgress((p) => ({ ...p, sidebarCollapsed: !p.sidebarCollapsed }))}
              title="بچووککردنەوەی لیست"
            >
              {progress.sidebarCollapsed ? <PanelRightOpen size={19} /> : <PanelRightClose size={19} />}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 13px',
                borderRadius: 11,
                background: 'var(--bg-input)',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              <Search size={15} />
              <span>گەڕانی خێرا...</span>
              <kbd>Ctrl+K</kbd>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 7, position: 'relative' }}>
            <span className="pill pill-gold" style={{ fontSize: 12, padding: '4px 10px' }}>
              <Flame size={13} /> {progress.streakDays} ڕۆژ • {progress.xp} XP
            </span>

            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '6px 11px', fontSize: 12.5 }}
              onClick={() => setToolsOpen(true)}
              title="ژمێرەری pH و تەختەی شیکار (Ctrl+T)"
            >
              <Wrench size={15} />
              <span className="desktop-only-label">ئامرازەکان</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 7 }}
              onClick={cycleAmbient}
              title="دەنگی ژینگەیی بۆ تەرکیز (باران / ئەلفا)"
            >
              {progress.ambientMode === 'rain' ? (
                <CloudRain size={18} color="var(--accent)" />
              ) : progress.ambientMode === 'brown' ? (
                <Waves size={18} color="var(--accent)" />
              ) : progress.ambientMode === 'alpha' ? (
                <Radio size={18} color="var(--accent)" />
              ) : (
                <CloudRain size={18} opacity={0.5} />
              )}
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 7 }}
              onClick={() => updateProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
              title="دەنگی کلیک و ئەنجام"
            >
              {progress.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} opacity={0.5} />}
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 7 }}
              onClick={() =>
                updateProgress((p) => ({
                  ...p,
                  fontScale: p.fontScale >= 1.15 ? 0.92 : Number((p.fontScale + 0.08).toFixed(2)),
                }))
              }
              title="قەبارەی فۆنت"
            >
              <Type size={17} />
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              style={{
                padding: 7,
                color: isTvMode ? 'var(--accent-gold)' : undefined,
                background: isTvMode ? 'rgba(251, 191, 36, 0.14)' : undefined,
              }}
              onClick={() => {
                setIsTvMode((v) => {
                  const next = !v;
                  showToast(next ? 'دۆخی تەلەفزیۆنی زیرەک (ڕیمۆت کۆنتڕۆڵ) چالاک کرا' : 'دۆخی ئاسایی چالاک کرا');
                  return next;
                });
              }}
              title="دۆخی تەلەفزیۆنی زیرەک (Smart TV Mode)"
            >
              <Tv size={18} />
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 7 }}
              onClick={() => setThemeMenuOpen((v) => !v)}
              title="گۆڕینی ڕووکار (Theme)"
            >
              <Palette size={18} />
            </button>

            {themeMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 48,
                  left: 0,
                  width: 220,
                  padding: 10,
                  borderRadius: 14,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  zIndex: 100,
                }}
              >
                {THEME_OPTIONS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      updateProgress((p) => ({ ...p, theme: t.id }));
                      setThemeMenuOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      borderRadius: 10,
                      background: progress.theme === t.id ? 'var(--accent-soft)' : 'var(--bg-input)',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 16, height: 16, borderRadius: '50%', background: t.bg, border: `2px solid ${t.accent}` }} />
                      {t.label}
                    </span>
                    {progress.theme === t.id && <Check size={15} color="var(--accent)" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* PAGE CONTENT AREA */}
        <main ref={mainScrollRef} className="main-content" style={{ flex: 1, overflowY: 'auto', padding: '22px 24px 86px' }}>
          <div style={{ maxWidth: 1220, margin: '0 auto' }}>
            {tab === 'dashboard' && (
              <DashboardPage
                progress={progress}
                onNavigate={(t) => navigate(t as TabKey)}
                onOpenChapter={(chId) => {
                  setSelectedChapterId(chId);
                  setSelectedSectionId(null);
                  navigate('chapters');
                }}
                onExportBackup={handleExportBackup}
                onImportBackup={handleImportBackup}
              />
            )}

            {tab === 'chapters' && (
              <ChaptersPage
                selectedChapterId={selectedChapterId}
                selectedSectionId={selectedSectionId}
                progress={progress}
                onSelectChapter={setSelectedChapterId}
                onSelectSection={setSelectedSectionId}
                onToggleSectionComplete={handleToggleSectionComplete}
                onSaveNote={(secId, note) =>
                  updateProgress((p) => ({ ...p, sectionNotes: { ...p.sectionNotes, [secId]: note } }))
                }
                onToggleFeynman={(secId) =>
                  updateProgress((p) => ({
                    ...p,
                    feynmanChecked: p.feynmanChecked.includes(secId)
                      ? p.feynmanChecked.filter((s) => s !== secId)
                      : [...p.feynmanChecked, secId],
                  }))
                }
                onAwardXp={(amt) => updateProgress((p) => ({ ...p, xp: p.xp + amt }))}
                onOpenDiagram={(id) => {
                  setFocusDiagramId(id);
                  navigate('diagrams');
                }}
                onOpenSimulation={(id) => {
                  setFocusSimId(id);
                  navigate('motion');
                }}
              />
            )}

            {tab === 'foundations' && <ChemFoundationsPage />}
            {tab === 'equations' && <EquationsAndTablesPage />}

            {tab === 'diagrams' && (
              <DiagramsPage
                initialDiagramId={focusDiagramId}
                soundEnabled={progress.soundEnabled}
                onAwardXp={(amt) => updateProgress((p) => ({ ...p, xp: p.xp + amt }))}
              />
            )}

            {tab === 'motion' && (
              <MotionLabPage initialSimId={focusSimId} soundEnabled={progress.soundEnabled} />
            )}

            {tab === 'solver' && <ChemSolverPage />}

            {tab === 'flashcards' && (
              <FlashcardsPage
                progress={progress}
                onRateCard={handleRateCard}
                onFinishBlitz={handleFinishBlitz}
              />
            )}

            {tab === 'predictions' && (
              <WizariAndPredictionsPage
                progress={progress}
                onToggleBookmark={(qId) =>
                  updateProgress((p) => ({
                    ...p,
                    bookmarkedQuestions: p.bookmarkedQuestions.includes(qId)
                      ? p.bookmarkedQuestions.filter((id) => id !== qId)
                      : [...p.bookmarkedQuestions, qId],
                  }))
                }
                onAwardXp={(amt) => updateProgress((p) => ({ ...p, xp: p.xp + amt }))}
                onStartPredictedExam={() => {
                  setAutoStartPredictedExam(true);
                  navigate('exam');
                }}
              />
            )}

            {tab === 'exam' && (
              <ExamSimulatorPage
                progress={progress}
                autoStartPredicted={autoStartPredictedExam}
                onConsumeAutoStart={() => setAutoStartPredictedExam(false)}
                onFinishExam={handleFinishExam}
              />
            )}

            {tab === 'planner' && (
              <StudyPlannerPage
                progress={progress}
                onUpdatePlanner={(patch) => updateProgress((p) => ({ ...p, ...patch }))}
                onOpenSection={(chId, secId) => {
                  setSelectedChapterId(chId);
                  setSelectedSectionId(secId);
                  navigate('chapters');
                }}
              />
            )}
          </div>
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <nav className="mobile-bottom-nav no-print">
          {[
            { key: 'dashboard' as TabKey, label: 'سەرەکی', icon: <Home size={18} /> },
            { key: 'chapters' as TabKey, label: 'بەندەکان', icon: <BookOpen size={18} /> },
            { key: 'diagrams' as TabKey, label: 'وێنە HD', icon: <ImageIcon size={18} /> },
            { key: 'flashcards' as TabKey, label: 'فلاش کارت', icon: <Layers size={18} /> },
            { key: 'predictions' as TabKey, label: 'پێشبینی', icon: <Sparkles size={18} /> },
          ].map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => navigate(m.key)}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                color: tab === m.key ? 'var(--accent)' : 'var(--text-muted)',
                fontSize: 10.5,
                fontWeight: tab === m.key ? 800 : 600,
              }}
            >
              {m.icon}
              <span>{m.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="no-print tv-modal-scope"
          role="dialog"
          onClick={() => setSearchOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 160, background: 'rgba(4, 10, 15, 0.72)', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 70 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: '92%', maxWidth: 620, borderRadius: 18, background: 'var(--bg-card)', border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
              <Search size={18} color="var(--accent)" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بگەڕێ لە هەموو کەرت، هاوکێشە، وێنەی HD و پرسیارە وزارییەکاندا..."
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 15 }}
              />
              <button className="btn btn-ghost" onClick={() => setSearchOpen(false)}><X size={17} /></button>
            </div>
            <div style={{ maxHeight: 380, overflowY: 'auto', padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {searchQuery.trim().length < 2 ? (
                <div style={{ padding: 24, textAlign: 'center', fontSize: 13.5, color: 'var(--text-muted)' }}>
                  لانیکەم ٢ پیت بنووسە (وەک: سەنگاندن، هابەر، تێفلۆن، Ksp، ئایزۆمەر، فینۆڵفثالین)...
                </div>
              ) : searchResults.length === 0 ? (
                <div style={{ padding: 24, textAlign: 'center', fontSize: 13.5, color: 'var(--text-muted)' }}>
                  هیچ ئەنجامێک نەدۆزرایەوە.
                </div>
              ) : (
                searchResults.map((res, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={res.onOpen}
                    style={{
                      padding: '10px 13px',
                      borderRadius: 11,
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      textAlign: 'right',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13.8 }}>{res.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{res.subtitle}</div>
                    </div>
                    <span className="pill pill-emerald" style={{ fontSize: 11, flexShrink: 0 }}>{res.type}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Study Tools Drawer */}
      <StudyToolsDrawer open={toolsOpen} onClose={() => setToolsOpen(false)} />

      {/* Smart TV Remote Hint Strip */}
      {isTvMode && (
        <div className="tv-remote-bar no-print" dir="rtl">
          <span className="tv-remote-chip">
            <span className="tv-remote-key">▲▼◀▶</span> جووڵە
          </span>
          <span className="tv-remote-chip">
            <span className="tv-remote-key">OK</span> هەڵبژاردن
          </span>
          <span className="tv-remote-chip">
            <span className="tv-remote-key">BACK</span> گەڕانەوە
          </span>
          <span className="tv-remote-chip">
            <span className="tv-remote-key">CH ±</span> گۆڕینی بەش
          </span>
          <span className="tv-remote-chip">
            <span className="tv-remote-key">1–4</span> وەڵامی خێرا
          </span>
          <span className="tv-remote-chip" style={{ color: '#fbbf24' }}>
            SMART TV • ١٠٠٪ ئۆفلاین
          </span>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className="no-print"
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 220,
            padding: '10px 20px',
            borderRadius: 99,
            background: '#059669',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 13.5,
            boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
