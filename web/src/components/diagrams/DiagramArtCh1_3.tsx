import React from 'react';

export const DiagramArtCh1_3: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    // =========================================================================
    // DIAG 1-1: Electrolytes (Strong vs Weak vs Non-electrolyte) & Conductivity
    // =========================================================================
    case 'diag-1-1':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="ئەلیکترۆلیتی بەهێز و لاواز و نائەلیکترۆلیت">
          <defs>
            <linearGradient id="bg11" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#071a21" />
              <stop offset="100%" stopColor="#0d2530" />
            </linearGradient>
            <radialGradient id="bulbBright" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="45%" stopColor="#facc15" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="bulbDim" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="liqStrong" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="liqWeak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="liqNon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748b" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#475569" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect width="840" height="420" rx="16" fill="url(#bg11)" />
          <text x="420" y="34" textAnchor="middle" fill="#e2f8f5" fontSize="18" fontWeight="700">بەراوردی ئەلیکترۆلیتی بەهێز، ئەلیکترۆلیتی لاواز و نائەلیکترۆلیت</text>

          {/* PANEL 1: Strong Electrolyte */}
          <g transform="translate(35, 55)">
            <rect x="0" y="0" width="235" height="335" rx="14" fill="#0b1f29" stroke="#10b981" strokeWidth="1.5" />
            <text x="117" y="26" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="700">ئەلیکترۆلیتی بەهێز (NaCl / HCl)</text>
            {/* Bright Bulb */}
            <circle cx="117" cy="76" r="36" fill="url(#bulbBright)" />
            <circle cx="117" cy="74" r="17" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
            <rect x="109" y="90" width="16" height="10" rx="2" fill="#94a3b8" />
            {/* Wires & Electrodes */}
            <path d="M 109 95 L 78 95 L 78 215" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
            <path d="M 125 95 L 156 95 L 156 215" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
            <rect x="74" y="165" width="8" height="72" rx="2" fill="#64748b" />
            <rect x="152" y="165" width="8" height="72" rx="2" fill="#64748b" />
            {/* Beaker */}
            <path d="M 42 155 L 42 272 Q 42 284 54 284 L 180 284 Q 192 284 192 272 L 192 155" fill="url(#liqStrong)" stroke="#38bdf8" strokeWidth="2" />
            {/* Many free ions */}
            {[
              { x: 64, y: 205, t: 'Na⁺', c: '#38bdf8' },
              { x: 118, y: 192, t: 'Cl⁻', c: '#34d399' },
              { x: 96, y: 245, t: 'Na⁺', c: '#38bdf8' },
              { x: 138, y: 252, t: 'Cl⁻', c: '#34d399' },
              { x: 172, y: 215, t: 'Na⁺', c: '#38bdf8' },
              { x: 64, y: 262, t: 'Cl⁻', c: '#34d399' },
            ].map((ion, i) => (
              <g key={i}>
                <circle cx={ion.x} cy={ion.y} r="13" fill={ion.c} fillOpacity="0.25" stroke={ion.c} strokeWidth="1.5" />
                <text x={ion.x} y={ion.y + 4} textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">{ion.t}</text>
              </g>
            ))}
            <text x="117" y="308" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="700">١٠٠٪ ئایۆن ← گڵۆپ زۆر ڕووناک</text>
            <text x="117" y="325" textAnchor="middle" fill="#94a3b8" fontSize="11">لێکهەڵوەشان / ئایۆنینی تەواو</text>
          </g>

          {/* PANEL 2: Weak Electrolyte */}
          <g transform="translate(302, 55)">
            <rect x="0" y="0" width="235" height="335" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="117" y="26" textAnchor="middle" fill="#fbbf24" fontSize="14" fontWeight="700">ئەلیکترۆلیتی لاواز (HF / CH₃COOH)</text>
            {/* Dim Bulb */}
            <circle cx="117" cy="76" r="26" fill="url(#bulbDim)" />
            <circle cx="117" cy="74" r="17" fill="#fef3c7" fillOpacity="0.45" stroke="#f59e0b" strokeWidth="2" />
            <rect x="109" y="90" width="16" height="10" rx="2" fill="#94a3b8" />
            <path d="M 109 95 L 78 95 L 78 215" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
            <path d="M 125 95 L 156 95 L 156 215" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
            <rect x="74" y="165" width="8" height="72" rx="2" fill="#64748b" />
            <rect x="152" y="165" width="8" height="72" rx="2" fill="#64748b" />
            <path d="M 42 155 L 42 272 Q 42 284 54 284 L 180 284 Q 192 284 192 272 L 192 155" fill="url(#liqWeak)" stroke="#f59e0b" strokeWidth="2" />
            {/* Mostly neutral molecules + 1 pair of ions */}
            {[
              { x: 64, y: 205, t: 'HF', c: '#fbbf24' },
              { x: 118, y: 235, t: 'HF', c: '#fbbf24' },
              { x: 170, y: 210, t: 'HF', c: '#fbbf24' },
              { x: 100, y: 264, t: 'HF', c: '#fbbf24' },
            ].map((m, i) => (
              <g key={i}>
                <rect x={m.x - 16} y={m.y - 10} width="32" height="20" rx="10" fill={m.c} fillOpacity="0.22" stroke={m.c} strokeWidth="1.4" />
                <text x={m.x} y={m.y + 4} textAnchor="middle" fill="#fef3c7" fontSize="10" fontWeight="700">{m.t}</text>
              </g>
            ))}
            <circle cx="112" cy="192" r="12" fill="#38bdf8" fillOpacity="0.3" stroke="#38bdf8" />
            <text x="112" y="196" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">H₃O⁺</text>
            <circle cx="152" cy="260" r="11" fill="#34d399" fillOpacity="0.3" stroke="#34d399" />
            <text x="152" y="264" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">F⁻</text>
            <text x="117" y="308" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">ئایۆنینی کەم ← گڵۆپ کزە</text>
            <text x="117" y="325" textAnchor="middle" fill="#94a3b8" fontSize="11">بەندی H–F بەهێزە (زۆربەی گەردن)</text>
          </g>

          {/* PANEL 3: Non-electrolyte */}
          <g transform="translate(570, 55)">
            <rect x="0" y="0" width="235" height="335" rx="14" fill="#0b1f29" stroke="#64748b" strokeWidth="1.5" />
            <text x="117" y="26" textAnchor="middle" fill="#cbd5e1" fontSize="14" fontWeight="700">نائەلیکترۆلیت (شەکر / کهول)</text>
            {/* Off Bulb */}
            <circle cx="117" cy="74" r="17" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <rect x="109" y="90" width="16" height="10" rx="2" fill="#64748b" />
            <path d="M 109 95 L 78 95 L 78 215" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
            <path d="M 125 95 L 156 95 L 156 215" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
            <rect x="74" y="165" width="8" height="72" rx="2" fill="#475569" />
            <rect x="152" y="165" width="8" height="72" rx="2" fill="#475569" />
            <path d="M 42 155 L 42 272 Q 42 284 54 284 L 180 284 Q 192 284 192 272 L 192 155" fill="url(#liqNon)" stroke="#94a3b8" strokeWidth="2" />
            {[
              { x: 68, y: 206 }, { x: 118, y: 196 }, { x: 168, y: 224 }, { x: 114, y: 256 },
            ].map((p, i) => (
              <g key={i}>
                <polygon points={`${p.x},${p.y - 12} ${p.x + 11},${p.y - 6} ${p.x + 11},${p.y + 6} ${p.x},${p.y + 12} ${p.x - 11},${p.y + 6} ${p.x - 11},${p.y - 6}`} fill="#94a3b8" fillOpacity="0.25" stroke="#cbd5e1" strokeWidth="1.4" />
                <text x={p.x} y={p.y + 3} textAnchor="middle" fill="#e2e8f0" fontSize="8" fontWeight="700">گەرد</text>
              </g>
            ))}
            <text x="117" y="308" textAnchor="middle" fill="#fb7185" fontSize="12" fontWeight="700">٠٪ ئایۆن ← گڵۆپ کوژاوەیە</text>
            <text x="117" y="325" textAnchor="middle" fill="#94a3b8" fontSize="11">دەتوێتەوە بەڵام ئایۆنین ناکات</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 1-2: CdS Precipitation & Spectator Ions (Fig 1-3)
    // =========================================================================
    case 'diag-1-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="کارلێکی نیشاندنی CdS">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">کارلێکی نیشاندنی گۆگردیدی کادمیۆم: Cd²⁺(aq) + S²⁻(aq) → CdS(s)</text>

          {/* Left Beaker: (NH4)2S */}
          <g transform="translate(45, 70)">
            <circle cx="95" cy="95" r="78" fill="#0d2633" stroke="#38bdf8" strokeWidth="2" />
            <text x="95" y="195" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="700">(NH₄)₂S(aq) — پێش کارلێک</text>
            <circle cx="65" cy="76" r="18" fill="#facc15" fillOpacity="0.3" stroke="#facc15" strokeWidth="2" />
            <text x="65" y="81" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="700">S²⁻</text>
            <circle cx="128" cy="70" r="16" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="128" y="75" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">NH₄⁺</text>
            <circle cx="95" cy="126" r="16" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="95" y="131" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">NH₄⁺</text>
          </g>

          {/* Plus sign */}
          <text x="270" y="175" textAnchor="middle" fill="#94a3b8" fontSize="28" fontWeight="800">+</text>

          {/* Center-Left: Cd(NO3)2 */}
          <g transform="translate(295, 70)">
            <circle cx="95" cy="95" r="78" fill="#0d2633" stroke="#a855f7" strokeWidth="2" />
            <text x="95" y="195" textAnchor="middle" fill="#c084fc" fontSize="13" fontWeight="700">Cd(NO₃)₂(aq) — پێش کارلێک</text>
            <circle cx="72" cy="80" r="18" fill="#fb923c" fillOpacity="0.35" stroke="#fb923c" strokeWidth="2" />
            <text x="72" y="85" textAnchor="middle" fill="#ffedd5" fontSize="11" fontWeight="700">Cd²⁺</text>
            <circle cx="128" cy="72" r="16" fill="#c084fc" fillOpacity="0.28" stroke="#c084fc" strokeWidth="1.5" />
            <text x="128" y="77" textAnchor="middle" fill="#f3e8ff" fontSize="10" fontWeight="700">NO₃⁻</text>
            <circle cx="104" cy="128" r="16" fill="#c084fc" fillOpacity="0.28" stroke="#c084fc" strokeWidth="1.5" />
            <text x="104" y="133" textAnchor="middle" fill="#f3e8ff" fontSize="10" fontWeight="700">NO₃⁻</text>
          </g>

          {/* Arrow */}
          <path d="M 498 165 L 552 165" stroke="#10b981" strokeWidth="4" />
          <polygon points="552,157 568,165 552,173" fill="#10b981" />

          {/* Right: Mixed Beaker with Yellow CdS Precipitate */}
          <g transform="translate(580, 62)">
            <path d="M 24 30 L 24 235 Q 24 252 42 252 L 188 252 Q 206 252 206 235 L 206 30" fill="#0ea5e9" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Spectator ions floating in solution */}
            <circle cx="62" cy="85" r="16" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeDasharray="3 2" />
            <text x="62" y="90" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700">NH₄⁺</text>
            <circle cx="164" cy="82" r="16" fill="#c084fc" fillOpacity="0.25" stroke="#c084fc" strokeDasharray="3 2" />
            <text x="164" y="87" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontWeight="700">NO₃⁻</text>
            <circle cx="115" cy="122" r="15" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeDasharray="3 2" />
            <text x="115" y="127" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700">NH₄⁺</text>
            <circle cx="166" cy="142" r="15" fill="#c084fc" fillOpacity="0.25" stroke="#c084fc" strokeDasharray="3 2" />
            <text x="166" y="147" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontWeight="700">NO₃⁻</text>
            <text x="115" y="54" textAnchor="middle" fill="#94a3b8" fontSize="11">ئایۆنە سەیرکەرەکان (aq)</text>

            {/* Yellow Solid Precipitate Lattice at bottom */}
            <path d="M 32 195 Q 80 175 115 188 Q 160 176 198 195 L 198 238 Q 198 246 186 246 L 44 246 Q 32 246 32 238 Z" fill="#eab308" fillOpacity="0.88" stroke="#fef08a" strokeWidth="1.5" />
            {[58, 86, 114, 142, 170].map((cx, i) => (
              <circle key={i} cx={cx} cy={222 + (i % 2) * 8} r="9" fill={i % 2 === 0 ? '#f97316' : '#fef08a'} stroke="#713f12" strokeWidth="1" />
            ))}
            <text x="115" y="213" textAnchor="middle" fill="#422006" fontSize="13" fontWeight="800">نیشتووی زەرد CdS(s)</text>
          </g>

          {/* Bottom Equation Summary Box */}
          <rect x="45" y="330" width="750" height="68" rx="12" fill="#0d2530" stroke="#10b981" strokeWidth="1.5" />
          <text x="420" y="356" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="700">ئایۆنە هاوکێشەی پەتی:   Cd²⁺(aq) + S²⁻(aq) → CdS(s)</text>
          <text x="420" y="381" textAnchor="middle" fill="#cbd5e1" fontSize="12">ئایۆنە سەیرکەرەکان (نابەشدارەکان): NH₄⁺(aq) و NO₃⁻(aq) — هەرگیز لە هاوکێشەی پەتیدا نانووسرێن!</text>
        </svg>
      );

    // =========================================================================
    // DIAG 1-3: Semipermeable Membrane & Osmosis U-Tube
    // =========================================================================
    case 'diag-1-3':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="دەڵاندن و پەردەی نیمچەتێپەڕ">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">کردەی دەڵاندن (Osmosis) و پەستانی دەڵاندن بە پەردەی نیمچەتێپەڕ</text>

          {/* U-Tube Left (Pure Water, lower level) & Right (Sugar Solution, higher level) */}
          <g transform="translate(80, 60)">
            {/* Left liquid column (pure water, lower) */}
            <path d="M 85 160 L 85 265 Q 85 315 135 315 L 250 315 L 250 250 L 145 250 L 145 160 Z" fill="#38bdf8" fillOpacity="0.32" />
            {/* Right liquid column (solution, HIGHER due to osmosis) */}
            <path d="M 250 315 L 365 315 Q 415 315 415 265 L 415 80 L 355 80 L 355 250 L 250 250 Z" fill="#a855f7" fillOpacity="0.36" />
            {/* Glass U-tube outline */}
            <path d="M 85 60 L 85 265 Q 85 315 135 315 L 365 315 Q 415 315 415 265 L 415 60" fill="none" stroke="#94a3b8" strokeWidth="3.5" />
            <path d="M 145 60 L 145 250 L 355 250 L 355 60" fill="none" stroke="#94a3b8" strokeWidth="3.5" />

            {/* Semipermeable membrane in middle */}
            <line x1="250" y1="250" x2="250" y2="315" stroke="#f59e0b" strokeWidth="6" strokeDasharray="7 5" />
            <text x="250" y="342" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">پەردەی نیمچەتێپەڕ</text>

            {/* Osmotic Pressure Height Bracket */}
            <line x1="435" y1="80" x2="435" y2="160" stroke="#34d399" strokeWidth="2.5" />
            <line x1="428" y1="80" x2="442" y2="80" stroke="#34d399" strokeWidth="2.5" />
            <line x1="428" y1="160" x2="442" y2="160" stroke="#34d399" strokeWidth="2.5" />
            <text x="530" y="116" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="700">پەستانی دەڵاندن (π)</text>
            <text x="530" y="136" textAnchor="middle" fill="#94a3b8" fontSize="11">بەرزبوونەوەی ئاستی گیراوە خەستەکە</text>

            {/* Water particles moving left -> right */}
            <path d="M 195 282 L 305 282" stroke="#38bdf8" strokeWidth="3" />
            <polygon points="305,275 320,282 305,289" fill="#38bdf8" />
            <text x="250" y="236" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">جووڵەی تەنها گەردی ئاو (توێنەر) ←</text>

            {/* Sugar large hexagons on right */}
            {[
              { x: 375, y: 120 }, { x: 396, y: 165 }, { x: 372, y: 210 }, { x: 392, y: 255 }, { x: 335, y: 284 },
            ].map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r="9" fill="#ec4899" stroke="#fbcfe8" strokeWidth="1.2" />
            ))}
            {/* Water small blue dots */}
            {[
              { x: 105, y: 190 }, { x: 126, y: 220 }, { x: 108, y: 262 }, { x: 155, y: 286 }, { x: 195, y: 270 },
            ].map((w, i) => (
              <circle key={i} cx={w.x} cy={w.y} r="4.5" fill="#7dd3fc" />
            ))}

            <text x="115" y="146" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="700">ئاوی خاوێن</text>
            <text x="115" y="130" textAnchor="middle" fill="#94a3b8" fontSize="11">(خەستی کەم)</text>
            <text x="385" y="68" textAnchor="middle" fill="#e879f9" fontSize="13" fontWeight="700">گیراوەی شەکر</text>
            <text x="385" y="52" textAnchor="middle" fill="#94a3b8" fontSize="11">(خەستی زۆر)</text>
          </g>

          {/* Side Legend Box */}
          <rect x="575" y="230" width="235" height="150" rx="12" fill="#0d2530" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="692" y="256" textAnchor="middle" fill="#f0fdfa" fontSize="13" fontWeight="700">خاڵە زێڕینەکانی وزاری</text>
          <text x="795" y="282" textAnchor="end" fill="#cbd5e1" fontSize="11.5">• تەنها گەردی توێنەر (ئاو) دەپەڕێتەوە</text>
          <text x="795" y="306" textAnchor="end" fill="#cbd5e1" fontSize="11.5">• لە خەستی کەمەوە بۆ خەستی زۆر</text>
          <text x="795" y="330" textAnchor="end" fill="#cbd5e1" fontSize="11.5">• خانە لە خەستدا: گرژ دەبێت</text>
          <text x="795" y="354" textAnchor="end" fill="#cbd5e1" fontSize="11.5">• خانە لە ڕووندا: هەڵدەئاوسێت</text>
        </svg>
      );

    // =========================================================================
    // DIAG 2-1: HCl (Monoprotic) vs H2SO4 (Diprotic) Ionization (Fig 2-10)
    // =========================================================================
    case 'diag-2-1':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="ئایۆنینی HCl و H2SO4">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">ئایۆنینی ترشی یەکپرۆتۆن (HCl) بەرامبەر دووانەپرۆتۆن (H₂SO₄)</text>

          {/* Left: HCl */}
          <g transform="translate(45, 58)">
            <rect width="355" height="330" rx="14" fill="#0b1f29" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="177" y="30" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="700">ترشی هایدرۆکلۆریک HCl (یەکپرۆتۆن)</text>
            <circle cx="177" cy="155" r="95" fill="#0ea5e9" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="2" />
            {/* H3O+ and Cl- only */}
            {[
              { x: 135, y: 120, t: 'H₃O⁺', c: '#f43f5e' },
              { x: 222, y: 128, t: 'Cl⁻', c: '#10b981' },
              { x: 152, y: 196, t: 'Cl⁻', c: '#10b981' },
              { x: 215, y: 190, t: 'H₃O⁺', c: '#f43f5e' },
            ].map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="20" fill={p.c} fillOpacity="0.28" stroke={p.c} strokeWidth="2" />
                <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">{p.t}</text>
              </g>
            ))}
            <text x="177" y="276" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">HCl + H₂O → H₃O⁺ + Cl⁻ (١٠٠٪ تەواو)</text>
            <text x="177" y="304" textAnchor="middle" fill="#34d399" fontSize="12">تەنها H₃O⁺ و Cl⁻ هەن (گەردی HCl نامێنێت)</text>
          </g>

          {/* Right: H2SO4 */}
          <g transform="translate(440, 58)">
            <rect width="355" height="330" rx="14" fill="#0b1f29" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="177" y="30" textAnchor="middle" fill="#fbbf24" fontSize="15" fontWeight="700">ترشی گۆگردیک H₂SO₄ (دووانەپرۆتۆن)</text>
            <circle cx="177" cy="155" r="95" fill="#f59e0b" fillOpacity="0.12" stroke="#f59e0b" strokeWidth="2" />
            {[
              { x: 130, y: 118, t: 'H₃O⁺', c: '#f43f5e' },
              { x: 220, y: 118, t: 'HSO₄⁻', c: '#fbbf24' },
              { x: 138, y: 192, t: 'HSO₄⁻', c: '#fbbf24' },
              { x: 212, y: 196, t: 'H₃O⁺', c: '#f43f5e' },
              { x: 177, y: 155, t: 'SO₄²⁻', c: '#a855f7' },
            ].map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="20" fill={p.c} fillOpacity="0.3" stroke={p.c} strokeWidth="2" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">{p.t}</text>
              </g>
            ))}
            <text x="177" y="272" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">١) H₂SO₄ + H₂O → H₃O⁺ + HSO₄⁻ (بەهێز)</text>
            <text x="177" y="294" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700">٢) HSO₄⁻ + H₂O ⇌ H₃O⁺ + SO₄²⁻ (لاواز)</text>
            <text x="177" y="317" textAnchor="middle" fill="#fb7185" fontSize="11.5" fontWeight="700">تەڵەی وزاری: گەردی H₂SO₄ لە گیراوەکەدا نییە!</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 2-2: Lewis Acid-Base Bond (BF3 + NH3) + 3 Theories Nested Circles
    // =========================================================================
    case 'diag-2-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="بیردۆزەکانی ترش و تفت">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">بیردۆزی لویس (BF₃ + NH₃) و پەیوەندی نێوان سێ بیردۆزەکە</text>

          {/* Left: Lewis Electron Pair Transfer */}
          <g transform="translate(32, 62)">
            <rect width="465" height="325" rx="14" fill="#0b1f29" stroke="#6366f1" strokeWidth="1.6" />
            <text x="232" y="28" textAnchor="middle" fill="#a5b4fc" fontSize="14" fontWeight="700">پێکهاتنی هاوبەشەبەندی لویس بە جووتە ئەلیکترۆن</text>
            {/* BF3 */}
            <circle cx="90" cy="140" r="22" fill="#f43f5e" fillOpacity="0.28" stroke="#fb7185" strokeWidth="2" />
            <text x="90" y="145" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">B</text>
            {[
              { x: 90, y: 80 }, { x: 42, y: 175 }, { x: 138, y: 175 },
            ].map((f, i) => (
              <g key={i}>
                <line x1="90" y1="140" x2={f.x} y2={f.y} stroke="#94a3b8" strokeWidth="2.5" />
                <circle cx={f.x} cy={f.y} r="15" fill="#10b981" fillOpacity="0.3" stroke="#34d399" strokeWidth="1.8" />
                <text x={f.x} y={f.y + 5} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">F</text>
              </g>
            ))}
            <text x="90" y="220" textAnchor="middle" fill="#fb7185" fontSize="13" fontWeight="700">BF₃ (ترشی لویس)</text>
            <text x="90" y="238" textAnchor="middle" fill="#94a3b8" fontSize="11">وەرگری جووتە ئەلیکترۆن</text>

            {/* Curved arrow showing lone pair donation from N -> B */}
            <path d="M 225 128 Q 178 90 122 126" fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="5 3" />
            <polygon points="124,119 112,130 128,131" fill="#facc15" />
            <text x="175" y="96" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="700">جووتە ئەلیکترۆن</text>

            {/* NH3 */}
            <circle cx="255" cy="140" r="22" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
            <text x="255" y="145" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">N</text>
            {/* Lone pair dots */}
            <circle cx="226" cy="134" r="4" fill="#facc15" />
            <circle cx="226" cy="146" r="4" fill="#facc15" />
            {[
              { x: 255, y: 80 }, { x: 305, y: 140 }, { x: 255, y: 196 },
            ].map((h, i) => (
              <g key={i}>
                <line x1="255" y1="140" x2={h.x} y2={h.y} stroke="#94a3b8" strokeWidth="2.5" />
                <circle cx={h.x} cy={h.y} r="13" fill="#e2e8f0" fillOpacity="0.2" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x={h.x} y={h.y + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">H</text>
              </g>
            ))}
            <text x="260" y="220" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="700">NH₃ (تفتی لویس)</text>
            <text x="260" y="238" textAnchor="middle" fill="#94a3b8" fontSize="11">بەخشەری جووتە ئەلیکترۆن</text>

            {/* Result F3B-NH3 */}
            <path d="M 332 140 L 364 140" stroke="#10b981" strokeWidth="3" />
            <polygon points="362,133 376,140 362,147" fill="#10b981" />
            <rect x="380" y="114" width="74" height="52" rx="10" fill="#10b981" fillOpacity="0.22" stroke="#34d399" strokeWidth="2" />
            <text x="417" y="145" textAnchor="middle" fill="#ecfdf5" fontSize="13" fontWeight="800">F₃B—NH₃</text>

            <rect x="20" y="262" width="425" height="46" rx="10" fill="#122836" stroke="#38bdf8" strokeOpacity="0.4" />
            <text x="232" y="282" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="700">هەروەها: AlCl₃ + Cl⁻ → AlCl₄⁻   |   H⁺ + NH₃ → NH₄⁺</text>
            <text x="232" y="300" textAnchor="middle" fill="#cbd5e1" fontSize="11">تێبینی: هەموو ئانایۆنە سالبەکان تفتی لویسن!</text>
          </g>

          {/* Right: Concentric Venn Circles of 3 Theories */}
          <g transform="translate(520, 62)">
            <rect width="290" height="325" rx="14" fill="#0b1f29" stroke="#10b981" strokeWidth="1.6" />
            <text x="145" y="28" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="700">گشتگیرێتی سێ بیردۆزەکە</text>
            <circle cx="145" cy="182" r="118" fill="#6366f1" fillOpacity="0.16" stroke="#818cf8" strokeWidth="2" />
            <text x="145" y="92" textAnchor="middle" fill="#c7d2fe" fontSize="13" fontWeight="700">لویس (جووت ئەلیکترۆن)</text>
            <text x="145" y="109" textAnchor="middle" fill="#94a3b8" fontSize="10.5">BF₃ , AlCl₃ , Ag⁺</text>

            <circle cx="145" cy="204" r="82" fill="#0ea5e9" fillOpacity="0.20" stroke="#38bdf8" strokeWidth="2" />
            <text x="145" y="150" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700">برۆنشتد–لۆری (H⁺)</text>
            <text x="145" y="166" textAnchor="middle" fill="#94a3b8" fontSize="10.5">جووتی هاوەڵ • بێ ئاویش</text>

            <circle cx="145" cy="226" r="46" fill="#10b981" fillOpacity="0.30" stroke="#34d399" strokeWidth="2" />
            <text x="145" y="224" textAnchor="middle" fill="#ecfdf5" fontSize="12.5" fontWeight="800">ئەرهینیۆس</text>
            <text x="145" y="241" textAnchor="middle" fill="#d1fae5" fontSize="10">تەنها لە ئاودا</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 3-1: pH 0-14 Spectrum Scale with Everyday Substances
    // =========================================================================
    case 'diag-3-1': {
      const colors = ['#dc2626', '#ef4444', '#f97316', '#fb923c', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#7c3aed', '#6d28d9'];
      const items = [
        { p: 0.5, label: 'ترشی پاتری', y: 235 },
        { p: 1.8, label: 'ترشی گەدە', y: 265 },
        { p: 3.0, label: 'گازی و سێو', y: 295 },
        { p: 5.0, label: 'قاوەی ڕەش', y: 245 },
        { p: 7.0, label: 'ئاوی خاوێن (هاوکێش)', y: 278 },
        { p: 8.3, label: 'ئاوی دەریا و سۆدە', y: 245 },
        { p: 10.2, label: 'سابوون', y: 295 },
        { p: 11.8, label: 'ئەمۆنیای ماڵ', y: 265 },
        { p: 13.7, label: 'پاککەرەوەی بۆڕی', y: 235 },
      ];
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="پەیژەی pH لە 0 تا 14">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">پەیژەی هایدرۆجینە ڕەنووس (pH) و خەستی [H₃O⁺] لە 25°Cدا</text>

          {/* Direction Arrows */}
          <text x="195" y="68" textAnchor="middle" fill="#fb7185" fontSize="13" fontWeight="700">← زیادبوونی ترشێتی (pH &lt; 7) — [H₃O⁺] زیاد دەکات</text>
          <text x="645" y="68" textAnchor="middle" fill="#818cf8" fontSize="13" fontWeight="700">زیادبوونی تفتێتی (pH &gt; 7) — [OH⁻] زیاد دەکات →</text>

          {/* 15 pH tiles */}
          {colors.map((c, ph) => {
            const x = 42 + ph * 50.5;
            return (
              <g key={ph}>
                <rect x={x} y="92" width="47" height="66" rx="8" fill={c} fillOpacity="0.88" stroke="#ffffff" strokeOpacity={ph === 7 ? '0.95' : '0.25'} strokeWidth={ph === 7 ? '3' : '1'} />
                <text x={x + 23.5} y="122" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">{ph}</text>
                <text x={x + 23.5} y="144" textAnchor="middle" fill="#f8fafc" fontSize="9.5">10⁻{ph === 0 ? '⁰' : ph}</text>
                <text x={x + 23.5} y="176" textAnchor="middle" fill="#94a3b8" fontSize="9.5">pOH={14 - ph}</text>
              </g>
            );
          })}

          {/* Everyday items pointers */}
          {items.map((it, idx) => {
            const x = 42 + it.p * 50.5 + 23;
            return (
              <g key={idx}>
                <line x1={x} y1="184" x2={x} y2={it.y - 14} stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx={x} cy={it.y - 14} r="3.5" fill="#34d399" />
                <rect x={x - 54} y={it.y - 10} width="108" height="24" rx="7" fill="#0d2530" stroke="#38bdf8" strokeOpacity="0.45" />
                <text x={x} y={it.y + 6} textAnchor="middle" fill="#e2f8f5" fontSize="11" fontWeight="700">{it.label}</text>
              </g>
            );
          })}

          {/* Bottom formula strip */}
          <rect x="42" y="340" width="756" height="56" rx="12" fill="#0d2530" stroke="#10b981" strokeWidth="1.5" />
          <text x="420" y="364" textAnchor="middle" fill="#34d399" fontSize="13.5" fontWeight="700">pH = −log[H₃O⁺]   |   pOH = −log[OH⁻]   |   pH + pOH = 14.0   |   Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴</text>
          <text x="420" y="384" textAnchor="middle" fill="#fbbf24" fontSize="11.5">وریا بە: هەر ١ پلە دابەزینی pH مانای ١٠ هێندەبوونی ترشێتییە (بەرزترین ترشێتی = کەمترین pH یان گەورەترین pOH)</text>
        </svg>
      );
    }

    // =========================================================================
    // DIAG 3-2: Strong/Strong vs Weak/Strong Titration Curves (Fig 3-9)
    // =========================================================================
    case 'diag-3-2':
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="چەماوەکانی سەنگاندن">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="32" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">بەراوردی چەماوەکانی سەنگاندنی ترش–تفت (شێوەی ٣-٩)</text>

          {/* Left Plot: Strong Acid (HCl) + Strong Base (NaOH) */}
          <g transform="translate(42, 54)">
            <rect width="365" height="335" rx="14" fill="#0b1f29" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="182" y="26" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="700">(أ) ترشی بەهێز + تفتی بەهێز (HCl + NaOH)</text>
            {/* Axes */}
            <line x1="52" y1="278" x2="335" y2="278" stroke="#94a3b8" strokeWidth="2" />
            <line x1="52" y1="52" x2="52" y2="278" stroke="#94a3b8" strokeWidth="2" />
            {/* Grid lines for pH 0, 7, 14 */}
            <line x1="52" y1="165" x2="335" y2="165" stroke="#34d399" strokeDasharray="4 4" strokeOpacity="0.6" />
            <text x="42" y="60" textAnchor="end" fill="#94a3b8" fontSize="11">14</text>
            <text x="42" y="169" textAnchor="end" fill="#34d399" fontSize="12" fontWeight="700">7</text>
            <text x="42" y="280" textAnchor="end" fill="#94a3b8" fontSize="11">0</text>
            <text x="195" y="302" textAnchor="middle" fill="#94a3b8" fontSize="11">قەبارەی NaOHی تێکراو (mL)</text>
            <text x="192" y="290" textAnchor="middle" fill="#cbd5e1" fontSize="10">50 mL</text>

            {/* Strong-Strong S-Curve */}
            <path d="M 52 268 C 120 264, 174 256, 186 232 C 191 200, 193 130, 198 96 C 208 72, 260 66, 330 62" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
            {/* Equivalence Point at pH=7 */}
            <circle cx="192" cy="165" r="7" fill="#34d399" stroke="#ffffff" strokeWidth="2" />
            <rect x="206" y="148" width="128" height="34" rx="8" fill="#10b981" fillOpacity="0.2" stroke="#34d399" />
            <text x="270" y="164" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontWeight="700">پنتی هاوهێزی</text>
            <text x="270" y="177" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="700">pH = 7.00</text>
            <text x="182" y="324" textAnchor="middle" fill="#bae6fd" fontSize="11.5">ناسەرەوەی گونجاو: شینی برۆمۆثیمۆڵ (6.2–7.6)</text>
          </g>

          {/* Right Plot: Weak Acid (CH3COOH) + Strong Base (NaOH) */}
          <g transform="translate(432, 54)">
            <rect width="365" height="335" rx="14" fill="#0b1f29" stroke="#ec4899" strokeWidth="1.6" />
            <text x="182" y="26" textAnchor="middle" fill="#f472b6" fontSize="14" fontWeight="700">(ب) ترشی لاواز + تفتی بەهێز (CH₃COOH + NaOH)</text>
            <line x1="52" y1="278" x2="335" y2="278" stroke="#94a3b8" strokeWidth="2" />
            <line x1="52" y1="52" x2="52" y2="278" stroke="#94a3b8" strokeWidth="2" />
            <line x1="52" y1="165" x2="335" y2="165" stroke="#64748b" strokeDasharray="4 4" strokeOpacity="0.5" />
            <line x1="52" y1="138" x2="335" y2="138" stroke="#ec4899" strokeDasharray="4 4" strokeOpacity="0.65" />
            <text x="42" y="60" textAnchor="end" fill="#94a3b8" fontSize="11">14</text>
            <text x="42" y="142" textAnchor="end" fill="#f472b6" fontSize="11.5" fontWeight="700">8.7</text>
            <text x="42" y="169" textAnchor="end" fill="#94a3b8" fontSize="11">7</text>
            <text x="42" y="280" textAnchor="end" fill="#94a3b8" fontSize="11">0</text>
            <text x="195" y="302" textAnchor="middle" fill="#94a3b8" fontSize="11">قەبارەی NaOHی تێکراو (mL)</text>

            {/* Buffer region highlight */}
            <rect x="64" y="192" width="110" height="44" rx="8" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeDasharray="3 3" />
            <text x="119" y="218" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">ناوچەی ڕێکخەر</text>

            {/* Weak-Strong Curve */}
            <path d="M 52 232 C 88 214, 155 204, 184 185 C 191 162, 193 116, 200 94 C 215 74, 265 68, 330 64" fill="none" stroke="#f472b6" strokeWidth="3.5" />
            <circle cx="192" cy="138" r="7" fill="#ec4899" stroke="#ffffff" strokeWidth="2" />
            <rect x="206" y="114" width="128" height="36" rx="8" fill="#ec4899" fillOpacity="0.22" stroke="#f472b6" />
            <text x="270" y="130" textAnchor="middle" fill="#fdf2f8" fontSize="11" fontWeight="700">پنتی هاوهێزی</text>
            <text x="270" y="144" textAnchor="middle" fill="#f9a8d4" fontSize="10.5" fontWeight="700">pH &gt; 7.00 (تفت)</text>
            <text x="182" y="324" textAnchor="middle" fill="#fbcfe8" fontSize="11.5">ناسەرەوەی گونجاو: فینۆڵفثالین (8.0–10.0)</text>
          </g>
        </svg>
      );

    // =========================================================================
    // DIAG 3-3: Acid-Base Indicators Transition Intervals (Table 3-6)
    // =========================================================================
    case 'diag-3-3': {
      const inds = [
        { name: 'پرتەقاڵی مەثیل (3.1–4.4)', low: 3.1, high: 4.4, c1: '#ef4444', c2: '#f97316', c3: '#facc15', tag: 'ترشی بەهێز / تفتی لاواز' },
        { name: 'شینی برۆمۆفینۆڵ (3.0–4.6)', low: 3.0, high: 4.6, c1: '#facc15', c2: '#a855f7', c3: '#7c3aed', tag: 'ترشی بەهێز / تفتی لاواز' },
        { name: 'سووری مەثیل (4.4–6.2)', low: 4.4, high: 6.2, c1: '#dc2626', c2: '#f97316', c3: '#fde047', tag: 'ترشی بەهێز / تفتی بەهێز' },
        { name: 'شینی برۆمۆثیمۆڵ (6.2–7.6)', low: 6.2, high: 7.6, c1: '#eab308', c2: '#10b981', c3: '#2563eb', tag: 'ترشی بەهێز / تفتی بەهێز' },
        { name: 'سووری فینۆڵ (6.4–8.0)', low: 6.4, high: 8.0, c1: '#facc15', c2: '#fb923c', c3: '#ec4899', tag: 'ترشی لاواز / تفتی بەهێز' },
        { name: 'فینۆڵفثالین (8.0–10.0)', low: 8.0, high: 10.0, c1: '#94a3b8', c2: '#f9a8d4', c3: '#db2777', tag: 'ترشی لاواز / تفتی بەهێز' },
      ];
      return (
        <svg viewBox="0 0 840 420" className="diagram-svg" role="img" aria-label="بواری گواستنەوەی ناسەرەوەکان">
          <rect width="840" height="420" rx="16" fill="#071921" />
          <text x="420" y="34" textAnchor="middle" fill="#f0fdfa" fontSize="18" fontWeight="700">بواری گواستنەوەی ڕەنگی ناسەرەوە باوەکانی سەنگاندن (خشتەی ٣-٦)</text>

          {/* pH axis header */}
          {Array.from({ length: 15 }, (_, p) => {
            const x = 230 + p * 38;
            return (
              <g key={p}>
                <line x1={x} y1="68" x2={x} y2="375" stroke={p === 7 ? '#34d399' : '#1e3a4a'} strokeWidth={p === 7 ? '2' : '1'} strokeDasharray={p === 7 ? '4 3' : undefined} />
                <text x={x} y="60" textAnchor="middle" fill={p === 7 ? '#34d399' : '#94a3b8'} fontSize="11" fontWeight="700">{p}</text>
              </g>
            );
          })}

          {inds.map((ind, idx) => {
            const y = 84 + idx * 48;
            const xLow = 230 + ind.low * 38;
            const xHigh = 230 + ind.high * 38;
            const xEnd = 230 + 14 * 38;
            return (
              <g key={idx}>
                <text x="218" y={y + 18} textAnchor="end" fill="#e2f8f5" fontSize="12" fontWeight="700">{ind.name}</text>
                <text x="218" y={y + 33} textAnchor="end" fill="#94a3b8" fontSize="9.5">{ind.tag}</text>
                {/* Acid bar */}
                <rect x="230" y={y + 6} width={xLow - 230} height="22" rx="4" fill={ind.c1} fillOpacity="0.72" />
                {/* Transition bar */}
                <rect x={xLow} y={y + 3} width={xHigh - xLow} height="28" rx="6" fill={ind.c2} stroke="#ffffff" strokeWidth="1.6" />
                {/* Base bar */}
                <rect x={xHigh} y={y + 6} width={xEnd - xHigh} height="22" rx="4" fill={ind.c3} fillOpacity="0.78" />
              </g>
            );
          })}

          <text x="496" y="402" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="700">هێڵی سەوز: خاڵی هاوکێش (pH = 7) — چوارگۆشەی چوارچێوەسپی: بواری گۆڕانی ڕەنگ</text>
        </svg>
      );
    }

    default:
      return null;
  }
};
