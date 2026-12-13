import React from 'react';

export const DiagramArtCh4_10: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    // =========================================================================
    // DIAG 4-1: Exothermic vs Endothermic Enthalpy Profiles (Fig 4-3)
    // =========================================================================
    case 'diag-4-1':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="هێڵکاری کارلێکی گەرمیدەر و گەرمیمژ">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">بەراوردی هێڵکاری ئینساڵپی کارلێکی گەرمیدەر و گەرمیمژ</text>

          {/* Left: Exothermic */}
          <g transform="translate(42, 58)">
            <rect width="365" height="330" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.7" />
            <text x="182" y="28" textAnchor="middle" fill="#fbbf24" fontSize="15" fontWeight="700">کارلێکی گەرمیدەر (ΔH &lt; 0)</text>
            <line x1="48" y1="275" x2="335" y2="275" stroke="#94a3b8" strokeWidth="2" />
            <line x1="48" y1="54" x2="48" y2="275" stroke="#94a3b8" strokeWidth="2" />
            <text x="34" y="68" textAnchor="end" fill="#94a3b8" fontSize="11">وزە</text>
            {/* Reactants higher */}
            <line x1="72" y1="128" x2="152" y2="128" stroke="#38bdf8" strokeWidth="4" />
            <text x="112" y="116" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="700">کارلێککردووەکان</text>
            {/* Curve */}
            <path d="M 152 128 C 175 68, 205 68, 232 232" fill="none" stroke="#fbbf24" strokeWidth="3" />
            {/* Products lower */}
            <line x1="232" y1="232" x2="318" y2="232" stroke="#10b981" strokeWidth="4" />
            <text x="275" y="220" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">بەرهەمەکان</text>
            <text x="275" y="252" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700">(جێگیرترن!)</text>
            {/* Delta H arrow down */}
            <line x1="152" y1="128" x2="225" y2="128" stroke="#64748b" strokeDasharray="4 3" />
            <line x1="186" y1="130" x2="186" y2="224" stroke="#fb7185" strokeWidth="2.5" />
            <polygon points="180,220 186,232 192,220" fill="#fb7185" />
            <text x="128" y="184" textAnchor="middle" fill="#fda4af" fontSize="12.5" fontWeight="700">ΔH &lt; 0</text>
            <text x="128" y="200" textAnchor="middle" fill="#94a3b8" fontSize="10.5">دەرپەڕاندنی وزە</text>
            <text x="182" y="310" textAnchor="middle" fill="#fde68a" fontSize="12">نموونە: 2H₂ + O₂ → 2H₂O + 571.6 kJ</text>
          </g>

          {/* Right: Endothermic */}
          <g transform="translate(432, 58)">
            <rect width="365" height="330" rx="14" fill="#0b1f29" stroke="#38bdf8" strokeWidth="1.7" />
            <text x="182" y="28" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="700">کارلێکی گەرمیمژ (ΔH &gt; 0)</text>
            <line x1="48" y1="275" x2="335" y2="275" stroke="#94a3b8" strokeWidth="2" />
            <line x1="48" y1="54" x2="48" y2="275" stroke="#94a3b8" strokeWidth="2" />
            <text x="34" y="68" textAnchor="end" fill="#94a3b8" fontSize="11">وزە</text>
            {/* Reactants lower */}
            <line x1="72" y1="232" x2="152" y2="232" stroke="#10b981" strokeWidth="4" />
            <text x="112" y="220" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">کارلێککردووەکان</text>
            <text x="112" y="252" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700">(جێگیرترن!)</text>
            {/* Curve */}
            <path d="M 152 232 C 180 68, 212 68, 232 128" fill="none" stroke="#38bdf8" strokeWidth="3" />
            {/* Products higher */}
            <line x1="232" y1="128" x2="318" y2="128" stroke="#f43f5e" strokeWidth="4" />
            <text x="275" y="116" textAnchor="middle" fill="#fecdd3" fontSize="12" fontWeight="700">بەرهەمەکان</text>
            {/* Delta H arrow up */}
            <line x1="152" y1="232" x2="225" y2="232" stroke="#64748b" strokeDasharray="4 3" />
            <line x1="214" y1="228" x2="214" y2="136" stroke="#38bdf8" strokeWidth="2.5" />
            <polygon points="208,140 214,128 220,140" fill="#38bdf8" />
            <text x="275" y="182" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="700">ΔH &gt; 0</text>
            <text x="275" y="198" textAnchor="middle" fill="#94a3b8" fontSize="10.5">مژینی وزە</text>
            <text x="182" y="310" textAnchor="middle" fill="#bae6fd" fontSize="12">نموونە: CaCO₃ + 179.2 kJ → CaO + CO₂</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 4-2: Entropy Dissolution + 4-Quadrant Gibbs Spontaneity Matrix
    // =========================================================================
    case 'diag-4-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="ئینترۆپی و وزەی سەربەستی گیبس">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">گۆڕانی ئینترۆپی (ΔS) و چوار دۆخەکەی خۆییبوونی وزەی گیبس (ΔG° = ΔH° − TΔS°)</text>

          {/* Left: Ordered Solid -> Disordered Solution */}
          <g transform="translate(36, 60)">
            <rect width="310" height="328" rx="14" fill="#0b1f29" stroke="#10b981" strokeWidth="1.5" />
            <text x="155" y="26" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="700">شێوەی ٤-٥: زیادبوونی ئینترۆپی</text>
            {/* Box 1: Ordered */}
            <rect x="28" y="46" width="254" height="106" rx="10" fill="#0d2530" stroke="#38bdf8" strokeOpacity="0.5" />
            <text x="155" y="66" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="700">پێش توانەوە: ئینترۆپی کەم (ڕێک)</text>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <circle key={`${r}-${c}`} cx={100 + c * 28} cy={84 + r * 18} r="5.5" fill="#fbbf24" />
              ))
            )}
            <path d="M 155 156 L 155 186" stroke="#34d399" strokeWidth="3" />
            <polygon points="148,182 155,194 162,182" fill="#34d399" />
            <text x="218" y="178" fill="#34d399" fontSize="12" fontWeight="700">ΔS &gt; 0</text>
            {/* Box 2: Disordered */}
            <rect x="28" y="198" width="254" height="114" rx="10" fill="#0d2530" stroke="#34d399" strokeOpacity="0.6" />
            <text x="155" y="218" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">پاش توانەوە: ئینترۆپی زۆر (هەڕەمەکی)</text>
            {[
              [62, 240, '#fbbf24'], [102, 286, '#fbbf24'], [148, 250, '#38bdf8'], [195, 290, '#fbbf24'],
              [236, 244, '#fbbf24'], [82, 266, '#38bdf8'], [172, 268, '#38bdf8'], [248, 280, '#38bdf8'],
              [125, 238, '#fbbf24'], [210, 256, '#38bdf8'], [66, 294, '#38bdf8'], [142, 296, '#fbbf24'],
            ].map(([cx, cy, col], idx) => (
              <circle key={idx} cx={cx as number} cy={cy as number} r="5.5" fill={col as string} />
            ))}
          </g>

          {/* Right: 2x2 Gibbs Matrix */}
          <g transform="translate(366, 60)">
            <rect width="438" height="328" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="219" y="28" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="700">خشتەی ٤-٢: نەخشەی خێرای خۆییبوون</text>

            {/* Q1: dH < 0, dS > 0 */}
            <rect x="20" y="48" width="194" height="122" rx="12" fill="#10b981" fillOpacity="0.20" stroke="#34d399" strokeWidth="2" />
            <text x="117" y="74" textAnchor="middle" fill="#34d399" fontSize="13.5" fontWeight="800">ΔH &lt; 0  و  ΔS &gt; 0</text>
            <text x="117" y="102" textAnchor="middle" fill="#ecfdf5" fontSize="14" fontWeight="800">هەمیشە خۆییە ✓</text>
            <text x="117" y="126" textAnchor="middle" fill="#a7f3d0" fontSize="11.5">ΔG هەمیشە سالبە</text>
            <text x="117" y="148" textAnchor="middle" fill="#94a3b8" fontSize="10.5">لە هەموو پلەیەکی گەرمیدا</text>

            {/* Q2: dH < 0, dS < 0 */}
            <rect x="226" y="48" width="194" height="122" rx="12" fill="#0ea5e9" fillOpacity="0.18" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="323" y="74" textAnchor="middle" fill="#38bdf8" fontSize="13.5" fontWeight="800">ΔH &lt; 0  و  ΔS &lt; 0</text>
            <text x="323" y="102" textAnchor="middle" fill="#e0f2fe" fontSize="13.5" fontWeight="800">خۆیی لە Tی نزمدا</text>
            <text x="323" y="126" textAnchor="middle" fill="#7dd3fc" fontSize="11.5">T &lt; ΔH / ΔS</text>
            <text x="323" y="148" textAnchor="middle" fill="#94a3b8" fontSize="10.5">وەک: 2NO₂ → N₂O₄ + وزە</text>

            {/* Q3: dH > 0, dS > 0 */}
            <rect x="20" y="184" width="194" height="122" rx="12" fill="#f59e0b" fillOpacity="0.18" stroke="#fbbf24" strokeWidth="1.8" />
            <text x="117" y="210" textAnchor="middle" fill="#fbbf24" fontSize="13.5" fontWeight="800">ΔH &gt; 0  و  ΔS &gt; 0</text>
            <text x="117" y="238" textAnchor="middle" fill="#fef3c7" fontSize="13.5" fontWeight="800">خۆیی لە Tی بەرزدا</text>
            <text x="117" y="262" textAnchor="middle" fill="#fde68a" fontSize="11.5">T &gt; ΔH / ΔS (TΔS &gt; ΔH)</text>
            <text x="117" y="284" textAnchor="middle" fill="#94a3b8" fontSize="10.5">وەک: NH₄Cl(s) → NH₃ + HCl</text>

            {/* Q4: dH > 0, dS < 0 */}
            <rect x="226" y="184" width="194" height="122" rx="12" fill="#f43f5e" fillOpacity="0.20" stroke="#fb7185" strokeWidth="2" />
            <text x="323" y="210" textAnchor="middle" fill="#fb7185" fontSize="13.5" fontWeight="800">ΔH &gt; 0  و  ΔS &lt; 0</text>
            <text x="323" y="238" textAnchor="middle" fill="#ffe4e6" fontSize="14" fontWeight="800">هەرگیز خۆیی نییە ✕</text>
            <text x="323" y="262" textAnchor="middle" fill="#fda4af" fontSize="11.5">ΔG هەمیشە موجەبە</text>
            <text x="323" y="284" textAnchor="middle" fill="#94a3b8" fontSize="10.5">پێچەوانەکەی هەمیشە خۆییە!</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 5-1: Collision Theory 3 Cases (Fig 5-3)
    // =========================================================================
    case 'diag-5-1':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="بیردۆزی پێکداکەوتن">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">بیردۆزی پێکداکەوتن: کارلێکی گریمانەیی AB + AB → A₂ + 2B (شێوەی ٥-٣)</text>

          {/* Case A: Effective */}
          <g transform="translate(32, 60)">
            <rect width="242" height="330" rx="14" fill="#0b1f29" stroke="#10b981" strokeWidth="2" />
            <text x="121" y="28" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="800">(أ) پێکداکەوتنی کارا ✓</text>
            <text x="121" y="48" textAnchor="middle" fill="#a7f3d0" fontSize="11.5">وزەی گونجاو + ئاراستەی گونجاو</text>
            {/* Incoming AB + AB head-to-head A-A */}
            <circle cx="52" cy="110" r="14" fill="#38bdf8" /><text x="52" y="114" textAnchor="middle" fill="#04131c" fontSize="10" fontWeight="800">B</text>
            <circle cx="76" cy="110" r="16" fill="#f43f5e" /><text x="76" y="115" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">A</text>
            <circle cx="166" cy="110" r="16" fill="#f43f5e" /><text x="166" y="115" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">A</text>
            <circle cx="190" cy="110" r="14" fill="#38bdf8" /><text x="190" y="114" textAnchor="middle" fill="#04131c" fontSize="10" fontWeight="800">B</text>
            <path d="M 96 110 L 114 110 M 146 110 L 128 110" stroke="#facc15" strokeWidth="3" />
            {/* Collision burst */}
            <circle cx="121" cy="185" r="24" fill="#facc15" fillOpacity="0.22" stroke="#facc15" strokeDasharray="4 3" />
            <circle cx="110" cy="185" r="13" fill="#f43f5e" /><circle cx="132" cy="185" r="13" fill="#f43f5e" />
            <text x="121" y="226" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="700">ئاڵۆزی چالاککراو</text>
            {/* Products: A2 + 2B */}
            <circle cx="109" cy="272" r="15" fill="#f43f5e" /><circle cx="133" cy="272" r="15" fill="#f43f5e" />
            <text x="121" y="276" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">A₂</text>
            <circle cx="52" cy="285" r="13" fill="#38bdf8" /><text x="52" y="289" textAnchor="middle" fill="#04131c" fontSize="10" fontWeight="800">B</text>
            <circle cx="190" cy="285" r="13" fill="#38bdf8" /><text x="190" y="289" textAnchor="middle" fill="#04131c" fontSize="10" fontWeight="800">B</text>
            <text x="121" y="316" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="700">بەرهەمی نوێ پێکدێت!</text>
          </g>

          {/* Case B: Insufficient Energy */}
          <g transform="translate(299, 60)">
            <rect width="242" height="330" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="121" y="28" textAnchor="middle" fill="#fbbf24" fontSize="14" fontWeight="800">(ب) ناکارا — وزەی کەم ✕</text>
            <text x="121" y="48" textAnchor="middle" fill="#fde68a" fontSize="11.5">ئاراستە گونجاوە بەڵام E &lt; Ea</text>
            <circle cx="54" cy="115" r="14" fill="#38bdf8" /><circle cx="78" cy="115" r="16" fill="#f43f5e" />
            <circle cx="164" cy="115" r="16" fill="#f43f5e" /><circle cx="188" cy="115" r="14" fill="#38bdf8" />
            <text x="121" y="160" textAnchor="middle" fill="#94a3b8" fontSize="11">بەرکەوتنی لاواز (خاو)</text>
            <path d="M 105 190 L 65 235 M 137 190 L 177 235" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="4 3" />
            {/* Bounce back unchanged */}
            <circle cx="48" cy="272" r="14" fill="#38bdf8" /><circle cx="72" cy="272" r="16" fill="#f43f5e" />
            <circle cx="170" cy="272" r="16" fill="#f43f5e" /><circle cx="194" cy="272" r="14" fill="#38bdf8" />
            <text x="121" y="316" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">بەبێ گۆڕان دەگەڕێنەوە!</text>
          </g>

          {/* Case C: Wrong Orientation */}
          <g transform="translate(566, 60)">
            <rect width="242" height="330" rx="14" fill="#0b1f29" stroke="#fb7185" strokeWidth="1.6" />
            <text x="121" y="28" textAnchor="middle" fill="#fb7185" fontSize="14" fontWeight="800">(ج) ناکارا — ئاراستەی هەڵە ✕</text>
            <text x="121" y="48" textAnchor="middle" fill="#fecdd3" fontSize="11.5">وزە هەیە بەڵام A بەر B دەکەوێت</text>
            <circle cx="58" cy="115" r="16" fill="#f43f5e" /><circle cx="82" cy="115" r="14" fill="#38bdf8" />
            <circle cx="164" cy="115" r="16" fill="#f43f5e" /><circle cx="188" cy="115" r="14" fill="#38bdf8" />
            <text x="121" y="160" textAnchor="middle" fill="#fda4af" fontSize="11">B بەر A دەکەوێت (نەگونجاو!)</text>
            <path d="M 105 190 L 65 235 M 137 190 L 177 235" stroke="#fb7185" strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx="48" cy="272" r="16" fill="#f43f5e" /><circle cx="72" cy="272" r="14" fill="#38bdf8" />
            <circle cx="170" cy="272" r="16" fill="#f43f5e" /><circle cx="194" cy="272" r="14" fill="#38bdf8" />
            <text x="121" y="316" textAnchor="middle" fill="#fb7185" fontSize="12" fontWeight="700">کارلێک ڕوونادات!</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 5-2: Catalyzed Pathways of H2O2 (75 -> 58 -> 4 kJ/mol) (Fig 5-9)
    // =========================================================================
    case 'diag-5-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="کاریگەری هاندەر لەسەر وزەی چالاککردن">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">ڕەوەتەکانی هەڵوەشانی 2H₂O₂ → 2H₂O + O₂ بە هاندەری جیاواز (شێوەی ٥-٩)</text>

          {/* Axes */}
          <line x1="90" y1="350" x2="770" y2="350" stroke="#94a3b8" strokeWidth="2.2" />
          <line x1="90" y1="62" x2="90" y2="350" stroke="#94a3b8" strokeWidth="2.2" />
          <text x="54" y="210" textAnchor="middle" fill="#cbd5e1" fontSize="13" fontWeight="700" transform="rotate(-90 54 210)">وزە (kJ/mol)</text>
          <text x="430" y="384" textAnchor="middle" fill="#cbd5e1" fontSize="13" fontWeight="700">ڕەوتی کارلێک →</text>

          {/* Reactants & Products Levels */}
          <line x1="90" y1="225" x2="215" y2="225" stroke="#38bdf8" strokeWidth="4" />
          <text x="150" y="213" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700">2H₂O₂(aq)</text>
          <line x1="215" y1="225" x2="640" y2="225" stroke="#475569" strokeDasharray="5 4" />

          <line x1="590" y1="312" x2="755" y2="312" stroke="#10b981" strokeWidth="4" />
          <text x="675" y="298" textAnchor="middle" fill="#a7f3d0" fontSize="13" fontWeight="700">2H₂O(l) + O₂(g)</text>

          {/* Curve 1: Uncatalyzed (Ea = 75) */}
          <path d="M 215 225 C 300 45, 480 45, 590 312" fill="none" stroke="#fb7185" strokeWidth="3.5" />
          <rect x="330" y="66" width="195" height="28" rx="8" fill="#f43f5e" fillOpacity="0.22" stroke="#fb7185" />
          <text x="427" y="85" textAnchor="middle" fill="#ffe4e6" fontSize="12" fontWeight="700">بێ هاندەر: Ea = 75 kJ/mol</text>

          {/* Curve 2: Chemical Catalyst I- (Ea = 58) */}
          <path d="M 215 225 C 310 112, 475 112, 590 312" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
          <rect x="328" y="132" width="218" height="28" rx="8" fill="#f59e0b" fillOpacity="0.22" stroke="#fbbf24" />
          <text x="437" y="151" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="700">بە هاندەری چوونیەک (I⁻): Ea = 58</text>

          {/* Curve 3: Enzyme Catalyst (Ea = 4) */}
          <path d="M 215 225 C 320 202, 465 202, 590 312" fill="none" stroke="#10b981" strokeWidth="3.5" />
          <rect x="318" y="192" width="234" height="28" rx="8" fill="#10b981" fillOpacity="0.24" stroke="#34d399" />
          <text x="435" y="211" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="700">بە هاندەری ئەندامی (ئەنزایم): Ea = 4</text>

          {/* Delta H constant indicator */}
          <line x1="650" y1="227" x2="650" y2="306" stroke="#38bdf8" strokeWidth="2.5" />
          <polygon points="644,300 650,312 656,300" fill="#38bdf8" />
          <text x="712" y="268" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="700">ΔH نەگۆڕە!</text>
          <text x="712" y="285" textAnchor="middle" fill="#94a3b8" fontSize="10.5">هاندەر نایگۆڕێت</text>
        </svg>
      );

    // =========================================================================
    // DIAG 6-1: Dynamic Equilibrium (Rate vs Time & Conc vs Time)
    // =========================================================================
    case 'diag-6-1':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="هاوسەنگی کیمیایی جووڵاو">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">گەیشتن بە هاوسەنگی جووڵاو لە سیستەمی H₂(g) + I₂(g) ⇌ 2HI(g)</text>

          {/* Left: Rate vs Time */}
          <g transform="translate(42, 58)">
            <rect width="365" height="328" rx="14" fill="#0b1f29" stroke="#14b8a6" strokeWidth="1.6" />
            <text x="182" y="28" textAnchor="middle" fill="#2dd4bf" fontSize="14" fontWeight="700">١) خێرایی بە گوێرەی کات (Rf = Rr)</text>
            <line x1="50" y1="270" x2="338" y2="270" stroke="#94a3b8" strokeWidth="2" />
            <line x1="50" y1="58" x2="50" y2="270" stroke="#94a3b8" strokeWidth="2" />
            <line x1="205" y1="58" x2="205" y2="270" stroke="#f59e0b" strokeDasharray="5 4" strokeWidth="2" />
            {/* Rf decreasing */}
            <path d="M 50 86 Q 115 155, 205 166 L 334 166" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
            {/* Rr increasing */}
            <path d="M 50 270 Q 115 182, 205 166 L 334 166" fill="none" stroke="#f43f5e" strokeWidth="3.5" />
            <circle cx="205" cy="166" r="6" fill="#facc15" stroke="#fff" strokeWidth="2" />
            <text x="115" y="100" fill="#7dd3fc" fontSize="12" fontWeight="700">Rf کەم دەکات</text>
            <text x="115" y="250" fill="#fda4af" fontSize="12" fontWeight="700">Rr زیاد دەکات</text>
            <text x="274" y="154" textAnchor="middle" fill="#fde047" fontSize="12.5" fontWeight="800">Rf = Rr</text>
            <text x="274" y="186" textAnchor="middle" fill="#34d399" fontSize="11.5">هاوسەنگی جووڵاو</text>
            <text x="205" y="292" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">کاتی هاوسەنگی</text>
            <text x="182" y="314" textAnchor="middle" fill="#94a3b8" fontSize="11">هەردوو کارلێک بە هەمان خێرایی بەردەوامن</text>
          </g>

          {/* Right: Concentration vs Time */}
          <g transform="translate(432, 58)">
            <rect width="365" height="328" rx="14" fill="#0b1f29" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="182" y="28" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="700">٢) خەستی بە گوێرەی کات (نەگۆڕن!)</text>
            <line x1="50" y1="270" x2="338" y2="270" stroke="#94a3b8" strokeWidth="2" />
            <line x1="50" y1="58" x2="50" y2="270" stroke="#94a3b8" strokeWidth="2" />
            <line x1="205" y1="58" x2="205" y2="270" stroke="#f59e0b" strokeDasharray="5 4" strokeWidth="2" />
            {/* [HI] rising high because K=54.6 */}
            <path d="M 50 270 Q 115 110, 205 96 L 334 96" fill="none" stroke="#10b981" strokeWidth="3.5" />
            {/* [H2], [I2] falling */}
            <path d="M 50 118 Q 115 210, 205 224 L 334 224" fill="none" stroke="#a855f7" strokeWidth="3.5" />
            <text x="275" y="86" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="700">[HI] (جێگیر و بەرز)</text>
            <text x="275" y="214" textAnchor="middle" fill="#d8b4fe" fontSize="12" fontWeight="700">[H₂] و [I₂] (جێگیر)</text>
            <text x="205" y="292" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">کاتی هاوسەنگی</text>
            <text x="182" y="314" textAnchor="middle" fill="#fde68a" fontSize="11">خەستییەکان نەگۆڕن (مەرج نییە یەکسان بن!)</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 6-2: Buffer Region on Weak Acid Titration Curve + Ksp vs Q Balance
    // =========================================================================
    case 'diag-6-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="گیراوەی ڕێکخەر و Ksp">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">چوار خاڵەکەی ناوچەی ڕێکخەر (شێوەی ٦-١١) و تەرازووی نیشتنی Ksp</text>

          {/* Left: Buffer Titration 4 numbered points */}
          <g transform="translate(36, 58)">
            <rect width="420" height="330" rx="14" fill="#0b1f29" stroke="#14b8a6" strokeWidth="1.6" />
            <text x="210" y="26" textAnchor="middle" fill="#2dd4bf" fontSize="14" fontWeight="700">شێوەی ٦-١١: CH₃COOH + NaOH</text>
            <line x1="48" y1="275" x2="390" y2="275" stroke="#94a3b8" strokeWidth="2" />
            <line x1="48" y1="54" x2="48" y2="275" stroke="#94a3b8" strokeWidth="2" />
            <rect x="76" y="176" width="136" height="54" rx="10" fill="#f59e0b" fillOpacity="0.18" stroke="#f59e0b" strokeDasharray="4 3" />
            <text x="144" y="220" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">ناوچەی کاری گیراوەی ڕێکخەر</text>
            <path d="M 48 232 C 95 204, 185 194, 232 172 C 242 150, 245 104, 255 88 C 280 72, 330 68, 382 64" fill="none" stroke="#2dd4bf" strokeWidth="3.5" />
            {[
              { x: 52, y: 230, n: '١', t: 'تەنها ترش' },
              { x: 144, y: 196, n: '٢', t: 'ڕێکخەر' },
              { x: 244, y: 132, n: '٣', t: 'هاوهێزی (تفت)' },
              { x: 334, y: 70, n: '٤', t: 'زیادەی OH⁻' },
            ].map((pt, i) => (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="11" fill="#0f766e" stroke="#fff" strokeWidth="2" />
                <text x={pt.x} y={pt.y + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">{pt.n}</text>
                <text x={pt.x + (i === 2 ? 54 : 0)} y={pt.y + (i === 2 ? 4 : -16)} textAnchor="middle" fill="#e2f8f5" fontSize="10.5" fontWeight="700">{pt.t}</text>
              </g>
            ))}
            <text x="210" y="308" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">خوێنی مرۆڤ گیراوەی ڕێکخەرە: pH = 7.3 – 7.5</text>
          </g>

          {/* Right: Q vs Ksp Precipitation Decision Box */}
          <g transform="translate(476, 58)">
            <rect width="330" height="330" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="165" y="28" textAnchor="middle" fill="#fbbf24" fontSize="14.5" fontWeight="700">پێشبینی نیشتن بە Q و Ksp</text>

            <rect x="20" y="48" width="290" height="74" rx="10" fill="#f43f5e" fillOpacity="0.2" stroke="#fb7185" strokeWidth="1.8" />
            <text x="165" y="74" textAnchor="middle" fill="#fda4af" fontSize="15" fontWeight="800">Q &gt; Ksp</text>
            <text x="165" y="96" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">نیشتوو دروست دەبێت! (زۆر تێر)</text>
            <text x="165" y="114" textAnchor="middle" fill="#fecdd3" fontSize="10.5">کارلێک بەرەو چەپ (بەرەو ڕەق) دەڕوات</text>

            <rect x="20" y="134" width="290" height="74" rx="10" fill="#f59e0b" fillOpacity="0.18" stroke="#fbbf24" strokeWidth="1.8" />
            <text x="165" y="160" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800">Q = Ksp</text>
            <text x="165" y="182" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">گیراوەی تێر (باری هاوسەنگی)</text>
            <text x="165" y="200" textAnchor="middle" fill="#fef3c7" fontSize="10.5">نیشتووی نوێ دروست نابێت</text>

            <rect x="20" y="220" width="290" height="74" rx="10" fill="#10b981" fillOpacity="0.2" stroke="#34d399" strokeWidth="1.8" />
            <text x="165" y="246" textAnchor="middle" fill="#34d399" fontSize="15" fontWeight="800">Q &lt; Ksp</text>
            <text x="165" y="268" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">نیشتوو دروست نابێت (ناتێر)</text>
            <text x="165" y="286" textAnchor="middle" fill="#a7f3d0" fontSize="10.5">ئایۆنەکان بە تواوەیی دەمێننەوە</text>

            <text x="165" y="316" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700">AB: Ksp = s²   |   AB₂: Ksp = 4s³</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 9-1: Carbon Hybridization (sp3, sp2, sp) & Allotropes
    // =========================================================================
    case 'diag-9-1':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="دووڕەگبوون و هاوتاکانی کاربۆن">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">دووڕەگبوونی کاربۆن (sp³, sp², sp) و شێوە هاوتاکانی کاربۆن (شێوەی ٩-٢ و ٩-٣)</text>

          {/* Top Row: 3 Hybridizations */}
          {[
            { x: 35, title: 'sp³ (بەندی تاک)', angle: '109.5° — چوارڕوو', ex: 'CH₄ ، C₂H₆ ، ئەڵماس', c: '#22c55e' },
            { x: 300, title: 'sp² (بەندی دووانی)', angle: '120° — سێگۆشەی تەخت', ex: 'C₂H₄ ، بەنزین ، گرافیت', c: '#0ea5e9' },
            { x: 565, title: 'sp (بەندی سیانی)', angle: '180° — هێڵی ڕاست', ex: 'C₂H₂ (ئێثاین) ، HCN', c: '#f59e0b' },
          ].map((h, i) => (
            <g key={i} transform={`translate(${h.x}, 54)`}>
              <rect width="240" height="145" rx="12" fill="#0b1f29" stroke={h.c} strokeWidth="1.8" />
              <text x="120" y="26" textAnchor="middle" fill={h.c} fontSize="15" fontWeight="800">{h.title}</text>
              {/* Mini molecular visual */}
              {i === 0 && (
                <g transform="translate(120, 74)">
                  <line x1="0" y1="0" x2="0" y2="-28" stroke="#94a3b8" strokeWidth="2.5" />
                  <line x1="0" y1="0" x2="-26" y2="18" stroke="#94a3b8" strokeWidth="2.5" />
                  <line x1="0" y1="0" x2="26" y2="18" stroke="#94a3b8" strokeWidth="2.5" />
                  <line x1="0" y1="0" x2="18" y2="26" stroke="#64748b" strokeWidth="2" strokeDasharray="3 2" />
                  <circle cx="0" cy="0" r="11" fill="#22c55e" /><text x="0" y="4" textAnchor="middle" fill="#04120c" fontSize="10" fontWeight="800">C</text>
                </g>
              )}
              {i === 1 && (
                <g transform="translate(120, 74)">
                  <line x1="-22" y1="-3" x2="22" y2="-3" stroke="#38bdf8" strokeWidth="3" />
                  <line x1="-22" y1="3" x2="22" y2="3" stroke="#38bdf8" strokeWidth="3" />
                  <line x1="-22" y1="0" x2="-40" y2="-18" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="-22" y1="0" x2="-40" y2="18" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="22" y1="0" x2="40" y2="-18" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="22" y1="0" x2="40" y2="18" stroke="#94a3b8" strokeWidth="2" />
                  <circle cx="-22" cy="0" r="10" fill="#0ea5e9" /><circle cx="22" cy="0" r="10" fill="#0ea5e9" />
                  <text x="-22" y="4" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">C</text>
                  <text x="22" y="4" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">C</text>
                </g>
              )}
              {i === 2 && (
                <g transform="translate(120, 74)">
                  <line x1="-24" y1="-5" x2="24" y2="-5" stroke="#fbbf24" strokeWidth="2.4" />
                  <line x1="-24" y1="0" x2="24" y2="0" stroke="#fbbf24" strokeWidth="2.4" />
                  <line x1="-24" y1="5" x2="24" y2="5" stroke="#fbbf24" strokeWidth="2.4" />
                  <line x1="-54" y1="0" x2="-24" y2="0" stroke="#94a3b8" strokeWidth="2.2" />
                  <line x1="24" y1="0" x2="54" y2="0" stroke="#94a3b8" strokeWidth="2.2" />
                  <circle cx="-24" cy="0" r="10" fill="#f59e0b" /><circle cx="24" cy="0" r="10" fill="#f59e0b" />
                  <text x="-24" y="4" textAnchor="middle" fill="#1e1304" fontSize="9.5" fontWeight="800">C</text>
                  <text x="24" y="4" textAnchor="middle" fill="#1e1304" fontSize="9.5" fontWeight="800">C</text>
                </g>
              )}
              <text x="120" y="116" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">{h.angle}</text>
              <text x="120" y="134" textAnchor="middle" fill="#94a3b8" fontSize="11">{h.ex}</text>
            </g>
          ))}

          {/* Bottom Row: Diamond, Graphite, Fullerene */}
          <g transform="translate(35, 218)">
            <rect width="240" height="175" rx="12" fill="#0b1f29" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="120" y="24" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">ئەڵماس (Diamond)</text>
            {/* Diamond tetrahedral crystal */}
            <g transform="translate(120, 74)">
              <polygon points="0,-32 34,0 0,32 -34,0" fill="#38bdf8" fillOpacity="0.18" stroke="#7dd3fc" strokeWidth="2" />
              <line x1="0" y1="-32" x2="0" y2="32" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="-34" y1="0" x2="34" y2="0" stroke="#38bdf8" strokeWidth="1.5" />
              {[
                [0, 0], [0, -32], [34, 0], [0, 32], [-34, 0],
              ].map(([x, y], idx) => <circle key={idx} cx={x} cy={y} r="5.5" fill="#bae6fd" />)}
            </g>
            <text x="120" y="128" textAnchor="middle" fill="#34d399" fontSize="11.5" fontWeight="700">✓ گەیەنەری باشی گەرمی (٥× مس)</text>
            <text x="120" y="146" textAnchor="middle" fill="#fb7185" fontSize="11.5" fontWeight="700">✕ گەیەنەری کارەبا نییە</text>
            <text x="120" y="164" textAnchor="middle" fill="#94a3b8" fontSize="10.5">ڕەقترین • چڕترین • &gt;3500°C</text>
          </g>

          <g transform="translate(300, 218)">
            <rect width="240" height="175" rx="12" fill="#0b1f29" stroke="#a855f7" strokeWidth="1.6" />
            <text x="120" y="24" textAnchor="middle" fill="#d8b4fe" fontSize="14" fontWeight="800">گرافیت (Graphite)</text>
            {/* Two hexagonal layers */}
            <g transform="translate(120, 66)">
              <polygon points="-45,-12 -22,-22 0,-12 22,-22 45,-12 22,-2 0,-12 -22,-2" fill="none" stroke="#c084fc" strokeWidth="2" />
              <line x1="-22" y1="-2" x2="-22" y2="20" stroke="#64748b" strokeDasharray="3 3" />
              <line x1="22" y1="-2" x2="22" y2="20" stroke="#64748b" strokeDasharray="3 3" />
              <polygon points="-45,20 -22,10 0,20 22,10 45,20 22,30 0,20 -22,30" fill="none" stroke="#a855f7" strokeWidth="2" />
            </g>
            <text x="120" y="128" textAnchor="middle" fill="#34d399" fontSize="11.5" fontWeight="700">✓ گەیەنەری باشی کارەبا</text>
            <text x="120" y="146" textAnchor="middle" fill="#fb7185" fontSize="11.5" fontWeight="700">✕ گەیەنەری باشی گەرمی نییە</text>
            <text x="120" y="164" textAnchor="middle" fill="#94a3b8" fontSize="10.5">چینەکان دەخلیسکێن • ئەلیکترۆنی ناجێگیر</text>
          </g>

          <g transform="translate(565, 218)">
            <rect width="240" height="175" rx="12" fill="#0b1f29" stroke="#10b981" strokeWidth="1.6" />
            <text x="120" y="24" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="800">فولیرین (Fullerene C₆₀)</text>
            <g transform="translate(120, 74)">
              <circle cx="0" cy="0" r="32" fill="#10b981" fillOpacity="0.16" stroke="#34d399" strokeWidth="2" />
              <polygon points="0,-16 15,-5 9,13 -9,13 -15,-5" fill="#10b981" fillOpacity="0.35" stroke="#a7f3d0" strokeWidth="1.6" />
              <line x1="0" y1="-16" x2="0" y2="-32" stroke="#34d399" strokeWidth="1.5" />
              <line x1="15" y1="-5" x2="30" y2="-10" stroke="#34d399" strokeWidth="1.5" />
              <line x1="-15" y1="-5" x2="-30" y2="-10" stroke="#34d399" strokeWidth="1.5" />
              <line x1="9" y1="13" x2="18" y2="26" stroke="#34d399" strokeWidth="1.5" />
              <line x1="-9" y1="13" x2="-18" y2="26" stroke="#34d399" strokeWidth="1.5" />
            </g>
            <text x="120" y="130" textAnchor="middle" fill="#e2f8f5" fontSize="11.5" fontWeight="700">شێوەی تۆپی قەفەزی خڕ</text>
            <text x="120" y="149" textAnchor="middle" fill="#94a3b8" fontSize="10.5">ماددەیەکی ڕەقی تێرە لە کاربۆن</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 9-2: Structural Isomers, Cis/Trans Geometric Isomers & Benzene
    // =========================================================================
    case 'diag-9-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="ئایزۆمەرەکان و ئەڵقەی بەنزین">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">ئایزۆمەری پێکهاتنی، ئایزۆمەری ئەندازەیی (ل / د) و ئەڵقەی بەنزین</text>

          {/* Panel 1: Structural Isomers C4H10 */}
          <g transform="translate(32, 58)">
            <rect width="246" height="330" rx="14" fill="#0b1f29" stroke="#22c55e" strokeWidth="1.6" />
            <text x="123" y="28" textAnchor="middle" fill="#4ade80" fontSize="14" fontWeight="700">ئایزۆمەری پێکهاتنی (C₄H₁₀)</text>
            {/* Butane */}
            <rect x="16" y="48" width="214" height="98" rx="10" fill="#0f2934" stroke="#22c55e" strokeOpacity="0.4" />
            <text x="123" y="72" textAnchor="middle" fill="#e2f8f5" fontSize="13" fontWeight="700">CH₃—CH₂—CH₂—CH₃</text>
            <text x="123" y="100" textAnchor="middle" fill="#4ade80" fontSize="12.5" fontWeight="700">بیوتان (زنجیرە ڕاست)</text>
            <text x="123" y="122" textAnchor="middle" fill="#94a3b8" fontSize="11">پلەی کوڵان بەرزتر (−0.5°C)</text>

            {/* 2-methylpropane */}
            <rect x="16" y="164" width="214" height="114" rx="10" fill="#0f2934" stroke="#38bdf8" strokeOpacity="0.4" />
            <text x="123" y="190" textAnchor="middle" fill="#e2f8f5" fontSize="13" fontWeight="700">CH₃—CH—CH₃</text>
            <line x1="123" y1="196" x2="123" y2="210" stroke="#38bdf8" strokeWidth="2" />
            <text x="123" y="226" textAnchor="middle" fill="#38bdf8" fontSize="12.5" fontWeight="700">CH₃</text>
            <text x="123" y="248" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">٢-مەثیل پرۆپان (لقدار)</text>
            <text x="123" y="266" textAnchor="middle" fill="#94a3b8" fontSize="11">پلەی کوڵان نزمتر (−11.7°C)</text>
            <text x="123" y="310" textAnchor="middle" fill="#fde68a" fontSize="11">هەمان بارستە و شێوگی گەردی!</text>
          </g>

          {/* Panel 2: Geometric Isomers (cis / trans) */}
          <g transform="translate(296, 58)">
            <rect width="268" height="330" rx="14" fill="#0b1f29" stroke="#06b6d4" strokeWidth="1.6" />
            <text x="134" y="28" textAnchor="middle" fill="#22d3ee" fontSize="14" fontWeight="700">ئایزۆمەری ئەندازەیی (ل و د)</text>
            {/* Cis */}
            <rect x="16" y="48" width="236" height="114" rx="10" fill="#0f2934" stroke="#22d3ee" strokeOpacity="0.45" />
            <line x1="104" y1="98" x2="164" y2="98" stroke="#22d3ee" strokeWidth="3" />
            <line x1="104" y1="105" x2="164" y2="105" stroke="#22d3ee" strokeWidth="3" />
            <text x="92" y="106" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
            <text x="176" y="106" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
            <line x1="88" y1="92" x2="66" y2="74" stroke="#fbbf24" strokeWidth="2.5" />
            <line x1="180" y1="92" x2="202" y2="74" stroke="#fbbf24" strokeWidth="2.5" />
            <text x="54" y="72" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">Cl</text>
            <text x="214" y="72" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">Cl</text>
            <text x="58" y="132" textAnchor="middle" fill="#94a3b8" fontSize="11">H</text>
            <text x="210" y="132" textAnchor="middle" fill="#94a3b8" fontSize="11">H</text>
            <text x="134" y="152" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700">(ل) سێس — هەمان لا</text>

            {/* Trans */}
            <rect x="16" y="174" width="236" height="114" rx="10" fill="#0f2934" stroke="#f472b6" strokeOpacity="0.45" />
            <line x1="104" y1="224" x2="164" y2="224" stroke="#f472b6" strokeWidth="3" />
            <line x1="104" y1="231" x2="164" y2="231" stroke="#f472b6" strokeWidth="3" />
            <text x="92" y="232" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
            <text x="176" y="232" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
            <line x1="88" y1="218" x2="66" y2="200" stroke="#fbbf24" strokeWidth="2.5" />
            <line x1="180" y1="238" x2="202" y2="256" stroke="#fbbf24" strokeWidth="2.5" />
            <text x="54" y="198" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">Cl</text>
            <text x="214" y="264" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">Cl</text>
            <text x="58" y="260" textAnchor="middle" fill="#94a3b8" fontSize="11">H</text>
            <text x="210" y="200" textAnchor="middle" fill="#94a3b8" fontSize="11">H</text>
            <text x="134" y="278" textAnchor="middle" fill="#f472b6" fontSize="12" fontWeight="700">(د) ترانس — دژبەری یەک</text>
            <text x="134" y="312" textAnchor="middle" fill="#94a3b8" fontSize="10.5">نموونە: C₂H₂Cl₂ (لە ئەلکان و ئەلکایندا نییە!)</text>
          </g>

          {/* Panel 3: Benzene Ring */}
          <g transform="translate(582, 58)">
            <rect width="226" height="330" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="113" y="28" textAnchor="middle" fill="#fbbf24" fontSize="14" fontWeight="700">بەنزین (C₆H₆)</text>
            <g transform="translate(113, 148)">
              <polygon points="0,-64 55,-32 55,32 0,64 -55,32 -55,-32" fill="#f59e0b" fillOpacity="0.14" stroke="#fbbf24" strokeWidth="3.2" />
              <circle cx="0" cy="0" r="38" fill="none" stroke="#34d399" strokeWidth="3" strokeDasharray="7 5" />
              <text x="0" y="5" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="800">٦ e⁻ ناجێگیر</text>
            </g>
            <text x="113" y="252" textAnchor="middle" fill="#fef3c7" fontSize="12.5" fontWeight="700">هایدرۆکاربۆنی ئارۆماتی</text>
            <text x="113" y="276" textAnchor="middle" fill="#a7f3d0" fontSize="11.5">کەمترین چالاکی لە ناتێرەکان</text>
            <text x="113" y="298" textAnchor="middle" fill="#94a3b8" fontSize="11">تۆڵوین (مەثیل بەنزین): C₇H₈</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 10-1: 8 Functional Groups Wheel + 4 Organic Reaction Types
    // =========================================================================
    case 'diag-10-1': {
      const fgs = [
        { name: 'کحول', form: 'R—OH', ex: 'ئیتانۆڵ', c: '#10b981' },
        { name: 'ئیتەر', form: 'R—O—R′', ex: 'MTBE', c: '#0ea5e9' },
        { name: 'هالیدی ئەلکیل', form: 'R—X', ex: 'فریۆن-١١', c: '#6366f1' },
        { name: 'ئەماین', form: 'R—NH₂', ex: 'مەثیل ئەماین', c: '#8b5cf6' },
        { name: 'ئەلدیهاید', form: 'R—CHO', ex: 'میثاناڵ', c: '#f59e0b' },
        { name: 'کیتۆن', form: 'R—CO—R′', ex: 'ئەسیتۆن', c: '#f97316' },
        { name: 'ترشی کاربۆکسیلی', form: 'R—COOH', ex: 'ترشی سرکە', c: '#ef4444' },
        { name: 'ئێستەر', form: 'R—COO—R′', ex: 'HCOOCH₃', c: '#ec4899' },
      ];
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="کۆمەڵە فەرمانییەکان و کارلێکە ئەندامییەکان">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="32" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">نەخشەی گشتگیری ٨ کۆمەڵە فەرمانییەکە و ٤ کارلێکە ئەندامییەکە (بەندی ١٠)</text>

          {/* 8 Functional Group Cards (2 rows of 4) */}
          {fgs.map((fg, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const x = 32 + col * 198;
            const y = 52 + row * 94;
            return (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <rect width="184" height="80" rx="11" fill="#0b1f29" stroke={fg.c} strokeWidth="1.8" />
                <text x="92" y="24" textAnchor="middle" fill={fg.c} fontSize="13.5" fontWeight="800">{fg.name}</text>
                <text x="92" y="48" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">{fg.form}</text>
                <text x="92" y="68" textAnchor="middle" fill="#94a3b8" fontSize="11">{fg.ex}</text>
              </g>
            );
          })}

          {/* Bottom Section: 4 Organic Reactions */}
          <text x="420" y="264" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800">چوار جۆرە سەرەکییەکەی کارلێکی ئەندامی (کەرتی ١٠-٣)</text>
          {[
            { name: '١) جێگۆڕینەوە', eq: 'CH₄ + Cl₂ → CH₃Cl + HCl', tip: 'ئەلکان + هالۆجین', c: '#38bdf8' },
            { name: '٢) زیادکردن', eq: 'C=C + HCl → C—C(Cl)', tip: 'تەنها یەک بەرهەم!', c: '#10b981' },
            { name: '٣) چڕبوونەوە', eq: 'ترش + کحول → ئێستەر + H₂O', tip: 'ئاو لادەچێت (٢ ← ٢)', c: '#f472b6' },
            { name: '٤) لێکردنەوە', eq: 'کحول → ئەلکین + H₂O', tip: 'بەندی دووانی دروست دەبێت', c: '#f59e0b' },
          ].map((r, idx) => {
            const x = 32 + idx * 198;
            return (
              <g key={idx} transform={`translate(${x}, 278)`}>
                <rect width="184" height="114" rx="11" fill="#0d2530" stroke={r.c} strokeWidth="1.8" />
                <text x="92" y="26" textAnchor="middle" fill={r.c} fontSize="13.5" fontWeight="800">{r.name}</text>
                <text x="92" y="58" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">{r.eq}</text>
                <rect x="16" y="76" width="152" height="24" rx="6" fill={r.c} fillOpacity="0.18" />
                <text x="92" y="92" textAnchor="middle" fill="#e2f8f5" fontSize="10.5" fontWeight="700">{r.tip}</text>
              </g>
            );
          })}
        </svg>
      );
    }

    // =========================================================================
    // DIAG 10-2: HDPE, LDPE, cPE Polymers & Rubber Vulcanization
    // =========================================================================
    case 'diag-10-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="پۆلیمەرەکان و ڤەڵکەنایزکردن">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">شێوەکانی پۆلی‌ئێثیلین (شێوەی ١٠-١١) و ڤەڵکەنایزکردنی لاستیک بە گۆگرد</text>

          {/* Top Row: HDPE, LDPE, cPE */}
          <g transform="translate(32, 54)">
            <rect width="242" height="156" rx="12" fill="#0b1f29" stroke="#10b981" strokeWidth="1.6" />
            <text x="121" y="24" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="800">HDPE (چڕی بەرز)</text>
            {[54, 72, 90, 108].map((y, idx) => (
              <line key={idx} x1="32" y1={y} x2="210" y2={y} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
            ))}
            <text x="121" y="138" textAnchor="middle" fill="#cbd5e1" fontSize="11">زنجیرە ڕاست و نزیک ← ڕەق (بتڵی شیر)</text>
          </g>

          <g transform="translate(299, 54)">
            <rect width="242" height="156" rx="12" fill="#0b1f29" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="121" y="24" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="800">LDPE (چڕی کەم)</text>
            <path d="M 32 62 L 210 62 M 85 62 L 105 44 M 155 62 L 175 82" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 32 104 L 210 104 M 70 104 L 54 84 M 138 104 L 154 120" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <text x="121" y="142" textAnchor="middle" fill="#cbd5e1" fontSize="11">زنجیرە لقدار ← نەرم (کیسی نایلۆن)</text>
          </g>

          <g transform="translate(566, 54)">
            <rect width="242" height="156" rx="12" fill="#0b1f29" stroke="#a855f7" strokeWidth="1.6" />
            <text x="121" y="24" textAnchor="middle" fill="#c084fc" fontSize="14" fontWeight="800">cPE (پێکداچوو)</text>
            {[56, 86, 114].map((y, idx) => (
              <line key={idx} x1="32" y1={y} x2="210" y2={y} stroke="#c084fc" strokeWidth="4.5" strokeLinecap="round" />
            ))}
            <line x1="76" y1="56" x2="76" y2="86" stroke="#f59e0b" strokeWidth="4" />
            <line x1="158" y1="56" x2="158" y2="86" stroke="#f59e0b" strokeWidth="4" />
            <line x1="118" y1="86" x2="118" y2="114" stroke="#f59e0b" strokeWidth="4" />
            <text x="121" y="142" textAnchor="middle" fill="#cbd5e1" fontSize="11">زنجیرەکان بەیەکەوە بەستراون ← زۆر بەهێز</text>
          </g>

          {/* Bottom Panel: Rubber Vulcanization */}
          <g transform="translate(32, 230)">
            <rect width="776" height="164" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="388" y="28" textAnchor="middle" fill="#fbbf24" fontSize="15" fontWeight="800">ڤەڵکەنایزکردن: گەرمکردنی «پۆلی‌ئایزۆپرین» لەگەڵ گۆگرد (S)</text>

            {/* Left: Soft unvulcanized rubber */}
            <path d="M 45 68 Q 95 52, 145 68 T 245 68" fill="none" stroke="#94a3b8" strokeWidth="4" />
            <path d="M 45 102 Q 95 86, 145 102 T 245 102" fill="none" stroke="#94a3b8" strokeWidth="4" />
            <text x="145" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="700">پۆلی‌ئایزۆپرینی خاو (نەرم و لینج)</text>

            {/* Heat + Sulfur Arrow */}
            <path d="M 272 86 L 378 86" stroke="#f59e0b" strokeWidth="3.5" />
            <polygon points="376,78 392,86 376,94" fill="#f59e0b" />
            <text x="330" y="72" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800">+ S (گۆگرد)</text>
            <text x="330" y="106" textAnchor="middle" fill="#fb923c" fontSize="12" fontWeight="700">گەرمکردن (Δ)</text>

            {/* Right: Vulcanized rubber with S-S crosslinks */}
            <path d="M 418 66 Q 480 52, 542 66 T 698 66" fill="none" stroke="#34d399" strokeWidth="4.5" />
            <path d="M 418 106 Q 480 92, 542 106 T 698 106" fill="none" stroke="#34d399" strokeWidth="4.5" />
            {[468, 558, 648].map((sx, idx) => (
              <g key={idx}>
                <line x1={sx} y1="66" x2={sx} y2="106" stroke="#facc15" strokeWidth="3.5" />
                <circle cx={sx} cy="86" r="10" fill="#eab308" stroke="#fef08a" strokeWidth="1.5" />
                <text x={sx} y="90" textAnchor="middle" fill="#422006" fontSize="10.5" fontWeight="900">S</text>
              </g>
            ))}
            <text x="558" y="136" textAnchor="middle" fill="#34d399" fontSize="12.5" fontWeight="800">لاستیکی ڤەڵکەنایزکراو (تۆکمە، ناخلیسکێت، بۆ تایە!)</text>
            <text x="388" y="155" textAnchor="middle" fill="#fb7185" fontSize="11">تەڵەی وزاری: مۆنۆمەری تێفلۆن = C₂F₄ | مۆنۆمەری لاستیکی سروشتی = ئایزۆپرین | ئەوەی ڤەڵکەنایز دەکرێت = پۆلی‌ئایزۆپرین!</text>
          </g>
        </svg>
      );

    default:
      return null;
  }
};
