import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Calculator,
  PenTool,
  X,
  Delete,
  Trash2,
  Undo2,
  Grid,
  Eraser,
  History,
  RotateCcw,
  FlaskConical,
} from 'lucide-react';
import { MathText } from './MathText';

interface CalcHistoryItem {
  id: number;
  expr: string;
  result: string;
  rawValue: number;
}

interface StrokePoint {
  x: number;
  y: number;
}

interface ScratchStroke {
  points: StrokePoint[];
  color: string;
  size: number;
  isEraser: boolean;
}

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' };

function tokenizeMath(input: string): Token[] {
  const normalized = input
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/–/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt');

  const tokens: Token[] = [];
  let i = 0;

  while (i < normalized.length) {
    const ch = normalized[i];

    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let hasDot = false;
      while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
        if (normalized[i] === '.') {
          if (hasDot) break;
          hasDot = true;
        }
        numStr += normalized[i++];
      }
      if (i < normalized.length && (normalized[i] === 'e' || normalized[i] === 'E')) {
        const save = i;
        let expStr = normalized[i++];
        if (i < normalized.length && (normalized[i] === '+' || normalized[i] === '-')) {
          expStr += normalized[i++];
        }
        let digits = '';
        while (i < normalized.length && /[0-9]/.test(normalized[i])) {
          digits += normalized[i++];
        }
        if (digits.length > 0) numStr += expStr + digits;
        else i = save;
      }
      const val = Number(numStr);
      if (Number.isNaN(val)) throw new Error('Invalid number');
      tokens.push({ type: 'num', value: val });
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      let ident = '';
      while (i < normalized.length && /[a-zA-Z0-9_]/.test(normalized[i])) {
        ident += normalized[i++];
      }
      tokens.push({ type: 'ident', value: ident.toLowerCase() });
      continue;
    }

    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }
    throw new Error(`Unexpected char: ${ch}`);
  }
  return tokens;
}

function evaluateSafeMath(rawExpr: string, lastAns: number): number {
  const trimmed = rawExpr.trim();
  if (!trimmed) throw new Error('Empty');

  let openCount = 0;
  for (const c of trimmed) {
    if (c === '(') openCount++;
    else if (c === ')') openCount--;
  }
  const balanced = openCount > 0 ? trimmed + ')'.repeat(openCount) : trimmed;
  const tokens = tokenizeMath(balanced);
  if (tokens.length === 0) throw new Error('Empty');

  let pos = 0;
  const peek = (): Token | undefined => tokens[pos];
  const consume = (): Token => tokens[pos++];

  const applyFunc = (fn: string, arg: number): number => {
    switch (fn) {
      case 'sqrt':
        return arg < 0 ? Number.NaN : Math.sqrt(arg);
      case 'cbrt':
        return Math.cbrt(arg);
      case 'log':
      case 'log10':
        return arg <= 0 ? Number.NaN : Math.log10(arg);
      case 'ln':
        return arg <= 0 ? Number.NaN : Math.log(arg);
      case 'abs':
        return Math.abs(arg);
      default:
        throw new Error(`Unknown function: ${fn}`);
    }
  };

  function parseExpression(): number {
    let left = parseTerm();
    while (true) {
      const t = peek();
      if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
        consume();
        const right = parseTerm();
        left = t.value === '+' ? left + right : left - right;
      } else break;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseUnary();
    while (true) {
      const t = peek();
      if (t && t.type === 'op' && (t.value === '*' || t.value === '/')) {
        consume();
        const right = parseUnary();
        left = t.value === '*' ? left * right : left / right;
      } else if (t && (t.type === 'lparen' || t.type === 'ident' || t.type === 'num')) {
        const right = parseUnary();
        left = left * right;
      } else break;
    }
    return left;
  }

  function parseUnary(): number {
    const t = peek();
    if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
      consume();
      const val = parseUnary();
      return t.value === '-' ? -val : val;
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePrimary();
    const t = peek();
    if (t && t.type === 'op' && t.value === '^') {
      consume();
      const exp = parseUnary();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parsePrimary(): number {
    const t = peek();
    if (!t) throw new Error('Unexpected end');
    if (t.type === 'num') {
      consume();
      return t.value;
    }
    if (t.type === 'lparen') {
      consume();
      const val = parseExpression();
      const closing = peek();
      if (!closing || closing.type !== 'rparen') throw new Error('Missing )');
      consume();
      return val;
    }
    if (t.type === 'ident') {
      consume();
      if (t.value === 'pi') return Math.PI;
      if (t.value === 'ans') return lastAns;
      if (t.value === 'e') return Math.E;
      const next = peek();
      if (next && next.type === 'lparen') {
        consume();
        const arg = parseExpression();
        const closing = peek();
        if (!closing || closing.type !== 'rparen') throw new Error('Missing )');
        consume();
        return applyFunc(t.value, arg);
      }
      return applyFunc(t.value, parseUnary());
    }
    throw new Error('Unexpected token');
  }

  const result = parseExpression();
  if (pos < tokens.length) throw new Error('Trailing');
  return result;
}

function formatCalcResult(val: number): string {
  if (!Number.isFinite(val)) return 'هەڵە';
  if (val === 0) return '0';
  const abs = Math.abs(val);
  if (abs >= 1e9 || abs < 1e-4) {
    const [mantissa, exp] = val.toExponential(4).split('e');
    return `${parseFloat(mantissa)} × 10^${parseInt(exp, 10)}`;
  }
  return Number(val.toPrecision(8)).toString();
}

const CHEM_CONSTANTS = [
  { label: 'Kw', sub: '1e-14', insert: '1e-14', title: 'نەگۆڕی ئایۆنینی خۆیی ئاو لە 25°C' },
  { label: 'Kf', sub: '-1.86', insert: '(-1.86)', title: 'مۆلالە جێگیری پلەی بەستنی ئاو (°C/m)' },
  { label: 'Kb', sub: '0.51', insert: '0.51', title: 'مۆلالە جێگیری پلەی کوڵانی ئاو (°C/m)' },
  { label: 'cp', sub: '4.184', insert: '4.184', title: 'گەرمی جۆری ئاو J/(g·K)' },
  { label: 'K', sub: '+273', insert: '+273.15', title: 'گۆڕینی سیلیزی بۆ کێلڤن' },
];

const PEN_COLORS = [
  { id: 'white', label: 'سپی', hex: '#f8fafc' },
  { id: 'emerald', label: 'سەوز', hex: '#10b981' },
  { id: 'gold', label: 'زێڕین', hex: '#fbbf24' },
  { id: 'rose', label: 'پەمەیی', hex: '#fb7185' },
];

export const StudyToolsDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'calc' | 'scratch' | 'cheat'>('calc');
  const [expr, setExpr] = useState('');
  const [displayResult, setDisplayResult] = useState('0');
  const [lastAns, setLastAns] = useState(0);
  const [history, setHistory] = useState<CalcHistoryItem[]>([]);
  const [justEvaluated, setJustEvaluated] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<ScratchStroke[]>([]);
  const activeStrokeRef = useRef<ScratchStroke | null>(null);
  const [strokeCount, setStrokeCount] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 900
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 900px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const [penColor, setPenColor] = useState('#10b981');
  const [penSize, setPenSize] = useState(4);
  const [isEraser, setIsEraser] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const redrawScratchpad = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawOne = (s: ScratchStroke) => {
      if (s.points.length === 0) return;
      ctx.save();
      ctx.globalCompositeOperation = s.isEraser ? 'destination-out' : 'source-over';
      ctx.strokeStyle = s.isEraser ? 'rgba(0,0,0,1)' : s.color;
      ctx.fillStyle = s.isEraser ? 'rgba(0,0,0,1)' : s.color;
      ctx.lineWidth = s.isEraser ? s.size * 3.2 : s.size;

      if (s.points.length === 1) {
        ctx.beginPath();
        ctx.arc(s.points[0].x, s.points[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length - 1; i++) {
          const midX = (s.points[i].x + s.points[i + 1].x) / 2;
          const midY = (s.points[i].y + s.points[i + 1].y) / 2;
          ctx.quadraticCurveTo(s.points[i].x, s.points[i].y, midX, midY);
        }
        const last = s.points[s.points.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      }
      ctx.restore();
    };

    for (const s of strokesRef.current) drawOne(s);
    if (activeStrokeRef.current) drawOne(activeStrokeRef.current);
  }, []);

  useEffect(() => {
    if (open && activeTab === 'scratch') {
      const raf = requestAnimationFrame(() => redrawScratchpad());
      return () => cancelAnimationFrame(raf);
    }
  }, [open, activeTab, redrawScratchpad]);

  const livePreview = React.useMemo(() => {
    if (!expr.trim()) return '';
    try {
      const val = evaluateSafeMath(expr, lastAns);
      if (!Number.isFinite(val)) return '';
      return formatCalcResult(val);
    } catch {
      return '';
    }
  }, [expr, lastAns]);

  const appendToken = (token: string, isOperator = false) => {
    setExpr((prev) => {
      if (justEvaluated) {
        setJustEvaluated(false);
        return isOperator ? `${lastAns}${token}` : token;
      }
      return prev + token;
    });
  };

  const handleEvaluate = () => {
    if (!expr.trim()) return;
    try {
      const val = evaluateSafeMath(expr, lastAns);
      const formatted = formatCalcResult(val);
      setDisplayResult(formatted);
      if (Number.isFinite(val)) {
        setLastAns(val);
        setHistory((prev) => [
          { id: Date.now() + Math.random(), expr, result: formatted, rawValue: val },
          ...prev.slice(0, 19),
        ]);
        setJustEvaluated(true);
      }
    } catch {
      setDisplayResult('هەڵەی دەربڕین');
    }
  };

  const handleQuickUnary = (kind: 'sq' | 'inv' | 'neg') => {
    const source = expr.trim() || String(lastAns);
    if (!source) return;
    if (kind === 'sq') setExpr(`(${source})^2`);
    else if (kind === 'inv') setExpr(`1/(${source})`);
    else setExpr(source.startsWith('-(') && source.endsWith(')') ? source.slice(2, -1) : `-(${source})`);
    setJustEvaluated(false);
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
    activeStrokeRef.current = { points: [getCanvasPoint(e)], color: penColor, size: penSize, isEraser };
    redrawScratchpad();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    e.preventDefault();
    activeStrokeRef.current.points.push(getCanvasPoint(e));
    redrawScratchpad();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    try { if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); } catch {}
    strokesRef.current = [...strokesRef.current, activeStrokeRef.current];
    activeStrokeRef.current = null;
    setStrokeCount(strokesRef.current.length);
    redrawScratchpad();
  };

  if (!open) return null;

  const keyBtnBase: React.CSSProperties = {
    padding: '9px 4px',
    borderRadius: 10,
    fontSize: 13.5,
    fontWeight: 700,
    border: '1px solid var(--border)',
    background: 'var(--bg-elevated)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    userSelect: 'none',
  };

  const fnBtnStyle: React.CSSProperties = {
    ...keyBtnBase,
    background: 'rgba(16, 185, 129, 0.12)',
    border: '1px solid rgba(16, 185, 129, 0.30)',
    color: 'var(--accent)',
    fontSize: 12.5,
  };

  const opBtnStyle: React.CSSProperties = {
    ...keyBtnBase,
    background: 'rgba(45, 212, 191, 0.14)',
    border: '1px solid rgba(45, 212, 191, 0.34)',
    color: 'var(--accent-2)',
    fontSize: 15,
  };

  return (
    <div className="no-print" style={{ position: 'fixed', inset: 0, zIndex: 140, display: 'flex', justifyContent: 'flex-end' }}>
      <div className="study-tools-backdrop" onClick={onClose} style={{ zIndex: 141 }} />
      <aside
        className="study-tools-drawer"
        role="dialog"
        aria-label="ئامرازە خێراکانی کیمیا"
        style={
          isMobileViewport
            ? { top: 0, bottom: 0, left: 0, right: 0, width: '100vw', maxWidth: '100vw', border: 'none', borderRadius: 0, zIndex: 142, direction: 'rtl' }
            : { top: 12, bottom: 12, left: 12, width: 454, maxWidth: 'calc(100vw - 24px)', border: '1px solid var(--border-strong)', borderRadius: 20, zIndex: 142, direction: 'rtl' }
        }
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(45, 212, 191, 0.10))',
          }}
        >
          <div>
            <h2 style={{ fontSize: 16, margin: 0 }}>ئامرازە خێراکانی تاقیگەی کیمیا</h2>
            <p style={{ fontSize: 11.5, color: 'var(--text-secondary)', margin: 0 }}>
              ژمێرەری pH و لۆگاریتم، تەختەی شیکار و کارتی پوختە (Ctrl+T)
            </p>
          </div>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: 7, borderRadius: 10 }} title="داخستن (Esc)">
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '10px 14px 0' }}>
          <div className="tabs-bar" style={{ marginBottom: 10, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
            <button className={`tab-btn ${activeTab === 'calc' ? 'active' : ''}`} onClick={() => setActiveTab('calc')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontSize: 12.5 }}>
              <Calculator size={14} /> ژمێرەر
            </button>
            <button className={`tab-btn ${activeTab === 'scratch' ? 'active' : ''}`} onClick={() => setActiveTab('scratch')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontSize: 12.5 }}>
              <PenTool size={14} /> تەختە
            </button>
            <button className={`tab-btn ${activeTab === 'cheat' ? 'active' : ''}`} onClick={() => setActiveTab('cheat')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontSize: 12.5 }}>
              <FlaskConical size={14} /> کارتی خێرا
            </button>
          </div>
        </div>

        {activeTab === 'calc' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '4px 14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border-strong)', borderRadius: 14, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="pill pill-emerald" style={{ fontSize: 11 }}>pH / log₁₀ / کیمیا</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }} dir="ltr">ANS = {formatCalcResult(lastAns)}</span>
              </div>

              <input
                dir="ltr"
                type="text"
                value={expr}
                onChange={(e) => { setJustEvaluated(false); setExpr(e.target.value); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleEvaluate(); } }}
                placeholder="بۆ نموونە: -log(2e-4) یان cbrt(1.6e-10/4)"
                style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', fontSize: 15, color: 'var(--text-secondary)', fontFamily: 'Consolas, monospace', textAlign: 'left' }}
              />

              <div dir="ltr" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px dashed var(--border)', paddingTop: 6 }}>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {livePreview && !justEvaluated ? `≈ ${livePreview}` : 'ئەنجام'}
                </span>
                <span style={{ fontSize: 22, fontWeight: 800, color: displayResult.includes('هەڵە') ? 'var(--accent-rose)' : 'var(--accent-emerald)', fontFamily: 'Consolas, monospace' }}>
                  {displayResult}
                </span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 5 }}>
                نەگۆڕە کیمیاییە خێراکان (کرتە بکە بۆ دانان):
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 5 }} dir="ltr">
                {CHEM_CONSTANTS.map((c) => (
                  <button
                    key={c.label}
                    title={c.title}
                    onClick={() => appendToken(c.insert)}
                    style={{ padding: '6px 3px', borderRadius: 10, background: 'rgba(251, 191, 36, 0.13)', border: '1px solid rgba(251, 191, 36, 0.34)', color: 'var(--accent-gold)', display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.25 }}
                  >
                    <strong style={{ fontSize: 12.5 }}>{c.label}</strong>
                    <span style={{ fontSize: 9.5, opacity: 0.85 }}>{c.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }} dir="ltr">
              <button style={fnBtnStyle} onClick={() => appendToken('-log(')}>-log</button>
              <button style={fnBtnStyle} onClick={() => appendToken('log(')}>log₁₀</button>
              <button style={fnBtnStyle} onClick={() => appendToken('10^(-')}>10⁻ˣ</button>
              <button style={fnBtnStyle} onClick={() => appendToken('sqrt(')}>√</button>
              <button style={fnBtnStyle} onClick={() => appendToken('cbrt(')}>∛</button>
              <button style={fnBtnStyle} onClick={() => appendToken('ln(')}>ln</button>
              <button style={fnBtnStyle} onClick={() => handleQuickUnary('sq')}>x²</button>
              <button style={fnBtnStyle} onClick={() => appendToken('^', true)}>xʸ</button>
              <button style={fnBtnStyle} onClick={() => handleQuickUnary('inv')}>1/x</button>
              <button style={fnBtnStyle} onClick={() => appendToken('14-')}>14−</button>
              <button style={fnBtnStyle} onClick={() => appendToken('*10^', true)}>×10ˣ</button>
              <button style={fnBtnStyle} onClick={() => appendToken('ANS')}>ANS</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }} dir="ltr">
              <button style={keyBtnBase} onClick={() => appendToken('(')}>(</button>
              <button style={keyBtnBase} onClick={() => appendToken(')')}>)</button>
              <button style={{ ...keyBtnBase, color: 'var(--accent-rose)', background: 'rgba(251,113,133,0.14)' }} onClick={() => { setExpr(''); setDisplayResult('0'); setJustEvaluated(false); }}>C</button>
              <button style={{ ...keyBtnBase, color: 'var(--accent-gold)', background: 'rgba(251,191,36,0.12)' }} onClick={() => { setJustEvaluated(false); setExpr((p) => p.slice(0, -1)); }}>
                <Delete size={16} />
              </button>

              <button style={keyBtnBase} onClick={() => appendToken('7')}>7</button>
              <button style={keyBtnBase} onClick={() => appendToken('8')}>8</button>
              <button style={keyBtnBase} onClick={() => appendToken('9')}>9</button>
              <button style={opBtnStyle} onClick={() => appendToken('/', true)}>÷</button>

              <button style={keyBtnBase} onClick={() => appendToken('4')}>4</button>
              <button style={keyBtnBase} onClick={() => appendToken('5')}>5</button>
              <button style={keyBtnBase} onClick={() => appendToken('6')}>6</button>
              <button style={opBtnStyle} onClick={() => appendToken('*', true)}>×</button>

              <button style={keyBtnBase} onClick={() => appendToken('1')}>1</button>
              <button style={keyBtnBase} onClick={() => appendToken('2')}>2</button>
              <button style={keyBtnBase} onClick={() => appendToken('3')}>3</button>
              <button style={opBtnStyle} onClick={() => appendToken('-', true)}>−</button>

              <button style={keyBtnBase} onClick={() => appendToken('0')}>0</button>
              <button style={keyBtnBase} onClick={() => appendToken('.')}>.</button>
              <button style={keyBtnBase} onClick={() => handleQuickUnary('neg')}>±</button>
              <button style={opBtnStyle} onClick={() => appendToken('+', true)}>+</button>

              <button
                onClick={handleEvaluate}
                style={{ ...keyBtnBase, gridColumn: 'span 4', background: 'linear-gradient(135deg, #059669, #10b981)', color: '#ffffff', border: 'none', fontSize: 16 }}
              >
                = حیسابکردن
              </button>
            </div>

            <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', borderRadius: 12, padding: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)' }}>
                  <History size={14} /> مێژووی ژمێرکاری ({history.length})
                </span>
                {history.length > 0 && (
                  <button onClick={() => setHistory([])} style={{ fontSize: 11.5, color: 'var(--accent-rose)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Trash2 size={12} /> پاککردنەوە
                  </button>
                )}
              </div>
              {history.length === 0 ? (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', padding: '8px 0' }}>
                  بۆ دۆزینەوەی pH، مۆڵ، یان Ksp لەسەرەوە حیساب بکە.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 140, overflowY: 'auto' }}>
                  {history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setExpr(item.expr); setDisplayResult(item.result); setJustEvaluated(false); }}
                      style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '6px 9px', borderRadius: 8, background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                      dir="ltr"
                    >
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'Consolas, monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.expr}</span>
                      <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-emerald)', fontFamily: 'Consolas, monospace', flexShrink: 0 }}>= {item.result}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'scratch' && (
          <div style={{ flex: 1, padding: '4px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 10px', borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                {PEN_COLORS.map((c) => (
                  <button
                    key={c.id}
                    title={c.label}
                    onClick={() => { setIsEraser(false); setPenColor(c.hex); }}
                    style={{ width: 24, height: 24, borderRadius: '50%', background: c.hex, border: !isEraser && penColor === c.hex ? '3px solid #10b981' : '2px solid rgba(148,163,184,0.45)' }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className={`btn ${isEraser ? 'btn-rose' : 'btn-ghost'}`} style={{ padding: '5px 9px', fontSize: 12 }} onClick={() => setIsEraser((v) => !v)}>
                  <Eraser size={13} /> سڕەرەوە
                </button>
                <button className={`btn ${showGrid ? 'btn-emerald' : 'btn-ghost'}`} style={{ padding: '5px 9px', fontSize: 12 }} onClick={() => setShowGrid((v) => !v)}>
                  <Grid size={13} /> تۆڕ
                </button>
                <button className="btn btn-secondary" style={{ padding: '5px 9px', fontSize: 12 }} onClick={() => { strokesRef.current = strokesRef.current.slice(0, -1); setStrokeCount(strokesRef.current.length); redrawScratchpad(); }} disabled={strokeCount === 0}>
                  <Undo2 size={13} />
                </button>
                <button className="btn btn-rose" style={{ padding: '5px 9px', fontSize: 12 }} onClick={() => { strokesRef.current = []; setStrokeCount(0); redrawScratchpad(); }}>
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)', fontSize: 12 }}>
              <span>ئەستووری: <b>{penSize}px</b></span>
              <input type="range" min={2} max={16} value={penSize} onChange={(e) => setPenSize(+e.target.value)} style={{ flex: 1 }} />
            </div>

            <div
              dir="ltr"
              style={{
                position: 'relative',
                flex: 1,
                minHeight: 340,
                borderRadius: 14,
                border: '1px solid rgba(16, 185, 129, 0.34)',
                backgroundColor: '#061217',
                backgroundImage: showGrid ? 'linear-gradient(to right, rgba(45,212,191,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.12) 1px, transparent 1px)' : 'none',
                backgroundSize: '24px 24px',
                overflow: 'hidden',
              }}
            >
              <canvas
                ref={canvasRef}
                width={420}
                height={520}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{ width: '100%', height: '100%', display: 'block', touchAction: 'none', cursor: isEraser ? 'cell' : 'crosshair' }}
              />
              {strokeCount === 0 && (
                <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(148,163,184,0.45)', fontSize: 13.5, direction: 'rtl', textAlign: 'center', padding: 20 }}>
                  لێرەدا هاوسەنگکردنی هاوکێشە، زنجیرەی ئەندامی، یان هەنگاوەکانی شیکاری بیرکاری بنووسە...
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'cheat' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '4px 14px 16px', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.8 }}>
            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 800, color: 'var(--accent)', marginBottom: 6 }}>٧ ترشە بەهێزەکە و تفتە بەهێزەکان</div>
              <MathText text="ترشە بەهێزەکان: $\ce{HCl, HBr, HI, HNO3, H2SO4, HClO4, HClO3}$ (بەڵام $\ce{HF}$ لاوازە!)." />
              <div style={{ marginTop: 4 }}>
                <MathText text="تفتە بەهێزەکان: $\ce{LiOH, NaOH, KOH, RbOH, CsOH, Ca(OH)2, Sr(OH)2, Ba(OH)2}$." />
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 800, color: 'var(--accent-gold)', marginBottom: 6 }}>خشتەی لۆگاریتمی خێرا بۆ pH</div>
              <MathText text="$\log 1 = 0$ • $\log 2 \approx 0.30$ • $\log 3 \approx 0.48$ • $\log 4 \approx 0.60$ • $\log 5 \approx 0.70$ • $\log 6 \approx 0.78$ • $\log 8 \approx 0.90$" />
              <div style={{ marginTop: 5, color: 'var(--text-secondary)' }}>
                <MathText text="فێڵ: ئەگەر $[\ce{H3O+}] = a \times 10^{-b} \implies \text{pH} = b - \log(a)$!" />
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 800, color: 'var(--accent-2)', marginBottom: 6 }}>پوختەی خێرای توانەوەیێتی (ڕێسا ١–٦)</div>
              <MathText text="• هەمیشە تواوەن: $\ce{Na+, K+, NH4+, NO3-, CH3COO-, ClO3-}$." />
              <div><MathText text="• کلۆریدە ناتواوەکان: $\ce{AgCl, Hg2Cl2, PbCl2}$ (لە ئاوی سارد)." /></div>
              <div><MathText text="• گۆگرداتە ناتواوەکان: $\ce{BaSO4, PbSO4, SrSO4, CaSO4}$." /></div>
              <div><MathText text="• گۆگردیدە تواوەکان: تەنها $\ce{Na, K, NH4, CaS, SrS}$." /></div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 800, color: '#ec4899', marginBottom: 6 }}>١٠ پێشگرەکەی کاربۆن (IUPAC)</div>
              <div>١ مێث • ٢ ئێث • ٣ پرۆپ • ٤ بیوت • ٥ پێنت • ٦ هێکس • ٧ هێپت • ٨ ئۆکت • ٩ نۆن • ١٠ دێک</div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
