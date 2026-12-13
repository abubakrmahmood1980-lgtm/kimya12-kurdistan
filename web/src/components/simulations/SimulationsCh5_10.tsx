import React, { useEffect, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { MathText } from '../MathText';

// ============================================================================
// 6) SIM CH5: Collision Theory, Rate & Catalyst Motion Lab
// ============================================================================
export const KineticsLabSim: React.FC = () => {
  const [temp, setTemp] = useState(300); // K
  const [conc, setConc] = useState(2); // 1..4
  const [catalyst, setCatalyst] = useState<'none' | 'I-' | 'enzyme'>('none');
  const [running, setRunning] = useState(true);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    const step = () => {
      setT((prev) => prev + (temp / 300) * 0.045);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [running, temp]);

  const ea = catalyst === 'none' ? 75 : catalyst === 'I-' ? 58 : 4;
  const dh = -98;
  const eaRev = ea - dh;
  const relRate = Number(((conc * conc) * Math.pow(2, (temp - 300) / 30) * (catalyst === 'none' ? 1 : catalyst === 'I-' ? 4.5 : 35)).toFixed(1));

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        <button className={`chip-btn ${catalyst === 'none' ? 'active' : ''}`} onClick={() => setCatalyst('none')}>بێ هاندەر (Ea=75)</button>
        <button className={`chip-btn ${catalyst === 'I-' ? 'active' : ''}`} onClick={() => setCatalyst('I-')}>هاندەری I⁻ (Ea=58)</button>
        <button className={`chip-btn ${catalyst === 'enzyme' ? 'active' : ''}`} onClick={() => setCatalyst('enzyme')}>ئەنزایم (Ea=4)</button>
        <button className="chip-btn" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>

      <div className="sim-slider-row">
        <label>پلەی گەرمی: <strong>{temp} K</strong> (خێرایی گەردەکان و $k$ زیاد دەکات!)</label>
        <input type="range" min={250} max={420} step={10} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
      </div>
      <div className="sim-slider-row">
        <label>خەستی $[A]$: <strong>{conc} M</strong> (بۆ پلەی دووەم $R \\propto [A]^2$)</label>
        <input type="range" min={1} max={4} step={1} value={conc} onChange={(e) => setConc(Number(e.target.value))} />
      </div>

      <svg viewBox="0 0 640 230" className="sim-svg">
        <rect width="640" height="230" rx="12" fill="#071921" />
        {/* Left: Animated Collision Chamber */}
        <rect x="20" y="20" width="270" height="190" rx="12" fill="#0b1f29" stroke="#ec4899" strokeWidth="1.6" />
        <text x="155" y="40" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">ژووری پێکداکەوتنی گەردەکان</text>
        {Array.from({ length: conc * 4 }, (_, i) => {
          const x = 44 + ((Math.sin(t * (0.9 + (i % 3) * 0.25) + i * 1.7) + 1) / 2) * 222;
          const y = 58 + ((Math.cos(t * (0.8 + (i % 4) * 0.22) + i * 2.3) + 1) / 2) * 134;
          return <circle key={i} cx={x} cy={y} r="7.5" fill={i % 2 === 0 ? '#38bdf8' : '#f43f5e'} stroke="#fff" strokeWidth="1" />;
        })}

        {/* Right: Dynamic Ea Curve */}
        <g transform="translate(310, 20)">
          <rect width="310" height="190" rx="12" fill="#0b1f29" stroke="#38bdf8" strokeWidth="1.6" />
          <line x1="25" y1="100" x2="88" y2="100" stroke="#38bdf8" strokeWidth="3.5" />
          <line x1="220" y1="162" x2="290" y2="162" stroke="#10b981" strokeWidth="3.5" />
          {/* Ghost uncatalyzed curve */}
          <path d="M 88 100 C 125 18, 185 18, 220 162" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" />
          {/* Active curve */}
          <path
            d={`M 88 100 C 125 ${100 - ea * 1.05}, 185 ${100 - ea * 1.05}, 220 162`}
            fill="none"
            stroke={catalyst === 'none' ? '#fb7185' : catalyst === 'I-' ? '#f59e0b' : '#34d399'}
            strokeWidth="3.5"
          />
          <text x="155" y="24" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">Ea = {ea} kJ/mol  |  ΔH = {dh} (نەگۆڕ!)</text>
          <text x="54" y="92" textAnchor="middle" fill="#bae6fd" fontSize="10">کارلێککردوو</text>
          <text x="255" y="154" textAnchor="middle" fill="#a7f3d0" fontSize="10">بەرهەم</text>
        </g>
      </svg>

      <div className="sim-readouts-grid">
        <div className="sim-readout"><span>وزەی چالاککردنی پێشینە ($E_a$)</span><strong>{ea} kJ/mol</strong></div>
        <div className="sim-readout"><span>وزەی چالاککردنی پاشینە ($E_a'$)</span><strong>{eaRev} kJ/mol</strong></div>
        <div className="sim-readout"><span>گۆڕانی ئینساڵپی ($\\Delta H$)</span><strong>{dh} kJ/mol (ناگۆڕێت!)</strong></div>
        <div className="sim-readout"><span>خێرایی ڕێژەیی ($R$)</span><strong>{relRate}×</strong></div>
      </div>
    </div>
  );
};

// ============================================================================
// 7) SIM CH6: Le Chatelier Equilibrium Shift Lab
// ============================================================================
type DisturbType = 'none' | 'heat' | 'cool' | 'pressureUp' | 'pressureDown' | 'addReactant' | 'catalyst';

export const LeChatelierLabSim: React.FC = () => {
  const [disturb, setDisturb] = useState<DisturbType>('none');

  // System: N2(g) + 3H2(g) <=> 2NH3(g) + 92 kJ (Exothermic, 4 mol gas -> 2 mol gas)
  const STATES: Record<DisturbType, { label: string; shift: string; kChange: string; n2: number; h2: number; nh3: number; explanation: string }> = {
    none: { label: 'باری هاوسەنگی سەرەتایی', shift: 'هاوسەنگ (Rf = Rr)', kChange: 'K نەگۆڕە', n2: 45, h2: 60, nh3: 55, explanation: 'سیستەمی هابەر لە هاوسەنگی جووڵاودایە: 4 مۆڵ گاز لە چەپ ⇌ 2 مۆڵ گاز لە ڕاست + 92 kJ.' },
    heat: { label: 'بەرزکردنەوەی پلەی گەرمی (+T)', shift: '← لادان بەرەو چەپ', kChange: 'K کەم دەکات!', n2: 68, h2: 82, nh3: 28, explanation: 'کارلێک گەرمیدەرە (وزە لە ڕاستە)، گەرمکردن بەرەو چەپ دەیبات و بەهای K کەم دەکات!' },
    cool: { label: 'دابەزاندنی پلەی گەرمی (−T)', shift: 'لادان بەرەو ڕاست →', kChange: 'K زیاد دەکات!', n2: 26, h2: 34, nh3: 84, explanation: 'ساردکردنەوە وزە لادەبات، بۆیە سیستەم بەرەو ڕاست دەچێت بۆ قەرەبووکردنەوەی گەرمی و K زیاد دەکات!' },
    pressureUp: { label: 'زیادکردنی پەستان / کەمکردنی قەبارە', shift: 'لادان بەرەو ڕاست →', kChange: 'K ناگۆڕێت!', n2: 28, h2: 36, nh3: 80, explanation: 'مۆڵی گازی چەپ (4) > ڕاست (2)، بۆیە پەستانی بەرز بەرەو کەمترین مۆڵی گاز (ڕاست) دەیبات بێ گۆڕینی K!' },
    pressureDown: { label: 'کەمکردنەوەی پەستان / زیادکردنی قەبارە', shift: '← لادان بەرەو چەپ', kChange: 'K ناگۆڕێت!', n2: 65, h2: 78, nh3: 32, explanation: 'فراوانبوونی دەفر بەرەو زۆرترین مۆڵی گاز (چەپ = 4 مۆڵ) دەیبات؛ بەهای K نەگۆڕە!' },
    addReactant: { label: 'زیادکردنی گازی N₂', shift: 'لادان بەرەو ڕاست →', kChange: 'K ناگۆڕێت!', n2: 72, h2: 40, nh3: 78, explanation: 'زیادکردنی N₂ هاوسەنگی بەرەو ڕاست دەبات؛ H₂ بەکاردەبرێت (کەم دەکات) و NH₃ زیاد دەکات!' },
    catalyst: { label: 'زیادکردنی هاندەری ئاسن (Fe)', shift: 'لانادات (تەنها خێراترە)', kChange: 'K ناگۆڕێت!', n2: 45, h2: 60, nh3: 55, explanation: 'هاندەر هەردوو Rf و Rr بە یەکسانی زیاد دەکات؛ خەستییەکانی هاوسەنگی و K ناگۆڕێت!' },
  };

  const s = STATES[disturb];

  return (
    <div className="sim-box">
      <div style={{ marginBottom: 10, padding: '8px 12px', borderRadius: 10, background: 'var(--bg-elevated)', textAlign: 'center' }}>
        <MathText text="$\ce{N2(g) + 3H2(g) <=> 2NH3(g) + 92 kJ}$  (٤ مۆڵ گاز $\rightleftharpoons$ ٢ مۆڵ گاز)" />
      </div>

      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 6 }}>
        {([
          ['none', 'هاوسەنگی'],
          ['heat', 'گەرمکردن (+T)'],
          ['cool', 'ساردکردن (−T)'],
          ['pressureUp', 'پەستان زیاد (+P)'],
          ['pressureDown', 'قەبارە زیاد (+V)'],
          ['addReactant', 'زیادکردنی N₂'],
          ['catalyst', 'هاندەر (Fe)'],
        ] as [DisturbType, string][]).map(([k, txt]) => (
          <button key={k} className={`chip-btn ${disturb === k ? 'active' : ''}`} onClick={() => setDisturb(k)}>
            {txt}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, margin: '14px 0' }}>
        {[
          { name: '[N₂]', val: s.n2, color: '#38bdf8' },
          { name: '[H₂]', val: s.h2, color: '#a855f7' },
          { name: '[NH₃] (بەرهەم)', val: s.nh3, color: '#10b981' },
        ].map((b, i) => (
          <div key={i} style={{ background: 'var(--bg-elevated)', borderRadius: 10, padding: 12, textAlign: 'center', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>{b.name}</div>
            <div style={{ height: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
              <div style={{ width: 48, height: `${b.val}%`, background: b.color, borderRadius: '8px 8px 2px 2px', transition: 'height 0.45s ease' }} />
            </div>
            <div style={{ fontWeight: 800, marginTop: 6 }}>{b.val}%</div>
          </div>
        ))}
      </div>

      <div className="sim-readouts-grid">
        <div className="sim-readout"><span>ئاراستەی لادان</span><strong>{s.shift}</strong></div>
        <div className="sim-readout"><span>بەهای $K$</span><strong>{s.kChange}</strong></div>
      </div>
      <div style={{ marginTop: 8, fontSize: 13, color: 'var(--accent-gold)' }}>★ {s.explanation}</div>
    </div>
  );
};

// ============================================================================
// 8) SIM CH6: Buffer & Ksp Precipitation Live Lab
// ============================================================================
export const BufferKspLabSim: React.FC = () => {
  const [caExp, setCaExp] = useState(-3.0); // 10^-3 M
  const [fExp, setFExp] = useState(-2.6); // 10^-2.6 M

  const ca = Math.pow(10, caExp);
  const f = Math.pow(10, fExp);
  const q = ca * f * f;
  const ksp = 5.3e-9; // CaF2
  const precipitates = q > ksp;

  return (
    <div className="sim-box">
      <div style={{ marginBottom: 10, padding: '8px 12px', borderRadius: 10, background: 'var(--bg-elevated)', textAlign: 'center' }}>
        <MathText text="هاوسەنگی توانەوەی فلۆریدی کالیسیۆم: $\ce{CaF2(s) <=> Ca^{2+}(aq) + 2F-(aq)}$  ($K_{sp} = 5.3\times 10^{-9}$)" />
      </div>

      <div className="sim-slider-row">
        <label><MathText text="خەستی $[\ce{Ca^{2+}}]$:" /> <strong>{ca.toExponential(2)} M</strong></label>
        <input type="range" min={-5} max={-1.5} step={0.1} value={caExp} onChange={(e) => setCaExp(Number(e.target.value))} />
      </div>
      <div className="sim-slider-row">
        <label><MathText text="خەستی $[\ce{F-}]$ (لە $Q$دا دووجا دەکرێت!):" /> <strong>{f.toExponential(2)} M</strong></label>
        <input type="range" min={-4.5} max={-1.5} step={0.1} value={fExp} onChange={(e) => setFExp(Number(e.target.value))} />
      </div>

      <svg viewBox="0 0 640 180" className="sim-svg">
        <rect width="640" height="180" rx="12" fill="#071921" />
        {/* Beaker */}
        <path d="M 220 22 L 220 152 Q 220 166 236 166 L 404 166 Q 420 166 420 152 L 420 22" fill="#0ea5e9" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="2.2" />
        {precipitates && (
          <g>
            <path d="M 228 134 Q 275 118 320 128 Q 368 118 412 134 L 412 158 Q 412 162 400 162 L 240 162 Q 228 162 228 158 Z" fill="#f8fafc" fillOpacity="0.88" />
            <text x="320" y="150" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">نیشتووی سپی CaF₂(s)!</text>
          </g>
        )}
        <text x="320" y="68" textAnchor="middle" fill={precipitates ? '#fb7185' : '#34d399'} fontSize="15" fontWeight="800">
          {precipitates ? 'Q > Ksp ← نیشتوو پێکدێت!' : 'Q < Ksp ← هەمووی تواوەیە (بێ نیشتوو)'}
        </text>
        <text x="320" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="12">
          Q = [Ca²⁺][F⁻]² = {q.toExponential(2)}
        </text>
      </svg>

      <div className="sim-readouts-grid">
        <div className="sim-readout"><span>ئەنجامی ئایۆنی (Q)</span><strong>{q.toExponential(2)}</strong></div>
        <div className="sim-readout"><span>جێگیری Ksp</span><strong>5.30 × 10⁻⁹</strong></div>
        <div className="sim-readout"><span>بڕیار</span><strong>{precipitates ? 'نیشتوو دروست دەبێت' : 'نیشتوو دروست نابێت'}</strong></div>
      </div>
    </div>
  );
};

// ============================================================================
// 9) SIM CH9: Organic Hybridization & Cis/Trans Geometric Isomer Lab
// ============================================================================
export const Organic3DLabSim: React.FC = () => {
  const [view, setView] = useState<'sp3' | 'sp2' | 'sp' | 'cis' | 'trans'>('cis');

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        {[
          ['sp3', 'sp³ (تاک — 109.5°)'],
          ['sp2', 'sp² (دووانی — 120°)'],
          ['sp', 'sp (سیانی — 180°)'],
          ['cis', '(ل) سێس ٢-بیوتین'],
          ['trans', '(د) ترانس ٢-بیوتین'],
        ].map(([k, lbl]) => (
          <button key={k} className={`chip-btn ${view === k ? 'active' : ''}`} onClick={() => setView(k as typeof view)}>
            {lbl}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 640 210" className="sim-svg">
        <rect width="640" height="210" rx="12" fill="#071921" />
        {(view === 'cis' || view === 'trans') ? (
          <g transform="translate(320, 105)">
            <line x1="-54" y1="-5" x2="54" y2="-5" stroke="#22d3ee" strokeWidth="4" />
            <line x1="-54" y1="5" x2="54" y2="5" stroke="#22d3ee" strokeWidth="4" />
            <circle cx="-54" cy="0" r="18" fill="#0ea5e9" /><text x="-54" y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">C</text>
            <circle cx="54" cy="0" r="18" fill="#0ea5e9" /><text x="54" y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">C</text>
            {/* Left substituents */}
            <line x1="-68" y1="-12" x2="-118" y2="-54" stroke="#fbbf24" strokeWidth="3.5" />
            <circle cx="-132" cy="-62" r="22" fill="#f59e0b" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="2" />
            <text x="-132" y="-57" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="800">CH₃</text>

            <line x1="-68" y1="12" x2="-118" y2="54" stroke="#94a3b8" strokeWidth="2.5" />
            <circle cx="-128" cy="60" r="14" fill="#64748b" fillOpacity="0.3" stroke="#cbd5e1" />
            <text x="-128" y="64" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">H</text>

            {/* Right substituents swap based on cis vs trans */}
            <line x1="68" y1={view === 'cis' ? -12 : 12} x2="118" y2={view === 'cis' ? -54 : 54} stroke="#fbbf24" strokeWidth="3.5" />
            <circle cx="132" cy={view === 'cis' ? -62 : 62} r="22" fill="#f59e0b" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="2" />
            <text x="132" y={view === 'cis' ? -57 : 67} textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="800">CH₃</text>

            <line x1="68" y1={view === 'cis' ? 12 : -12} x2="118" y2={view === 'cis' ? 54 : -54} stroke="#94a3b8" strokeWidth="2.5" />
            <circle cx="128" cy={view === 'cis' ? 60 : -60} r="14" fill="#64748b" fillOpacity="0.3" stroke="#cbd5e1" />
            <text x="128" y={view === 'cis' ? 64 : -56} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">H</text>

            <text x="0" y="92" textAnchor="middle" fill="#34d399" fontSize="13.5" fontWeight="800">
              {view === 'cis' ? '(ل) ٢-بیوتین: هەردوو CH₃ لە هەمان لای بەندە دووانییەکەن!' : '(د) ٢-بیوتین: دوو کۆمەڵە CH₃ لە دوو لای دژبەیەکن!'}
            </text>
          </g>
        ) : (
          <g transform="translate(320, 96)">
            {view === 'sp3' && (
              <>
                <line x1="0" y1="0" x2="0" y2="-60" stroke="#94a3b8" strokeWidth="3" />
                <line x1="0" y1="0" x2="-58" y2="38" stroke="#94a3b8" strokeWidth="3" />
                <line x1="0" y1="0" x2="58" y2="38" stroke="#94a3b8" strokeWidth="3" />
                <line x1="0" y1="0" x2="26" y2="56" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 3" />
                <circle cx="0" cy="0" r="20" fill="#22c55e" /><text x="0" y="6" textAnchor="middle" fill="#04120c" fontSize="15" fontWeight="800">C</text>
                <text x="0" y="94" textAnchor="middle" fill="#4ade80" fontSize="13" fontWeight="700">دووڕەگبوونی sp³ — چوارڕوو (109.5°) — بەندی تاک و ئەڵماس</text>
              </>
            )}
            {view === 'sp2' && (
              <>
                <line x1="-45" y1="-4" x2="45" y2="-4" stroke="#38bdf8" strokeWidth="4" />
                <line x1="-45" y1="4" x2="45" y2="4" stroke="#38bdf8" strokeWidth="4" />
                <circle cx="-45" cy="0" r="18" fill="#0ea5e9" /><circle cx="45" cy="0" r="18" fill="#0ea5e9" />
                <text x="-45" y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">C</text>
                <text x="45" y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">C</text>
                <text x="0" y="94" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="700">دووڕەگبوونی sp² — سێگۆشەی تەخت (120°) — ئەلکین، بەنزین و گرافیت</text>
              </>
            )}
            {view === 'sp' && (
              <>
                <line x1="-55" y1="-7" x2="55" y2="-7" stroke="#fbbf24" strokeWidth="3" />
                <line x1="-55" y1="0" x2="55" y2="0" stroke="#fbbf24" strokeWidth="3" />
                <line x1="-55" y1="7" x2="55" y2="7" stroke="#fbbf24" strokeWidth="3" />
                <line x1="-110" y1="0" x2="-55" y2="0" stroke="#94a3b8" strokeWidth="3" />
                <line x1="55" y1="0" x2="110" y2="0" stroke="#94a3b8" strokeWidth="3" />
                <circle cx="-55" cy="0" r="18" fill="#f59e0b" /><circle cx="55" cy="0" r="18" fill="#f59e0b" />
                <text x="-55" y="5" textAnchor="middle" fill="#1e1304" fontSize="14" fontWeight="800">C</text>
                <text x="55" y="5" textAnchor="middle" fill="#1e1304" fontSize="14" fontWeight="800">C</text>
                <text x="0" y="94" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">دووڕەگبوونی sp — هێڵی ڕاست (180°) — ئەلکاین (C₂H₂) و HCN</text>
              </>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// 10) SIM CH10: Addition Polymerization & Rubber Vulcanization Lab
// ============================================================================
export const PolymersLabSim: React.FC = () => {
  const [sulfurLevel, setSulfurLevel] = useState(3); // 0..6 crosslinks
  const [polymerType, setPolymerType] = useState<'pe' | 'teflon' | 'rubber'>('rubber');

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        <button className={`chip-btn ${polymerType === 'rubber' ? 'active' : ''}`} onClick={() => setPolymerType('rubber')}>ڤەڵکەنایزکردنی لاستیک (+S)</button>
        <button className={`chip-btn ${polymerType === 'pe' ? 'active' : ''}`} onClick={() => setPolymerType('pe')}>پۆلی‌ئێثیلین (C₂H₄)</button>
        <button className={`chip-btn ${polymerType === 'teflon' ? 'active' : ''}`} onClick={() => setPolymerType('teflon')}>تێفلۆن (C₂F₄)</button>
      </div>

      {polymerType === 'rubber' && (
        <div className="sim-slider-row">
          <label>ژمارەی پردەکانی گۆگرد (پێکداچوونی پۆلی‌ئایزۆپرین): <strong>{sulfurLevel} پرد</strong> ({sulfurLevel === 0 ? 'نەرم و لینج' : sulfurLevel < 4 ? 'لاستیکی تۆکمە و لاستیکی' : 'زۆر ڕەق و بەرگەگر — تایە!'})</label>
          <input type="range" min={0} max={6} step={1} value={sulfurLevel} onChange={(e) => setSulfurLevel(Number(e.target.value))} />
        </div>
      )}

      <svg viewBox="0 0 640 190" className="sim-svg">
        <rect width="640" height="190" rx="12" fill="#071921" />
        {polymerType === 'rubber' ? (
          <g>
            <path d="M 60 66 Q 140 50, 220 66 T 380 66 T 580 66" fill="none" stroke="#34d399" strokeWidth="5" />
            <path d="M 60 124 Q 140 108, 220 124 T 380 124 T 580 124" fill="none" stroke="#34d399" strokeWidth="5" />
            {Array.from({ length: sulfurLevel }, (_, idx) => {
              const x = 110 + idx * 82;
              return (
                <g key={idx}>
                  <line x1={x} y1="66" x2={x} y2="124" stroke="#facc15" strokeWidth="4" />
                  <circle cx={x} cy="95" r="12" fill="#eab308" stroke="#fef08a" strokeWidth="1.8" />
                  <text x={x} y="99" textAnchor="middle" fill="#422006" fontSize="11" fontWeight="900">S</text>
                </g>
              );
            })}
            <text x="320" y="168" textAnchor="middle" fill="#fde68a" fontSize="12.5" fontWeight="700">
              پۆلی‌ئایزۆپرین + گۆگرد (Δ) → لاستیکی ڤەڵکەنایزکراو (خلیسکان ڕادەگرێت!)
            </text>
          </g>
        ) : (
          <g transform="translate(40, 48)">
            {Array.from({ length: 6 }, (_, i) => {
              const x = 45 + i * 94;
              const atom = polymerType === 'teflon' ? 'F' : 'H';
              const col = polymerType === 'teflon' ? '#38bdf8' : '#34d399';
              return (
                <g key={i}>
                  {i < 5 && <line x1={x + 16} y1="45" x2={x + 78} y2="45" stroke="#94a3b8" strokeWidth="3.5" />}
                  <circle cx={x} cy="45" r="16" fill="#0f2934" stroke={col} strokeWidth="2.5" />
                  <text x={x} y="50" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
                  <line x1={x} y1="29" x2={x} y2="12" stroke={col} strokeWidth="2" />
                  <line x1={x} y1="61" x2={x} y2="78" stroke={col} strokeWidth="2" />
                  <text x={x} y="8" textAnchor="middle" fill={col} fontSize="12" fontWeight="800">{atom}</text>
                  <text x={x} y="92" textAnchor="middle" fill={col} fontSize="12" fontWeight="800">{atom}</text>
                </g>
              );
            })}
            <text x="280" y="124" textAnchor="middle" fill="#e2f8f5" fontSize="13" fontWeight="700">
              {polymerType === 'teflon' ? 'تێفلۆن (PTFE): مۆنۆمەر C₂F₄ ← بەندی دووانی دەشکێت و زنجیرەی درێژ دەدات' : 'پۆلی‌ئێثیلین: مۆنۆمەر C₂H₄ (ئێثین) ← پۆلیمەری زیادکردن'}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
