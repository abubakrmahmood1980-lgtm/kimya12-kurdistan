import React, { useMemo } from 'react';
import {
  Flame,
  Star,
  Trophy,
  Crown,
  Sparkles,
  CheckCircle2,
  Lock,
  BookOpen,
  Image as ImageIcon,
  Layers,
  Zap,
  Award,
  PenTool,
  Compass,
  Shield,
  Target,
  Play,
  FlaskConical,
  Ban,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { FLASHCARDS } from '../data/flashcards';
import { ChapterId, UserProgress } from '../types';
import { playClick } from '../utils/soundEngine';

export interface LearningAdventureMapProps {
  progress: UserProgress;
  onOpenChapter: (chId: ChapterId) => void;
}

interface RankDef {
  level: number;
  title: string;
  minXp: number;
  color: string;
  gradient: string;
}

const STUDENT_RANKS: RankDef[] = [
  {
    level: 1,
    title: 'شاگردی کیمیا',
    minXp: 0,
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #059669, #10b981)',
  },
  {
    level: 2,
    title: 'لێکۆڵەری تاقیگە',
    minXp: 200,
    color: '#2dd4bf',
    gradient: 'linear-gradient(135deg, #0d9488, #2dd4bf)',
  },
  {
    level: 3,
    title: 'شارەزای هاوکێشەکان',
    minXp: 500,
    color: '#38bdf8',
    gradient: 'linear-gradient(135deg, #0284c7, #38bdf8)',
  },
  {
    level: 4,
    title: 'پاڵەوانی کیمیای ١٢',
    minXp: 1000,
    color: '#fb923c',
    gradient: 'linear-gradient(135deg, #ea580c, #fb923c)',
  },
  {
    level: 5,
    title: 'ئەستێرەی ١٠٠ی وزاری',
    minXp: 1800,
    color: '#fbbf24',
    gradient: 'linear-gradient(135deg, #d97706, #fbbf24)',
  },
];

interface MapNodeCoord {
  chId: ChapterId;
  xPct: number;
  yPx: number;
  kurdishNum: string;
}

// 8-Chapter Serpentine Path (Row 1 RTL: Ch1 -> Ch4, Row 2 LTR: Ch5 -> Ch6 -> Ch9 -> Ch10; Ch7 & 8 omitted!)
const MAP_COORDS: MapNodeCoord[] = [
  { chId: 1, xPct: 87, yPx: 96, kurdishNum: '١' },
  { chId: 2, xPct: 62, yPx: 96, kurdishNum: '٢' },
  { chId: 3, xPct: 38, yPx: 96, kurdishNum: '٣' },
  { chId: 4, xPct: 13, yPx: 96, kurdishNum: '٤' },
  { chId: 5, xPct: 13, yPx: 282, kurdishNum: '٥' },
  { chId: 6, xPct: 38, yPx: 282, kurdishNum: '٦' },
  { chId: 9, xPct: 64, yPx: 282, kurdishNum: '٩' },
  { chId: 10, xPct: 87, yPx: 282, kurdishNum: '١٠' },
];

interface BadgeItem {
  id: string;
  title: string;
  desc: string;
  progressRatio: string;
  progressUnit: string;
  unlocked: boolean;
  accent: string;
  icon: React.ReactNode;
}

export const LearningAdventureMap: React.FC<LearningAdventureMapProps> = ({
  progress,
  onOpenChapter,
}) => {
  const soundEnabled = progress.soundEnabled ?? true;
  const xp = progress.xp ?? 0;
  const streakDays = Math.max(1, progress.streakDays ?? 1);
  const completedSections = progress.completedSections ?? [];
  const cardStates = progress.cardStates ?? {};
  const examHistory = progress.examHistory ?? [];
  const feynmanChecked = progress.feynmanChecked ?? [];
  const sectionNotes = progress.sectionNotes ?? {};
  const blitzHighScore = progress.blitzHighScore ?? 0;
  const storedBadges = progress.unlockedBadges ?? [];

  const rankInfo = useMemo(() => {
    let idx = 0;
    for (let i = STUDENT_RANKS.length - 1; i >= 0; i--) {
      if (xp >= STUDENT_RANKS[i].minXp) {
        idx = i;
        break;
      }
    }
    const current = STUDENT_RANKS[idx];
    const next = STUDENT_RANKS[idx + 1] ?? null;
    const pct = next
      ? Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100)))
      : 100;
    const remainingToNext = next ? Math.max(0, next.minXp - xp) : 0;
    return { current, next, pct, remainingToNext };
  }, [xp]);

  const chapterStats = useMemo(() => {
    return CHAPTERS.map((ch) => {
      const done = ch.sections.filter((s) => completedSections.includes(s.id)).length;
      const total = ch.sections.length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const stars = pct === 100 ? 3 : pct >= 50 ? 2 : pct > 0 ? 1 : 0;
      return { ch, done, total, pct, stars };
    });
  }, [completedSections]);

  const nextRecommendedId: ChapterId = useMemo(() => {
    const firstIncomplete = chapterStats.find((s) => s.pct < 100);
    return firstIncomplete ? firstIncomplete.ch.id : 6;
  }, [chapterStats]);

  const allCompleted = useMemo(
    () => chapterStats.every((s) => s.pct === 100),
    [chapterStats]
  );

  const totalSections = useMemo(
    () => CHAPTERS.reduce((sum, ch) => sum + ch.sections.length, 0),
    []
  );
  const overallCompletionRatio =
    totalSections > 0 ? Math.min(1, completedSections.length / totalSections) : 0;

  const badges: BadgeItem[] = useMemo(() => {
    const isChDone = (id: ChapterId) => {
      const st = chapterStats.find((s) => s.ch.id === id);
      return st ? st.pct === 100 : false;
    };

    const acidBaseDone = [1, 2, 3].filter((id) => isChDone(id as ChapterId)).length;
    const thermoKinDone = [4, 5, 6].filter((id) => isChDone(id as ChapterId)).length;
    const organicDone = [9, 10].filter((id) => isChDone(id as ChapterId)).length;

    const diagramCardsReviewed = FLASHCARDS.filter(
      (c) => c.category === 'diagram' && (cardStates[c.id]?.repetitions ?? 0) >= 1
    ).length;
    const diagramScore = Math.max(diagramCardsReviewed, feynmanChecked.length);

    const masteredCards = Object.values(cardStates).filter((s) => s.repetitions >= 2).length;
    const bestExam = examHistory.reduce((mx, e) => Math.max(mx, e.percentage), 0);
    const noteCount = Object.values(sectionNotes).filter((v) => v && v.trim().length > 0).length;

    const has = (id: string, cond: boolean) => cond || storedBadges.includes(id);

    return [
      {
        id: 'first-section',
        title: 'یەکەم هەنگاوی تاقیگە',
        desc: 'تەواوکردنی یەکەم کەرتی کیمیای ١٢',
        progressRatio: `${Math.min(1, completedSections.length)}/1`,
        progressUnit: 'کەرت',
        unlocked: has('first-section', completedSections.length >= 1),
        accent: '#10b981',
        icon: <Compass size={19} />,
      },
      {
        id: 'ch1-3-master',
        title: 'پاڵەوانی گیراوە و ترش–تفت',
        desc: 'تەواوکردنی بەندەکانی ١، ٢ و ٣',
        progressRatio: `${acidBaseDone}/3`,
        progressUnit: 'بەند',
        unlocked: has('ch1-3-master', acidBaseDone === 3),
        accent: '#06b6d4',
        icon: <Shield size={19} />,
      },
      {
        id: 'ch4-6-master',
        title: 'شارەزای گەرمی، خێرایی و هاوسەنگی',
        desc: 'تەواوکردنی بەندەکانی ٤، ٥ و ٦',
        progressRatio: `${thermoKinDone}/3`,
        progressUnit: 'بەند',
        unlocked: has('ch4-6-master', thermoKinDone === 3),
        accent: '#f59e0b',
        icon: <Target size={19} />,
      },
      {
        id: 'organic-king',
        title: 'پاشای کیمیای ئەندامی',
        desc: 'تەواوکردنی بەندەکانی ٩ و ١٠ (٢٤٪ی وزاری)',
        progressRatio: `${organicDone}/2`,
        progressUnit: 'بەند',
        unlocked: has('organic-king', organicDone === 2),
        accent: '#ec4899',
        icon: <Crown size={19} />,
      },
      {
        id: 'all-chem-master',
        title: 'تەواوکاری پڕۆگرام (٨ بەندەکە)',
        desc: 'تەواوکردنی هەموو ٢٣ کەرتەکە (جگە لە ٧ و ٨)',
        progressRatio: `${completedSections.length}/${totalSections}`,
        progressUnit: 'کەرت',
        unlocked: has('all-chem-master', totalSections > 0 && completedSections.length >= totalSections),
        accent: '#fbbf24',
        icon: <Trophy size={19} />,
      },
      {
        id: 'diagram-pro',
        title: 'پسپۆڕی وێنە HDکان',
        desc: 'پێداچوونەوەی ٥ وێنەی کتێب یان فاینمان',
        progressRatio: `${Math.min(5, diagramScore)}/5`,
        progressUnit: 'وێنە',
        unlocked: has('diagram-pro', diagramScore >= 5),
        accent: '#2dd4bf',
        icon: <ImageIcon size={19} />,
      },
      {
        id: 'flashcard-master',
        title: 'شارەزای فلاش کارت',
        desc: 'شارەزابوون لە ١٥ فلاش کارتی زیرەک',
        progressRatio: `${Math.min(15, masteredCards)}/15`,
        progressUnit: 'کارت',
        unlocked: has('flashcard-master', masteredCards >= 15),
        accent: '#34d399',
        icon: <Layers size={19} />,
      },
      {
        id: 'blitz-champion',
        title: 'پاڵەوانی Speed Blitz',
        desc: 'تۆمارکردنی ١٠٠+ خاڵ لە ٦٠ چرکەدا',
        progressRatio: `${Math.min(100, blitzHighScore)}/100`,
        progressUnit: 'خاڵ',
        unlocked: has('blitz-champion', blitzHighScore >= 100),
        accent: '#fb923c',
        icon: <Zap size={19} />,
      },
      {
        id: 'wizari-ace',
        title: 'ئەستێرەی ٩٠٪+ وزاری',
        desc: 'بەدەستهێنانی ٩٠٪+ لە تاقیکردنەوە',
        progressRatio: `${bestExam}%/90%`,
        progressUnit: '',
        unlocked: has('wizari-ace', bestExam >= 90),
        accent: '#10b981',
        icon: <Award size={19} />,
      },
      {
        id: 'note-taker',
        title: 'تێبینینووسە زیرەکەکە',
        desc: 'نووسینی تێبینی تایبەت لە ٣ کەرتدا',
        progressRatio: `${Math.min(3, noteCount)}/3`,
        progressUnit: 'تێبینی',
        unlocked: has('note-taker', noteCount >= 3),
        accent: '#a78bfa',
        icon: <PenTool size={19} />,
      },
    ];
  }, [
    chapterStats,
    completedSections.length,
    totalSections,
    cardStates,
    feynmanChecked.length,
    examHistory,
    sectionNotes,
    blitzHighScore,
    storedBadges,
  ]);

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const ROAD_PATH = 'M 870 96 L 620 96 L 380 96 L 130 96 C 28 96, 28 282, 130 282 L 380 282 L 640 282 L 870 282';
  const ROAD_TOTAL_LEN = 1820;
  const activeRoadLen =
    overallCompletionRatio === 0
      ? 72
      : Math.max(90, Math.round(ROAD_TOTAL_LEN * overallCompletionRatio));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <style>{`
        @keyframes adventurePulseRing {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.55); }
          70% { box-shadow: 0 0 0 14px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        .adventure-next-node {
          animation: adventurePulseRing 2s infinite;
        }
        .adventure-node-btn:hover {
          transform: translateY(-4px) scale(1.04);
        }
      `}</style>

      {/* 1. Student Rank & XP Header Card */}
      <div
        className="card"
        style={{
          padding: '24px 26px',
          borderTop: `3px solid ${rankInfo.current.color}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 15,
                background: rankInfo.current.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 800,
                boxShadow: `0 6px 18px ${rankInfo.current.color}38`,
                flexShrink: 0,
              }}
            >
              {rankInfo.current.level === 5 ? <Crown size={26} /> : <FlaskConical size={25} />}
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '2px 10px',
                    borderRadius: 99,
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  ئاستی {rankInfo.current.level} لە ٥
                </span>
                <span dir="ltr" style={{ fontSize: 13.5, fontWeight: 800, color: rankInfo.current.color }}>
                  {xp} XP
                </span>
              </div>
              <h2 style={{ fontSize: 20, marginTop: 4 }}>{rankInfo.current.title}</h2>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 14px',
                borderRadius: 12,
                background: 'var(--bg-input)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                fontWeight: 700,
                fontSize: 13.5,
              }}
            >
              <Flame size={16} color="var(--accent-orange)" />
              <span dir="ltr" style={{ fontWeight: 800, color: 'var(--accent-orange)' }}>
                {streakDays}
              </span>
              <span>ڕۆژ بەردەوامی</span>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 14px',
                borderRadius: 12,
                background: 'var(--bg-input)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                fontWeight: 700,
                fontSize: 13.5,
              }}
            >
              <Trophy size={16} color="var(--accent-gold)" />
              <span dir="ltr" style={{ fontWeight: 800, color: 'var(--accent-gold)' }}>
                {unlockedCount}/10
              </span>
              <span>نیشانە</span>
            </div>
          </div>
        </div>

        {/* XP Progress Track */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              marginBottom: 7,
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <span>
              {rankInfo.next ? (
                <>
                  پلەی داهاتوو: <strong style={{ color: 'var(--text-primary)' }}>{rankInfo.next.title}</strong>{' '}
                  (<span dir="ltr" style={{ fontWeight: 700 }}>{rankInfo.remainingToNext} XP</span> ماوە)
                </>
              ) : (
                'گەیشتیتە بەرزترین پلە — ئەستێرەی ١٠٠ی وزاری!'
              )}
            </span>
            <strong dir="ltr" style={{ color: 'var(--text-primary)' }}>
              {rankInfo.pct}%
            </strong>
          </div>
          <div className="progress-track" style={{ height: 10 }}>
            <div
              className="progress-fill"
              style={{
                width: `${Math.max(4, rankInfo.pct)}%`,
                background: rankInfo.current.gradient,
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 10,
            paddingTop: 12,
            borderTop: '1px solid var(--border)',
            flexWrap: 'wrap',
          }}
        >
          {STUDENT_RANKS.map((r) => {
            const reached = xp >= r.minXp;
            return (
              <span
                key={r.level}
                style={{
                  fontSize: 12,
                  fontWeight: reached ? 700 : 500,
                  color: reached ? 'var(--text-primary)' : 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                {reached ? <CheckCircle2 size={13} color={r.color} /> : <Lock size={11} />}
                <span>{r.title}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* 2. Winding 8-Chapter Chemistry Mastery Map */}
      <div className="card" style={{ padding: '24px 26px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <h2 style={{ fontSize: 18.5, display: 'flex', alignItems: 'center', gap: 9 }}>
              <BookOpen size={20} color="var(--accent)" />
              نەخشەی گەشتی کیمیای ١٢ (بەندەکانی ١–٦، ٩، ١٠)
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
              لە بەندی یەکەمەوە دەستپێبکە؛ بەندەکانی ٧ و ٨ تەرک کراون و هەر ٨ بەندەکەی تر ١٠٠٪ی تاقیکردنەوەی وزاری پێکدەهێنن.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ padding: '9px 18px', fontSize: 13 }}
            onClick={() => {
              playClick(soundEnabled);
              onOpenChapter(nextRecommendedId);
            }}
          >
            <Play size={15} />
            {allCompleted
              ? 'پێداچوونەوەی بەندی ٦ (١٤٪)'
              : `بەردەوامبە لە بەندی ${nextRecommendedId}`}
          </button>
        </div>

        <div style={{ overflowX: 'auto', paddingBottom: 6 }}>
          <div
            dir="ltr"
            style={{
              position: 'relative',
              minWidth: 780,
              height: 410,
              borderRadius: 16,
              background:
                'radial-gradient(circle at 82% 24%, rgba(16,185,129,0.08), transparent 46%), var(--bg-input)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 1000 400"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                direction: 'ltr',
                pointerEvents: 'none',
              }}
            >
              <defs>
                <linearGradient id="chemRoadGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>

              <path
                d={ROAD_PATH}
                fill="none"
                stroke="rgba(148, 163, 184, 0.16)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="rgba(148, 163, 184, 0.35)"
                strokeWidth="3.5"
                strokeDasharray="10 10"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="url(#chemRoadGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${activeRoadLen} ${ROAD_TOTAL_LEN}`}
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Omitted Chapters 7 & 8 Marker Badge between Ch 6 and Ch 9 */}
            <div
              dir="rtl"
              style={{
                position: 'absolute',
                left: '51%',
                top: 234,
                transform: 'translate(-50%, 0)',
                zIndex: 4,
                padding: '3px 10px',
                borderRadius: 99,
                background: 'rgba(244, 63, 94, 0.16)',
                border: '1px dashed rgba(244, 63, 94, 0.55)',
                color: '#fda4af',
                fontSize: 10.5,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                whiteSpace: 'nowrap',
              }}
            >
              <Ban size={11} />
              بەندی ٧ و ٨ تەرکن
            </div>

            {MAP_COORDS.map((coord) => {
              const stat = chapterStats.find((s) => s.ch.id === coord.chId);
              if (!stat) return null;
              const { ch, done, total, pct, stars } = stat;
              const isNext = !allCompleted && ch.id === nextRecommendedId;
              const isMastered = pct === 100;
              const isHighWeight = ch.id === 2 || ch.id === 6;

              const nodeSize = isHighWeight ? 74 : 68;
              const ringR = 29;
              const ringCirc = 2 * Math.PI * ringR;
              const ringOffset = ringCirc * (1 - pct / 100);

              return (
                <div
                  key={ch.id}
                  style={{
                    position: 'absolute',
                    left: `${coord.xPct}%`,
                    top: coord.yPx,
                    transform: 'translate(-50%, 0)',
                    width: 170,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    zIndex: isNext ? 6 : 3,
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      marginTop: -(nodeSize / 2),
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    {isNext ? (
                      <div
                        dir="rtl"
                        style={{
                          position: 'absolute',
                          bottom: '100%',
                          marginBottom: 6,
                          padding: '2px 10px',
                          borderRadius: 99,
                          background: 'linear-gradient(135deg, #059669, #10b981)',
                          color: '#ffffff',
                          fontSize: 10.5,
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                          boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
                        }}
                      >
                        بەندی داهاتووت ★
                      </div>
                    ) : isHighWeight ? (
                      <div
                        dir="rtl"
                        style={{
                          position: 'absolute',
                          bottom: '100%',
                          marginBottom: 6,
                          padding: '2px 9px',
                          borderRadius: 99,
                          background: 'rgba(251, 191, 36, 0.20)',
                          border: '1px solid rgba(251, 191, 36, 0.55)',
                          color: 'var(--accent-gold)',
                          fontSize: 10.5,
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        ١٤٪ (٧ پرسیار)
                      </div>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => {
                        playClick(soundEnabled);
                        onOpenChapter(ch.id);
                      }}
                      className={`adventure-node-btn ${isNext ? 'adventure-next-node' : ''}`}
                      title={`${ch.numberLabel}: ${ch.title}`}
                      style={{
                        position: 'relative',
                        width: nodeSize,
                        height: nodeSize,
                        borderRadius: '50%',
                        background: 'var(--bg-card)',
                        border: `2px solid ${
                          isMastered
                            ? '#34d399'
                            : isNext
                              ? '#10b981'
                              : isHighWeight
                                ? '#fbbf24'
                                : 'var(--border-strong)'
                        }`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: isMastered
                          ? '0 0 20px rgba(52, 211, 153, 0.35)'
                          : isNext
                            ? '0 0 22px rgba(16, 185, 129, 0.4)'
                            : '0 8px 18px rgba(0, 0, 0, 0.28)',
                        transition: 'transform 0.18s ease',
                      }}
                    >
                      <svg
                        width={nodeSize}
                        height={nodeSize}
                        viewBox="0 0 70 70"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          direction: 'ltr',
                          transform: 'rotate(-90deg)',
                        }}
                      >
                        <circle
                          cx="35"
                          cy="35"
                          r={ringR}
                          fill="none"
                          stroke="rgba(148, 163, 184, 0.16)"
                          strokeWidth="4.5"
                        />
                        <circle
                          cx="35"
                          cy="35"
                          r={ringR}
                          fill="none"
                          stroke={isMastered ? '#34d399' : ch.color}
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeDasharray={ringCirc}
                          strokeDashoffset={ringOffset}
                        />
                      </svg>

                      <div
                        style={{
                          width: isHighWeight ? 50 : 46,
                          height: isHighWeight ? 50 : 46,
                          borderRadius: '50%',
                          background:
                            isMastered || isNext || pct > 0 ? ch.accentGradient : 'var(--bg-elevated)',
                          color:
                            isMastered || isNext || pct > 0 ? '#061014' : 'var(--text-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: 18,
                          zIndex: 1,
                        }}
                      >
                        {isMastered ? <CheckCircle2 size={22} /> : coord.kurdishNum}
                      </div>
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: 3, marginTop: 5 }}>
                    {[1, 2, 3].map((sIdx) => {
                      const filled = sIdx <= stars;
                      return (
                        <Star
                          key={sIdx}
                          size={13}
                          color={filled ? '#fbbf24' : 'rgba(148, 163, 184, 0.45)'}
                          fill={filled ? '#fbbf24' : 'none'}
                        />
                      );
                    })}
                  </div>

                  <div
                    dir="rtl"
                    style={{
                      textAlign: 'center',
                      marginTop: 4,
                      padding: '4px 9px',
                      borderRadius: 10,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      maxWidth: 164,
                      width: '100%',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {ch.numberLabel}: {ch.title}
                    </div>
                    <div
                      style={{
                        fontSize: 10.5,
                        color: 'var(--text-secondary)',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <span dir="ltr">{done}/{total}</span>
                      <span>کەرت</span>
                      <span style={{ opacity: 0.4 }}>•</span>
                      <span dir="ltr">{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. 10 Unlockable Achievement Badges */}
      <div className="card" style={{ padding: '24px 26px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div>
            <h2 style={{ fontSize: 18, display: 'flex', alignItems: 'center', gap: 9 }}>
              <Trophy size={19} color="var(--accent-gold)" />
              ١٠ نیشانەی دەستکەوتەکان (Achievements)
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
              هەرچەند کەرتەکان، فلاش کارتەکان، چالێنجی خێرایی، تێبینییەکان و تاقیکردنەوەکان تەواو بکەیت، نیشانە نوێیەکان دەکرێنەوە.
            </p>
          </div>
          <span
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              padding: '6px 13px',
              borderRadius: 10,
              background: 'var(--bg-input)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <strong dir="ltr" style={{ color: 'var(--accent-gold)' }}>
              {unlockedCount}/10
            </strong>{' '}
            کراوەتەوە
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
            gap: 14,
          }}
        >
          {badges.map((badge) => (
            <div
              key={badge.id}
              style={{
                padding: '15px 16px',
                borderRadius: 14,
                background: 'var(--bg-input)',
                border: badge.unlocked
                  ? `1.5px solid ${badge.accent}`
                  : '1px solid var(--border)',
                opacity: badge.unlocked ? 1 : 0.84,
                display: 'flex',
                flexDirection: 'column',
                gap: 11,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: badge.unlocked ? `${badge.accent}20` : 'var(--bg-elevated)',
                    color: badge.unlocked ? badge.accent : 'var(--text-muted)',
                    border: badge.unlocked
                      ? `1px solid ${badge.accent}55`
                      : '1px solid var(--border)',
                    flexShrink: 0,
                  }}
                >
                  {badge.icon}
                </div>

                {badge.unlocked ? (
                  <span className="pill pill-emerald" style={{ fontSize: 11, padding: '3px 9px' }}>
                    ✓ کرایەوە
                  </span>
                ) : (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: 99,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Lock size={10} />
                    <span dir="ltr">{badge.progressRatio}</span>
                    {badge.progressUnit && <span>{badge.progressUnit}</span>}
                  </span>
                )}
              </div>

              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.45 }}>
                  {badge.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.6 }}>
                  {badge.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
