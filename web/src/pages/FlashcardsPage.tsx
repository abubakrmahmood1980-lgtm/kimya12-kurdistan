import React, { useEffect, useMemo, useState } from 'react';
import {
  Layers,
  Zap,
  RotateCw,
  Lightbulb,
  CheckCircle2,
  Filter,
  Image as ImageIcon,
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { DiagramArt } from '../components/diagrams/DiagramArt';
import { MathBlock, MathText } from '../components/MathText';
import { SpeedBlitzGame } from '../components/SpeedBlitzGame';
import { ChapterId, FlashcardCategory, INCLUDED_CHAPTER_IDS, UserProgress } from '../types';
import { playClick, playCorrect } from '../utils/soundEngine';

interface FlashcardsPageProps {
  progress: UserProgress;
  onRateCard: (cardId: string, rating: 1 | 2 | 3 | 4) => void;
  onFinishBlitz: (score: number, xpEarned: number) => void;
}

const CAT_LABELS: Record<FlashcardCategory | 'all', string> = {
  all: 'هەموو جۆرەکان',
  diagram: 'وێنە HDکان (١٨)',
  definition: 'پێناسە و چەمک',
  equation: 'هاوکێشە و یاسا',
  constant: 'نەگۆڕەکان',
  organic: 'کیمیای ئەندامی',
  trap: 'تەڵە وزارییەکان',
};

export const FlashcardsPage: React.FC<FlashcardsPageProps> = ({
  progress,
  onRateCard,
  onFinishBlitz,
}) => {
  const [mode, setMode] = useState<'sm2' | 'blitz'>('sm2');
  const [chFilter, setChFilter] = useState<ChapterId | 'all'>('all');
  const [catFilter, setCatFilter] = useState<FlashcardCategory | 'all'>('all');
  const [dueOnly, setDueOnly] = useState(false);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const deck = useMemo(() => {
    const now = Date.now();
    return FLASHCARDS.filter((c) => {
      if (chFilter !== 'all' && c.chapterId !== chFilter) return false;
      if (catFilter !== 'all' && c.category !== catFilter) return false;
      if (dueOnly) {
        const st = progress.cardStates[c.id];
        if (st && st.nextReview > now) return false;
      }
      return true;
    });
  }, [chFilter, catFilter, dueOnly, progress.cardStates]);

  const safeIdx = deck.length > 0 ? idx % deck.length : 0;
  const current = deck[safeIdx] ?? null;

  const masteredCount = useMemo(
    () => Object.values(progress.cardStates).filter((s) => s.repetitions >= 2).length,
    [progress.cardStates]
  );

  const handleRate = (rating: 1 | 2 | 3 | 4) => {
    if (!current) return;
    if (rating >= 3) playCorrect(progress.soundEnabled);
    else playClick(progress.soundEnabled);
    onRateCard(current.id, rating);
    setFlipped(false);
    setShowHint(false);
    setIdx((prev) => prev + 1);
  };

  useEffect(() => {
    if (mode !== 'sm2' || !current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (flipped) {
        if (e.key === '1') handleRate(1);
        else if (e.key === '2') handleRate(2);
        else if (e.key === '3') handleRate(3);
        else if (e.key === '4') handleRate(4);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, current, flipped]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="pill pill-emerald"><Layers size={13} /> سیستەمی SM-2 (بیرکەوتنەوەی زیرەک)</span>
              <span className="pill pill-gold">شارەزابوو: {masteredCount} / {FLASHCARDS.length} کارت</span>
            </div>
            <h1 style={{ fontSize: 23 }}>فلاش کارتی زیرەک (بە وێنەی HD) و چالێنجی ٦٠ چرکە</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              هەموو ١٨ وێنەکەی کتێب، پێناسەکان، هاوکێشەکان و تەڵە وزارییەکان بە ئەلگۆریزمی SM-2 لە بیرەوەری درێژخایەنتدا بچەسپێنە!
            </p>
          </div>
        </div>

        <div className="tabs-bar" style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button className={`tab-btn ${mode === 'sm2' ? 'active' : ''}`} onClick={() => setMode('sm2')}>
            <Layers size={15} style={{ verticalAlign: 'middle', marginLeft: 6 }} />
            فلاش کارتی SM-2 ({FLASHCARDS.length})
          </button>
          <button className={`tab-btn ${mode === 'blitz' ? 'active' : ''}`} onClick={() => setMode('blitz')}>
            <Zap size={15} style={{ verticalAlign: 'middle', marginLeft: 6 }} />
            چالێنجی خێرایی ٦٠ چرکە (Speed Blitz)
          </button>
        </div>
      </div>

      {mode === 'blitz' ? (
        <SpeedBlitzGame
          soundEnabled={progress.soundEnabled}
          highScore={progress.blitzHighScore}
          onFinishBlitz={onFinishBlitz}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Filters */}
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <Filter size={15} color="var(--accent)" />
                <button className={`btn ${chFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '5px 10px', fontSize: 12 }} onClick={() => { setChFilter('all'); setIdx(0); setFlipped(false); }}>هەموو بەندەکان</button>
                {INCLUDED_CHAPTER_IDS.map((ch) => (
                  <button key={ch} className={`btn ${chFilter === ch ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '5px 9px', fontSize: 12 }} onClick={() => { setChFilter(ch); setIdx(0); setFlipped(false); }}>
                    ب{ch}
                  </button>
                ))}
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}>
                <input type="checkbox" checked={dueOnly} onChange={(e) => { setDueOnly(e.target.checked); setIdx(0); setFlipped(false); }} />
                تەنها چاوەڕوانەکان (Due)
              </label>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(Object.keys(CAT_LABELS) as (FlashcardCategory | 'all')[]).map((cat) => (
                <button
                  key={cat}
                  className={`btn ${catFilter === cat ? 'btn-emerald' : 'btn-ghost'}`}
                  style={{ padding: '5px 11px', fontSize: 12 }}
                  onClick={() => { setCatFilter(cat); setIdx(0); setFlipped(false); }}
                >
                  {CAT_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* Active Flashcard Stage */}
          {current ? (
            <div className="card" style={{ padding: 24, maxWidth: 820, width: '100%', margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="pill pill-emerald">بەندی {current.chapterId} • کەرتی {current.sectionId}</span>
                  <span className="pill pill-purple">{CAT_LABELS[current.category]}</span>
                  {current.frequencyTag && <span className="pill pill-gold">{current.frequencyTag}</span>}
                </div>
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                  کارت {safeIdx + 1} لە {deck.length}
                </span>
              </div>

              {/* Front of Card */}
              <div
                onClick={() => { playClick(progress.soundEnabled); setFlipped((v) => !v); }}
                style={{
                  padding: '22px 24px',
                  borderRadius: 16,
                  background: 'var(--bg-input)',
                  border: `2px solid ${flipped ? 'var(--accent)' : 'var(--border-strong)'}`,
                  cursor: 'pointer',
                  minHeight: 220,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  textAlign: 'center',
                }}
              >
                {current.diagramId && (
                  <div style={{ width: '100%', maxWidth: 580, borderRadius: 12, overflow: 'hidden', background: '#061218', padding: 8, border: '1px solid var(--border)' }} dir="ltr">
                    <div style={{ fontSize: 11, color: '#2dd4bf', marginBottom: 4, direction: 'rtl', display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'center' }}>
                      <ImageIcon size={13} /> فلاش کارتی وێنەیی HD
                    </div>
                    <DiagramArt diagramId={current.diagramId} />
                  </div>
                )}

                <div style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.7 }}>
                  <MathText text={current.front} />
                </div>
                {current.frontLatex && <MathBlock latex={current.frontLatex} display />}

                {!flipped ? (
                  <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                    <span className="btn btn-primary" style={{ pointerEvents: 'none' }}>
                      <RotateCw size={15} /> کرتە بکە یان Space بۆ بینینی وەڵام
                    </span>
                  </div>
                ) : (
                  <div
                    style={{
                      width: '100%',
                      marginTop: 10,
                      paddingTop: 16,
                      borderTop: '1px dashed var(--accent)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent-emerald)', lineHeight: 1.85 }}>
                      <MathText text={current.back} />
                    </div>
                    {current.backLatex && (
                      <div style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--bg-card)', overflowX: 'auto' }}>
                        <MathBlock latex={current.backLatex} display />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Hint Button */}
              {current.hint && !flipped && (
                <div style={{ marginTop: 10, textAlign: 'center' }}>
                  <button className="btn btn-ghost" style={{ fontSize: 12.5 }} onClick={() => setShowHint((v) => !v)}>
                    <Lightbulb size={14} color="var(--accent-gold)" /> {showHint ? current.hint : 'بینینی ئاماژە (Hint)'}
                  </button>
                </div>
              )}

              {/* SM-2 Rating Controls */}
              {flipped && (
                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 8 }}>
                    چەندە بە ئاسانی وەڵامەکەت بیرکەوتەوە؟ (کلیدەکانی 1–4)
                  </div>
                  <div className="grid-4" style={{ gap: 10 }}>
                    <button className="btn btn-rose" onClick={() => handleRate(1)}>١. دیسان (ئێستا)</button>
                    <button className="btn btn-secondary" style={{ borderColor: '#f59e0b', color: '#fbbf24' }} onClick={() => handleRate(2)}>٢. قورس (١٢ کاتژمێر)</button>
                    <button className="btn btn-emerald" onClick={() => handleRate(3)}>٣. باش (+١–٤ ڕۆژ)</button>
                    <button className="btn btn-primary" onClick={() => handleRate(4)}>٤. ئاسان (+٣–٧ ڕۆژ)</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="card" style={{ padding: 36, textAlign: 'center' }}>
              <CheckCircle2 size={42} color="#10b981" style={{ marginBottom: 10 }} />
              <h3 style={{ fontSize: 19, marginBottom: 6 }}>ئافەرین! هەموو کارتەکانی ئەم فلتەرەت پێداچوونەوە کرد!</h3>
              <button className="btn btn-primary" style={{ marginTop: 10 }} onClick={() => { setDueOnly(false); setChFilter('all'); setCatFilter('all'); }}>
                پیشاندانی هەموو {FLASHCARDS.length} کارتەکە
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
