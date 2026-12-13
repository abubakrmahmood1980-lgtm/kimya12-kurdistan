import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Clock,
  Play,
  CheckCircle2,
  XCircle,
  RotateCcw,
  FileText,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  PREDICTED_2026_2027,
  WIZARI_CHAPTER_BLUEPRINT,
} from '../data/questions';
import { CHAPTERS } from '../data/chapters';
import { DiagramArt } from '../components/diagrams/DiagramArt';
import { MathBlock, MathText } from '../components/MathText';
import { ChapterId, ExamHistoryItem, INCLUDED_CHAPTER_IDS, QuizQuestion, UserProgress } from '../types';
import { exportOrPrint } from '../utils/storage';
import { playClick, playCorrect, playLevelUp } from '../utils/soundEngine';

interface ExamSimulatorPageProps {
  progress: UserProgress;
  autoStartPredicted?: boolean;
  onConsumeAutoStart?: () => void;
  onFinishExam: (item: ExamHistoryItem, wrongIds: string[], xpEarned: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildOfficialBlueprintExam(): QuizQuestion[] {
  const picked: QuizQuestion[] = [];
  for (const chId of INCLUDED_CHAPTER_IDS) {
    const need = WIZARI_CHAPTER_BLUEPRINT[chId];
    const pool = shuffle(ALL_QUESTIONS.filter((q) => q.chapterId === chId));
    picked.push(...pool.slice(0, need));
  }
  return picked;
}

export const ExamSimulatorPage: React.FC<ExamSimulatorPageProps> = ({
  progress,
  autoStartPredicted,
  onConsumeAutoStart,
  onFinishExam,
}) => {
  const [phase, setPhase] = useState<'setup' | 'active' | 'result'>('setup');
  const [examTitle, setExamTitle] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [selectedCustomCh, setSelectedCustomCh] = useState<ChapterId | 'all'>('all');
  const [lastResult, setLastResult] = useState<ExamHistoryItem | null>(null);

  const startExam = (mode: 'official50' | 'predicted50' | 'quick20' | 'wrong') => {
    playClick(progress.soundEnabled);
    let qs: QuizQuestion[] = [];
    let title = '';
    let mins = 40;

    if (mode === 'official50') {
      qs = buildOfficialBlueprintExam();
      title = 'تاقیکردنەوەی فەرمی وزاری (٥٠ پرسیار / ١٠٠ نمرە)';
      mins = 210;
    } else if (mode === 'predicted50') {
      qs = [...PREDICTED_2026_2027];
      title = 'نموونەی پێشبینی ٢٠٢٦–٢٠٢٧ (٥٠ پرسیار / ١٠٠ نمرە)';
      mins = 210;
    } else if (mode === 'quick20') {
      const pool =
        selectedCustomCh === 'all'
          ? ALL_QUESTIONS
          : ALL_QUESTIONS.filter((q) => q.chapterId === selectedCustomCh);
      qs = shuffle(pool).slice(0, Math.min(20, pool.length));
      title = selectedCustomCh === 'all' ? 'کویزی خێرای تێکەڵ (٢٠ پرسیار)' : `کویزی بەندی ${selectedCustomCh} (${qs.length} پرسیار)`;
      mins = Math.max(15, qs.length * 2);
    } else {
      qs = ALL_QUESTIONS.filter((q) => progress.wrongQuestionIds.includes(q.id));
      title = `پێداچوونەوەی هەڵەکانم (${qs.length} پرسیار)`;
      mins = Math.max(10, qs.length * 2);
    }

    if (qs.length === 0) return;
    setQuestions(qs);
    setExamTitle(title);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(mins * 60);
    setPhase('active');
  };

  useEffect(() => {
    if (autoStartPredicted) {
      startExam('predicted50');
      onConsumeAutoStart?.();
    }
  }, [autoStartPredicted]);

  const finishExam = () => {
    let correct = 0;
    const wrongIds: string[] = [];
    const chScores: Record<number, { correct: number; total: number }> = {};

    for (const q of questions) {
      if (!chScores[q.chapterId]) chScores[q.chapterId] = { correct: 0, total: 0 };
      chScores[q.chapterId].total++;
      if (answers[q.id] === q.correctIndex) {
        correct++;
        chScores[q.chapterId].correct++;
      } else {
        wrongIds.push(q.id);
      }
    }

    const total = questions.length;
    const pct = Math.round((correct / Math.max(1, total)) * 100);
    const item: ExamHistoryItem = {
      id: `exam-${Date.now()}`,
      date: Date.now(),
      mode: examTitle,
      score: correct * 2,
      total: total * 2,
      percentage: pct,
      chapterScores: chScores,
    };

    const xpEarned = Math.max(15, correct * 4);
    if (pct >= 80) playLevelUp(progress.soundEnabled);
    else playCorrect(progress.soundEnabled);

    setLastResult(item);
    setPhase('result');
    onFinishExam(item, wrongIds, xpEarned);
  };

  useEffect(() => {
    if (phase !== 'active') return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const formattedTime = useMemo(() => {
    const h = Math.floor(secondsLeft / 3600);
    const m = Math.floor((secondsLeft % 3600) / 60);
    const s = secondsLeft % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }, [secondsLeft]);

  if (phase === 'setup') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card" style={{ padding: '22px 26px' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <span className="pill pill-emerald"><Award size={13} /> هاوشێوەسازی ڕاستەقینەی هۆڵی وزاری</span>
            <span className="pill pill-gold">٥٠ پرسیار × ٢ نمرە = ١٠٠ نمرە (بێ بەندی ٧ و ٨)</span>
          </div>
          <h1 style={{ fontSize: 23 }}>تاقیکردنەوەی وزاری کیمیای پۆلی ١٢</h1>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            خۆت تاقی بکەرەوە بە هەمان کێشی فەرمی بەندەکان (ب١:٦، ب٢:٧، ب٣:٦، ب٤:٦، ب٥:٦، ب٦:٧، ب٩:٦، ب١٠:٦) و ڕاپۆرتی وردی ئاستی هەر بەندێکت وەربگرە!
          </p>
        </div>

        <div className="grid-2" style={{ gap: 16 }}>
          <div className="card" style={{ padding: 22, borderTop: '3px solid #10b981', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <span className="pill pill-emerald" style={{ marginBottom: 8 }}>فەرمی وەزارەتی پەروەردە</span>
              <h2 style={{ fontSize: 19, marginBottom: 6 }}>تاقیکردنەوەی فەرمی وزاری (٥٠ پرسیار)</h2>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                ٥٠ پرسیاری هەڵبژێردراو ڕێک بەپێی دابەشبوونی فەرمی ٨ بەندەکە + ٣ کاتژمێر و ٣٠ خولەک کات!
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => startExam('official50')}>
              <Play size={16} /> دەستپێکردنی تاقیکردنەوەی ٥٠ پرسیار
            </button>
          </div>

          <div className="card" style={{ padding: 22, borderTop: '3px solid #f59e0b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <span className="pill pill-gold" style={{ marginBottom: 8 }}><Sparkles size={13} /> پێشبینی تایبەت</span>
              <h2 style={{ fontSize: 19, marginBottom: 6 }}>نموونەی پێشبینی ٢٠٢٦–٢٠٢٧ (٥٠ پرسیار)</h2>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                هەر ٥٠ پرسیارە شیاوترینەکەی ساڵی ٢٠٢٦–٢٠٢٧ وەک تاقیکردنەوەیەکی تەواوی ١٠٠ نمرەیی!
              </p>
            </div>
            <button className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #d97706, #f59e0b)', color: '#061014' }} onClick={() => startExam('predicted50')}>
              <Sparkles size={16} /> دەستپێکردنی نموونەی ٢٠٢٦–٢٠٢٧
            </button>
          </div>

          <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 18, marginBottom: 8 }}>کویزی خێرا بەپێی بەند</h2>
              <select
                value={selectedCustomCh}
                onChange={(e) => setSelectedCustomCh(e.target.value === 'all' ? 'all' : (Number(e.target.value) as ChapterId))}
                style={{ width: '100%', padding: '9px 12px', borderRadius: 10, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', marginBottom: 8 }}
              >
                <option value="all">هەموو ٨ بەندەکە (٢٠ پرسیاری تێکەڵ)</option>
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>{ch.numberLabel}: {ch.title}</option>
                ))}
              </select>
            </div>
            <button className="btn btn-secondary" onClick={() => startExam('quick20')}>
              <Play size={15} /> دەستپێکردنی کویز
            </button>
          </div>

          <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 18, marginBottom: 6 }}>ڕاهێنانی هەڵەکانی پێشووم</h2>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                ئێستا <strong>{progress.wrongQuestionIds.length}</strong> پرسیاری هەڵە لە لیستەکەتدایە بۆ دووبارە ڕاهێنانەوە.
              </p>
            </div>
            <button className="btn btn-rose" disabled={progress.wrongQuestionIds.length === 0} onClick={() => startExam('wrong')}>
              <RotateCcw size={15} /> ڕاهێنان لەسەر هەڵەکانم
            </button>
          </div>
        </div>

        {/* Exam History */}
        {progress.examHistory.length > 0 && (
          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 16.5, marginBottom: 12 }}>مێژووی تاقیکردنەوەکانت ({progress.examHistory.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {progress.examHistory.slice(0, 6).map((h) => (
                <div key={h.id} style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--bg-input)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{h.mode}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{new Date(h.date).toLocaleDateString()}</div>
                  </div>
                  <span className={`pill ${h.percentage >= 80 ? 'pill-emerald' : h.percentage >= 50 ? 'pill-gold' : 'pill-rose'}`} style={{ fontSize: 13.5 }}>
                    {h.score}/{h.total} ({h.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'active') {
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>{examTitle}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
              وەڵامدراو: {answeredCount} لە {questions.length} پرسیار
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span dir="ltr" style={{ padding: '6px 13px', borderRadius: 10, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', fontFamily: 'monospace', fontSize: 17, fontWeight: 800, color: 'var(--accent-gold)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={16} /> {formattedTime}
            </span>
            <button className="btn btn-primary" onClick={finishExam}>تەواوکردن و نمرەدانان</button>
          </div>
        </div>

        {/* Question Palette */}
        <div className="card" style={{ padding: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {questions.map((item, i) => {
              const isCurr = i === currentIdx;
              const isAns = answers[item.id] !== undefined;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(i)}
                  style={{
                    width: 34,
                    height: 32,
                    borderRadius: 8,
                    fontSize: 12.5,
                    fontWeight: 800,
                    background: isCurr ? 'var(--accent)' : isAns ? 'rgba(16,185,129,0.22)' : 'var(--bg-input)',
                    color: isCurr ? '#061014' : 'var(--text-primary)',
                    border: isCurr ? 'none' : '1px solid var(--border)',
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Question */}
        {q && (
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              <span className="pill pill-emerald">پرسیاری {currentIdx + 1} لە {questions.length}</span>
              <span className="pill pill-blue">بەندی {q.chapterId}</span>
              <span className="pill pill-gold">{q.yearTag}</span>
            </div>

            {q.diagramId && (
              <div style={{ maxWidth: 520, margin: '0 auto 14px', padding: 8, borderRadius: 12, background: '#061218' }} dir="ltr">
                <DiagramArt diagramId={q.diagramId} />
              </div>
            )}

            <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.8, marginBottom: 16 }}>
              <MathText text={q.question} />
            </div>
            {q.questionLatex && <MathBlock latex={q.questionLatex} display />}

            <div className="grid-2" style={{ gap: 12, marginBottom: 18 }}>
              {q.options.map((opt, oIdx) => {
                const selected = answers[q.id] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => {
                      playClick(progress.soundEnabled);
                      setAnswers((p) => ({ ...p, [q.id]: oIdx }));
                    }}
                    style={{
                      padding: '13px 16px',
                      borderRadius: 13,
                      background: selected ? 'rgba(16,185,129,0.20)' : 'var(--bg-input)',
                      border: selected ? '2px solid var(--accent)' : '1px solid var(--border-strong)',
                      textAlign: 'right',
                      fontSize: 14.5,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <span style={{ width: 26, height: 26, borderRadius: 7, background: selected ? 'var(--accent)' : 'var(--bg-card)', color: selected ? '#061014' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12.5, flexShrink: 0 }}>
                      {['A', 'B', 'C', 'D'][oIdx]}
                    </span>
                    <MathText text={opt} />
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button className="btn btn-secondary" disabled={currentIdx === 0} onClick={() => setCurrentIdx((i) => i - 1)}>
                پرسیاری پێشوو
              </button>
              {currentIdx < questions.length - 1 ? (
                <button className="btn btn-primary" onClick={() => setCurrentIdx((i) => i + 1)}>
                  پرسیاری داهاتوو
                </button>
              ) : (
                <button className="btn btn-emerald" onClick={finishExam}>
                  تەواوکردن و بینینی ئەنجام
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // RESULT & FULL DIAGNOSTIC REVIEW
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {lastResult && (
        <div className="card" style={{ padding: 26, textAlign: 'center' }}>
          <h1 style={{ fontSize: 24, marginBottom: 6 }}>ئەنجامی تاقیکردنەوە: {lastResult.mode}</h1>
          <div style={{ fontSize: 44, fontWeight: 900, color: lastResult.percentage >= 80 ? '#10b981' : lastResult.percentage >= 50 ? '#fbbf24' : '#fb7185', margin: '10px 0' }}>
            {lastResult.percentage}% ({lastResult.score} / {lastResult.total})
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 18 }} className="no-print">
            <button className="btn btn-primary" onClick={() => setPhase('setup')}><RotateCcw size={15} /> تاقیکردنەوەیەکی نوێ</button>
            <button className="btn btn-secondary" onClick={() => exportOrPrint('Kimya12-Exam-Result.pdf', 'ئەنجامی تاقیکردنەوەی کیمیای ١٢')}><FileText size={15} /> چاپکردنی PDF</button>
          </div>

          <div className="grid-4" style={{ gap: 10, textAlign: 'right' }}>
            {Object.entries(lastResult.chapterScores).map(([chId, st]) => {
              const pct = Math.round((st.correct / Math.max(1, st.total)) * 100);
              return (
                <div key={chId} style={{ padding: 12, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 800, fontSize: 13.5 }}>بەندی {chId}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: pct >= 75 ? '#10b981' : pct >= 50 ? '#fbbf24' : '#fb7185' }}>
                    {st.correct}/{st.total} ({pct}%)
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ fontSize: 18 }}>پێداچوونەوەی هەموو پرسیارەکان و هەنگاوەکانی شیکار</h2>
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isRight = picked === q.correctIndex;
          return (
            <div key={q.id} className="card" style={{ padding: 16, borderRight: `4px solid ${isRight ? '#10b981' : '#fb7185'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span className="pill pill-blue">پرسیاری {idx + 1} • بەندی {q.chapterId}</span>
                {isRight ? (
                  <span style={{ color: '#10b981', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 5 }}><CheckCircle2 size={16} /> ڕاستە (+٢)</span>
                ) : (
                  <span style={{ color: '#fb7185', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 5 }}><XCircle size={16} /> هەڵەیە</span>
                )}
              </div>
              <div style={{ fontWeight: 700, fontSize: 14.8, marginBottom: 8 }}><MathText text={q.question} /></div>
              <div style={{ fontSize: 13.5, color: '#34d399', fontWeight: 700, marginBottom: 6 }}>
                وەڵامی ڕاست: <MathText text={q.options[q.correctIndex]} />
              </div>
              {!isRight && picked !== undefined && (
                <div style={{ fontSize: 13, color: '#fda4af', marginBottom: 6 }}>
                  وەڵامی تۆ: <MathText text={q.options[picked]} />
                </div>
              )}
              <ol style={{ paddingRight: 18, fontSize: 13.2, color: 'var(--text-secondary)' }}>
                {q.solutionSteps.map((s, si) => <li key={si}><MathText text={s} /></li>)}
              </ol>
              {q.trapWarning && (
                <div style={{ marginTop: 6, fontSize: 12.5, color: '#fbbf24' }}>
                  <AlertTriangle size={13} style={{ verticalAlign: 'middle', marginLeft: 4 }} />
                  <MathText text={q.trapWarning} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
