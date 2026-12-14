import React, { useMemo, useState } from 'react';
import {
  Image as ImageIcon,
  Maximize2,
  X,
  CheckCircle2,
  XCircle,
  Sparkles,
  Info,
  Target,
} from 'lucide-react';
import { DIAGRAMS_META } from '../data/diagramsMeta';
import { DiagramArt } from '../components/diagrams/DiagramArt';
import { MathBlock, MathText } from '../components/MathText';
import { ChapterId, INCLUDED_CHAPTER_IDS } from '../types';
import { playClick, playCorrect, playWrong } from '../utils/soundEngine';

interface DiagramsPageProps {
  initialDiagramId?: string | null;
  soundEnabled: boolean;
  onAwardXp: (amount: number) => void;
}

export const DiagramsPage: React.FC<DiagramsPageProps> = ({
  initialDiagramId,
  soundEnabled,
  onAwardXp,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(initialDiagramId || DIAGRAMS_META[0].id);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  React.useEffect(() => {
    if (initialDiagramId) {
      setSelectedId(initialDiagramId);
      setActiveHotspotId(null);
    }
  }, [initialDiagramId]);

  const filtered = useMemo(
    () =>
      chapterFilter === 'all'
        ? DIAGRAMS_META
        : DIAGRAMS_META.filter((d) => d.chapterId === chapterFilter),
    [chapterFilter]
  );

  const selected = useMemo(
    () => DIAGRAMS_META.find((d) => d.id === selectedId) ?? filtered[0] ?? DIAGRAMS_META[0],
    [selectedId, filtered]
  );

  const activeHotspot = useMemo(
    () => selected.hotspots.find((h) => h.id === activeHotspotId) ?? selected.hotspots[0],
    [selected, activeHotspotId]
  );

  const pickedAnswer = quizAnswers[selected.id];
  const quizAnswered = pickedAnswer !== undefined;

  const handleQuizPick = (idx: number) => {
    if (quizAnswered) return;
    setQuizAnswers((prev) => ({ ...prev, [selected.id]: idx }));
    if (idx === selected.quizQuestion.correctIndex) {
      playCorrect(soundEnabled);
      onAwardXp(15);
    } else {
      playWrong(soundEnabled);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Header & Chapter Filter */}
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="pill pill-emerald"><ImageIcon size={13} /> {DIAGRAMS_META.length} وێنەی دووبارەکێشراوی HD</span>
              <span className="pill pill-gold">خاڵی کارلێکی (Hotspots) + کویزی وزاری</span>
            </div>
            <h1 style={{ fontSize: 23 }}>گەلەری وێنە دووبارەکێشراوەکانی کتێبی کیمیای ١٢ (HD)</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              هەموو شێوە و چەماوە و هێڵکارییە گرنگەکانی کتێب سەرلەنوێ بە کوالیتی بەرزی ڤێکتەر (SVG) کێشراونەتەوە؛ کرتە لەسەر ژمارەکان بکە بۆ شەرحی وردی هەر بەشێک!
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
          <button
            className={`btn ${chapterFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '6px 12px', fontSize: 12.5 }}
            onClick={() => setChapterFilter('all')}
          >
            هەموو ({DIAGRAMS_META.length})
          </button>
          {INCLUDED_CHAPTER_IDS.map((chId) => {
            const count = DIAGRAMS_META.filter((d) => d.chapterId === chId).length;
            return (
              <button
                key={chId}
                className={`btn ${chapterFilter === chId ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '6px 11px', fontSize: 12.5 }}
                onClick={() => {
                  setChapterFilter(chId);
                  const first = DIAGRAMS_META.find((d) => d.chapterId === chId);
                  if (first) {
                    setSelectedId(first.id);
                    setActiveHotspotId(null);
                  }
                }}
              >
                بەندی {chId} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace: Diagram Thumbnails + Interactive HD Stage */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 310px) 1fr', gap: 16, alignItems: 'start' }} className="responsive-split">
        {/* Selector List */}
        <div className="card" style={{ padding: 12, maxHeight: 740, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((diag) => {
            const active = diag.id === selected.id;
            return (
              <button
                key={diag.id}
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedId(diag.id);
                  setActiveHotspotId(null);
                }}
                style={{
                  padding: '11px 12px',
                  borderRadius: 12,
                  textAlign: 'right',
                  background: active ? 'var(--accent-soft)' : 'var(--bg-input)',
                  border: active ? '2px solid var(--accent)' : '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--accent)' }}>{diag.figureNumber}</span>
                  <span className="pill pill-blue" style={{ fontSize: 10.5, padding: '1px 7px' }}>بەندی {diag.chapterId}</span>
                </div>
                <div style={{ fontSize: 13.2, fontWeight: 700, lineHeight: 1.45 }}>{diag.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Interactive HD Diagram Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 5 }}>
                  <span className="pill pill-emerald">{selected.figureNumber}</span>
                  <span className="pill pill-blue">بەندی {selected.chapterId} • کەرتی {selected.sectionId}</span>
                </div>
                <h2 style={{ fontSize: 19.5 }}>{selected.title}</h2>
                <div style={{ fontSize: 13.2, color: 'var(--text-secondary)', marginTop: 3 }}>
                  <MathText text={selected.subtitle} />
                </div>
              </div>
              <button className="btn btn-secondary" style={{ padding: '7px 12px', fontSize: 12.5 }} onClick={() => setFullscreen(true)}>
                <Maximize2 size={15} /> گەورەکردنی تەواو
              </button>
            </div>

            {/* Interactive SVG Canvas with Numbered Hotspot Pins */}
            <div
              dir="ltr"
              style={{
                position: 'relative',
                borderRadius: 16,
                background: '#061218',
                border: '1px solid var(--border-strong)',
                padding: 12,
                overflow: 'hidden',
              }}
            >
              <DiagramArt diagramId={selected.id} />

              {selected.hotspots.map((hs, idx) => {
                const isAct = activeHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      setActiveHotspotId(hs.id);
                    }}
                    title={hs.label}
                    style={{
                      position: 'absolute',
                      left: `${hs.x}%`,
                      top: `${hs.y}%`,
                      transform: 'translate(-50%, -50%)',
                      width: isAct ? 32 : 26,
                      height: isAct ? 32 : 26,
                      borderRadius: '50%',
                      background: isAct ? '#fbbf24' : 'rgba(16, 185, 129, 0.92)',
                      color: '#061014',
                      border: '2px solid #ffffff',
                      fontWeight: 900,
                      fontSize: 13,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isAct ? '0 0 0 6px rgba(251, 191, 36, 0.35)' : '0 3px 10px rgba(0,0,0,0.45)',
                      zIndex: isAct ? 8 : 5,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Active Hotspot Detail Inspector */}
            {activeHotspot && (
              <div
                style={{
                  marginTop: 14,
                  padding: '14px 16px',
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(251,191,36,0.08))',
                  border: '1.5px solid rgba(16,185,129,0.40)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                  <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Info size={16} /> <MathText text={activeHotspot.label} />
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {selected.hotspots.map((h, i) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setActiveHotspotId(h.id)}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          background: h.id === activeHotspot.id ? 'var(--accent)' : 'var(--bg-card)',
                          color: h.id === activeHotspot.id ? '#061014' : 'var(--text-secondary)',
                          fontWeight: 800,
                          fontSize: 12,
                          border: '1px solid var(--border)',
                        }}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.8 }}>
                  <MathText text={activeHotspot.detail} />
                </div>
                {activeHotspot.formula && (
                  <div style={{ marginTop: 8, padding: '8px 12px', borderRadius: 10, background: 'var(--bg-card)', overflowX: 'auto' }}>
                    <MathBlock latex={activeHotspot.formula} display />
                  </div>
                )}
              </div>
            )}

            {/* Wizari Focus + Key Takeaways */}
            <div className="grid-2" style={{ gap: 12, marginTop: 14 }}>
              <div style={{ padding: 14, borderRadius: 12, background: 'rgba(251,191,36,0.09)', border: '1px solid rgba(251,191,36,0.32)' }}>
                <div style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: 13.5, marginBottom: 5, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Target size={15} /> چۆن پرسیاری وزاری لەسەر دێتەوە؟
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.75 }}>
                  <MathText text={selected.wizariFocus} />
                </div>
              </div>

              <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 800, color: 'var(--accent)', fontSize: 13.5, marginBottom: 6 }}>
                  پوختەی زێڕینی وێنەکە:
                </div>
                <ul style={{ paddingRight: 18, display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {selected.keyTakeaways.map((tk, i) => (
                    <li key={i} style={{ fontSize: 13, lineHeight: 1.7 }}>
                      <MathText text={tk} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Built-in Diagram Quiz Card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span className="pill pill-purple"><Sparkles size={13} /> کویزی خێرای وێنە (+١٥ XP)</span>
            </div>
            <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 12 }}>
              <MathText text={selected.quizQuestion.prompt} />
            </div>
            <div className="grid-2" style={{ gap: 10 }}>
              {selected.quizQuestion.options.map((opt, idx) => {
                const isCorr = idx === selected.quizQuestion.correctIndex;
                const isPick = pickedAnswer === idx;
                let bg = 'var(--bg-input)';
                let border = 'var(--border)';
                if (quizAnswered) {
                  if (isCorr) { bg = 'rgba(16,185,129,0.20)'; border = '#10b981'; }
                  else if (isPick) { bg = 'rgba(244,63,94,0.20)'; border = '#fb7185'; }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={quizAnswered}
                    onClick={() => handleQuizPick(idx)}
                    style={{
                      padding: '11px 14px',
                      borderRadius: 12,
                      background: bg,
                      border: `1.5px solid ${border}`,
                      textAlign: 'right',
                      fontSize: 13.8,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    {quizAnswered && isCorr && <CheckCircle2 size={16} color="#10b981" />}
                    {quizAnswered && isPick && !isCorr && <XCircle size={16} color="#fb7185" />}
                    <MathText text={opt} />
                  </button>
                );
              })}
            </div>
            {quizAnswered && (
              <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', fontSize: 13.5 }}>
                <strong style={{ color: 'var(--accent-emerald)' }}>شیکاری وێنەکە: </strong>
                <MathText text={selected.quizQuestion.explanation} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom Modal */}
      {fullscreen && (
        <div
          className="tv-modal-scope"
          role="dialog"
          style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(4, 10, 15, 0.92)', display: 'flex', flexDirection: 'column', padding: 20 }}
          onClick={() => setFullscreen(false)}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 18, color: '#f0fdfa' }}>{selected.figureNumber}: {selected.title}</h2>
            <button className="btn btn-rose" onClick={() => setFullscreen(false)}>
              <X size={16} /> داخستن
            </button>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ width: '100%', maxWidth: 1080, background: '#061218', borderRadius: 18, padding: 18, border: '1px solid var(--border-strong)' }} dir="ltr">
              <DiagramArt diagramId={selected.id} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
