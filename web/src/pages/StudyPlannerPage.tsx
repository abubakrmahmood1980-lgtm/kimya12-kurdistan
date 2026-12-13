import React, { useMemo } from 'react';
import { CalendarDays, CheckCircle2, Circle, FileText, Ban, Sparkles } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { ChapterId, UserProgress } from '../types';
import { exportOrPrint } from '../utils/storage';
import { playClick } from '../utils/soundEngine';

interface StudyPlannerPageProps {
  progress: UserProgress;
  onUpdatePlanner: (patch: Partial<UserProgress>) => void;
  onOpenSection: (chId: ChapterId, secId: string) => void;
}

export const StudyPlannerPage: React.FC<StudyPlannerPageProps> = ({
  progress,
  onUpdatePlanner,
  onOpenSection,
}) => {
  const allSections = useMemo(
    () =>
      CHAPTERS.flatMap((ch) =>
        ch.sections.map((s) => ({
          chId: ch.id,
          chLabel: ch.numberLabel,
          chColor: ch.color,
          secId: s.id,
          title: s.title,
        }))
      ),
    []
  );

  const daysUntilExam = useMemo(() => {
    const target = new Date(progress.examTargetDate || '2027-06-05');
    return Math.max(7, Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  }, [progress.examTargetDate]);

  const scheduleDays = useMemo(() => {
    const perDay = progress.plannerDailyHours >= 4 ? 2 : 1;
    const days: { dayKey: string; dayNum: number; label: string; items: typeof allSections }[] = [];
    let dNum = 1;
    for (let i = 0; i < allSections.length; i += perDay) {
      const slice = allSections.slice(i, i + perDay);
      days.push({
        dayKey: `day-${dNum}`,
        dayNum: dNum,
        label: `ڕۆژی ${dNum}: ${slice.map((x) => `کەرتی ${x.secId}`).join(' + ')}`,
        items: slice,
      });
      dNum++;
    }
    days.push({
      dayKey: `day-rev-1`,
      dayNum: dNum++,
      label: `ڕۆژی ${dNum - 1}: پێداچوونەوەی ١٨ وێنەی HD و هەموو فلاش کارتەکان`,
      items: [],
    });
    days.push({
      dayKey: `day-rev-2`,
      dayNum: dNum++,
      label: `ڕۆژی ${dNum - 1}: ئەنجامدانی تاقیکردنەوەی ٥٠ پرسیاری فەرمی + پێشبینی ٢٠٢٦–٢٠٢٧`,
      items: [],
    });
    return days;
  }, [allSections, progress.plannerDailyHours]);

  const toggleDay = (dayKey: string) => {
    playClick(progress.soundEnabled);
    const exists = progress.plannerCheckedDays.includes(dayKey);
    const next = exists
      ? progress.plannerCheckedDays.filter((d) => d !== dayKey)
      : [...progress.plannerCheckedDays, dayKey];
    onUpdatePlanner({ plannerCheckedDays: next });
  };

  const checkedCount = scheduleDays.filter((d) => progress.plannerCheckedDays.includes(d.dayKey)).length;
  const pct = Math.round((checkedCount / Math.max(1, scheduleDays.length)) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="pill pill-emerald"><CalendarDays size={13} /> پلاندانەری زیرەکی کیمیای ١٢</span>
              <span className="pill pill-rose"><Ban size={12} /> بەندی ٧ و ٨ لابراون (تەنها ٢٣ کەرت!)</span>
            </div>
            <h1 style={{ fontSize: 23 }}>پلانی خوێندن و پێداچوونەوە تا ڕۆژی وزاری</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              بەپێی کاتی ڕۆژانەت، خشتەیەکی تەواوت بۆ هەر ٢٣ کەرتی ٨ بەندەکە + پێداچوونەوەی پێشبینی ٢٠٢٦–٢٠٢٧ بۆ دروست دەکات.
            </p>
          </div>
          <button className="btn btn-secondary no-print" onClick={() => exportOrPrint('Kimya12-Study-Plan.pdf', 'خشتەی خوێندنی کیمیای ١٢')}>
            <FileText size={15} /> چاپکردنی خشتە (PDF)
          </button>
        </div>

        <div className="grid-3" style={{ gap: 14, marginTop: 16 }}>
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
            <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 6 }}>بەرواری تاقیکردنەوەی وزاری:</label>
            <input
              type="date"
              value={progress.examTargetDate}
              onChange={(e) => onUpdatePlanner({ examTargetDate: e.target.value })}
              style={{ width: '100%', padding: '8px 10px', borderRadius: 9, background: 'var(--bg-card)', border: '1px solid var(--border-strong)' }}
            />
            <div style={{ fontSize: 12, color: 'var(--accent-gold)', marginTop: 5 }}>{daysUntilExam} ڕۆژت ماوە!</div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
            <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 6 }}>
              کاتژمێری خوێندنی ڕۆژانە: <strong style={{ color: 'var(--accent)' }}>{progress.plannerDailyHours} کاتژمێر</strong>
            </label>
            <input
              type="range"
              min={1}
              max={6}
              value={progress.plannerDailyHours}
              onChange={(e) => onUpdatePlanner({ plannerDailyHours: Number(e.target.value) })}
              style={{ width: '100%' }}
            />
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
              تەواوکردنی هەموو پڕۆگرام لە <strong>{scheduleDays.length}</strong> ڕۆژدا!
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>جێبەجێکردنی پلانەکەت</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--accent-emerald)' }}>{pct}%</div>
            <div className="progress-track" style={{ height: 7, marginTop: 6 }}>
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Day-by-Day Interactive Checklist */}
      <div className="card" style={{ padding: 20 }}>
        <h2 style={{ fontSize: 18, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 7 }}>
          <Sparkles size={18} color="var(--accent-gold)" /> خشتەی ڕۆژبەڕۆژ ({scheduleDays.length} ڕۆژ بۆ ١٠٠ نمرە)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {scheduleDays.map((day) => {
            const done = progress.plannerCheckedDays.includes(day.dayKey);
            return (
              <div
                key={day.dayKey}
                style={{
                  padding: '13px 16px',
                  borderRadius: 13,
                  background: done ? 'rgba(16,185,129,0.10)' : 'var(--bg-input)',
                  border: done ? '1px solid rgba(16,185,129,0.40)' : '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button type="button" onClick={() => toggleDay(day.dayKey)} style={{ color: done ? '#10b981' : 'var(--text-muted)' }}>
                    {done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </button>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14.5, textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.78 : 1 }}>
                      {day.label}
                    </div>
                    {day.items.length > 0 && (
                      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                        {day.items.map((it) => `${it.chLabel} — ${it.title}`).join(' • ')}
                      </div>
                    )}
                  </div>
                </div>

                {day.items.length > 0 && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }} className="no-print">
                    {day.items.map((it) => (
                      <button
                        key={it.secId}
                        type="button"
                        className="btn btn-secondary"
                        style={{ padding: '5px 10px', fontSize: 12 }}
                        onClick={() => onOpenSection(it.chId, it.secId)}
                      >
                        کردنەوەی {it.secId}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
