import React, { useMemo, useState } from 'react';
import { Atom, FlaskConical, CheckCircle2, XCircle, Calculator, Sparkles } from 'lucide-react';
import { PERIODIC_ELEMENTS, COMMON_IONS, SOLUBILITY_RULES, PeriodicElement } from '../data/chemReferenceData';
import { MathBlock, MathText } from '../components/MathText';

const CATEGORY_COLORS: Record<PeriodicElement['category'], { bg: string; border: string; label: string }> = {
  alkali: { bg: 'rgba(244,63,94,0.16)', border: 'rgba(244,63,94,0.45)', label: 'کانزای ئەلکالی' },
  alkaline: { bg: 'rgba(245,158,11,0.16)', border: 'rgba(245,158,11,0.45)', label: 'کانزای خاکی تفتی' },
  transition: { bg: 'rgba(6,182,212,0.15)', border: 'rgba(6,182,212,0.42)', label: 'کانزای گوێزراوە' },
  'other-metal': { bg: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.42)', label: 'کانزای تر' },
  metalloid: { bg: 'rgba(168,85,247,0.16)', border: 'rgba(168,85,247,0.42)', label: 'نیمچەکانزا' },
  nonmetal: { bg: 'rgba(16,185,129,0.16)', border: 'rgba(16,185,129,0.45)', label: 'ناکانزا' },
  halogen: { bg: 'rgba(236,72,153,0.16)', border: 'rgba(236,72,153,0.45)', label: 'هالۆجین' },
  noble: { bg: 'rgba(148,163,184,0.14)', border: 'rgba(148,163,184,0.4)', label: 'گازی خانەدان' },
};

const MASS_MAP: Record<string, number> = Object.fromEntries(
  PERIODIC_ELEMENTS.map((e) => [e.symbol, e.mass])
);

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function parseFormulaMass(formula: string): { total: number; breakdown: string[] } | null {
  const clean = formula.replace(/\s+/g, '');
  if (!clean) return null;
  try {
    const stack: Record<string, number>[] = [{}];
    let i = 0;
    while (i < clean.length) {
      if (clean[i] === '(') {
        stack.push({});
        i++;
      } else if (clean[i] === ')') {
        i++;
        let numStr = '';
        while (i < clean.length && /[0-9]/.test(clean[i])) numStr += clean[i++];
        const mult = numStr ? parseInt(numStr, 10) : 1;
        const popped = stack.pop();
        if (!popped || stack.length === 0) return null;
        const top = stack[stack.length - 1];
        for (const [el, cnt] of Object.entries(popped)) {
          top[el] = (top[el] || 0) + cnt * mult;
        }
      } else if (/[A-Z]/.test(clean[i])) {
        let sym = clean[i++];
        while (i < clean.length && /[a-z]/.test(clean[i])) sym += clean[i++];
        let numStr = '';
        while (i < clean.length && /[0-9]/.test(clean[i])) numStr += clean[i++];
        const cnt = numStr ? parseInt(numStr, 10) : 1;
        if (!(sym in MASS_MAP)) return null;
        const top = stack[stack.length - 1];
        top[sym] = (top[sym] || 0) + cnt;
      } else {
        return null;
      }
    }
    if (stack.length !== 1) return null;
    const counts = stack[0];
    let total = 0;
    const breakdown: string[] = [];
    for (const [el, cnt] of Object.entries(counts)) {
      const m = MASS_MAP[el];
      total += m * cnt;
      breakdown.push(`${cnt} × ${el}(${m}) = ${(m * cnt).toFixed(2)}`);
    }
    return total > 0 ? { total, breakdown } : null;
  } catch {
    return null;
  }
}

function testSolubility(cationFormula: string, anionFormula: string, hotWater: boolean): { soluble: boolean; ruleNum: number; reason: string } {
  const cat = cationFormula.replace(/\s+/g, '');
  const an = anionFormula.replace(/\s+/g, '');
  if (['Na+', 'K+', 'NH4+'].includes(cat)) {
    return { soluble: true, ruleNum: 1, reason: 'ڕێسای ١: هەموو ئاوێتەکانی $\\ce{Na+, K+, NH4+}$ بێ هیچ ئاوارتەیەک لە ئاودا دەتوێنەوە!' };
  }
  if (['NO3-', 'CH3COO-', 'ClO3-'].includes(an)) {
    return { soluble: true, ruleNum: 2, reason: 'ڕێسای ٢: هەموو نیترات ($\\ce{NO3-}$)، سرکات ($\\ce{CH3COO-}$) و کلۆراتەکان بێ ئاوارتە تواوەن!' };
  }
  if (['Cl-', 'Br-', 'I-'].includes(an)) {
    if (cat === 'Ag+' || cat === 'Hg22+') {
      return { soluble: false, ruleNum: 3, reason: 'ڕێسای ٣ (ئاوارتە): هالیدەکانی زیو ($\\ce{Ag+}$) و دووانەجیوە ($\\ce{Hg2^{2+}}$) ناتواوەن و نیشتوو پێکدێنن!' };
    }
    if (cat === 'Pb2+') {
      return hotWater
        ? { soluble: true, ruleNum: 3, reason: 'ڕێسای ٣ (تەڵەی گەرمکردن!): $\\ce{PbCl2}$ لە ئاوی سارددا نیشتووە بەڵام لە «ئاوی گەرم»دا دەتوێتەوە!' }
        : { soluble: false, ruleNum: 3, reason: 'ڕێسای ٣: $\\ce{PbCl2}$ لە ئاوی سارددا ناتواوەیە و نیشتووی سپی پێکدێنێت (بەڵام لە ئاوی گەرمدا دەتوێتەوە)!' };
    }
    return { soluble: true, ruleNum: 3, reason: 'ڕێسای ٣: زۆربەی کلۆریدەکان لە ئاودا دەتوێنەوە.' };
  }
  if (an === 'SO42-') {
    if (['Ba2+', 'Sr2+', 'Pb2+', 'Ca2+', 'Hg22+'].includes(cat)) {
      return { soluble: false, ruleNum: 4, reason: 'ڕێسای ٤ (ئاوارتە): گۆگرداتەکانی $\\ce{Ba, Sr, Pb, Ca, Hg2}$ لە ئاودا ناتوێنەوە و نیشتوو پێکدێنن!' };
    }
    return { soluble: true, ruleNum: 4, reason: 'ڕێسای ٤: زۆربەی گۆگرداتەکان لە ئاودا دەتوێنەوە.' };
  }
  if (['CO32-', 'PO43-'].includes(an)) {
    return { soluble: false, ruleNum: 5, reason: 'ڕێسای ٥: زۆربەی کاربۆنات و فۆسفاتەکان لە ئاودا ناتوێنەوە (جگە لە $\\ce{Na+, K+, NH4+}$).' };
  }
  if (an === 'S2-') {
    if (['Ca2+', 'Sr2+'].includes(cat)) {
      return { soluble: true, ruleNum: 6, reason: 'ڕێسای ٦ (ئاوارتەی زێڕین!): هەرچەندە زۆربەی گۆگردیدەکان ناتواوەن، بەڵام $\\ce{CaS}$ و $\\ce{SrS}$ لە ئاودا تواوەن!' };
    }
    return { soluble: false, ruleNum: 6, reason: 'ڕێسای ٦: زۆربەی گۆگردیدەکان (وەک $\\ce{CdS, CuS, Ag2S}$) لە ئاودا ناتوێنەوە و نیشتوو پێکدێنن!' };
  }
  if (an === 'OH-') {
    if (['Ba2+', 'Sr2+', 'Ca2+'].includes(cat)) {
      return { soluble: true, ruleNum: 1, reason: 'هایدرۆکسیدەکانی کۆمەڵەی ١ و $\\ce{Ba(OH)2, Sr(OH)2, Ca(OH)2}$ تفتی بەهێزی تواوەن.' };
    }
    return { soluble: false, ruleNum: 5, reason: 'زۆربەی هایدرۆکسیدی کانزاکانی تر لە ئاودا کەم‌توانەوە یان ناتواوەن.' };
  }
  return { soluble: true, ruleNum: 1, reason: 'بەپێی ڕێسا گشتییەکان لە ئاودا دەتوێتەوە.' };
}

export const ChemFoundationsPage: React.FC = () => {
  const [tab, setTab] = useState<'periodic' | 'ions' | 'solubility' | 'math'>('periodic');
  const [selectedEl, setSelectedEl] = useState<PeriodicElement>(PERIODIC_ELEMENTS[5]); // Carbon
  const [formulaInput, setFormulaInput] = useState('H2SO4');

  const cations = useMemo(() => COMMON_IONS.filter((i) => i.charge > 0 && i.formula !== 'H3O+'), []);
  const anions = useMemo(() => COMMON_IONS.filter((i) => i.charge < 0), []);
  const [catIdx, setCatIdx] = useState(11); // Al3+
  const [anIdx, setAnIdx] = useState(14); // SO4 2-
  const [hotWater, setHotWater] = useState(false);

  const [celsius, setCelsius] = useState(25);
  const [mlVal, setMlVal] = useState(250);

  const molarResult = useMemo(() => parseFormulaMass(formulaInput), [formulaInput]);

  const builtSalt = useMemo(() => {
    const c = cations[catIdx] ?? cations[0];
    const a = anions[anIdx] ?? anions[0];
    const qC = Math.abs(c.charge);
    const qA = Math.abs(a.charge);
    const g = gcd(qC, qA);
    const nC = qA / g;
    const nA = qC / g;

    const cleanCat = c.formula.replace(/\s*[0-9]*[+-]$/, '').replace('Hg2', 'Hg2');
    const cleanAn = a.formula.replace(/\s*[0-9]*[+-]$/, '');
    const catPart = nC > 1 ? (c.kind === 'polyatomic' ? `(${cleanCat})${nC}` : `${cleanCat}${nC}`) : cleanCat;
    const anPart = nA > 1 ? (a.kind === 'polyatomic' ? `(${cleanAn})${nA}` : `${cleanAn}${nA}`) : cleanAn;
    const saltFormula = `${catPart}${anPart}`;
    const sol = testSolubility(c.formula, a.formula, hotWater);

    return {
      cation: c,
      anion: a,
      nC,
      nA,
      iTotal: nC + nA,
      saltFormula,
      kurdishName: `${a.kuName}ی ${c.kuName}`,
      dissocLatex: `\\ce{${saltFormula}(s) ->[H2O] ${nC > 1 ? nC : ''}${c.formula.replace(' ', '')}(aq) + ${nA > 1 ? nA : ''}${a.formula.replace(' ', '')}(aq)}`,
      sol,
    };
  }, [cations, anions, catIdx, anIdx, hotWater]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
          <span className="pill pill-emerald"><Atom size={13} /> بنچینەکانی کیمیای پۆلی ١٢</span>
          <span className="pill pill-gold">١٠٠٪ کارلێکی و ئۆفلاین</span>
        </div>
        <h1 style={{ fontSize: 23, marginBottom: 6 }}>بنچینەکانی کیمیا، خشتەی خولی و پشکنەری توانەوەیێتی</h1>
        <p style={{ fontSize: 13.8, color: 'var(--text-secondary)' }}>
          پێش دەستکردن بە هاوکێشە و شیکاری بیرکاری، لێرە خشتەی خولی، بارستەی مۆڵی، دروستکردنی شێوگی خوێ و ٦ ڕێساکەی توانەوەیێتی بە چاو و دەست تاقی بکەرەوە!
        </p>

        <div className="tabs-bar" style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 6 }}>
          <button className={`tab-btn ${tab === 'periodic' ? 'active' : ''}`} onClick={() => setTab('periodic')}>
            ١. خشتەی خولی و مۆڵەبارستە
          </button>
          <button className={`tab-btn ${tab === 'ions' ? 'active' : ''}`} onClick={() => setTab('ions')}>
            ٢. دروستکەری شێوگی خوێ و ئایۆن
          </button>
          <button className={`tab-btn ${tab === 'solubility' ? 'active' : ''}`} onClick={() => setTab('solubility')}>
            ٣. پشکنەری توانەوەیێتی (نیشتوو)
          </button>
          <button className={`tab-btn ${tab === 'math' ? 'active' : ''}`} onClick={() => setTab('math')}>
            ٤. فێڵی لۆگاریتم و گۆڕینی یەکە
          </button>
        </div>
      </div>

      {/* TAB 1: Periodic Table & Molar Mass Calculator */}
      {tab === 'periodic' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 17.5, marginBottom: 10 }}>٣٦ توخمە سەرەکییەکەی پۆلی ١٢ (کرتە لە هەر توخمێک بکە)</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(84px, 1fr))', gap: 8 }} dir="ltr">
              {PERIODIC_ELEMENTS.map((el) => {
                const style = CATEGORY_COLORS[el.category];
                const active = el.z === selectedEl.z;
                return (
                  <button
                    key={el.z}
                    type="button"
                    onClick={() => setSelectedEl(el)}
                    style={{
                      padding: '8px 6px',
                      borderRadius: 11,
                      background: style.bg,
                      border: active ? '2px solid #ffffff' : `1px solid ${style.border}`,
                      textAlign: 'center',
                      transform: active ? 'scale(1.05)' : 'none',
                      transition: 'transform 0.12s ease',
                    }}
                  >
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{el.z}</span>
                      <span>{el.mass}</span>
                    </div>
                    <div style={{ fontSize: 19, fontWeight: 800, color: 'var(--text-primary)' }}>{el.symbol}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', direction: 'rtl' }}>{el.kuName}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Element Inspector */}
            <div
              style={{
                marginTop: 16,
                padding: 16,
                borderRadius: 14,
                background: 'var(--bg-input)',
                border: `1.5px solid ${CATEGORY_COLORS[selectedEl.category].border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div
                  dir="ltr"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 14,
                    background: CATEGORY_COLORS[selectedEl.category].bg,
                    border: `2px solid ${CATEGORY_COLORS[selectedEl.category].border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: 11 }}>{selectedEl.z}</span>
                  <strong style={{ fontSize: 24, lineHeight: 1 }}>{selectedEl.symbol}</strong>
                </div>
                <div>
                  <h3 style={{ fontSize: 18 }}>{selectedEl.kuName} ({selectedEl.enName})</h3>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                    <span className="pill pill-emerald">بارستەی گەردیلەیی: {selectedEl.mass} g/mol</span>
                    <span className="pill pill-blue">ئایۆنی باو: {selectedEl.commonIon}</span>
                    <span className="pill pill-purple">{CATEGORY_COLORS[selectedEl.category].label}</span>
                  </div>
                </div>
              </div>
              <div style={{ maxWidth: 460, fontSize: 13.5, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--accent-gold)' }}>بەکارهێنان لە پۆلی ١٢: </strong>
                {selectedEl.chem12Note}
              </div>
            </div>
          </div>

          {/* Interactive Molar Mass Calculator */}
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 17.5, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Calculator size={18} color="var(--accent)" /> <MathText text="ژمێرەری خێرای مۆڵەبارستە ($M_w$)" />
            </h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              {['H2SO4', 'NaOH', 'Ca(OH)2', 'Ba(OH)2', 'Al2(SO4)3', 'Na3PO4', 'CH3COOH', 'C6H12O6', 'CaCO3'].map((f) => (
                <button key={f} className="btn btn-secondary" style={{ padding: '5px 11px', fontSize: 12.5 }} dir="ltr" onClick={() => setFormulaInput(f)}>
                  {f}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                dir="ltr"
                type="text"
                value={formulaInput}
                onChange={(e) => setFormulaInput(e.target.value)}
                placeholder="وەک: Al2(SO4)3"
                style={{ padding: '10px 14px', borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', fontSize: 16, fontFamily: 'Consolas, monospace', width: 220 }}
              />
              {molarResult ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-emerald)' }} dir="ltr">
                    M = {molarResult.total.toFixed(2)} g/mol
                  </span>
                  <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }} dir="ltr">
                    ({molarResult.breakdown.join(' + ')})
                  </span>
                </div>
              ) : (
                <span style={{ color: 'var(--accent-rose)', fontSize: 13 }}>
                  شێوگەکە بە پیتی گەورە و دروست بنووسە (وەک H2O یان Ca(OH)2)
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Ionic Formula Builder & Ions Reference */}
      {tab === 'ions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 18, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
              <FlaskConical size={19} color="var(--accent)" /> دروستکەری زیرەکی شێوگی خوێ و هاوکێشەی لێکهەڵوەشان
            </h2>
            <div className="grid-2" style={{ gap: 14, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 6 }}>کاتایۆن (+) هەڵبژێرە:</label>
                <select
                  value={catIdx}
                  onChange={(e) => setCatIdx(Number(e.target.value))}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', fontSize: 14 }}
                >
                  {cations.map((c, idx) => (
                    <option key={c.formula} value={idx}>{c.kuName} ({c.formula})</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 6 }}>ئانایۆن (−) هەڵبژێرە:</label>
                <select
                  value={anIdx}
                  onChange={(e) => setAnIdx(Number(e.target.value))}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', fontSize: 14 }}
                >
                  {anions.map((a, idx) => (
                    <option key={a.formula} value={idx}>{a.kuName} ({a.formula})</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ padding: 18, borderRadius: 14, background: 'var(--bg-input)', border: '1.5px solid var(--accent)', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>ناوی ئاوێتەکە:</span>
                  <h3 style={{ fontSize: 20, color: 'var(--accent)' }}>{builtSalt.kurdishName}</h3>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="pill pill-gold">کۆی ئایۆنەکان (i) = {builtSalt.iTotal}</span>
                  <span className={builtSalt.sol.soluble ? 'sol-badge-s' : 'sol-badge-i'}>
                    {builtSalt.sol.soluble ? 'تواوە (aq)' : 'نیشتوو (s)'}
                  </span>
                </div>
              </div>
              <div style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--bg-card)', overflowX: 'auto' }}>
                <MathBlock latex={builtSalt.dissocLatex} display />
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
                <MathText text={builtSalt.sol.reason} />
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 16, marginBottom: 12 }}>خشتەی گشتگیری ٣٦ ئایۆنی سەرەکی (تاک‌گەردیلە و فرەگەردیلە)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: 8 }}>
              {COMMON_IONS.map((ion) => (
                <div key={ion.formula} style={{ padding: '10px 12px', borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{ion.kuName}</span>
                  <MathBlock latex={ion.latex} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Interactive Solubility Rules Tester */}
      {tab === 'solubility' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <h2 style={{ fontSize: 18 }}>تاقیکردنەوەی ڕاستەوخۆی تواوە یان نیشتوو (خشتەی ١-١)</h2>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                <input type="checkbox" checked={hotWater} onChange={(e) => setHotWater(e.target.checked)} />
                ئاوی گەرم بەکاربهێنە (تایبەت بە PbCl₂!)
              </label>
            </div>

            <div className="grid-2" style={{ gap: 12, marginBottom: 14 }}>
              <select value={catIdx} onChange={(e) => setCatIdx(Number(e.target.value))} style={{ padding: 10, borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)' }}>
                {cations.map((c, i) => <option key={c.formula} value={i}>کاتایۆن: {c.kuName} ({c.formula})</option>)}
              </select>
              <select value={anIdx} onChange={(e) => setAnIdx(Number(e.target.value))} style={{ padding: 10, borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)' }}>
                {anions.map((a, i) => <option key={a.formula} value={i}>ئانایۆن: {a.kuName} ({a.formula})</option>)}
              </select>
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: 14,
                background: builtSalt.sol.soluble ? 'rgba(16,185,129,0.12)' : 'rgba(244,63,94,0.12)',
                border: `1.5px solid ${builtSalt.sol.soluble ? '#10b981' : '#fb7185'}`,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              {builtSalt.sol.soluble ? <CheckCircle2 size={32} color="#10b981" /> : <XCircle size={32} color="#fb7185" />}
              <div>
                <div style={{ fontSize: 17, fontWeight: 800 }}>
                  <MathText text={`$\\ce{${builtSalt.saltFormula}}$ (${builtSalt.kurdishName}) — ${builtSalt.sol.soluble ? 'لە ئاودا دەتوێتەوە (aq)' : 'ناتوێتەوە و نیشتوو پێکدێنێت (s)!'}`} />
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                  <MathText text={builtSalt.sol.reason} />
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 16, marginBottom: 12 }}>شەش ڕێسا فەرمییەکەی توانەوەیێتی (کتێبی کیمیای ١٢ — خشتەی ١-١)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {SOLUBILITY_RULES.map((r) => (
                <div key={r.num} style={{ padding: '12px 15px', borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ flex: 1, minWidth: 260 }}>
                    <span className="pill pill-emerald" style={{ marginLeft: 8 }}>ڕێسای {r.num}</span>
                    <MathText text={r.rule} />
                    <div style={{ fontSize: 12.5, color: 'var(--accent-gold)', marginTop: 4 }}>
                      ئاوارتەکان: <MathText text={r.exceptions} />
                    </div>
                  </div>
                  <span className={r.status === 'تواوە' ? 'sol-badge-s' : 'sol-badge-i'}>{r.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Log10 & Unit Conversion Tricks */}
      {tab === 'math' && (
        <div className="grid-2" style={{ gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 17.5, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Sparkles size={18} color="var(--accent-gold)" /> تەکنیکی خێرای لۆگاریتم بێ حاسیبە (بۆ بەندی ٣)
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 12 }}>
              <MathText text="هەرکات $[\ce{H3O+}] = a \times 10^{-b}$ بوو، ڕاستەوخۆ بنووسە: $\text{pH} = b - \log(a)$!" />
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }} dir="ltr">
              {[
                ['log(1)', '0.00'],
                ['log(2)', '0.30'],
                ['log(3)', '0.48'],
                ['log(4)', '0.60'],
                ['log(5)', '0.70'],
                ['log(6)', '0.78'],
                ['log(7)', '0.85'],
                ['log(8)', '0.90'],
                ['log(9)', '0.95'],
              ].map(([k, v]) => (
                <div key={k} style={{ padding: '8px 10px', borderRadius: 10, background: 'var(--bg-input)', border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'Consolas, monospace', fontWeight: 700 }}>
                  {k} = <span style={{ color: 'var(--accent)' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(16,185,129,0.10)', fontSize: 13 }}>
              <MathText text="نموونە: ئەگەر $[\ce{H3O+}] = 2 \times 10^{-4}\text{ M}$ بێت $\implies \text{pH} = 4 - \log(2) = 4 - 0.30 = 3.70$!" />
            </div>
          </div>

          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ fontSize: 17.5 }}>گۆڕەری خێرای یەکە گرنگەکان</h2>
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>سیلیزی (°C) ↔ کێلڤن (K):</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <input type="number" value={celsius} onChange={(e) => setCelsius(Number(e.target.value))} style={{ width: 110, padding: '7px 10px', borderRadius: 9, background: 'var(--bg-card)', border: '1px solid var(--border-strong)' }} />
                <span style={{ fontWeight: 800, color: 'var(--accent)' }} dir="ltr">= {(celsius + 273.15).toFixed(2)} K</span>
              </div>
            </div>

            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>میلیلیتر (mL) ↔ لیتر (L):</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <input type="number" value={mlVal} onChange={(e) => setMlVal(Number(e.target.value))} style={{ width: 110, padding: '7px 10px', borderRadius: 9, background: 'var(--bg-card)', border: '1px solid var(--border-strong)' }} />
                <span style={{ fontWeight: 800, color: 'var(--accent-2)' }} dir="ltr">= {(mlVal / 1000).toFixed(4)} L</span>
              </div>
            </div>

            <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)', fontSize: 13.3 }}>
              <MathText text="• $\text{kJ} \xrightarrow{\times 1000} \text{J}$ و $\text{J} \xrightarrow{\div 1000} \text{kJ}$ (ئاگاداری $\Delta S^\circ$ لە گیبسدا بە!)" />
              <div style={{ marginTop: 4 }}><MathText text="• چڕی ئاو $= 1\text{ g/mL} \implies 1000\text{ mL}$ ئاو $= 1\text{ kg}$ توێنەر." /></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
