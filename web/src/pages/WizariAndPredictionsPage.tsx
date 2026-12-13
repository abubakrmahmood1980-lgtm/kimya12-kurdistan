import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Search,
  Bookmark,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BarChart3,
  FileText,
  ChevronDown,
  ChevronUp,
  Award,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  PREDICTED_2026_2027,
  WIZARI_ANALYTICS,
  WIZARI_CHAPTER_BLUEPRINT,
  WIZARI_QUESTIONS,
} from '../data/questions';
import { CHAPTERS } from '../data/chapters';
import { DiagramArt } from '../components/diagrams/DiagramArt';
import { MathBlock, MathText } from '../components/MathText';
import { ChapterId, INCLUDED_CHAPTER_IDS, QuizQuestion, UserProgress } from '../types';
import { exportOrPrint } from '../utils/storage';
import { playClick, playCorrect, playWrong } from '../utils/soundEngine';

interface WizariAndPredictionsPageProps {
  progress: UserProgress;
  onToggleBookmark: (qId: string) => void;
  onAwardXp: (amount: number) => void;
  onStartPredictedExam: () => void;
}

export const WizariAndPredictionsPage: React.FC<WizariAndPredictionsPageProps> = ({
  progress,
  onToggleBookmark,
  onAwardXp,
  onStartPredictedExam,
}) => {
  const [tab, setTab] = useState<'predicted' | 'archive' | 'analytics'>('predicted');
  const [chFilter, setChFilter] = useState<ChapterId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const list = useMemo(() => {
    const base: QuizQuestion[] = tab === 'predicted' ? PREDICTED_2026_2027 : WIZARI_QUESTIONS;
    const q = query.trim().toLowerCase();
    return base.filter((item) => {
      if (chFilter !== 'all' && item.chapterId !== chFilter) return false;
      if (onlyBookmarked && !progress.bookmarkedQuestions.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.yearTag.toLowerCase().includes(q) ||
        item.options.some((o) => o.toLowerCase().includes(q)) ||
        (item.predictionReason ?? '').toLowerCase().includes(q)
      );
    });
  }, [tab, chFilter, query, onlyBookmarked, progress.bookmarkedQuestions]);

  const handlePick = (q: QuizQuestion, optIdx: number) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    setOpenSolutions((prev) => ({ ...prev, [q.id]: true }));
    if (optIdx === q.correctIndex) {
      playCorrect(progress.soundEnabled);
      onAwardXp(10);
    } else {
      playWrong(progress.soundEnabled);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Header */}
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="pill pill-gold"><Sparkles size={13} /> پێشبینی وردی ٢٠٢٦–٢٠٢٧ ({PREDICTED_2026_2027.length} پرسیار)</span>
              <span className="pill pill-emerald">ئەرشیفی ڕاستەقینەی وزاری ({WIZARI_QUESTIONS.length} پرسیار)</span>
              <span className="pill pill-blue">کۆی گشتی: {ALL_QUESTIONS.length} پرسیار بە شیکارەوە</span>
            </div>
            <h1 style={{ fontSize: 23 }}>پرسیارە وزارییەکان، شیکاری شێوازەکان و پێشبینی ٢٠٢٦–٢٠٢٧</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              بەپێی شیکاری تەواوی پرسیارە وزارییەکانی ٢٠١٤ تا ٢٠٢٦ (پاش تەرککردنی بەندی ٧ و ٨) هەموو شێوازە دووبارەکان و ٥٠ پرسیارە شیاوترینەکەی ساڵی ٢٠٢٦–٢٠٢٧ لێرەدا ئامادەکراون!
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} className="no-print">
            <button className="btn btn-primary" onClick={onStartPredictedExam}>
              <Award size={15} /> تاقیکردنەوەی پێشبینی ٢٠٢٦–٢٠٢٧
            </button>
            <button className="btn btn-secondary" onClick={() => exportOrPrint('Kimya12-Wizari-Predictions-2027.pdf', 'پێشبینی وزاری کیمیای ١٢')}>
              <FileText size={15} /> چاپ / PDF
            </button>
          </div>
        </div>

        <div className="tabs-bar no-print" style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          <button className={`tab-btn ${tab === 'predicted' ? 'active' : ''}`} onClick={() => setTab('predicted')}>
            <Sparkles size={14} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
            پێشبینی ٢٠٢٦–٢٠٢٧ ({PREDICTED_2026_2027.length})
          </button>
          <button className={`tab-btn ${tab === 'archive' ? 'active' : ''}`} onClick={() => setTab('archive')}>
            ئەرشیفی وزاری ٢٠٢٤–٢٠٢٦ ({WIZARI_QUESTIONS.length})
          </button>
          <button className={`tab-btn ${tab === 'analytics' ? 'active' : ''}`} onClick={() => setTab('analytics')}>
            <BarChart3 size={14} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
            شیکاری شێوازەکان (٢٠١٤–٢٠٢٦)
          </button>
        </div>
      </div>

      {/* TAB 3: Analytics */}
      {tab === 'analytics' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="grid-2" style={{ gap: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <h2 style={{ fontSize: 17.5, marginBottom: 12 }}>دابەشبوونی فەرمی ٥٠ پرسیارەکە بەسەر ٨ بەندەکەدا</h2>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
                {WIZARI_ANALYTICS.omittedNote}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {CHAPTERS.map((ch) => {
                  const qCount = WIZARI_CHAPTER_BLUEPRINT[ch.id];
                  const pct = qCount * 2;
                  return (
                    <div key={ch.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>
                        <span>{ch.numberLabel}: {ch.title}</span>
                        <span style={{ color: ch.color }}>{qCount} پرسیار ({pct} نمرە)</span>
                      </div>
                      <div className="progress-track" style={{ height: 8 }}>
                        <div className="progress-fill" style={{ width: `${pct * 5}%`, background: ch.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <h2 style={{ fontSize: 17.5, marginBottom: 12 }}>شێوازی پرسیارەکانی وزاری کیمیای ١٢</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {WIZARI_ANALYTICS.categoryDistribution.map((c, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700, marginBottom: 4 }}>
                      <span>{c.label}</span>
                      <span style={{ color: c.color }}>{c.percent}%</span>
                    </div>
                    <div className="progress-track" style={{ height: 9 }}>
                      <div className="progress-fill" style={{ width: `${c.percent}%`, background: c.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 18, marginBottom: 14 }}>٨ بیرۆکە زێڕینەکە کە هەموو ساڵێک دووبارە دەبنەوە + نەخشەی ٢٠٢٦–٢٠٢٧</h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {WIZARI_ANALYTICS.topRepeatedPatterns.map((tr, i) => (
                <div key={i} style={{ padding: 15, borderRadius: 13, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
                    <span className="pill pill-emerald">بەندی {tr.chapterId}</span>
                    <span className="pill pill-gold">{tr.frequency}</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 14.5, marginBottom: 5 }}>
                    <MathText text={tr.title} />
                  </div>
                  <div style={{ fontSize: 13.2, color: 'var(--text-secondary)', marginBottom: 6 }}>
                    <MathText text={tr.pattern} />
                  </div>
                  <div style={{ padding: '7px 10px', borderRadius: 9, background: 'rgba(16,185,129,0.10)', fontSize: 12.6, color: 'var(--accent-emerald)' }}>
                    <strong>ئامۆژگاری ٢٠٢٦–٢٠٢٧: </strong>
                    <MathText text={tr.tip2027} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* TAB 1 & 2: Questions Browser */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card no-print" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
                <Search size={16} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="گەڕان لە پرسیارەکاندا..."
                  style={{ width: '100%', padding: '9px 36px 9px 12px', borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', fontSize: 13.5 }}
                />
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}>
                <input type="checkbox" checked={onlyBookmarked} onChange={(e) => setOnlyBookmarked(e.target.checked)} />
                تەنها نیشانەکراوەکان ({progress.bookmarkedQuestions.length})
              </label>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button className={`btn ${chFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '5px 11px', fontSize: 12 }} onClick={() => setChFilter('all')}>
                هەموو ({tab === 'predicted' ? PREDICTED_2026_2027.length : WIZARI_QUESTIONS.length})
              </button>
              {INCLUDED_CHAPTER_IDS.map((ch) => (
                <button key={ch} className={`btn ${chFilter === ch ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => setChFilter(ch)}>
                  ب{ch}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {list.map((q, idx) => {
              const picked = answers[q.id];
              const answered = picked !== undefined;
              const solOpen = openSolutions[q.id] ?? false;
              const bookmarked = progress.bookmarkedQuestions.includes(q.id);

              return (
                <div key={q.id} className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                    <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                      <span className="pill pill-emerald">#{idx + 1} • بەندی {q.chapterId} ({q.sectionId})</span>
                      <span className={`pill ${q.isPredicted2026_2027 ? 'pill-gold' : 'pill-blue'}`}>{q.yearTag}</span>
                      {q.predictionProbability && (
                        <span className="pill pill-purple">ئەگەری هاتنەوە: {q.predictionProbability}%</span>
                      )}
                      <span className="pill" style={{ background: 'var(--bg-input)' }}>{q.difficulty}</span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-ghost no-print"
                      style={{ padding: '5px 9px', color: bookmarked ? '#fbbf24' : 'var(--text-muted)' }}
                      onClick={() => {
                        playClick(progress.soundEnabled);
                        onToggleBookmark(q.id);
                      }}
                    >
                      <Bookmark size={16} fill={bookmarked ? '#fbbf24' : 'none'} />
                    </button>
                  </div>

                  {q.predictionReason && (
                    <div style={{ padding: '8px 12px', borderRadius: 10, background: 'rgba(251,191,36,0.09)', border: '1px solid rgba(251,191,36,0.28)', fontSize: 12.6, color: 'var(--accent-gold)', marginBottom: 10 }}>
                      <strong>هۆکاری پێشبینی ٢٠٢٦–٢٠٢٧: </strong>
                      <MathText text={q.predictionReason} />
                    </div>
                  )}

                  {q.diagramId && (
                    <div style={{ maxWidth: 540, margin: '0 auto 12px', padding: 8, borderRadius: 12, background: '#061218', border: '1px solid var(--border)' }} dir="ltr">
                      <DiagramArt diagramId={q.diagramId} />
                    </div>
                  )}

                  <div style={{ fontWeight: 800, fontSize: 15.5, lineHeight: 1.75, marginBottom: 12 }}>
                    <MathText text={q.question} />
                  </div>
                  {q.questionLatex && <MathBlock latex={q.questionLatex} display />}

                  <div className="grid-2" style={{ gap: 9, marginBottom: 12 }}>
                    {q.options.map((opt, oIdx) => {
                      const isCorr = oIdx === q.correctIndex;
                      const isPick = picked === oIdx;
                      let bg = 'var(--bg-input)';
                      let border = 'var(--border)';
                      if (answered || solOpen) {
                        if (isCorr) { bg = 'rgba(16,185,129,0.20)'; border = '#10b981'; }
                        else if (isPick) { bg = 'rgba(244,63,94,0.20)'; border = '#fb7185'; }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handlePick(q, oIdx)}
                          style={{
                            padding: '10px 14px',
                            borderRadius: 11,
                            background: bg,
                            border: `1.5px solid ${border}`,
                            textAlign: 'right',
                            fontSize: 14,
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <span style={{ opacity: 0.65, fontSize: 12.5 }}>{['A', 'B', 'C', 'D'][oIdx]})</span>
                          {(answered || solOpen) && isCorr && <CheckCircle2 size={15} color="#10b981" />}
                          {answered && isPick && !isCorr && <XCircle size={15} color="#fb7185" />}
                          <MathText text={opt} />
                        </button>
                      );
                    })}
                  </div>

                  <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ fontSize: 12.5 }}
                      onClick={() => setOpenSolutions((p) => ({ ...p, [q.id]: !solOpen }))}
                    >
                      {solOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      {solOpen ? 'شاردنەوەی شیکار' : 'بینینی هەنگاوەکانی شیکار'}
                    </button>
                  </div>

                  {solOpen && (
                    <div style={{ marginTop: 10, padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border-strong)' }}>
                      <div style={{ fontWeight: 800, color: 'var(--accent-emerald)', fontSize: 13.5, marginBottom: 6 }}>هەنگاوەکانی شیکار:</div>
                      <ol style={{ paddingRight: 18, display: 'flex', flexDirection: 'column', gap: 5 }}>
                        {q.solutionSteps.map((s, si) => (
                          <li key={si} style={{ fontSize: 13.6, lineHeight: 1.75 }}><MathText text={s} /></li>
                        ))}
                      </ol>
                      {q.trapWarning && (
                        <div style={{ marginTop: 8, padding: '7px 10px', borderRadius: 9, background: 'rgba(244,63,94,0.12)', color: '#fda4af', fontSize: 12.8 }}>
                          <AlertTriangle size={13} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
                          <MathText text={q.trapWarning} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
