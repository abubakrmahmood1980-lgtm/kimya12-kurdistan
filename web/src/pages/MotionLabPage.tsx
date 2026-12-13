import React, { useMemo, useState } from 'react';
import { PlayCircle, LayoutGrid, GitBranch, FileText, Sparkles } from 'lucide-react';
import { SIMULATIONS } from '../components/simulations/SimulationRegistry';
import { INFOGRAPHICS } from '../data/infographics';
import { MathBlock, MathText } from '../components/MathText';
import { ChapterId, INCLUDED_CHAPTER_IDS } from '../types';
import { exportOrPrint } from '../utils/storage';
import { playClick } from '../utils/soundEngine';

interface MotionLabPageProps {
  initialSimId?: string | null;
  soundEnabled: boolean;
}

export const MotionLabPage: React.FC<MotionLabPageProps> = ({ initialSimId, soundEnabled }) => {
  const [mode, setMode] = useState<'simulations' | 'infographics'>('simulations');
  const [selectedSimId, setSelectedSimId] = useState<string>(initialSimId || SIMULATIONS[0].id);
  const [selectedInfoCh, setSelectedInfoCh] = useState<ChapterId>(1);

  React.useEffect(() => {
    if (initialSimId) {
      setSelectedSimId(initialSimId);
      setMode('simulations');
    }
  }, [initialSimId]);

  const activeSim = useMemo(
    () => SIMULATIONS.find((s) => s.id === selectedSimId) ?? SIMULATIONS[0],
    [selectedSimId]
  );
  const ActiveSimComponent = activeSim.component;

  const activeInfographic = useMemo(
    () => INFOGRAPHICS.find((i) => i.chapterId === selectedInfoCh) ?? INFOGRAPHICS[0],
    [selectedInfoCh]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="pill pill-emerald"><PlayCircle size={13} /> ١٠ تاقیگەی مۆشنگرافی زیندوو</span>
              <span className="pill pill-gold"><LayoutGrid size={13} /> ٨ ئینفۆگرافیکی تەواوی بەندەکان</span>
            </div>
            <h1 style={{ fontSize: 23 }}>تاقیگەی مۆشنگرافی زیندوو و ئینفۆگرافیکی کیمیای ١٢</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              تاقیکردنەوە کیمیاییەکان بە شێوەی جووڵاو و کارلێکی ببینە (گڵۆپی کارەبا، سەنگاندن، گۆڕانی لۆشاتلیێ، هاندەر، بۆفەر و پۆلیمەر) + نەخشەی بینراوی هەر ٨ بەندەکە!
            </p>
          </div>
          {mode === 'infographics' && (
            <button
              className="btn btn-secondary no-print"
              onClick={() => exportOrPrint(`Kimya12-Infographic-Ch${activeInfographic.chapterId}.pdf`, activeInfographic.title)}
            >
              <FileText size={15} /> چاپکردنی ئینفۆگرافی (PDF)
            </button>
          )}
        </div>

        <div className="tabs-bar no-print" style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button className={`tab-btn ${mode === 'simulations' ? 'active' : ''}`} onClick={() => setMode('simulations')}>
            <PlayCircle size={15} style={{ verticalAlign: 'middle', marginLeft: 6 }} />
            ١٠ تاقیگەی مۆشنگرافی کارلێکی
          </button>
          <button className={`tab-btn ${mode === 'infographics' ? 'active' : ''}`} onClick={() => setMode('infographics')}>
            <LayoutGrid size={15} style={{ verticalAlign: 'middle', marginLeft: 6 }} />
            ٨ ئینفۆگرافی و نەخشەی هزری بەندەکان
          </button>
        </div>
      </div>

      {/* MODE 1: 10 Live Motion Graphics Labs */}
      {mode === 'simulations' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {SIMULATIONS.map((sim) => {
              const active = sim.id === activeSim.id;
              return (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setSelectedSimId(sim.id);
                  }}
                  style={{
                    padding: '9px 13px',
                    borderRadius: 12,
                    background: active ? 'var(--accent-soft)' : 'var(--bg-card)',
                    border: active ? '2px solid var(--accent)' : '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontSize: 12.8,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span className="pill pill-emerald" style={{ fontSize: 10.5, padding: '1px 7px' }}>ب{sim.chapterId}</span>
                  <span>{sim.title}</span>
                </button>
              );
            })}
          </div>

          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div>
                <span className="pill pill-emerald" style={{ marginBottom: 6 }}>بەندی {activeSim.chapterId}</span>
                <h2 style={{ fontSize: 20 }}>{activeSim.title}</h2>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 3 }}>
                  <MathText text={activeSim.subtitle} />
                </div>
              </div>
              <div style={{ padding: '8px 14px', borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                <MathBlock latex={activeSim.formula} />
              </div>
            </div>

            <ActiveSimComponent />
          </div>
        </div>
      )}

      {/* MODE 2: 8 Chapter Infographics */}
      {mode === 'infographics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} className="no-print">
            {INCLUDED_CHAPTER_IDS.map((chId) => (
              <button
                key={chId}
                type="button"
                className={`btn ${selectedInfoCh === chId ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '7px 14px', fontSize: 13 }}
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedInfoCh(chId);
                }}
              >
                ئینفۆگرافیکی بەندی {chId}
              </button>
            ))}
          </div>

          {/* Central Concept Hub */}
          <div
            className="card"
            style={{
              padding: 24,
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.16), rgba(6,182,212,0.10))',
              borderColor: 'rgba(16,185,129,0.40)',
            }}
          >
            <span className="pill pill-gold" style={{ marginBottom: 8 }}>
              <Sparkles size={13} /> نەخشەی گشتگیری بەندی {activeInfographic.chapterId}
            </span>
            <h2 style={{ fontSize: 22, marginBottom: 6 }}>{activeInfographic.title}</h2>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--accent)' }}>
              <MathText text={activeInfographic.centralConcept} />
            </div>
          </div>

          {/* Mind Map Branches */}
          <div className="grid-3" style={{ gap: 14 }}>
            {activeInfographic.branches.map((br, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  padding: 18,
                  borderTop: `4px solid ${br.color}`,
                }}
              >
                <h3 style={{ fontSize: 15.5, color: br.color, marginBottom: 10 }}>{br.title}</h3>
                <ul style={{ paddingRight: 18, display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {br.items.map((item, ii) => (
                    <li key={ii} style={{ fontSize: 13.6, lineHeight: 1.75 }}>
                      <MathText text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Decision Tree */}
          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 16.5, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
              <GitBranch size={18} color="var(--accent-gold)" /> درەختی بڕیاردانی خێرا لە تاقیکردنەوەدا
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activeInfographic.decisionTree.map((node, idx) => (
                <div key={idx} style={{ padding: 14, borderRadius: 13, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 800, fontSize: 14.5, marginBottom: 8 }}>
                    <MathText text={node.question} />
                  </div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    <div style={{ padding: '9px 12px', borderRadius: 10, background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.34)', fontSize: 13.3 }}>
                      <strong style={{ color: '#34d399' }}>✓ بەڵێ: </strong>
                      <MathText text={node.yesPath} />
                    </div>
                    <div style={{ padding: '9px 12px', borderRadius: 10, background: 'rgba(244,63,94,0.10)', border: '1px solid rgba(244,63,94,0.34)', fontSize: 13.3 }}>
                      <strong style={{ color: '#fda4af' }}>✕ نەخێر: </strong>
                      <MathText text={node.noPath} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Table & Proportion Laws */}
          <div className="grid-2" style={{ gap: 16 }}>
            <div className="card" style={{ padding: 18, overflowX: 'auto' }}>
              <h3 style={{ fontSize: 16, marginBottom: 12 }}>{activeInfographic.comparisonTable.title}</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    {activeInfographic.comparisonTable.headers.map((h, hi) => (
                      <th key={hi}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeInfographic.comparisonTable.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci}><MathText text={cell} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <h3 style={{ fontSize: 16, marginBottom: 12 }}>پەیوەندییە ڕاستەوانە و پێچەوانەکان</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {activeInfographic.proportions.map((p, pi) => (
                  <div key={pi} style={{ padding: '11px 14px', borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 800, color: 'var(--accent)', fontSize: 14 }}>
                      <MathText text={p.law} />
                    </div>
                    <div style={{ fontSize: 13.2, marginTop: 3 }}>
                      <MathText text={p.relation} />
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                      <MathText text={p.effect} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
