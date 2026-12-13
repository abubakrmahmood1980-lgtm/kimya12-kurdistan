import React, { useMemo, useState } from 'react';
import { Search, FileText, FlaskConical, Table2 } from 'lucide-react';
import {
  CHEMICAL_EQUATIONS,
  COLLIGATIVE_CONSTANTS,
  ENTHALPY_FORMATION_TABLE,
  INDICATOR_TABLE,
  KSP_TABLE,
  ORGANIC_GROUPS_TABLE,
  SPECIFIC_HEAT_TABLE,
} from '../data/chemReferenceData';
import { INCLUDED_CHAPTER_IDS } from '../types';
import { MathBlock, MathText } from '../components/MathText';
import { exportOrPrint } from '../utils/storage';

type RefTab = 'equations' | 'colligative' | 'indicators' | 'thermo' | 'ksp' | 'organic';

export const EquationsAndTablesPage: React.FC = () => {
  const [tab, setTab] = useState<RefTab>('equations');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredEquations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEMICAL_EQUATIONS.filter((eq) => {
      if (chapterFilter !== 'all' && eq.chapterId !== chapterFilter) return false;
      if (!q) return true;
      return (
        eq.name.toLowerCase().includes(q) ||
        eq.category.toLowerCase().includes(q) ||
        eq.meaning.toLowerCase().includes(q) ||
        eq.latex.toLowerCase().includes(q)
      );
    });
  }, [chapterFilter, query]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="pill pill-emerald"><FlaskConical size={13} /> هەموو هاوکێشە و خشتە فەرمییەکان</span>
              <span className="pill pill-gold">ڕەندەری KaTeX + mhchem</span>
            </div>
            <h1 style={{ fontSize: 23 }}>دایرێکتۆری هاوکێشەکان و خشتە فەرمییەکانی کتێب</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
              سەرجەم هاوکێشە کیمیایی و بیرکارییە گرنگەکان و ٦ خشتە سەرەکییەکەی کتێبی کیمیای ١٢ بە ڕوونی و ئۆفلاین.
            </p>
          </div>
          <button className="btn btn-secondary no-print" onClick={() => exportOrPrint('Kimya12-Equations-Tables.pdf', 'هاوکێشە و خشتەکانی کیمیای ١٢')}>
            <FileText size={15} /> چاپکردنی PDF
          </button>
        </div>

        <div className="tabs-bar no-print" style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: 6 }}>
          <button className={`tab-btn ${tab === 'equations' ? 'active' : ''}`} onClick={() => setTab('equations')}>هاوکێشەکان ({CHEMICAL_EQUATIONS.length})</button>
          <button className={`tab-btn ${tab === 'colligative' ? 'active' : ''}`} onClick={() => setTab('colligative')}>خشتەی Kf و Kb</button>
          <button className={`tab-btn ${tab === 'indicators' ? 'active' : ''}`} onClick={() => setTab('indicators')}>ناسەرەوەکان (pH)</button>
          <button className={`tab-btn ${tab === 'thermo' ? 'active' : ''}`} onClick={() => setTab('thermo')}>گەرمی cp و ΔHf°</button>
          <button className={`tab-btn ${tab === 'ksp' ? 'active' : ''}`} onClick={() => setTab('ksp')}>خشتەی Ksp</button>
          <button className={`tab-btn ${tab === 'organic' ? 'active' : ''}`} onClick={() => setTab('organic')}>٨ کۆمەڵە ئەندامییەکە</button>
        </div>
      </div>

      {/* TAB 1: Equations Directory */}
      {tab === 'equations' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card no-print" style={{ padding: 14, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
              <Search size={16} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="گەڕان لە هاوکێشەکاندا (وەک: هابەر، سەنگاندن، تێفلۆن، Ksp)..."
                style={{ width: '100%', padding: '9px 36px 9px 12px', borderRadius: 11, background: 'var(--bg-input)', border: '1px solid var(--border-strong)', fontSize: 13.5 }}
              />
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button className={`btn ${chapterFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '6px 11px', fontSize: 12 }} onClick={() => setChapterFilter('all')}>
                هەموو
              </button>
              {INCLUDED_CHAPTER_IDS.map((id) => (
                <button
                  key={id}
                  className={`btn ${chapterFilter === id ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '6px 10px', fontSize: 12 }}
                  onClick={() => setChapterFilter(id)}
                >
                  ب{id}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filteredEquations.map((eq) => (
              <div key={eq.id} className="card" style={{ padding: '16px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                  <div style={{ fontWeight: 800, fontSize: 15.5 }}>{eq.name}</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span className="pill pill-emerald">بەندی {eq.chapterId}</span>
                    <span className="pill pill-blue">{eq.category}</span>
                  </div>
                </div>
                <div style={{ padding: '12px 16px', borderRadius: 12, background: 'var(--bg-input)', overflowX: 'auto', marginBottom: 10 }}>
                  <MathBlock latex={eq.latex} display />
                </div>
                <div style={{ fontSize: 13.8, color: 'var(--text-secondary)' }}>
                  <MathText text={eq.meaning} />
                </div>
                {eq.wizariNote && (
                  <div style={{ marginTop: 6, fontSize: 12.8, color: 'var(--accent-gold)', fontWeight: 700 }}>
                    ★ تێبینی وزاری: <MathText text={eq.wizariNote} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Kf & Kb Table */}
      {tab === 'colligative' && (
        <div className="card" style={{ padding: 20, overflowX: 'auto' }}>
          <h2 style={{ fontSize: 18, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
            <Table2 size={18} color="var(--accent)" /> <MathText text="خشتەی جێگیرەکانی پلەی بەستن ($K_f$) و پلەی کوڵان ($K_b$)" />
          </h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>توێنەر</th>
                <th>پلەی بەستن (°C)</th>
                <th>Kf (°C/m)</th>
                <th>پلەی کوڵان (°C)</th>
                <th>Kb (°C/m)</th>
              </tr>
            </thead>
            <tbody>
              {COLLIGATIVE_CONSTANTS.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 700 }}><MathText text={row.solvent} /></td>
                  <td dir="ltr">{row.tf}</td>
                  <td dir="ltr" style={{ color: 'var(--accent-2)', fontWeight: 800 }}>{row.kf}</td>
                  <td dir="ltr">{row.tb}</td>
                  <td dir="ltr" style={{ color: 'var(--accent-gold)', fontWeight: 800 }}>+{row.kb}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: Indicators Table with Live Color Bars */}
      {tab === 'indicators' && (
        <div className="card" style={{ padding: 20 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>خشتەی شەش ناسەرەوە سەرەکییەکەی کتێب (خشتەی ٣-٦)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {INDICATOR_TABLE.map((ind, idx) => (
              <div key={idx} style={{ padding: 14, borderRadius: 13, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 15 }}>{ind.name}</strong>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span className="pill pill-gold" dir="ltr">pH: {ind.range}</span>
                    <span className="pill pill-emerald">{ind.bestFor}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 12, minWidth: 65, color: 'var(--text-secondary)' }}>{ind.acidLabel}</span>
                  <div style={{ flex: 1, height: 14, borderRadius: 99, background: `linear-gradient(90deg, ${ind.acidColor} 0%, ${ind.acidColor} ${(ind.low / 14) * 100}%, ${ind.midColor} ${((ind.low + ind.high) / 28) * 100}%, ${ind.baseColor} ${(ind.high / 14) * 100}%, ${ind.baseColor} 100%)` }} />
                  <span style={{ fontSize: 12, minWidth: 80, textAlign: 'left', color: 'var(--text-secondary)' }}>{ind.baseLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Specific Heat & Standard Enthalpy of Formation */}
      {tab === 'thermo' && (
        <div className="grid-2" style={{ gap: 16 }}>
          <div className="card" style={{ padding: 20, overflowX: 'auto' }}>
            <h2 style={{ fontSize: 17, marginBottom: 12 }}><MathText text="گەرمی جۆری ($c_p$) بە $\text{J/(g}\cdot\text{K)}$" /></h2>
            <table className="data-table">
              <thead>
                <tr><th>ماددە</th><th>دۆخ</th><th>cp</th></tr>
              </thead>
              <tbody>
                {SPECIFIC_HEAT_TABLE.map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{r.substance}</td>
                    <td dir="ltr">({r.state})</td>
                    <td dir="ltr" style={{ fontWeight: 800, color: 'var(--accent)' }}>{r.cp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card" style={{ padding: 20, overflowX: 'auto' }}>
            <h2 style={{ fontSize: 17, marginBottom: 12 }}><MathText text="ئینساڵپی پێکهاتنی پێوانەیی ($\Delta H_f^\circ$) بە $\text{kJ/mol}$" /></h2>
            <table className="data-table">
              <thead>
                <tr><th>ماددە</th><th>شێوگ</th><th>ΔHf°</th></tr>
              </thead>
              <tbody>
                {ENTHALPY_FORMATION_TABLE.map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{r.name}</td>
                    <td><MathBlock latex={r.formula} /></td>
                    <td dir="ltr" style={{ fontWeight: 800, color: r.dhf < 0 ? 'var(--accent-emerald)' : r.dhf > 0 ? 'var(--accent-rose)' : 'var(--accent-gold)' }}>
                      {r.dhf > 0 ? `+${r.dhf}` : r.dhf}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: Ksp Table */}
      {tab === 'ksp' && (
        <div className="card" style={{ padding: 20, overflowX: 'auto' }}>
          <h2 style={{ fontSize: 18, marginBottom: 12 }}><MathText text="خشتەی نەگۆڕی ئەنجامی توانەوە ($K_{sp}$) لە $25\,^\circ\text{C}$" /></h2>
          <table className="data-table">
            <thead>
              <tr><th>خوێی کەم‌توانەوە</th><th>دەربڕینی Ksp</th><th>بەهای Ksp</th><th>یاسای s</th></tr>
            </thead>
            <tbody>
              {KSP_TABLE.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 800 }}><MathBlock latex={r.salt} /></td>
                  <td><MathBlock latex={r.expr} /></td>
                  <td><MathBlock latex={r.ksp} /></td>
                  <td dir="ltr" style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>{r.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 6: 8 Organic Functional Groups */}
      {tab === 'organic' && (
        <div className="card" style={{ padding: 20, overflowX: 'auto' }}>
          <h2 style={{ fontSize: 18, marginBottom: 12 }}>پوختەی گشتگیری هەر ٨ کۆمەڵە فەرمانییەکەی بەندی ١٠</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>خێزان</th>
                <th>شێوگی گشتی</th>
                <th>پاشگر/ناونان</th>
                <th>نموونەی باو</th>
                <th>بەندی H لەگەڵ ئاو</th>
                <th>پلەی کوڵان / تێبینی</th>
              </tr>
            </thead>
            <tbody>
              {ORGANIC_GROUPS_TABLE.map((g, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 800, color: 'var(--accent)' }}>{g.family}</td>
                  <td><MathBlock latex={g.general} /></td>
                  <td>{g.suffix}</td>
                  <td><MathText text={g.example.replace(/(\\ce\{[^}]+\})/, (_, m) => `$${m}$`)} /></td>
                  <td>{g.hbondWater}</td>
                  <td style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{g.bpNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
