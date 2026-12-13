import React, { useMemo } from 'react';
import {
  BookOpen,
  Image as ImageIcon,
  Layers,
  Sparkles,
  Award,
  FlaskConical,
  AlertTriangle,
  Download,
  Upload,
  FileText,
  PlayCircle,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Ban,
} from 'lucide-react';
import { CHAPTERS, OMITTED_CHAPTERS_NOTICE } from '../data/chapters';
import { DIAGRAMS_META } from '../data/diagramsMeta';
import { FLASHCARDS } from '../data/flashcards';
import { ALL_QUESTIONS, PREDICTED_2026_2027, WIZARI_CHAPTER_BLUEPRINT } from '../data/questions';
import { LearningAdventureMap } from '../components/LearningAdventureMap';
import { ChapterId, UserProgress } from '../types';
import { exportOrPrint } from '../utils/storage';

interface DashboardPageProps {
  progress: UserProgress;
  onNavigate: (tab: string) => void;
  onOpenChapter: (chId: ChapterId) => void;
  onExportBackup: () => void;
  onImportBackup: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  onNavigate,
  onOpenChapter,
  onExportBackup,
  onImportBackup,
}) => {
  const totalSections = useMemo(
    () => CHAPTERS.reduce((sum, ch) => sum + ch.sections.length, 0),
    []
  );
  const completedCount = progress.completedSections.length;
  const completionPct = Math.round((completedCount / Math.max(1, totalSections)) * 100);

  const dueCardsCount = useMemo(() => {
    const now = Date.now();
    return FLASHCARDS.filter((c) => {
      const st = progress.cardStates[c.id];
      return !st || st.nextReview <= now;
    }).length;
  }, [progress.cardStates]);

  const daysUntilExam = useMemo(() => {
    const target = new Date(progress.examTargetDate || '2027-06-05');
    const diff = Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }, [progress.examTargetDate]);

  const bestExamScore = useMemo(() => {
    if (progress.examHistory.length === 0) return null;
    return Math.max(...progress.examHistory.map((e) => e.percentage));
  }, [progress.examHistory]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Hero Banner */}
      <div
        className="card"
        style={{
          padding: '26px 28px',
          background:
            'linear-gradient(135deg, rgba(16, 185, 129, 0.16) 0%, rgba(6, 182, 212, 0.12) 52%, rgba(245, 158, 11, 0.08) 100%)',
          borderColor: 'rgba(16, 185, 129, 0.34)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 18 }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="pill pill-emerald">
                <FlaskConical size={13} /> ١٠٠٪ ئۆفلاین — بێ ئینتەرنێت
              </span>
              <span className="pill pill-gold">
                <Sparkles size={13} /> پێشبینییەکانی وزاری ٢٠٢٦–٢٠٢٧
              </span>
              <span className="pill pill-blue">
                ٨ بەندی تەواو • {totalSections} کەرت • {ALL_QUESTIONS.length} پرسیار
              </span>
            </div>
            <h1 style={{ fontSize: 27, marginBottom: 8 }}>
              پلاتفۆڕمی زیرەکی کیمیای پۆلی ١٢ی زانستی
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14.5, lineHeight: 1.85 }}>
              هەموو پڕۆگرامی فەرمی کیمیای پۆلی ١٢ (بەندەکانی ١ تا ٦ و ٩ و ١٠) لە سفرەوە بە سادەترین شێواز،
              هاوکێشە ڕوونەکان، ١٨ وێنەی دووبارەکێشراوی HD، ١٠ تاقیگەی مۆشنگرافی زیندوو، فلاش کارتی زیرەکی SM-2،
              پرسیارە وزارییەکان و پێشبینی وردی ساڵی ٢٠٢٦–٢٠٢٧ لە یەک شوێندا!
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 210 }}>
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 14,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>کاتی ماوە تا تاقیکردنەوەی وزاری</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent-gold)' }}>
                {daysUntilExam} <span style={{ fontSize: 14, fontWeight: 700 }}>ڕۆژ</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                بەرواری ئامانج: {progress.examTargetDate}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-primary" style={{ flex: 1, fontSize: 13 }} onClick={() => onNavigate('chapters')}>
                <BookOpen size={15} /> دەستپێبکە
              </button>
              <button className="btn btn-secondary" style={{ flex: 1, fontSize: 13 }} onClick={() => onNavigate('exam')}>
                <Award size={15} /> تاقیکردنەوە
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Explicit Omitted Chapters 7 & 8 Official Banner */}
      <div className="omission-banner">
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: 'rgba(244, 63, 94, 0.18)',
            border: '1px solid rgba(244, 63, 94, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fda4af',
            flexShrink: 0,
          }}
        >
          <Ban size={21} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: '#fda4af', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <AlertTriangle size={16} />
            {OMITTED_CHAPTERS_NOTICE.title}
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.75 }}>
            {OMITTED_CHAPTERS_NOTICE.detail}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
            {OMITTED_CHAPTERS_NOTICE.omittedList.map((o) => (
              <span
                key={o.number}
                style={{
                  fontSize: 12,
                  padding: '3px 10px',
                  borderRadius: 99,
                  background: 'rgba(244, 63, 94, 0.14)',
                  border: '1px solid rgba(244, 63, 94, 0.35)',
                  color: '#fecdd3',
                  fontWeight: 700,
                }}
              >
                ✕ {o.number}: {o.title} (تەرک کراوە)
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid-4">
        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>پێشکەوتنی پڕۆگرام</span>
            <CheckCircle2 size={18} color="var(--accent)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent)' }}>{completionPct}%</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
            {completedCount} لە {totalSections} کەرت تەواوکراوە
          </div>
          <div className="progress-track" style={{ height: 6 }}>
            <div className="progress-fill" style={{ width: `${completionPct}%` }} />
          </div>
        </div>

        <div className="card" style={{ padding: 18, cursor: 'pointer' }} onClick={() => onNavigate('flashcards')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>فلاش کارتی چاوەڕوان</span>
            <Layers size={18} color="var(--accent-2)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent-2)' }}>{dueCardsCount}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            لە کۆی {FLASHCARDS.length} کارتی زیرەک (SM-2)
          </div>
        </div>

        <div className="card" style={{ padding: 18, cursor: 'pointer' }} onClick={() => onNavigate('predictions')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>پێشبینی ٢٠٢٦–٢٠٢٧</span>
            <Sparkles size={18} color="var(--accent-gold)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent-gold)' }}>{PREDICTED_2026_2027.length}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            + {ALL_QUESTIONS.length - PREDICTED_2026_2027.length} پرسیاری ڕاستەقینەی وزاری
          </div>
        </div>

        <div className="card" style={{ padding: 18, cursor: 'pointer' }} onClick={() => onNavigate('exam')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>باشترین نمرەی تاقیکردنەوە</span>
            <Award size={18} color="#ec4899" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#ec4899' }}>
            {bestExamScore !== null ? `${bestExamScore}%` : '—'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {progress.examHistory.length} تاقیکردنەوەی ئەنجامدراو
          </div>
        </div>
      </div>

      {/* Quick Access Launchpad */}
      <div className="grid-4">
        {[
          { key: 'diagrams', title: '١٨ وێنەی HD کتێب', desc: 'دووبارەکێشراو بە خاڵی کارلێکی و کویز', icon: <ImageIcon size={20} />, color: '#10b981' },
          { key: 'motion', title: '١٠ تاقیگەی مۆشنگرافی', desc: 'سەنگاندن، لۆشاتلیێ، هاندەر و ئینفۆگرافی', icon: <PlayCircle size={20} />, color: '#06b6d4' },
          { key: 'solver', title: 'شیکارکەری زیرەکی کیمیا', desc: 'pH، سەنگاندن، گیبس، Ksp و سووتان', icon: <Calculator size={20} />, color: '#f59e0b' },
          { key: 'planner', title: 'پلاندانەری خوێندن', desc: 'خشتەی ڕۆژانە تا ڕۆژی تاقیکردنەوەی وزاری', icon: <CalendarDays size={20} />, color: '#a855f7' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            className="card"
            onClick={() => onNavigate(item.key)}
            style={{
              padding: 16,
              textAlign: 'right',
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              transition: 'transform 0.15s ease',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: `${item.color}1e`,
                border: `1px solid ${item.color}55`,
                color: item.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {item.icon}
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{item.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive 8-Chapter Learning Adventure Map + Achievements */}
      <LearningAdventureMap progress={progress} onOpenChapter={onOpenChapter} />

      {/* 8-Chapter Mastery Grid with Official Post-Omission Weights */}
      <div className="card" style={{ padding: '22px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
          <div>
            <h2 style={{ fontSize: 18 }}>دابەشبوونی فەرمی ٥٠ پرسیاری وزاری (١٠٠ نمرە) بەسەر ٨ بەندەکەدا</h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
              پاش تەرککردنی بەندەکانی ٧ و ٨، کێشی ڕاستەقینەی هەر بەندێک لە تاقیکردنەوەی وەزاری هەرێم بەم شێوەیەیە:
            </p>
          </div>
          <span className="pill pill-emerald">کۆی گشتی: ٥٠ پرسیار × ٢ نمرە = ١٠٠ نمرە</span>
        </div>

        <div className="grid-4" style={{ gap: 12 }}>
          {CHAPTERS.map((ch) => {
            const done = ch.sections.filter((s) => progress.completedSections.includes(s.id)).length;
            const pct = Math.round((done / ch.sections.length) * 100);
            const qCount = WIZARI_CHAPTER_BLUEPRINT[ch.id];
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onOpenChapter(ch.id)}
                style={{
                  padding: 15,
                  borderRadius: 14,
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border)',
                  borderTop: `3px solid ${ch.color}`,
                  textAlign: 'right',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: ch.color }}>{ch.numberLabel}</span>
                  <span className="pill pill-gold" style={{ fontSize: 11, padding: '2px 8px' }}>
                    {qCount} پرسیار ({qCount * 2} نمرە)
                  </span>
                </div>
                <div style={{ fontWeight: 800, fontSize: 14, lineHeight: 1.45 }}>{ch.title}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {done}/{ch.sections.length} کەرت تەواوکراوە ({pct}%)
                </div>
                <div className="progress-track" style={{ height: 5 }}>
                  <div className="progress-fill" style={{ width: `${pct}%`, background: ch.color }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Offline Backup & Print Report Controls */}
      <div className="card no-print" style={{ padding: '16px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 14.5 }}>پاشەکەوتکردن و گواستنەوەی پێشکەوتنەکەت (١٠٠٪ ئۆفلاین)</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
            دەتوانیت تێبینییەکان و نمرەکانت وەک فایلی JSON بپارێزیت یان لە نێوان کۆمپیوتەر و مۆبایل بیگوازیتەوە ({DIAGRAMS_META.length} وێنە و {FLASHCARDS.length} فلاش کارت).
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={onExportBackup}>
            <Download size={15} /> هەڵگرتنی Backup
          </button>
          <button className="btn btn-secondary" onClick={onImportBackup}>
            <Upload size={15} /> گەڕاندنەوەی Backup
          </button>
          <button className="btn btn-emerald" onClick={() => exportOrPrint('Kimya12-Progress-Report.pdf', 'ڕاپۆرتی پێشکەوتنی کیمیای ١٢')}>
            <FileText size={15} /> چاپ / PDF
          </button>
        </div>
      </div>
    </div>
  );
};
