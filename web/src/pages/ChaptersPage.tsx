import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Image as ImageIcon,
  PlayCircle,
  FileText,
  HelpCircle,
  PenTool,
  ChevronDown,
  ChevronUp,
  Ban,
  Check,
  X,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { SELF_STUDY_GUIDES } from '../data/selfStudyGuides';
import { DIAGRAMS_META } from '../data/diagramsMeta';
import { SIMULATIONS } from '../components/simulations/SimulationRegistry';
import { DiagramArt } from '../components/diagrams/DiagramArt';
import { MathBlock, MathText } from '../components/MathText';
import { ChapterId, UserProgress } from '../types';
import { exportOrPrint } from '../utils/storage';
import { playClick, playCorrect, playWrong } from '../utils/soundEngine';

interface ChaptersPageProps {
  selectedChapterId: ChapterId;
  selectedSectionId: string | null;
  progress: UserProgress;
  onSelectChapter: (chId: ChapterId) => void;
  onSelectSection: (secId: string) => void;
  onToggleSectionComplete: (secId: string) => void;
  onSaveNote: (secId: string, note: string) => void;
  onToggleFeynman: (secId: string) => void;
  onAwardXp: (amount: number) => void;
  onOpenDiagram: (diagId: string) => void;
  onOpenSimulation: (simId: string) => void;
}

type StageTab = 'story' | 'formulas' | 'visuals' | 'check';

export const ChaptersPage: React.FC<ChaptersPageProps> = ({
  selectedChapterId,
  selectedSectionId,
  progress,
  onSelectChapter,
  onSelectSection,
  onToggleSectionComplete,
  onSaveNote,
  onToggleFeynman,
  onAwardXp,
  onOpenDiagram,
  onOpenSimulation,
}) => {
  const [stage, setStage] = useState<StageTab>('story');
  const [openQaIdx, setOpenQaIdx] = useState<number | null>(0);
  const [openExampleIdx, setOpenExampleIdx] = useState<Record<string, boolean>>({});
  const [cpAnswers, setCpAnswers] = useState<Record<string, number>>({});
  const [cpHints, setCpHints] = useState<Record<string, boolean>>({});
  const [awardedCp, setAwardedCp] = useState<Record<string, boolean>>({});

  const chapter = useMemo(
    () => CHAPTERS.find((c) => c.id === selectedChapterId) ?? CHAPTERS[0],
    [selectedChapterId]
  );

  const section = useMemo(() => {
    if (selectedSectionId) {
      const found = chapter.sections.find((s) => s.id === selectedSectionId);
      if (found) return found;
    }
    return chapter.sections[0];
  }, [chapter, selectedSectionId]);

  const guide = SELF_STUDY_GUIDES[section.id];
  const isCompleted = progress.completedSections.includes(section.id);
  const isFeynmanChecked = progress.feynmanChecked.includes(section.id);
  const sectionDiagrams = DIAGRAMS_META.filter((d) => section.relatedDiagrams.includes(d.id));
  const sectionSims = SIMULATIONS.filter((s) => section.relatedSimulations.includes(s.id));

  const handleAnswerCheckpoint = (cpId: string, picked: number, correctIdx: number) => {
    if (cpAnswers[cpId] !== undefined) return;
    setCpAnswers((prev) => ({ ...prev, [cpId]: picked }));
    if (picked === correctIdx) {
      playCorrect(progress.soundEnabled);
      if (!awardedCp[cpId]) {
        setAwardedCp((prev) => ({ ...prev, [cpId]: true }));
        onAwardXp(15);
      }
    } else {
      playWrong(progress.soundEnabled);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Chapter Selector Ribbon (1..6, [7-8 Omitted], 9..10) */}
      <div className="card no-print" style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--text-secondary)' }}>
            بەندەکانی کیمیای پۆلی ١٢ (٨ بەندی داواکراو):
          </span>
          <span style={{ fontSize: 11.5, color: '#fda4af', display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700 }}>
            <Ban size={13} /> بەندی ٧ و ٨ تەرک کراون
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CHAPTERS.map((ch) => {
            const active = ch.id === chapter.id;
            const doneCount = ch.sections.filter((s) => progress.completedSections.includes(s.id)).length;
            return (
              <React.Fragment key={ch.id}>
                <button
                  type="button"
                  onClick={() => {
                    playClick(progress.soundEnabled);
                    onSelectChapter(ch.id);
                    onSelectSection(ch.sections[0].id);
                    setStage('story');
                  }}
                  style={{
                    padding: '8px 13px',
                    borderRadius: 12,
                    background: active ? ch.accentGradient : 'var(--bg-input)',
                    color: active ? '#061014' : 'var(--text-primary)',
                    border: active ? 'none' : '1px solid var(--border)',
                    fontWeight: 800,
                    fontSize: 12.8,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span>{ch.numberLabel}</span>
                  <span style={{ fontSize: 11, opacity: active ? 0.85 : 0.65 }}>
                    ({doneCount}/{ch.sections.length})
                  </span>
                </button>
                {ch.id === 6 && (
                  <span
                    title="بەندی ٧ (ئۆکسان و لێکردنەوە) و بەندی ٨ (کیمیای کارەبایی) بە فەرمی تەرک کراون"
                    style={{
                      padding: '8px 11px',
                      borderRadius: 12,
                      background: 'rgba(244, 63, 94, 0.10)',
                      border: '1px dashed rgba(244, 63, 94, 0.42)',
                      color: '#fda4af',
                      fontSize: 11.5,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Ban size={12} /> ٧ و ٨ تەرکن
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Chapter Banner + Section Selector */}
      <div
        className="card"
        style={{
          padding: '20px 24px',
          borderTop: `3px solid ${chapter.color}`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 14 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="pill pill-emerald">{chapter.numberLabel}</span>
              <span className="pill pill-gold">کێشی وزاری: {chapter.wizariWeightPercent}% ({chapter.wizariAvgQuestions})</span>
              <span className="pill pill-blue">{chapter.pages}</span>
            </div>
            <h1 style={{ fontSize: 23 }}>{chapter.title}</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>{chapter.overview}</p>
          </div>

          <button
            type="button"
            className="btn btn-secondary no-print"
            onClick={() => exportOrPrint(`Kimya12-Section-${section.id}.pdf`, `کیمیای ١٢ — کەرتی ${section.id}`)}
          >
            <FileText size={15} /> چاپکردنی کەرت (PDF)
          </button>
        </div>

        {/* Sections of Selected Chapter */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {chapter.sections.map((sec) => {
            const active = sec.id === section.id;
            const done = progress.completedSections.includes(sec.id);
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  playClick(progress.soundEnabled);
                  onSelectSection(sec.id);
                }}
                style={{
                  padding: '9px 14px',
                  borderRadius: 12,
                  background: active ? 'var(--accent-soft)' : 'var(--bg-input)',
                  border: active ? `2px solid ${chapter.color}` : '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                {done ? <CheckCircle2 size={15} color="#10b981" /> : <Circle size={15} color="var(--text-muted)" />}
                <span>کەرتی {sec.id}: {sec.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Header + 4-Stage Mastery Tabs */}
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="pill pill-emerald">کەرتی {section.id}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{section.pages}</span>
              {guide && <span className="pill pill-blue">کاتی خوێندن: ~{guide.studyMinutes} خولەک</span>}
            </div>
            <h2 style={{ fontSize: 21, marginTop: 6 }}>{section.title}</h2>
          </div>

          <button
            type="button"
            className={`btn ${isCompleted ? 'btn-emerald' : 'btn-primary'} no-print`}
            onClick={() => {
              playClick(progress.soundEnabled);
              onToggleSectionComplete(section.id);
            }}
          >
            {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            {isCompleted ? 'ئەم کەرتە تەواو کراوە ✓' : 'تەواوم کرد (+٢٥ XP)'}
          </button>
        </div>

        {/* 4 Mastery Stage Tabs */}
        <div className="tabs-bar no-print" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 6, marginBottom: 20 }}>
          <button className={`tab-btn ${stage === 'story' ? 'active' : ''}`} onClick={() => setStage('story')}>
            ١. لە سفرەوە و شەرح
          </button>
          <button className={`tab-btn ${stage === 'formulas' ? 'active' : ''}`} onClick={() => setStage('formulas')}>
            ٢. هاوکێشە و نموونە ({section.examples.length})
          </button>
          <button className={`tab-btn ${stage === 'visuals' ? 'active' : ''}`} onClick={() => setStage('visuals')}>
            ٣. وێنە HD و مۆشنگرافی ({sectionDiagrams.length + sectionSims.length})
          </button>
          <button className={`tab-btn ${stage === 'check' ? 'active' : ''}`} onClick={() => setStage('check')}>
            ٤. تەڵەکان و تاقیکردنەوە
          </button>
        </div>

        {/* STAGE 1: From Zero Story + Golden Intuition + Core Concepts + Keyword Decoder + Q&A + Science Highlights */}
        {stage === 'story' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Golden Intuition Box */}
            <div
              style={{
                padding: '16px 18px',
                borderRadius: 14,
                background: 'linear-gradient(135deg, rgba(16,185,129,0.14), rgba(45,212,191,0.08))',
                border: '1px solid rgba(16,185,129,0.35)',
              }}
            >
              <div style={{ fontWeight: 800, color: 'var(--accent)', fontSize: 14.5, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 7 }}>
                <Lightbulb size={17} /> فیکرەی زێڕینی کەرتی {section.id}
              </div>
              <div style={{ fontSize: 14.5, lineHeight: 1.85 }}>
                <MathText text={section.goldenIntuition} />
              </div>
            </div>

            {/* From Zero Self-Study Story */}
            {guide && (
              <div
                style={{
                  padding: '16px 18px',
                  borderRadius: 14,
                  background: 'var(--tutor-surface)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <div style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: 14.5, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Sparkles size={17} /> شەرحی سادە لە سفرەوە (بێ پێشگریمانە)
                </div>
                <div style={{ fontSize: 14.3, lineHeight: 1.9 }}>
                  <MathText text={guide.fromZeroStory} />
                </div>
              </div>
            )}

            {/* Core Concepts Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {section.coreConcepts.map((concept, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 14,
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <h3 style={{ fontSize: 15.5, color: chapter.color, marginBottom: 10 }}>
                    <MathText text={concept.heading} />
                  </h3>
                  <ul style={{ paddingRight: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {concept.points.map((pt, pIdx) => (
                      <li key={pIdx} style={{ fontSize: 14.2, lineHeight: 1.82 }}>
                        <MathText text={pt} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Keyword Decoder */}
            {guide && guide.keywordDecoder.length > 0 && (
              <div style={{ padding: '16px 18px', borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 15.5, marginBottom: 10, color: 'var(--accent-2)' }}>
                  کۆدشکێنەری وشە کلیلەکانی پرسیاری وزاری
                </h3>
                <div className="grid-2" style={{ gap: 10 }}>
                  {guide.keywordDecoder.map((kw, idx) => (
                    <div key={idx} style={{ padding: 12, borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                      <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--accent-gold)', marginBottom: 4 }}>
                        «<MathText text={kw.phrase} />»
                      </div>
                      <div style={{ fontSize: 13.5, marginBottom: 4 }}>
                        <MathText text={kw.meaning} />
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        <MathText text={kw.tip} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Why & How Accordion Q&A */}
            {guide && guide.whyAndHowQA.length > 0 && (
              <div style={{ padding: '16px 18px', borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 15.5, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <HelpCircle size={17} color="var(--accent)" /> بۆچی و چۆن؟ (پرسیارە تێگەیشتنییەکان)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {guide.whyAndHowQA.map((qa, idx) => {
                    const isOpen = openQaIdx === idx;
                    return (
                      <div key={idx} style={{ borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                        <button
                          type="button"
                          onClick={() => setOpenQaIdx(isOpen ? null : idx)}
                          style={{ width: '100%', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'right', fontWeight: 700, fontSize: 14 }}
                        >
                          <span><MathText text={qa.question} /></span>
                          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        {isOpen && (
                          <div style={{ padding: '0 14px 14px', fontSize: 13.8, color: 'var(--text-secondary)', borderTop: '1px dashed var(--border)', paddingTop: 10 }}>
                            <MathText text={qa.answer} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Official Science Highlights (خوێندنەوەیەکی زانستییانە) */}
            {section.highlights && section.highlights.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {section.highlights.map((hl, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '15px 18px',
                      borderRadius: 14,
                      background: 'rgba(245, 158, 11, 0.08)',
                      border: '1px solid rgba(245, 158, 11, 0.34)',
                    }}
                  >
                    <div style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: 14.5, marginBottom: 6 }}>
                      ★ {hl.title}
                    </div>
                    <div style={{ fontSize: 13.8, marginBottom: 8 }}>
                      <MathText text={hl.summary} />
                    </div>
                    <ul style={{ paddingRight: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {hl.keyFacts.map((f, fi) => (
                        <li key={fi} style={{ fontSize: 13.2, color: 'var(--text-secondary)' }}>
                          <MathText text={f} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STAGE 2: Formulas, Strategy & Step-by-Step Solved Examples */}
        {stage === 'formulas' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {section.formulas.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 style={{ fontSize: 16 }}>یاسا و هاوکێشە سەرەکییەکانی کەرتی {section.id}</h3>
                {section.formulas.map((f) => (
                  <div
                    key={f.id}
                    style={{
                      padding: '16px 18px',
                      borderRadius: 14,
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                      <span style={{ fontWeight: 800, fontSize: 14.5, color: chapter.color }}>{f.name}</span>
                      <span className="pill pill-emerald">{f.unit}</span>
                    </div>
                    <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--bg-card)', overflowX: 'auto', marginBottom: 10 }}>
                      <MathBlock latex={f.latex} display />
                    </div>
                    <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                      <MathText text={f.variables} />
                    </div>
                    {f.trap && (
                      <div style={{ marginTop: 8, padding: '8px 12px', borderRadius: 10, background: 'rgba(244,63,94,0.10)', color: '#fda4af', fontSize: 12.8 }}>
                        <AlertTriangle size={13} style={{ verticalAlign: 'middle', marginLeft: 5 }} />
                        <MathText text={f.trap} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* How to choose formula & solving strategy */}
            <div style={{ padding: '16px 18px', borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: 15.5, color: 'var(--accent)', marginBottom: 10 }}>
                هەنگاوەکانی شیکارکردنی پرسیارەکان
              </h3>
              <ol style={{ paddingRight: 20, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {[...(guide?.howToChooseFormula ?? []), ...section.solvingStrategy].map((st, idx) => (
                  <li key={idx} style={{ fontSize: 14, lineHeight: 1.8 }}>
                    <MathText text={st} />
                  </li>
                ))}
              </ol>
            </div>

            {/* Solved Examples */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontSize: 16 }}>نموونەی شیکارکراوی کتێب و وزاری ({section.examples.length})</h3>
              {section.examples.map((ex) => {
                const expanded = openExampleIdx[ex.id] ?? true;
                return (
                  <div
                    key={ex.id}
                    style={{
                      padding: '16px 18px',
                      borderRadius: 14,
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                      <div style={{ fontWeight: 800, fontSize: 15 }}>{ex.title}</div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        {ex.source && <span className="pill pill-gold">{ex.source}</span>}
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ padding: '4px 10px', fontSize: 12 }}
                          onClick={() => setOpenExampleIdx((p) => ({ ...p, [ex.id]: !expanded }))}
                        >
                          {expanded ? 'شاردنەوەی هەنگاوەکان' : 'بینینی شیکار'}
                        </button>
                      </div>
                    </div>

                    <div style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 10 }}>
                      <MathText text={ex.problem} />
                    </div>

                    {expanded && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 10, borderTop: '1px dashed var(--border)' }}>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {ex.givens.map((g, gi) => (
                            <span key={gi} className="pill pill-blue" style={{ fontSize: 12 }}>
                              <MathText text={g} />
                            </span>
                          ))}
                        </div>
                        <ol style={{ paddingRight: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {ex.steps.map((s, si) => (
                            <li key={si} style={{ fontSize: 14, lineHeight: 1.8 }}>
                              <MathText text={s} />
                            </li>
                          ))}
                        </ol>
                        <div
                          style={{
                            padding: '10px 14px',
                            borderRadius: 10,
                            background: 'rgba(16, 185, 129, 0.14)',
                            border: '1px solid rgba(16, 185, 129, 0.35)',
                            fontWeight: 800,
                            color: 'var(--accent-emerald)',
                          }}
                        >
                          ئەنجامی کۆتایی: <MathText text={ex.answer} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STAGE 3: HD Diagrams & Interactive Motion Labs */}
        {stage === 'visuals' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {sectionDiagrams.length > 0 && (
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <ImageIcon size={18} color="var(--accent)" /> وێنە دووبارەکێشراوەکانی HD بۆ ئەم کەرتە
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {sectionDiagrams.map((diag) => (
                    <div key={diag.id} style={{ padding: 16, borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                        <div>
                          <span className="pill pill-emerald" style={{ marginLeft: 8 }}>{diag.figureNumber}</span>
                          <strong style={{ fontSize: 15 }}>{diag.title}</strong>
                        </div>
                        <button className="btn btn-primary" style={{ padding: '6px 14px', fontSize: 12.5 }} onClick={() => onOpenDiagram(diag.id)}>
                          کردنەوەی تەواو + خاڵە کارلێکییەکان
                        </button>
                      </div>
                      <div style={{ borderRadius: 12, overflow: 'hidden', background: '#07131a', padding: 8, marginBottom: 10 }}>
                        <DiagramArt diagramId={diag.id} />
                      </div>
                      <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                        <MathText text={diag.wizariFocus} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sectionSims.length > 0 && (
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <PlayCircle size={18} color="var(--accent-2)" /> تاقیگەی مۆشنگرافی زیندوو بۆ ئەم کەرتە
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {sectionSims.map((sim) => {
                    const Comp = sim.component;
                    return (
                      <div key={sim.id} style={{ padding: 16, borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                          <div>
                            <strong style={{ fontSize: 15.5 }}>{sim.title}</strong>
                            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{sim.subtitle}</div>
                          </div>
                          <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => onOpenSimulation(sim.id)}>
                            کردنەوە لە تاقیگەی مۆشن
                          </button>
                        </div>
                        <Comp />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {sectionDiagrams.length === 0 && sectionSims.length === 0 && (
              <div style={{ textAlign: 'center', padding: 30, color: 'var(--text-secondary)' }}>
                هەموو وێنە و تاقیگەکانی ئەم بەندە لە لاپەڕەی «وێنە HDکان» و «تاقیگەی مۆشنگرافی» بەردەستن.
              </div>
            )}
          </div>
        )}

        {/* STAGE 4: Wizari Traps + 3-Q Checkpoint + Feynman + Personal Notes */}
        {stage === 'check' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Wizari Traps */}
            <div
              style={{
                padding: '16px 18px',
                borderRadius: 14,
                background: 'rgba(244, 63, 94, 0.08)',
                border: '1px solid rgba(244, 63, 94, 0.34)',
              }}
            >
              <h3 style={{ fontSize: 15.5, color: '#fda4af', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
                <AlertTriangle size={17} /> تەڵە مەترسیدارەکانی وزاری لە کەرتی {section.id}
              </h3>
              <ul style={{ paddingRight: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {section.wizariTraps.map((trap, idx) => (
                  <li key={idx} style={{ fontSize: 14, lineHeight: 1.8 }}>
                    <MathText text={trap} />
                  </li>
                ))}
              </ul>
            </div>

            {/* 3 Interactive Checkpoints */}
            {guide && guide.checkpoints.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 style={{ fontSize: 16 }}>پشکنینی خێرای تێگەیشتن ({guide.checkpoints.length} پرسیار — +١٥ XP بۆ هەر وەڵامێکی ڕاست)</h3>
                {guide.checkpoints.map((cp, idx) => {
                  const picked = cpAnswers[cp.id];
                  const answered = picked !== undefined;
                  return (
                    <div key={cp.id} style={{ padding: 16, borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                        <span className="pill pill-purple">پرسیاری {idx + 1} • {cp.difficulty}</span>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ padding: '4px 10px', fontSize: 12 }}
                          onClick={() => setCpHints((p) => ({ ...p, [cp.id]: !p[cp.id] }))}
                        >
                          <Lightbulb size={13} /> {cpHints[cp.id] ? 'شاردنەوەی ئاماژە' : 'ئاماژە (Hint)'}
                        </button>
                      </div>

                      <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 10 }}>
                        <MathText text={cp.question} />
                      </div>

                      {cpHints[cp.id] && (
                        <div style={{ padding: '8px 12px', borderRadius: 10, background: 'rgba(245,158,11,0.12)', fontSize: 12.8, marginBottom: 10, color: 'var(--accent-gold)' }}>
                          💡 <MathText text={cp.hint} />
                        </div>
                      )}

                      <div className="grid-2" style={{ gap: 8 }}>
                        {cp.options.map((opt, oIdx) => {
                          const isCorrect = oIdx === cp.correctIndex;
                          const isPicked = picked === oIdx;
                          let bg = 'var(--bg-card)';
                          let border = 'var(--border)';
                          if (answered) {
                            if (isCorrect) { bg = 'rgba(16,185,129,0.20)'; border = '#10b981'; }
                            else if (isPicked) { bg = 'rgba(244,63,94,0.20)'; border = '#fb7185'; }
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={answered}
                              onClick={() => handleAnswerCheckpoint(cp.id, oIdx, cp.correctIndex)}
                              style={{
                                padding: '10px 13px',
                                borderRadius: 11,
                                background: bg,
                                border: `1.5px solid ${border}`,
                                textAlign: 'right',
                                fontSize: 13.5,
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                              }}
                            >
                              {answered && isCorrect && <Check size={15} color="#10b981" />}
                              {answered && isPicked && !isCorrect && <X size={15} color="#fb7185" />}
                              <MathText text={opt} />
                            </button>
                          );
                        })}
                      </div>

                      {answered && (
                        <div style={{ marginTop: 10, padding: '10px 12px', borderRadius: 10, background: 'var(--bg-card)', border: '1px solid var(--border)', fontSize: 13.5 }}>
                          <strong style={{ color: 'var(--accent-emerald)' }}>ڕوونکردنەوە: </strong>
                          <MathText text={cp.explanation} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Feynman Self-Check + Personal Section Notes */}
            <div className="grid-2" style={{ gap: 14 }}>
              <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 800, fontSize: 14.5, marginBottom: 6 }}>تەکنیکی فاینمان (Feynman Check)</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
                  ئایا دەتوانیت بیرۆکەی سەرەکی کەرتی {section.id} بە زمانی خۆت و بێ سەیرکردنی کتێب بۆ هاوڕێیەکت شەرح بکەیت؟
                </p>
                <button
                  type="button"
                  className={`btn ${isFeynmanChecked ? 'btn-emerald' : 'btn-secondary'}`}
                  onClick={() => {
                    playClick(progress.soundEnabled);
                    onToggleFeynman(section.id);
                  }}
                >
                  <CheckCircle2 size={15} />
                  {isFeynmanChecked ? 'بەڵێ! دەتوانم بە ئاسانی شەرحی بکەم ✓' : 'تۆمارکردنی دڵنیایی فاینمان'}
                </button>
              </div>

              <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 800, fontSize: 14.5, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <PenTool size={15} color="var(--accent)" /> تێبینی تایبەتی خۆت بۆ کەرتی {section.id}
                </div>
                <textarea
                  rows={3}
                  value={progress.sectionNotes[section.id] ?? ''}
                  onChange={(e) => onSaveNote(section.id, e.target.value)}
                  placeholder="هەر یاسایەک، هێڵکارییەک یان خاڵێکی گرنگ لێرە بنووسە (خۆکارانە ئۆفلاین پاشەکەوت دەکرێت)..."
                  style={{
                    width: '100%',
                    padding: 10,
                    borderRadius: 10,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-strong)',
                    fontSize: 13.2,
                    resize: 'vertical',
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
