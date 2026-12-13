import React, { useMemo, useState } from 'react';
import { Calculator, FlaskConical, Sparkles } from 'lucide-react';
import { MathBlock, MathText } from '../components/MathText';

type SolverTab = 'colligative' | 'ph' | 'titration' | 'thermo' | 'kinetics' | 'ksp' | 'organic';

export const ChemSolverPage: React.FC = () => {
  const [tab, setTab] = useState<SolverTab>('colligative');

  // 1) Colligative
  const [molality, setMolality] = useState(0.5);
  const [vanHoff, setVanHoff] = useState(3);
  const [solventKf, setSolventKf] = useState(-1.86);
  const [solventKb, setSolventKb] = useState(0.51);

  // 2) pH & Strong Acid/Base
  const [phInputMode, setPhInputMode] = useState<'concH' | 'concOH' | 'pH'>('concH');
  const [hConc, setHConc] = useState(0.002);
  const [ohConc, setOhConc] = useState(0.01);
  const [phVal, setPhVal] = useState(11.3);

  // 3) Titration
  const [solveFor, setSolveFor] = useState<'Ma' | 'Va' | 'Mb' | 'Vb'>('Ma');
  const [Ma, setMa] = useState(0.1);
  const [Va, setVa] = useState(25);
  const [na, setNa] = useState(2);
  const [Mb, setMb] = useState(0.2);
  const [Vb, setVb] = useState(30);
  const [nb, setNb] = useState(1);

  // 4) Thermo & Gibbs
  const [massG, setMassG] = useState(50);
  const [cp, setCp] = useState(4.184);
  const [dT, setDT] = useState(15);
  const [dH, setDH] = useState(-92.2);
  const [dS, setDS] = useState(-198.7); // J/mol·K
  const [tempC, setTempC] = useState(25);

  // 5) Kinetics
  const [eaFwd, setEaFwd] = useState(75);
  const [eaRev, setEaRev] = useState(115);
  const [orderA, setOrderA] = useState(1);
  const [orderB, setOrderB] = useState(2);
  const [facA, setFacA] = useState(2);
  const [facB, setFacB] = useState(3);

  // 6) Ksp & Q
  const [saltType, setSaltType] = useState<'AB' | 'AB2' | 'AB3'>('AB2');
  const [solS, setSolS] = useState(0.001);
  const [qIonA, setQIonA] = useState(0.01);
  const [qIonB, setQIonB] = useState(0.002);
  const [kspRef, setKspRef] = useState(5.3e-9);

  // 7) Organic Combustion & Classifier
  const [carbons, setCarbons] = useState(4);
  const [hydroType, setHydroType] = useState<'alkane' | 'alkene' | 'alkyne'>('alkane');

  // --- Computations ---
  const colligRes = useMemo(() => {
    const dtf = solventKf * molality * vanHoff;
    const dtb = solventKb * molality * vanHoff;
    return { dtf, dtb, tf: 0 + dtf, tb: 100 + dtb };
  }, [solventKf, solventKb, molality, vanHoff]);

  const phRes = useMemo(() => {
    let h = 1e-7;
    if (phInputMode === 'concH') h = Math.max(1e-14, hConc);
    else if (phInputMode === 'concOH') h = 1e-14 / Math.max(1e-14, ohConc);
    else h = Math.pow(10, -phVal);
    const oh = 1e-14 / h;
    const pH = -Math.log10(h);
    const pOH = 14 - pH;
    const nature = pH < 6.99 ? 'ترش (Acidic)' : pH > 7.01 ? 'تفت (Basic)' : 'هاوکێش (Neutral)';
    return { h, oh, pH, pOH, nature };
  }, [phInputMode, hConc, ohConc, phVal]);

  const titrRes = useMemo(() => {
    if (solveFor === 'Ma') return { sym: 'M_a', unit: 'M', val: (Mb * Vb * nb) / Math.max(1e-9, Va * na) };
    if (solveFor === 'Va') return { sym: 'V_a', unit: 'mL', val: (Mb * Vb * nb) / Math.max(1e-9, Ma * na) };
    if (solveFor === 'Mb') return { sym: 'M_b', unit: 'M', val: (Ma * Va * na) / Math.max(1e-9, Vb * nb) };
    return { sym: 'V_b', unit: 'mL', val: (Ma * Va * na) / Math.max(1e-9, Mb * nb) };
  }, [solveFor, Ma, Va, na, Mb, Vb, nb]);

  const thermoRes = useMemo(() => {
    const qJ = massG * cp * dT;
    const T = tempC + 273.15;
    const dSkJ = dS / 1000;
    const dG = dH - T * dSkJ;
    const spont =
      dG < -0.01
        ? 'خۆییە (Spontaneous: ΔG° < 0)'
        : dG > 0.01
          ? 'ناخۆییە (Non-spontaneous: ΔG° > 0)'
          : 'لە هاوسەنگیدایە (ΔG° = 0)';
    return { qJ, qkJ: qJ / 1000, T, dSkJ, dG, spont };
  }, [massG, cp, dT, dH, dS, tempC]);

  const kinRes = useMemo(() => {
    const deltaH = eaFwd - eaRev;
    const factor = Math.pow(facA, orderA) * Math.pow(facB, orderB);
    return { deltaH, factor, type: deltaH < 0 ? 'گەرمیدەر (Exothermic)' : deltaH > 0 ? 'گەرمیمژ (Endothermic)' : 'سفر' };
  }, [eaFwd, eaRev, orderA, orderB, facA, facB]);

  const kspRes = useMemo(() => {
    const kspFromS =
      saltType === 'AB' ? Math.pow(solS, 2) : saltType === 'AB2' ? 4 * Math.pow(solS, 3) : 27 * Math.pow(solS, 4);
    const Q =
      saltType === 'AB'
        ? qIonA * qIonB
        : saltType === 'AB2'
          ? qIonA * Math.pow(qIonB, 2)
          : qIonA * Math.pow(qIonB, 3);
    const verdict =
      Q > kspRef
        ? 'نیشتوو پێکدێت! (Q > Ksp — سەرووتێر)'
        : Q < kspRef
          ? 'نیشتوو پێکنایەت (Q < Ksp — ناتێر)'
          : 'هاوسەنگ و تێرە (Q = Ksp)';
    return { kspFromS, Q, verdict };
  }, [saltType, solS, qIonA, qIonB, kspRef]);

  const orgRes = useMemo(() => {
    const n = Math.max(hydroType === 'alkane' ? 1 : 2, Math.min(10, carbons));
    const h = hydroType === 'alkane' ? 2 * n + 2 : hydroType === 'alkene' ? 2 * n : 2 * n - 2;
    const o2Num = 2 * n + h / 2; // numerator over 2
    const needsDouble = o2Num % 2 !== 0;
    const cCoeff = needsDouble ? 2 : 1;
    const o2Coeff = needsDouble ? o2Num : o2Num / 2;
    const co2Coeff = cCoeff * n;
    const h2oCoeff = (cCoeff * h) / 2;
    const prefixes = ['', 'مێث', 'ئێث', 'پرۆپ', 'بیوت', 'پێنت', 'هێکس', 'هێپت', 'ئۆکت', 'نۆن', 'دێک'];
    const suffix = hydroType === 'alkane' ? 'ان' : hydroType === 'alkene' ? 'ین' : 'این';
    const name = `${prefixes[n]}${suffix}`;
    const eqLatex = `\\ce{${cCoeff > 1 ? cCoeff : ''}C${n}H${h} + ${o2Coeff}O2 -> ${co2Coeff}CO2 + ${h2oCoeff}H2O}`;
    const hyb = hydroType === 'alkane' ? 'sp^3 \\;(109.5^\\circ)' : hydroType === 'alkene' ? 'sp^2 \\;(120^\\circ)' : 'sp \\;(180^\\circ)';
    return { n, h, name, eqLatex, hyb };
  }, [carbons, hydroType]);

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: 10,
    background: 'var(--bg-input)',
    border: '1px solid var(--border-strong)',
    fontSize: 14.5,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
          <span className="pill pill-emerald"><Calculator size={13} /> ٧ شیکارکەری زیرەکی هەنگاوبەهەنگاو</span>
          <span className="pill pill-gold">هەموو یاساکانی کیمیای ١٢</span>
        </div>
        <h1 style={{ fontSize: 23 }}>شیکارکەری زیرەکی کیمیای پۆلی ١٢</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          ژمارەکانی پرسیارەکەت داخل بکە و شیکاری تەواو بە هاوکێشەی جوان و هەنگاوەکانەوە وەربگرە!
        </p>

        <div className="tabs-bar" style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', gap: 6 }}>
          <button className={`tab-btn ${tab === 'colligative' ? 'active' : ''}`} onClick={() => setTab('colligative')}>١. بەستن و کوڵان</button>
          <button className={`tab-btn ${tab === 'ph' ? 'active' : ''}`} onClick={() => setTab('ph')}>٢. pH و pOH</button>
          <button className={`tab-btn ${tab === 'titration' ? 'active' : ''}`} onClick={() => setTab('titration')}>٣. سەنگاندن</button>
          <button className={`tab-btn ${tab === 'thermo' ? 'active' : ''}`} onClick={() => setTab('thermo')}>٤. گەرمی و گیبس</button>
          <button className={`tab-btn ${tab === 'kinetics' ? 'active' : ''}`} onClick={() => setTab('kinetics')}>٥. خێرایی و Ea</button>
          <button className={`tab-btn ${tab === 'ksp' ? 'active' : ''}`} onClick={() => setTab('ksp')}>٦. Ksp و نیشتن</button>
          <button className={`tab-btn ${tab === 'organic' ? 'active' : ''}`} onClick={() => setTab('organic')}>٧. سووتانی ئەندامی</button>
        </div>
      </div>

      {/* 1. Colligative Properties */}
      {tab === 'colligative' && (
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ fontSize: 19, marginBottom: 14 }}>شیکارکەری نزمبوونەوەی پلەی بەستن و بەرزبوونەوەی پلەی کوڵان (بەندی ١)</h2>
          <div className="grid-4" style={{ gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 5 }}>مۆلالێتی (m):</label>
              <input type="number" step="0.1" value={molality} onChange={(e) => setMolality(Number(e.target.value))} style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 5 }}>ژمارەی مۆڵی ئایۆن (i):</label>
              <select value={vanHoff} onChange={(e) => setVanHoff(Number(e.target.value))} style={inputStyle}>
                <option value={1}>1 (نائەلیکترۆلیت: شەکر/ئیتانۆڵ)</option>
                <option value={2}>2 (NaCl, KNO₃, HCl)</option>
                <option value={3}>3 (CaCl₂, Na₂SO₄, MgBr₂)</option>
                <option value={4}>4 (AlCl₃, Na₃PO₄)</option>
                <option value={5}>5 (Al₂(SO₄)₃)</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 5 }}>Kf (°C/m):</label>
              <input type="number" step="0.01" value={solventKf} onChange={(e) => setSolventKf(Number(e.target.value))} style={inputStyle} />
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 5 }}>Kb (°C/m):</label>
              <input type="number" step="0.01" value={solventKb} onChange={(e) => setSolventKb(Number(e.target.value))} style={inputStyle} />
            </div>
          </div>

          <div className="grid-2" style={{ gap: 14 }}>
            <div style={{ padding: 16, borderRadius: 14, background: 'rgba(6,182,212,0.10)', border: '1px solid rgba(6,182,212,0.35)' }}>
              <div style={{ fontWeight: 800, color: '#22d3ee', marginBottom: 8 }}>پلەی بەستنی گیراوەی ئاوی</div>
              <MathBlock latex={`\\Delta t_f = i \\cdot K_f \\cdot m = (${vanHoff})(${solventKf})(${molality}) = ${colligRes.dtf.toFixed(3)}\\,^\\circ\\text{C}`} display />
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 8, textAlign: 'center' }} dir="ltr">
                T_f = 0 + ({colligRes.dtf.toFixed(3)}) = {colligRes.tf.toFixed(3)} °C
              </div>
            </div>
            <div style={{ padding: 16, borderRadius: 14, background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.35)' }}>
              <div style={{ fontWeight: 800, color: '#fbbf24', marginBottom: 8 }}>پلەی کوڵانی گیراوەی ئاوی</div>
              <MathBlock latex={`\\Delta t_b = i \\cdot K_b \\cdot m = (${vanHoff})(${solventKb})(${molality}) = +${colligRes.dtb.toFixed(3)}\\,^\\circ\\text{C}`} display />
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 8, textAlign: 'center' }} dir="ltr">
                T_b = 100 + {colligRes.dtb.toFixed(3)} = {colligRes.tb.toFixed(3)} °C
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. pH / pOH Calculator */}
      {tab === 'ph' && (
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ fontSize: 19, marginBottom: 14 }}>شیکارکەری هایدرۆجینە ڕەنووس (pH, pOH, [H₃O⁺], [OH⁻])</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            <button className={`btn ${phInputMode === 'concH' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setPhInputMode('concH')}>پێدانی [H₃O⁺]</button>
            <button className={`btn ${phInputMode === 'concOH' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setPhInputMode('concOH')}>پێدانی [OH⁻]</button>
            <button className={`btn ${phInputMode === 'pH' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setPhInputMode('pH')}>پێدانی pH</button>
          </div>

          <div style={{ maxWidth: 320, marginBottom: 16 }}>
            {phInputMode === 'concH' && (
              <>
                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>خەستی [H₃O⁺] بە مۆلار (وەک 0.002 یان 1e-4):</label>
                <input type="number" step="0.0001" value={hConc} onChange={(e) => setHConc(Number(e.target.value))} style={inputStyle} />
              </>
            )}
            {phInputMode === 'concOH' && (
              <>
                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>خەستی [OH⁻] بە مۆلار:</label>
                <input type="number" step="0.0001" value={ohConc} onChange={(e) => setOhConc(Number(e.target.value))} style={inputStyle} />
              </>
            )}
            {phInputMode === 'pH' && (
              <>
                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>بەهای pH (0 تا 14):</label>
                <input type="number" step="0.1" min={0} max={14} value={phVal} onChange={(e) => setPhVal(Number(e.target.value))} style={inputStyle} />
              </>
            )}
          </div>

          <div className="ph-spectrum-bar" style={{ position: 'relative', marginBottom: 16 }}>
            <div
              style={{
                position: 'absolute',
                top: -5,
                left: `${Math.min(100, Math.max(0, (phRes.pH / 14) * 100))}%`,
                transform: 'translateX(-50%)',
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: '#ffffff',
                border: '3px solid #061014',
              }}
            />
          </div>

          <div className="grid-4" style={{ gap: 10 }}>
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>pH</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)' }} dir="ltr">{phRes.pH.toFixed(2)}</div>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>pOH</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent-2)' }} dir="ltr">{phRes.pOH.toFixed(2)}</div>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>[H₃O⁺]</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--accent-rose)' }} dir="ltr">{phRes.h.toExponential(2)} M</div>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>[OH⁻]</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--accent-gold)' }} dir="ltr">{phRes.oh.toExponential(2)} M</div>
            </div>
          </div>
          <div style={{ marginTop: 12, fontWeight: 800, fontSize: 15, textAlign: 'center', color: 'var(--accent-emerald)' }}>
            سروشتی گیراوەکە: {phRes.nature}
          </div>
        </div>
      )}

      {/* 3. Titration Solver */}
      {tab === 'titration' && (
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ fontSize: 19, marginBottom: 12 }}>شیکارکەری هاوکێشەی سەنگاندنی ترش و تفت (بەندی ٣)</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            <span style={{ fontSize: 13, fontWeight: 700, alignSelf: 'center' }}>کام نەزانراو بدۆزمەوە؟</span>
            {(['Ma', 'Va', 'Mb', 'Vb'] as const).map((k) => (
              <button key={k} className={`btn ${solveFor === k ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSolveFor(k)} dir="ltr">
                {k}
              </button>
            ))}
          </div>

          <div className="grid-3" style={{ gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>Ma (خەستی ترش M):</label>
              <input type="number" step="0.05" disabled={solveFor === 'Ma'} value={Ma} onChange={(e) => setMa(Number(e.target.value))} style={{ ...inputStyle, opacity: solveFor === 'Ma' ? 0.5 : 1 }} />
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>Va (قەبارەی ترش mL):</label>
              <input type="number" step="1" disabled={solveFor === 'Va'} value={Va} onChange={(e) => setVa(Number(e.target.value))} style={{ ...inputStyle, opacity: solveFor === 'Va' ? 0.5 : 1 }} />
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>ژمارەی پرۆتۆنی ترش (na):</label>
              <select value={na} onChange={(e) => setNa(Number(e.target.value))} style={inputStyle}>
                <option value={1}>1 (HCl, HNO₃, CH₃COOH)</option>
                <option value={2}>2 (H₂SO₄)</option>
                <option value={3}>3 (H₃PO₄)</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>Mb (خەستی تفت M):</label>
              <input type="number" step="0.05" disabled={solveFor === 'Mb'} value={Mb} onChange={(e) => setMb(Number(e.target.value))} style={{ ...inputStyle, opacity: solveFor === 'Mb' ? 0.5 : 1 }} />
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>Vb (قەبارەی تفت mL):</label>
              <input type="number" step="1" disabled={solveFor === 'Vb'} value={Vb} onChange={(e) => setVb(Number(e.target.value))} style={{ ...inputStyle, opacity: solveFor === 'Vb' ? 0.5 : 1 }} />
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>ژمارەی OH⁻ی تفت (nb):</label>
              <select value={nb} onChange={(e) => setNb(Number(e.target.value))} style={inputStyle}>
                <option value={1}>1 (NaOH, KOH)</option>
                <option value={2}>2 (Ca(OH)₂, Ba(OH)₂)</option>
              </select>
            </div>
          </div>

          <div style={{ padding: 18, borderRadius: 14, background: 'rgba(16,185,129,0.12)', border: '1.5px solid #10b981', textAlign: 'center' }}>
            <MathBlock latex={`M_a V_a n_a = M_b V_b n_b \\implies ${titrRes.sym} = ${titrRes.val.toFixed(4)}\\text{ ${titrRes.unit}}`} display />
          </div>
        </div>
      )}

      {/* 4. Thermo & Gibbs */}
      {tab === 'thermo' && (
        <div className="grid-2" style={{ gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 18, marginBottom: 12 }}>شیکارکەری بڕی گەرمی (q = m·cp·ΔT)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
              <label style={{ fontSize: 13 }}>بارستە m (g): <input type="number" value={massG} onChange={(e) => setMassG(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>گەرمی جۆری cp (J/g·K): <input type="number" step="0.01" value={cp} onChange={(e) => setCp(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>گۆڕانی پلەی گەرمی ΔT (°C یان K): <input type="number" value={dT} onChange={(e) => setDT(Number(e.target.value))} style={inputStyle} /></label>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', textAlign: 'center' }}>
              <MathBlock latex={`q = (${massG})(${cp})(${dT}) = ${thermoRes.qJ.toFixed(1)}\\text{ J} = ${thermoRes.qkJ.toFixed(3)}\\text{ kJ}`} display />
            </div>
          </div>

          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 18, marginBottom: 12 }}>شیکارکەری وزەی سەربەستی گیبس (ΔG° = ΔH° − TΔS°)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
              <label style={{ fontSize: 13 }}>ΔH° (kJ/mol): <input type="number" step="0.5" value={dH} onChange={(e) => setDH(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>ΔS° (J/mol·K — خۆکارانە دەکرێتە kJ!): <input type="number" step="1" value={dS} onChange={(e) => setDS(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>پلەی گەرمی (°C): <input type="number" value={tempC} onChange={(e) => setTempC(Number(e.target.value))} style={inputStyle} /></label>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: thermoRes.dG < 0 ? 'rgba(16,185,129,0.14)' : 'rgba(244,63,94,0.14)', border: `1px solid ${thermoRes.dG < 0 ? '#10b981' : '#fb7185'}`, textAlign: 'center' }}>
              <MathBlock latex={`\\Delta G^\\circ = ${dH} - (${thermoRes.T.toFixed(1)})(${thermoRes.dSkJ.toFixed(4)}) = ${thermoRes.dG.toFixed(2)}\\text{ kJ/mol}`} display />
              <div style={{ fontWeight: 800, marginTop: 8 }}>{thermoRes.spont}</div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Kinetics & Ea */}
      {tab === 'kinetics' && (
        <div className="grid-2" style={{ gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 18, marginBottom: 12 }}>پەیوەندی وزەی چالاککردن و ئینساڵپی (ΔH = Ea − Ea')</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
              <label style={{ fontSize: 13 }}>Ea پێشەوە (kJ/mol): <input type="number" value={eaFwd} onChange={(e) => setEaFwd(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>Ea' پێچەوانە (kJ/mol): <input type="number" value={eaRev} onChange={(e) => setEaRev(Number(e.target.value))} style={inputStyle} /></label>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', textAlign: 'center' }}>
              <MathBlock latex={`\\Delta H = ${eaFwd} - ${eaRev} = ${kinRes.deltaH > 0 ? '+' : ''}${kinRes.deltaH}\\text{ kJ/mol}`} display />
              <div style={{ fontWeight: 800, marginTop: 6, color: 'var(--accent)' }}>{kinRes.type}</div>
            </div>
          </div>

          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 18, marginBottom: 12 }}>یاسای خێرایی کارلێک (R = k[A]ⁿ[B]ᵐ)</h2>
            <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
              <label style={{ fontSize: 13 }}>پلەی A (n): <input type="number" min={0} max={3} value={orderA} onChange={(e) => setOrderA(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>پلەی B (m): <input type="number" min={0} max={3} value={orderB} onChange={(e) => setOrderB(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>گۆڕینی [A] (چەند هێندە): <input type="number" step="0.5" value={facA} onChange={(e) => setFacA(Number(e.target.value))} style={inputStyle} /></label>
              <label style={{ fontSize: 13 }}>گۆڕینی [B] (چەند هێندە): <input type="number" step="0.5" value={facB} onChange={(e) => setFacB(Number(e.target.value))} style={inputStyle} /></label>
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: 'rgba(16,185,129,0.12)', textAlign: 'center' }}>
              <MathBlock latex={`\\frac{R_2}{R_1} = (${facA})^{${orderA}} \\cdot (${facB})^{${orderB}} = ${kinRes.factor.toFixed(2)}\\times`} display />
              <div style={{ fontSize: 13, marginTop: 6 }}>پلەی گشتی کارلێک = {orderA + orderB}</div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Ksp & Precipitation Checker */}
      {tab === 'ksp' && (
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ fontSize: 19, marginBottom: 12 }}>شیکارکەری Ksp و پشکنەری پێکهاتنی نیشتوو (Q بەرامبەر Ksp)</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            <button className={`btn ${saltType === 'AB' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSaltType('AB')}>خوێی AB (s²)</button>
            <button className={`btn ${saltType === 'AB2' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSaltType('AB2')}>خوێی AB₂ یان A₂B (4s³)</button>
            <button className={`btn ${saltType === 'AB3' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSaltType('AB3')}>خوێی AB₃ (27s⁴)</button>
          </div>

          <div className="grid-2" style={{ gap: 16 }}>
            <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-input)' }}>
              <h3 style={{ fontSize: 15, marginBottom: 8 }}>١) دۆزینەوەی Ksp لە مۆڵەتوانەوە (s)</h3>
              <label style={{ fontSize: 13, display: 'block', marginBottom: 8 }}>
                مۆڵەتوانەوە s (mol/L):
                <input type="number" step="0.0001" value={solS} onChange={(e) => setSolS(Number(e.target.value))} style={inputStyle} />
              </label>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent)', textAlign: 'center', marginTop: 10 }} dir="ltr">
                Ksp = {kspRes.kspFromS.toExponential(3)}
              </div>
            </div>

            <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-input)' }}>
              <h3 style={{ fontSize: 15, marginBottom: 8 }}>٢) پشکنەری نیشتن (Q بەرامبەر Ksp)</h3>
              <div className="grid-3" style={{ gap: 8, marginBottom: 10 }}>
                <label style={{ fontSize: 12 }}>[A] (M): <input type="number" step="0.001" value={qIonA} onChange={(e) => setQIonA(Number(e.target.value))} style={inputStyle} /></label>
                <label style={{ fontSize: 12 }}>[B] (M): <input type="number" step="0.001" value={qIonB} onChange={(e) => setQIonB(Number(e.target.value))} style={inputStyle} /></label>
                <label style={{ fontSize: 12 }}>Kspی خوێ: <input type="number" step="1e-9" value={kspRef} onChange={(e) => setKspRef(Number(e.target.value))} style={inputStyle} /></label>
              </div>
              <div style={{ textAlign: 'center', fontWeight: 800, color: kspRes.Q > kspRef ? '#fb7185' : '#34d399' }}>
                <div dir="ltr">Q = {kspRes.Q.toExponential(2)}</div>
                <div style={{ marginTop: 4 }}>{kspRes.verdict}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Organic Formula & Balanced Combustion Generator */}
      {tab === 'organic' && (
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ fontSize: 19, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FlaskConical size={20} color="var(--accent)" /> دروستکەری شێوگی هایدرۆکاربۆن و هاوکێشەی هاوسەنگی سووتانی تەواو (بەندی ٩)
          </h2>
          <div className="grid-2" style={{ gap: 14, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>پۆلی هایدرۆکاربۆن:</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className={`btn ${hydroType === 'alkane' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setHydroType('alkane')}>ئەلکان (تاک)</button>
                <button className={`btn ${hydroType === 'alkene' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setHydroType('alkene')}>ئەلکین (دووانی)</button>
                <button className={`btn ${hydroType === 'alkyne' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setHydroType('alkyne')}>ئەلکاین (سیانی)</button>
              </div>
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>ژمارەی کاربۆن (n = {orgRes.n}):</label>
              <input type="range" min={hydroType === 'alkane' ? 1 : 2} max={10} value={orgRes.n} onChange={(e) => setCarbons(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
          </div>

          <div style={{ padding: 18, borderRadius: 14, background: 'var(--bg-input)', border: '1.5px solid var(--accent)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent)' }}>
                {orgRes.name} (<MathText text={`$\\ce{C${orgRes.n}H${orgRes.h}}$`} />)
              </span>
              <span className="pill pill-gold">
                <Sparkles size={13} /> دووڕەگبوون: <MathBlock latex={orgRes.hyb} />
              </span>
            </div>
            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-card)', overflowX: 'auto' }}>
              <MathBlock latex={orgRes.eqLatex} display />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
