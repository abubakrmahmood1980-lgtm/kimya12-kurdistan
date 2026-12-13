import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { MathText } from '../MathText';

// ============================================================================
// 1) SIM CH1: Dissociation, Ionization & Conductivity Motion Lab
// ============================================================================
type SoluteKey = 'NaCl' | 'CaCl2' | 'Al2SO43' | 'HF' | 'Glucose';

const SOLUTE_INFO: Record<
  SoluteKey,
  {
    name: string;
    formula: string;
    type: string;
    i: number;
    conductivity: number; // 0..1
    eq: string;
    cat: string;
    an: string;
    catCount: number;
    anCount: number;
    color: string;
  }
> = {
  NaCl: {
    name: 'کلۆریدی سۆدیۆم (ئەلیکترۆلیتی بەهێز)',
    formula: 'NaCl',
    type: 'لێکهەڵوەشان (ئایۆنی)',
    i: 2,
    conductivity: 0.78,
    eq: '$\\ce{NaCl(s) ->[H2O] Na+(aq) + Cl-(aq)}$',
    cat: 'Na⁺',
    an: 'Cl⁻',
    catCount: 1,
    anCount: 1,
    color: '#38bdf8',
  },
  CaCl2: {
    name: 'کلۆریدی کالیسیۆم (ئەلیکترۆلیتی بەهێز)',
    formula: 'CaCl₂',
    type: 'لێکهەڵوەشان (ئایۆنی)',
    i: 3,
    conductivity: 0.92,
    eq: '$\\ce{CaCl2(s) ->[H2O] Ca^{2+}(aq) + 2Cl-(aq)}$',
    cat: 'Ca²⁺',
    an: 'Cl⁻',
    catCount: 1,
    anCount: 2,
    color: '#10b981',
  },
  Al2SO43: {
    name: 'گۆگرداتی ئەلەمنیۆم (٥ مۆڵ ئایۆن!)',
    formula: 'Al₂(SO₄)₃',
    type: 'لێکهەڵوەشان (ئایۆنی)',
    i: 5,
    conductivity: 1.0,
    eq: '$\\ce{Al2(SO4)3(s) ->[H2O] 2Al^{3+}(aq) + 3SO4^{2-}(aq)}$',
    cat: 'Al³⁺',
    an: 'SO₄²⁻',
    catCount: 2,
    anCount: 3,
    color: '#2dd4bf',
  },
  HF: {
    name: 'ترشی هایدرۆفلۆریک (ئەلیکترۆلیتی لاواز)',
    formula: 'HF',
    type: 'ئایۆنینی بەشەکی (گەردی)',
    i: 1.08,
    conductivity: 0.25,
    eq: '$\\ce{HF(aq) + H2O(l) <=> H3O+(aq) + F-(aq)}$',
    cat: 'H₃O⁺',
    an: 'F⁻',
    catCount: 1,
    anCount: 1,
    color: '#f59e0b',
  },
  Glucose: {
    name: 'گلوکۆز (نائەلیکترۆلیت)',
    formula: 'C₆H₁₂O₆',
    type: 'توانەوە بێ ئایۆنین (گەردی)',
    i: 1,
    conductivity: 0,
    eq: '$\\ce{C6H12O6(s) ->[H2O] C6H12O6(aq)}$',
    cat: 'گەرد',
    an: 'گەرد',
    catCount: 0,
    anCount: 0,
    color: '#94a3b8',
  },
};

export const DissociationLabSim: React.FC = () => {
  const [solute, setSolute] = useState<SoluteKey>('CaCl2');
  const [moles, setMoles] = useState(0.5);
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      setPhase((p) => (p + 0.045) % (Math.PI * 200));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const info = SOLUTE_INFO[solute];
  const totalIonMoles = solute === 'Glucose' ? 0 : solute === 'HF' ? Number((moles * 0.08).toFixed(3)) : Number((moles * info.i).toFixed(2));
  const glow = Math.min(1, info.conductivity * (0.45 + moles * 0.55));

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        {(Object.keys(SOLUTE_INFO) as SoluteKey[]).map((k) => (
          <button
            key={k}
            className={`chip-btn ${solute === k ? 'active' : ''}`}
            onClick={() => setSolute(k)}
          >
            {SOLUTE_INFO[k].formula}
          </button>
        ))}
        <button className="chip-btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          <span>{playing ? 'وەستان' : 'جووڵە'}</span>
        </button>
      </div>

      <div className="sim-slider-row">
        <label>ژمارەی مۆڵی تواوە: <strong>{moles.toFixed(2)} mol</strong></label>
        <input type="range" min={0.1} max={1.5} step={0.05} value={moles} onChange={(e) => setMoles(Number(e.target.value))} />
      </div>

      <svg viewBox="0 0 640 260" className="sim-svg">
        <rect width="640" height="260" rx="12" fill="#071921" />
        {/* Bulb Glow */}
        <circle cx="320" cy="48" r={18 + glow * 34} fill="#facc15" fillOpacity={glow * 0.45} />
        <circle cx="320" cy="48" r="18" fill={glow > 0.05 ? '#fef08a' : '#1e293b'} fillOpacity={glow > 0.05 ? 0.35 + glow * 0.65 : 1} stroke={glow > 0.05 ? '#f59e0b' : '#64748b'} strokeWidth="2.5" />
        <text x="320" y="22" textAnchor="middle" fill={glow > 0.5 ? '#fde047' : glow > 0 ? '#fbbf24' : '#94a3b8'} fontSize="12" fontWeight="700">
          {glow > 0.6 ? 'گەیاندنی کارەبا: زۆر بەهێز' : glow > 0.05 ? 'گەیاندنی کارەبا: لاواز (کز)' : 'کارەبا ناگەیەنێت (٠٪ ئایۆن)'}
        </text>
        {/* Electrodes */}
        <path d="M 304 54 L 185 54 L 185 115" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
        <path d="M 336 54 L 455 54 L 455 115" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
        <rect x="178" y="110" width="14" height="105" rx="3" fill="#38bdf8" />
        <text x="185" y="102" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="800">−</text>
        <rect x="448" y="110" width="14" height="105" rx="3" fill="#fb7185" />
        <text x="455" y="102" textAnchor="middle" fill="#fb7185" fontSize="12" fontWeight="800">+</text>

        {/* Beaker */}
        <path d="M 110 95 L 110 232 Q 110 245 124 245 L 516 245 Q 530 245 530 232 L 530 95" fill={info.color} fillOpacity="0.13" stroke={info.color} strokeWidth="2" />

        {/* Animated Particles */}
        {Array.from({ length: Math.min(12, Math.max(4, Math.round(moles * 8))) }, (_, idx) => {
          const isIon = solute !== 'Glucose' && (solute !== 'HF' || idx < 2);
          const isCat = idx % 2 === 0;
          const baseX = 160 + ((idx * 67) % 320);
          const drift = isIon ? (isCat ? -Math.sin(phase + idx) * 28 : Math.sin(phase + idx) * 28) : Math.cos(phase * 0.6 + idx) * 14;
          const cy = 132 + ((idx * 37) % 92) + Math.sin(phase * 1.1 + idx * 2) * 8;
          const cx = Math.max(134, Math.min(506, baseX + drift));
          return (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r={isIon ? 14 : 13}
                fill={isIon ? (isCat ? '#38bdf8' : '#10b981') : '#94a3b8'}
                fillOpacity="0.3"
                stroke={isIon ? (isCat ? '#7dd3fc' : '#34d399') : '#cbd5e1'}
                strokeWidth="1.6"
              />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">
                {isIon ? (isCat ? info.cat : info.an) : solute === 'HF' ? 'HF' : 'گەرد'}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="sim-readouts-grid">
        <div className="sim-readout"><span>جۆری کردە</span><strong>{info.type}</strong></div>
        <div className="sim-readout"><span>ئایۆن بۆ ١ مۆڵ ($i$)</span><strong>{solute === 'Glucose' ? '0 (١ گەرد)' : solute === 'HF' ? 'بەشەکی (<2)' : `${info.i} مۆڵ ئایۆن`}</strong></div>
        <div className="sim-readout"><span>کۆی مۆڵی ئایۆنەکان</span><strong>{totalIonMoles} mol</strong></div>
        <div className="sim-readout"><span>هاوکێشە</span><MathText text={info.eq} /></div>
      </div>
    </div>
  );
};

// ============================================================================
// 2) SIM CH1: Colligative Properties & Osmosis Live Lab
// ============================================================================
export const ColligativeLabSim: React.FC = () => {
  const [molality, setMolality] = useState(1.0);
  const [iFactor, setIFactor] = useState(1);
  const [solvent, setSolvent] = useState<'water' | 'acetic' | 'benzene'>('water');

  const SOLV = {
    water: { name: 'ئاو', tf0: 0.0, kf: -1.86, tb0: 100.0, kb: 0.51 },
    acetic: { name: 'ترشی سرکە', tf0: 16.6, kf: -3.9, tb0: 117.9, kb: 3.07 },
    benzene: { name: 'نەفتالین', tf0: 80.2, kf: -6.94, tb0: 217.7, kb: 5.8 },
  }[solvent];

  const effM = molality * iFactor;
  const dtf = effM * SOLV.kf;
  const dtb = effM * SOLV.kb;
  const tf = SOLV.tf0 + dtf;
  const tb = SOLV.tb0 + dtb;
  const vpPercent = Math.max(40, Math.round(100 - effM * 6.5));
  const osmoHeight = Math.min(110, Math.round(effM * 18));

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        {[
          { v: 1, label: 'شەکر / کهول (i=1)' },
          { v: 2, label: 'NaCl / KNO₃ (i=2)' },
          { v: 3, label: 'CaCl₂ / MgI₂ (i=3)' },
          { v: 4, label: 'AlCl₃ / Na₃PO₄ (i=4)' },
        ].map((opt) => (
          <button key={opt.v} className={`chip-btn ${iFactor === opt.v ? 'active' : ''}`} onClick={() => setIFactor(opt.v)}>
            {opt.label}
          </button>
        ))}
        <select className="sim-select" value={solvent} onChange={(e) => setSolvent(e.target.value as 'water' | 'acetic' | 'benzene')}>
          <option value="water">توێنەر: ئاو (Kf=-1.86, Kb=0.51)</option>
          <option value="acetic">توێنەر: ترشی سرکە (Kf=-3.90, Kb=3.07)</option>
          <option value="benzene">توێنەر: نەفتالین (Kf=-6.94, Kb=5.80)</option>
        </select>
      </div>

      <div className="sim-slider-row">
        <label>مۆلالێتی گیراوە (m): <strong>{molality.toFixed(2)} m</strong> (خەستی گشتی تەنۆکەکان i·m = {effM.toFixed(2)} m)</label>
        <input type="range" min={0.2} max={3.0} step={0.1} value={molality} onChange={(e) => setMolality(Number(e.target.value))} />
      </div>

      <svg viewBox="0 0 640 220" className="sim-svg">
        <rect width="640" height="220" rx="12" fill="#071921" />
        {/* Bar 1: Vapor Pressure */}
        <text x="105" y="28" textAnchor="middle" fill="#38bdf8" fontSize="12.5" fontWeight="700">هەڵمەپەستان (دادەبەزێت)</text>
        <rect x="65" y="45" width="80" height="135" rx="8" fill="#0d2530" stroke="#38bdf8" />
        <rect x="65" y={180 - vpPercent * 1.3} width="80" height={vpPercent * 1.3} rx="6" fill="#38bdf8" fillOpacity="0.65" />
        <text x="105" y="200" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="700">{vpPercent}%</text>

        {/* Bar 2: Freezing Point */}
        <text x="275" y="28" textAnchor="middle" fill="#22d3ee" fontSize="12.5" fontWeight="700">پلەی بەستن (نزم دەبێت)</text>
        <rect x="235" y="45" width="80" height="135" rx="8" fill="#0d2530" stroke="#22d3ee" />
        <rect x="235" y={Math.min(165, 95 + Math.abs(dtf) * 3.2)} width="80" height={Math.max(15, 85 - Math.abs(dtf) * 3.2)} rx="6" fill="#06b6d4" fillOpacity="0.65" />
        <text x="275" y="200" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700">{tf.toFixed(2)} °C</text>

        {/* Bar 3: Boiling Point */}
        <text x="430" y="28" textAnchor="middle" fill="#fb923c" fontSize="12.5" fontWeight="700">پلەی کوڵان (بەرز دەبێت)</text>
        <rect x="390" y="45" width="80" height="135" rx="8" fill="#0d2530" stroke="#fb923c" />
        <rect x="390" y={Math.max(48, 125 - dtb * 4.5)} width="80" height={Math.min(132, 55 + dtb * 4.5)} rx="6" fill="#f97316" fillOpacity="0.72" />
        <text x="430" y="200" textAnchor="middle" fill="#fed7aa" fontSize="12" fontWeight="700">{tb.toFixed(2)} °C</text>

        {/* Bar 4: Osmotic Rise */}
        <text x="565" y="28" textAnchor="middle" fill="#a855f7" fontSize="12.5" fontWeight="700">ئاستی دەڵاندن (π)</text>
        <rect x="525" y="45" width="80" height="135" rx="8" fill="#0d2530" stroke="#a855f7" />
        <rect x="525" y={180 - (24 + osmoHeight)} width="80" height={24 + osmoHeight} rx="6" fill="#a855f7" fillOpacity="0.7" />
        <text x="565" y="200" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700">+{osmoHeight} mm</text>
      </svg>

      <div className="sim-readouts-grid">
        <div className="sim-readout"><span>$\\Delta t_f = i K_f m$</span><strong>{dtf.toFixed(2)} °C</strong></div>
        <div className="sim-readout"><span>پلەی بەستنی پێشبینیکراو</span><strong>{tf.toFixed(2)} °C</strong></div>
        <div className="sim-readout"><span>$\\Delta t_b = i K_b m$</span><strong>+{dtb.toFixed(2)} °C</strong></div>
        <div className="sim-readout"><span>پلەی کوڵانی پێشبینیکراو</span><strong>{tb.toFixed(2)} °C</strong></div>
      </div>
    </div>
  );
};

// ============================================================================
// 3) SIM CH2: Acid-Base Strength, Proton & Electron-Pair Transfer Lab
// ============================================================================
type AcidMode = 'HCl' | 'HF' | 'H2SO4' | 'NH3' | 'Lewis';

export const AcidBaseLabSim: React.FC = () => {
  const [mode, setMode] = useState<AcidMode>('HCl');

  const MODES: Record<AcidMode, { title: string; eq: string; bars: { label: string; pct: number; color: string }[]; note: string }> = {
    HCl: {
      title: 'ترشی بەهێز: HCl (١٠٠٪ ئایۆنینی تەواو)',
      eq: '$\\ce{HCl(aq) + H2O(l) -> H3O+(aq) + Cl-(aq)}$',
      bars: [
        { label: 'گەردی HCl', pct: 0, color: '#64748b' },
        { label: 'ئایۆنی H₃O⁺', pct: 100, color: '#f43f5e' },
        { label: 'ئایۆنی Cl⁻ (تفتی هاوەڵی لاواز)', pct: 100, color: '#10b981' },
      ],
      note: 'بۆیە Cl⁻ ئارەزوویەکی زۆر کەمی هەیە بۆ ڕاکێشانی پرۆتۆن و شیبوونەوەی ئاوی ناکات!',
    },
    HF: {
      title: 'ترشی لاواز: HF (ئایۆنینی بەشەکی)',
      eq: '$\\ce{HF(aq) + H2O(l) <=> H3O+(aq) + F-(aq)}$',
      bars: [
        { label: 'گەردی نائایۆنراوی HF', pct: 92, color: '#f59e0b' },
        { label: 'ئایۆنی H₃O⁺', pct: 8, color: '#f43f5e' },
        { label: 'ئایۆنی F⁻ (تفتی هاوەڵی بەهێز)', pct: 8, color: '#38bdf8' },
      ],
      note: 'لە ترشی لاوازدا هەمیشە [ترش] > [H₃O⁺]! و F⁻ تفتێکی هاوەڵی بەهێزە و شیبوونەوەی ئاوی دەکات.',
    },
    H2SO4: {
      title: 'ترشی دووانەپرۆتۆن: H₂SO₄ (دوو قۆناغ)',
      eq: '$\\ce{H2SO4 -> H3O+ + HSO4-} \\quad | \\quad \\ce{HSO4- <=> H3O+ + SO4^{2-}}$',
      bars: [
        { label: 'گەردی H₂SO₄ (تەڵەی وزاری!)', pct: 0, color: '#64748b' },
        { label: 'ئایۆنی H₃O⁺', pct: 100, color: '#f43f5e' },
        { label: 'ئایۆنی HSO₄⁻ (قۆناغی ١)', pct: 88, color: '#f59e0b' },
        { label: 'ئایۆنی SO₄²⁻ (قۆناغی ٢)', pct: 12, color: '#a855f7' },
      ],
      note: 'گەردی H₂SO₄ بە هیچ شێوەیەک لە ئاوەگیراوەکەیدا نامێنێت چونکە قۆناغی یەکەم ١٠٠٪ تەواوە!',
    },
    NH3: {
      title: 'تفتی لاواز: ئەمۆنیا NH₃',
      eq: '$\\ce{NH3(aq) + H2O(l) <=> NH4+(aq) + OH-(aq)}$',
      bars: [
        { label: 'گەردی NH₃', pct: 95, color: '#0ea5e9' },
        { label: 'ئایۆنی NH₄⁺ (ترشی هاوەڵ)', pct: 5, color: '#a855f7' },
        { label: 'ئایۆنی OH⁻', pct: 5, color: '#10b981' },
      ],
      note: 'NH₃ هەم تفتی ئەرهینیۆسە (لە ئاودا OH⁻ زیاد دەکات)، هەم برۆنشتد–لۆری، هەم لویسە!',
    },
    Lewis: {
      title: 'کارلێکی ترش–تفتی لویس (بێ پرۆتۆن!)',
      eq: '$\\ce{BF3(g) + NH3(g) -> F3B-NH3(s)}$',
      bars: [
        { label: 'BF₃ (وەرگری جووت ئەلیکترۆن = ترشی لویس)', pct: 100, color: '#fb7185' },
        { label: 'NH₃ (بەخشەری جووت ئەلیکترۆن = تفتی لویس)', pct: 100, color: '#38bdf8' },
      ],
      note: 'BF₃ و AlCl₃ ترشی لویسن، بەڵام ترشی برۆنشتد–لۆری نین چونکە هایدرۆجینیان تێدا نییە!',
    },
  };

  const cur = MODES[mode];

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        {(['HCl', 'HF', 'H2SO4', 'NH3', 'Lewis'] as AcidMode[]).map((m) => (
          <button key={m} className={`chip-btn ${mode === m ? 'active' : ''}`} onClick={() => setMode(m)}>
            {m === 'Lewis' ? 'لویس (BF₃+NH₃)' : m}
          </button>
        ))}
      </div>

      <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--bg-elevated)', border: '1px solid var(--border)', marginBottom: 12 }}>
        <div style={{ fontWeight: 800, marginBottom: 6, color: 'var(--accent)' }}>{cur.title}</div>
        <div style={{ marginBottom: 12 }}><MathText text={cur.eq} /></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {cur.bars.map((b, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                <span>{b.label}</span>
                <strong>{b.pct}%</strong>
              </div>
              <div style={{ height: 14, borderRadius: 99, background: 'rgba(148,163,184,0.14)', overflow: 'hidden' }}>
                <div style={{ width: `${b.pct}%`, height: '100%', background: b.color, borderRadius: 99, transition: 'width 0.4s ease' }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, fontSize: 13, color: 'var(--accent-gold)' }}>★ {cur.note}</div>
      </div>
    </div>
  );
};

// ============================================================================
// 4) SIM CH3: Live Acid-Base Titration & Indicator Color Lab
// ============================================================================
export const TitrationLabSim: React.FC = () => {
  const [acidType, setAcidType] = useState<'strong' | 'weak'>('weak');
  const [indicator, setIndicator] = useState<'phen' | 'btb' | 'mo'>('phen');
  const [volBase, setVolBase] = useState(0); // 0..100 mL of 0.1 M NaOH into 50 mL of 0.1 M Acid
  const [dripping, setDripping] = useState(false);

  useEffect(() => {
    if (!dripping) return;
    const id = setInterval(() => {
      setVolBase((v) => {
        if (v >= 100) {
          setDripping(false);
          return 100;
        }
        return Number((v + 1).toFixed(1));
      });
    }, 80);
    return () => clearInterval(id);
  }, [dripping]);

  // Calculate exact pH for 50 mL 0.10 M Acid + volBase mL 0.10 M NaOH
  const computePH = (v: number): number => {
    const Va = 50;
    const Ca = 0.1;
    const Cb = 0.1;
    const Vt = Va + v;
    const na = Ca * Va;
    const nb = Cb * v;

    if (acidType === 'strong') {
      if (Math.abs(na - nb) < 1e-6) return 7.0;
      if (na > nb) {
        const h = (na - nb) / Vt;
        return Math.max(0.5, -Math.log10(h));
      } else {
        const oh = (nb - na) / Vt;
        return Math.min(13.5, 14 + Math.log10(oh));
      }
    } else {
      // Weak acid CH3COOH, Ka = 1.8e-5, pKa = 4.74
      const Ka = 1.8e-5;
      const pKa = 4.74;
      if (v === 0) return -Math.log10(Math.sqrt(Ka * Ca));
      if (Math.abs(na - nb) < 0.05) {
        const cs = na / Vt;
        const Kb = 1e-14 / Ka;
        const oh = Math.sqrt(Kb * cs);
        return 14 + Math.log10(oh); // ~8.72
      }
      if (nb < na) {
        return pKa + Math.log10(nb / (na - nb));
      } else {
        const oh = (nb - na) / Vt;
        return Math.min(13.5, 14 + Math.log10(oh));
      }
    }
  };

  const ph = computePH(volBase);
  const poh = 14 - ph;

  const getFlaskColor = (): { hex: string; label: string } => {
    if (indicator === 'phen') {
      if (ph < 8.0) return { hex: '#cbd5e1', label: 'بێڕەنگ (فینۆڵفثالین)' };
      if (ph <= 10.0) return { hex: '#f9a8d4', label: 'پەمەیی کاڵ — بواری گۆڕان!' };
      return { hex: '#db2777', label: 'پەمەیی تۆخ (تفت)' };
    }
    if (indicator === 'btb') {
      if (ph < 6.2) return { hex: '#eab308', label: 'زەرد (شینی برۆمۆثیمۆڵ)' };
      if (ph <= 7.6) return { hex: '#10b981', label: 'سەوز — پنتی هاوهێزی!' };
      return { hex: '#2563eb', label: 'شین (تفت)' };
    }
    if (ph < 3.1) return { hex: '#ef4444', label: 'سوور (پرتەقاڵی مەثیل)' };
    if (ph <= 4.4) return { hex: '#f97316', label: 'پرتەقاڵی — بواری گۆڕان' };
    return { hex: '#facc15', label: 'زەرد (تفت/هاوکێش)' };
  };

  const flask = getFlaskColor();

  // Build SVG titration polyline
  const curvePts = Array.from({ length: 101 }, (_, v) => {
    const px = 48 + v * 3.1;
    const py = 205 - (computePH(v) / 14) * 165;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');

  const curX = 48 + volBase * 3.1;
  const curY = 205 - (ph / 14) * 165;

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        <button className={`chip-btn ${acidType === 'strong' ? 'active' : ''}`} onClick={() => setAcidType('strong')}>HCl + NaOH (بەهێز/بەهێز)</button>
        <button className={`chip-btn ${acidType === 'weak' ? 'active' : ''}`} onClick={() => setAcidType('weak')}>CH₃COOH + NaOH (لاواز/بەهێز)</button>
        <select className="sim-select" value={indicator} onChange={(e) => setIndicator(e.target.value as 'phen' | 'btb' | 'mo')}>
          <option value="phen">ناسەرەوە: فینۆڵفثالین (8.0–10.0)</option>
          <option value="btb">ناسەرەوە: شینی برۆمۆثیمۆڵ (6.2–7.6)</option>
          <option value="mo">ناسەرەوە: پرتەقاڵی مەثیل (3.1–4.4)</option>
        </select>
        <button className="chip-btn active" onClick={() => setDripping((d) => !d)}>
          {dripping ? <Pause size={14} /> : <Play size={14} />}
          <span>{dripping ? 'وەستان' : 'دڵۆپاندنی خۆکار'}</span>
        </button>
        <button className="chip-btn" onClick={() => { setDripping(false); setVolBase(0); }}>
          <RotateCcw size={14} />
        </button>
      </div>

      <div className="sim-slider-row">
        <label>قەبارەی 0.1 M NaOHی تێکراو: <strong>{volBase.toFixed(1)} mL</strong> (پنتی هاوهێزی لە <strong>50.0 mL</strong>)</label>
        <input type="range" min={0} max={100} step={0.5} value={volBase} onChange={(e) => setVolBase(Number(e.target.value))} />
      </div>

      <svg viewBox="0 0 640 240" className="sim-svg">
        <rect width="640" height="240" rx="12" fill="#071921" />
        {/* Left: Live Titration Curve */}
        <line x1="48" y1="205" x2="365" y2="205" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="48" y1="32" x2="48" y2="205" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="48" y1={205 - (7 / 14) * 165} x2="365" y2={205 - (7 / 14) * 165} stroke="#34d399" strokeDasharray="4 4" strokeOpacity="0.45" />
        <text x="38" y="42" textAnchor="end" fill="#94a3b8" fontSize="10">14</text>
        <text x="38" y={209 - (7 / 14) * 165} textAnchor="end" fill="#34d399" fontSize="10.5" fontWeight="700">7</text>
        <text x="38" y="208" textAnchor="end" fill="#94a3b8" fontSize="10">0</text>
        <text x="203" y="226" textAnchor="middle" fill="#94a3b8" fontSize="10.5">قەبارەی NaOH (mL) — هاوهێزی لە 50 mL</text>

        <polyline points={curvePts} fill="none" stroke="#38bdf8" strokeWidth="3" />
        <circle cx={curX} cy={curY} r="7" fill={flask.hex} stroke="#ffffff" strokeWidth="2.5" />

        {/* Right: Burette + Erlenmeyer Flask */}
        <g transform="translate(430, 12)">
          {/* Burette */}
          <rect x="78" y="6" width="16" height="72" rx="3" fill="#0f2934" stroke="#94a3b8" strokeWidth="1.8" />
          <rect x="80" y={10 + volBase * 0.55} width="12" height={Math.max(4, 64 - volBase * 0.55)} fill="#38bdf8" fillOpacity="0.6" />
          {dripping && <circle cx="86" cy="94" r="3.5" fill="#7dd3fc" />}
          {/* Flask */}
          <path d="M 74 102 L 98 102 L 98 122 L 136 184 Q 142 196 128 196 L 44 196 Q 30 196 36 184 L 74 122 Z" fill={flask.hex} fillOpacity="0.42" stroke="#cbd5e1" strokeWidth="2.2" />
          <text x="86" y="176" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">pH {ph.toFixed(2)}</text>
          <text x="86" y="216" textAnchor="middle" fill="#e2f8f5" fontSize="11.5" fontWeight="700">{flask.label}</text>
        </g>
      </svg>

      <div className="sim-readouts-grid">
        <div className="sim-readout"><span>بەهای pH</span><strong>{ph.toFixed(2)}</strong></div>
        <div className="sim-readout"><span>بەهای pOH</span><strong>{poh.toFixed(2)}</strong></div>
        <div className="sim-readout"><span>پنتی هاوهێزی</span><strong>{acidType === 'strong' ? 'pH = 7.00 (هاوکێش)' : 'pH = 8.72 (تفت)'}</strong></div>
        <div className="sim-readout"><span>گونجاوی ناسەرەوە</span><strong>{(acidType === 'weak' && indicator === 'phen') || (acidType === 'strong' && indicator === 'btb') ? '✓ نموونەیی!' : 'ئاگاداری بوارەکە بە'}</strong></div>
      </div>
    </div>
  );
};

// ============================================================================
// 5) SIM CH4: Thermochemistry & Gibbs Free Energy (dG = dH - T dS) Live Lab
// ============================================================================
export const ThermoGibbsLabSim: React.FC = () => {
  const [dh, setDh] = useState(176); // kJ/mol
  const [ds, setDs] = useState(0.285); // kJ/(mol·K)
  const [tempK, setTempK] = useState(298);

  const dg = dh - tempK * ds;
  const isSpont = dg < 0;
  const switchT = dh * ds > 0 ? Math.round(dh / ds) : null;

  const caseLabel =
    dh < 0 && ds > 0
      ? 'هەمیشە خۆییە لە هەموو پلەیەکی گەرمیدا'
      : dh > 0 && ds < 0
      ? 'هەرگیز خۆیی نییە لە هیچ پلەیەکی گەرمیدا'
      : dh < 0 && ds < 0
      ? `خۆییە تەنها لە پلە گەرمییە نزمەکاندا (T < ${switchT} K)`
      : `خۆییە تەنها لە پلە گەرمییە بەرزەکاندا (T > ${switchT} K)`;

  return (
    <div className="sim-box">
      <div className="sim-controls-row" style={{ flexWrap: 'wrap', gap: 8 }}>
        <button className="chip-btn" onClick={() => { setDh(-136.9); setDs(-0.121); setTempK(298); }}>C₂H₄ + H₂ (ΔH-, ΔS-)</button>
        <button className="chip-btn" onClick={() => { setDh(206.1); setDs(0.215); setTempK(298); }}>CH₄ + H₂O (ΔH+, ΔS+)</button>
        <button className="chip-btn" onClick={() => { setDh(-198); setDs(0.18); setTempK(298); }}>هەمیشە خۆیی (ΔH-, ΔS+)</button>
        <button className="chip-btn" onClick={() => { setDh(90); setDs(-0.15); setTempK(298); }}>هەرگیز خۆیی نییە (ΔH+, ΔS-)</button>
      </div>

      <div className="sim-slider-row">
        <label>$\\Delta H^\\circ$ (ئینساڵپی): <strong>{dh > 0 ? `+${dh}` : dh} kJ/mol</strong></label>
        <input type="range" min={-250} max={250} step={1} value={dh} onChange={(e) => setDh(Number(e.target.value))} />
      </div>
      <div className="sim-slider-row">
        <label>$\\Delta S^\\circ$ (ئینترۆپی): <strong>{ds > 0 ? `+${ds.toFixed(3)}` : ds.toFixed(3)} kJ/(mol·K)</strong></label>
        <input type="range" min={-0.35} max={0.35} step={0.005} value={ds} onChange={(e) => setDs(Number(e.target.value))} />
      </div>
      <div className="sim-slider-row">
        <label>پلەی گەرمی ($T$): <strong>{tempK} K ({tempK - 273} °C)</strong></label>
        <input type="range" min={100} max={1200} step={5} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} />
      </div>

      <div
        style={{
          padding: 16,
          borderRadius: 12,
          background: isSpont ? 'rgba(16,185,129,0.16)' : 'rgba(251,113,133,0.16)',
          border: `1.5px solid ${isSpont ? '#34d399' : '#fb7185'}`,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: isSpont ? '#34d399' : '#fb7185' }}>
            {isSpont ? '✓ کارلێکەکە خۆییە (Spontaneous)' : '✕ کارلێکەکە ناخۆییە (Nonspontaneous)'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{caseLabel}</div>
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, direction: 'ltr', color: 'var(--text-primary)' }}>
          ΔG° = {dg.toFixed(1)} kJ/mol
        </div>
      </div>

      <div className="sim-readouts-grid">
        <div className="sim-readout"><span>بەهای $T\\Delta S^\\circ$</span><strong>{(tempK * ds).toFixed(1)} kJ/mol</strong></div>
        <div className="sim-readout"><span>پلەی گەرمی سنوور</span><strong>{switchT ? `${switchT} K (${switchT - 273} °C)` : 'نییە (بێ مەرج)'}</strong></div>
      </div>
    </div>
  );
};
