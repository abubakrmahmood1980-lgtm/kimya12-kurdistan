import { ChemicalEquationRef } from '../types';

export interface PeriodicElement {
  z: number;
  symbol: string;
  kuName: string;
  enName: string;
  mass: number;
  group: number;
  period: number;
  category: 'alkali' | 'alkaline' | 'transition' | 'nonmetal' | 'halogen' | 'noble' | 'metalloid' | 'other-metal';
  commonIon: string;
  chem12Note: string;
}

export const PERIODIC_ELEMENTS: PeriodicElement[] = [
  { z: 1, symbol: 'H', kuName: 'هایدرۆجین', enName: 'Hydrogen', mass: 1.01, group: 1, period: 1, category: 'nonmetal', commonIon: 'H⁺', chem12Note: 'بەخشەری پرۆتۆن لە ترشەکان و هایدرۆکاربۆنەکاندا' },
  { z: 2, symbol: 'He', kuName: 'هیلیۆم', enName: 'Helium', mass: 4.00, group: 18, period: 1, category: 'noble', commonIon: '0', chem12Note: 'گازی خانەدان و بێچالاکی' },
  { z: 3, symbol: 'Li', kuName: 'لیثیۆم', enName: 'Lithium', mass: 6.94, group: 1, period: 2, category: 'alkali', commonIon: 'Li⁺', chem12Note: 'تفتی بەهێز LiOH، خوێیەکانی تواوەن' },
  { z: 4, symbol: 'Be', kuName: 'بیریلیۆم', enName: 'Beryllium', mass: 9.01, group: 2, period: 2, category: 'alkaline', commonIon: 'Be²⁺', chem12Note: 'کانزای خاکی تفتی کۆمەڵەی ٢' },
  { z: 5, symbol: 'B', kuName: 'بۆرۆن', enName: 'Boron', mass: 10.81, group: 13, period: 2, category: 'metalloid', commonIon: 'B³⁺', chem12Note: 'BF₃ نموونەی سەرەکی ترشی لویسە!' },
  { z: 6, symbol: 'C', kuName: 'کاربۆن', enName: 'Carbon', mass: 12.01, group: 14, period: 2, category: 'nonmetal', commonIon: '±4', chem12Note: 'بەندی ٩ و ١٠: sp³, sp², sp؛ ئەڵماس، گرافیت، فولیرین' },
  { z: 7, symbol: 'N', kuName: 'نایترۆجین', enName: 'Nitrogen', mass: 14.01, group: 15, period: 2, category: 'nonmetal', commonIon: 'N³⁻', chem12Note: 'NH₃ تفتی لاواز، HNO₃ ترشی بەهێز، ئەماینەکان' },
  { z: 8, symbol: 'O', kuName: 'ئۆکسجین', enName: 'Oxygen', mass: 16.00, group: 16, period: 2, category: 'nonmetal', commonIon: 'O²⁻', chem12Note: 'سەرچاوەی ئاو، کحول، ئیتەر، کاربۆنیل و ئۆکسیترش' },
  { z: 9, symbol: 'F', kuName: 'فلۆر', enName: 'Fluorine', mass: 19.00, group: 17, period: 2, category: 'halogen', commonIon: 'F⁻', chem12Note: 'HF ترشی لاوازە لەبەر بەهێزی بەندەکەی؛ C₂F₄ تێفلۆن' },
  { z: 10, symbol: 'Ne', kuName: 'نیۆن', enName: 'Neon', mass: 20.18, group: 18, period: 2, category: 'noble', commonIon: '0', chem12Note: 'گازی خانەدان' },
  { z: 11, symbol: 'Na', kuName: 'سۆدیۆم', enName: 'Sodium', mass: 22.99, group: 1, period: 3, category: 'alkali', commonIon: 'Na⁺', chem12Note: 'هەموو خوێیەکانی تواوەن و شیبوونەوەی ئاوی ناکات؛ NaOH تفتی بەهێز' },
  { z: 12, symbol: 'Mg', kuName: 'مەگنیسیۆم', enName: 'Magnesium', mass: 24.31, group: 2, period: 3, category: 'alkaline', commonIon: 'Mg²⁺', chem12Note: 'Mg(OH)₂ دژەترشێتی؛ ژەمە خۆگەرمکەرەوە؛ Mg₃(PO₄)₂ نیشتوو' },
  { z: 13, symbol: 'Al', kuName: 'ئەلەمنیۆم', enName: 'Aluminum', mass: 26.98, group: 13, period: 3, category: 'other-metal', commonIon: 'Al³⁺', chem12Note: 'c_p = 0.897 J/(g·K)؛ AlCl₃ ترشی لویس؛ Al₂(SO₄)₃ (٥ ئایۆن)' },
  { z: 14, symbol: 'Si', kuName: 'سیلیکۆن', enName: 'Silicon', mass: 28.09, group: 14, period: 3, category: 'metalloid', commonIon: 'Si⁴⁺', chem12Note: 'SiO₂ کوارتز؛ سیلیکاتەکان زۆربەیان ناتواوەن' },
  { z: 15, symbol: 'P', kuName: 'فۆسفۆڕ', enName: 'Phosphorus', mass: 30.97, group: 15, period: 3, category: 'nonmetal', commonIon: 'P³⁻ / PO₄³⁻', chem12Note: 'H₃PO₄ ترشی سیانەپرۆتۆنی لاواز؛ PCl₅ ⇌ PCl₃ + Cl₂' },
  { z: 16, symbol: 'S', kuName: 'گۆگرد', enName: 'Sulfur', mass: 32.07, group: 16, period: 3, category: 'nonmetal', commonIon: 'S²⁻ / SO₄²⁻', chem12Note: 'H₂SO₄ گرنگترین ترشی پیشەسازی؛ ڤەڵکەنایزکردنی لاستیک!' },
  { z: 17, symbol: 'Cl', kuName: 'کلۆر', enName: 'Chlorine', mass: 35.45, group: 17, period: 3, category: 'halogen', commonIon: 'Cl⁻', chem12Note: 'HCl ترشی گەدە؛ CFCs؛ ClO₄⁻ شیبوونەوەی ئاوی ناکات' },
  { z: 18, symbol: 'Ar', kuName: 'ئەرگۆن', enName: 'Argon', mass: 39.95, group: 18, period: 3, category: 'noble', commonIon: '0', chem12Note: 'گازی خانەدان' },
  { z: 19, symbol: 'K', kuName: 'پۆتاسیۆم', enName: 'Potassium', mass: 39.10, group: 1, period: 4, category: 'alkali', commonIon: 'K⁺', chem12Note: 'هەموو خوێیەکانی تواوەن؛ KOH تفتی بەهێز؛ KCN خوێی تفتە' },
  { z: 20, symbol: 'Ca', kuName: 'کالیسیۆم', enName: 'Calcium', mass: 40.08, group: 2, period: 4, category: 'alkaline', commonIon: 'Ca²⁺', chem12Note: 'CaCl₂ (٣ ئایۆن)؛ CaS تواوە بەڵام CaSO₄ و CaCO₃ ناتواوە؛ CaF₂ Ksp' },
  { z: 24, symbol: 'Cr', kuName: 'کرۆم', enName: 'Chromium', mass: 52.00, group: 6, period: 4, category: 'transition', commonIon: 'Cr²⁺, Cr³⁺', chem12Note: 'Cr(OH)₃ ئاوێتەیەکی ئەمفۆتیرییە' },
  { z: 25, symbol: 'Mn', kuName: 'مەنگەنیز', enName: 'Manganese', mass: 54.94, group: 7, period: 4, category: 'transition', commonIon: 'Mn²⁺', chem12Note: 'MnO₂ هاندەری ناچوونیەکی لێکهەڵوەشانی H₂O₂' },
  { z: 26, symbol: 'Fe', kuName: 'ئاسن', enName: 'Iron', mass: 55.85, group: 8, period: 4, category: 'transition', commonIon: 'Fe²⁺, Fe³⁺', chem12Note: 'c_p = 0.449 J/(g·K)؛ هاندەری کردەی هابەر؛ Fe₂(SO₄)₃' },
  { z: 28, symbol: 'Ni', kuName: 'نیکڵ', enName: 'Nickel', mass: 58.69, group: 10, period: 4, category: 'transition', commonIon: 'Ni²⁺', chem12Note: 'NiS نیشتووە؛ هاندەری هایدرۆجیناندن' },
  { z: 29, symbol: 'Cu', kuName: 'مس', enName: 'Copper', mass: 63.55, group: 11, period: 4, category: 'transition', commonIon: 'Cu⁺, Cu²⁺', chem12Note: 'c_p = 0.385 J/(g·K)؛ CuSO₄ شینە؛ CuS نیشتووی ڕەش' },
  { z: 30, symbol: 'Zn', kuName: 'زینک', enName: 'Zinc', mass: 65.38, group: 12, period: 4, category: 'transition', commonIon: 'Zn²⁺', chem12Note: 'Zn(s) + 2HCl(aq) نموونەی ڕووبەری ڕوو و خێرایی کارلێک' },
  { z: 35, symbol: 'Br', kuName: 'برۆم', enName: 'Bromine', mass: 79.90, group: 17, period: 4, category: 'halogen', commonIon: 'Br⁻', chem12Note: 'HBr ترشی بەهێز؛ BrNO ئاڵۆزی چالاککراو' },
  { z: 38, symbol: 'Sr', kuName: 'سترۆنتیۆم', enName: 'Strontium', mass: 87.62, group: 2, period: 5, category: 'alkaline', commonIon: 'Sr²⁺', chem12Note: 'SrS تواوەیە! SrSO₄ ناتواوەیە! Sr(OH)₂ تفتی بەهێز' },
  { z: 47, symbol: 'Ag', kuName: 'زیو', enName: 'Silver', mass: 107.87, group: 11, period: 5, category: 'transition', commonIon: 'Ag⁺', chem12Note: 'AgCl, AgBr, AgI, Ag₂S نیشتوون؛ AgNO₃ تواوە' },
  { z: 48, symbol: 'Cd', kuName: 'کادمیۆم', enName: 'Cadmium', mass: 112.41, group: 12, period: 5, category: 'transition', commonIon: 'Cd²⁺', chem12Note: 'CdS نیشتووی زەردی شێوەی ١-٣ی کتێب!' },
  { z: 53, symbol: 'I', kuName: 'یۆد', enName: 'Iodine', mass: 126.90, group: 17, period: 5, category: 'halogen', commonIon: 'I⁻', chem12Note: 'HI بەهێزترین ترشی هالید؛ I⁻ هاندەری چوونیەکی H₂O₂؛ H₂ + I₂ ⇌ 2HI' },
  { z: 56, symbol: 'Ba', kuName: 'باریۆم', enName: 'Barium', mass: 137.33, group: 2, period: 6, category: 'alkaline', commonIon: 'Ba²⁺', chem12Note: 'Ba(OH)₂ تفتی بەهێز (M_w=171)؛ BaSO₄ نیشتووی بەناوبانگ' },
  { z: 78, symbol: 'Pt', kuName: 'پلاتین', enName: 'Platinum', mass: 195.08, group: 10, period: 6, category: 'transition', commonIon: 'Pt²⁺', chem12Note: 'هاندەری ناچوونیەکی بگۆڕە هاندەرەکان' },
  { z: 79, symbol: 'Au', kuName: 'زێڕ', enName: 'Gold', mass: 196.97, group: 11, period: 6, category: 'transition', commonIon: 'Au³⁺', chem12Note: 'c_p = 0.129 J/(g·K)' },
  { z: 80, symbol: 'Hg', kuName: 'جیوە', enName: 'Mercury', mass: 200.59, group: 12, period: 6, category: 'transition', commonIon: 'Hg₂²⁺, Hg²⁺', chem12Note: 'Hg₂Cl₂ نیشتوو؛ HgC₂N₂O₂ فلیمیناتی جیوە (+270 kJ/mol)' },
  { z: 82, symbol: 'Pb', kuName: 'قورقوشم', enName: 'Lead', mass: 207.2, group: 14, period: 6, category: 'other-metal', commonIon: 'Pb²⁺, Pb⁴⁺', chem12Note: 'PbCl₂ لە ئاوی سارد نیشتوو لە گەرمدا تواوە (Ksp = 1.6×10⁻⁵)؛ PbSO₄ نیشتوو' },
];

export interface IonRef {
  formula: string;
  latex: string;
  kuName: string;
  charge: number;
  kind: 'cation-mono' | 'anion-mono' | 'polyatomic';
}

export const COMMON_IONS: IonRef[] = [
  { formula: 'Na+', latex: '\\ce{Na+}', kuName: 'سۆدیۆم', charge: 1, kind: 'cation-mono' },
  { formula: 'K+', latex: '\\ce{K+}', kuName: 'پۆتاسیۆم', charge: 1, kind: 'cation-mono' },
  { formula: 'Ag+', latex: '\\ce{Ag+}', kuName: 'زیو', charge: 1, kind: 'cation-mono' },
  { formula: 'Ca2+', latex: '\\ce{Ca^{2+}}', kuName: 'کالیسیۆم', charge: 2, kind: 'cation-mono' },
  { formula: 'Mg2+', latex: '\\ce{Mg^{2+}}', kuName: 'مەگنیسیۆم', charge: 2, kind: 'cation-mono' },
  { formula: 'Ba2+', latex: '\\ce{Ba^{2+}}', kuName: 'باریۆم', charge: 2, kind: 'cation-mono' },
  { formula: 'Sr2+', latex: '\\ce{Sr^{2+}}', kuName: 'سترۆنتیۆم', charge: 2, kind: 'cation-mono' },
  { formula: 'Zn2+', latex: '\\ce{Zn^{2+}}', kuName: 'زینک', charge: 2, kind: 'cation-mono' },
  { formula: 'Pb2+', latex: '\\ce{Pb^{2+}}', kuName: 'قورقوشم (II)', charge: 2, kind: 'cation-mono' },
  { formula: 'Cu2+', latex: '\\ce{Cu^{2+}}', kuName: 'مس (II)', charge: 2, kind: 'cation-mono' },
  { formula: 'Cd2+', latex: '\\ce{Cd^{2+}}', kuName: 'کادمیۆم', charge: 2, kind: 'cation-mono' },
  { formula: 'Al3+', latex: '\\ce{Al^{3+}}', kuName: 'ئەلەمنیۆم', charge: 3, kind: 'cation-mono' },
  { formula: 'Fe3+', latex: '\\ce{Fe^{3+}}', kuName: 'ئاسن (III)', charge: 3, kind: 'cation-mono' },
  { formula: 'F-', latex: '\\ce{F-}', kuName: 'فلۆرید', charge: -1, kind: 'anion-mono' },
  { formula: 'Cl-', latex: '\\ce{Cl-}', kuName: 'کلۆرید', charge: -1, kind: 'anion-mono' },
  { formula: 'Br-', latex: '\\ce{Br-}', kuName: 'برۆمید', charge: -1, kind: 'anion-mono' },
  { formula: 'I-', latex: '\\ce{I-}', kuName: 'یۆدید', charge: -1, kind: 'anion-mono' },
  { formula: 'O2-', latex: '\\ce{O^{2-}}', kuName: 'ئۆکسید', charge: -2, kind: 'anion-mono' },
  { formula: 'S2-', latex: '\\ce{S^{2-}}', kuName: 'گۆگردید', charge: -2, kind: 'anion-mono' },
  { formula: 'NH4+', latex: '\\ce{NH4+}', kuName: 'ئەمۆنیۆم', charge: 1, kind: 'polyatomic' },
  { formula: 'H3O+', latex: '\\ce{H3O+}', kuName: 'هایدرۆنیۆم', charge: 1, kind: 'polyatomic' },
  { formula: 'Hg2 2+', latex: '\\ce{Hg2^{2+}}', kuName: 'جیوە (I) / دووانەجیوە', charge: 2, kind: 'polyatomic' },
  { formula: 'OH-', latex: '\\ce{OH-}', kuName: 'هایدرۆکسید', charge: -1, kind: 'polyatomic' },
  { formula: 'NO3-', latex: '\\ce{NO3-}', kuName: 'نیترات', charge: -1, kind: 'polyatomic' },
  { formula: 'NO2-', latex: '\\ce{NO2-}', kuName: 'نیتریت', charge: -1, kind: 'polyatomic' },
  { formula: 'CH3COO-', latex: '\\ce{CH3COO-}', kuName: 'سرکات (ئەسیتات)', charge: -1, kind: 'polyatomic' },
  { formula: 'CN-', latex: '\\ce{CN-}', kuName: 'سیانید', charge: -1, kind: 'polyatomic' },
  { formula: 'ClO-', latex: '\\ce{ClO-}', kuName: 'هایپۆکلۆریت (ژێرکلۆریت)', charge: -1, kind: 'polyatomic' },
  { formula: 'ClO2-', latex: '\\ce{ClO2-}', kuName: 'کلۆریت', charge: -1, kind: 'polyatomic' },
  { formula: 'ClO3-', latex: '\\ce{ClO3-}', kuName: 'کلۆرات', charge: -1, kind: 'polyatomic' },
  { formula: 'ClO4-', latex: '\\ce{ClO4-}', kuName: 'پێرکلۆرات (ژوورکلۆرات)', charge: -1, kind: 'polyatomic' },
  { formula: 'SO4 2-', latex: '\\ce{SO4^{2-}}', kuName: 'گۆگردات', charge: -2, kind: 'polyatomic' },
  { formula: 'SO3 2-', latex: '\\ce{SO3^{2-}}', kuName: 'گۆگردیت', charge: -2, kind: 'polyatomic' },
  { formula: 'CO3 2-', latex: '\\ce{CO3^{2-}}', kuName: 'کاربۆنات', charge: -2, kind: 'polyatomic' },
  { formula: 'CrO4 2-', latex: '\\ce{CrO4^{2-}}', kuName: 'کرۆمات', charge: -2, kind: 'polyatomic' },
  { formula: 'PO4 3-', latex: '\\ce{PO4^{3-}}', kuName: 'فۆسفات', charge: -3, kind: 'polyatomic' },
];

export const SOLUBILITY_RULES = [
  { num: 1, rule: 'ئاوێتەکانی سۆدیۆم ($\\ce{Na+}$)، پۆتاسیۆم ($\\ce{K+}$) و ئەمۆنیۆم ($\\ce{NH4+}$) لە ئاودا دەتوێنەوە.', status: 'تواوە', exceptions: 'هیچ ئاوارتەیەک نییە!' },
  { num: 2, rule: 'هەموو نیترات ($\\ce{NO3-}$)، سرکات ($\\ce{CH3COO-}$) و کلۆراتەکان ($\\ce{ClO3-}$) لە ئاودا دەتوێنەوە.', status: 'تواوە', exceptions: 'هیچ ئاوارتەیەک نییە!' },
  { num: 3, rule: 'زۆربەی کلۆریدەکان ($\\ce{Cl-}$) لە ئاودا تواوەن.', status: 'تواوە', exceptions: '$\\ce{AgCl}$, $\\ce{Hg2Cl2}$, $\\ce{PbCl2}$ (لە ئاوی گەرمدا دەتوێتەوە)' },
  { num: 4, rule: 'زۆربەی گۆگرداتەکان ($\\ce{SO4^{2-}}$) لە ئاودا تواوەن.', status: 'تواوە', exceptions: '$\\ce{BaSO4}$, $\\ce{SrSO4}$, $\\ce{PbSO4}$, $\\ce{CaSO4}$, $\\ce{Hg2SO4}$' },
  { num: 5, rule: 'زۆربەی کاربۆنات ($\\ce{CO3^{2-}}$)، فۆسفات ($\\ce{PO4^{3-}}$) و سیلیکاتەکان لە ئاودا ناتوێنەوە.', status: 'نیشتوو', exceptions: 'تەنها خوێیەکانی $\\ce{Na+, K+, NH4+}$ تواوەن' },
  { num: 6, rule: 'زۆربەی گۆگردیدەکان ($\\ce{S^{2-}}$) لە ئاودا ناتوێنەوە.', status: 'نیشتوو', exceptions: '$\\ce{CaS}$, $\\ce{SrS}$, $\\ce{Na2S}$, $\\ce{K2S}$, $\\ce{(NH4)2S}$ تواوەن!' },
];

export const COLLIGATIVE_CONSTANTS = [
  { solvent: 'ئاو ($\\ce{H2O}$)', tf: 0.0, kf: -1.86, tb: 100.0, kb: 0.51 },
  { solvent: 'ترشی سرکە ($\\ce{CH3COOH}$)', tf: 16.6, kf: -3.90, tb: 117.9, kb: 3.07 },
  { solvent: 'کافور', tf: 178.8, kf: -39.7, tb: 207.4, kb: 5.61 },
  { solvent: 'ئیتەر', tf: -116.3, kf: -1.79, tb: 34.6, kb: 2.02 },
  { solvent: 'نەفتالین', tf: 80.2, kf: -6.94, tb: 217.7, kb: 5.80 },
  { solvent: 'فینۆڵ', tf: 40.9, kf: -7.40, tb: 181.8, kb: 3.60 },
];

export const INDICATOR_TABLE = [
  { name: 'پرتەقاڵی مەثیل (Methyl orange)', range: '3.1 – 4.4', low: 3.1, high: 4.4, acidColor: '#ef4444', midColor: '#f97316', baseColor: '#eab308', acidLabel: 'سوور', baseLabel: 'زەرد', bestFor: 'ترشی بەهێز / تفتی لاواز' },
  { name: 'شینی برۆمۆفینۆڵ (Bromophenol blue)', range: '3.0 – 4.6', low: 3.0, high: 4.6, acidColor: '#eab308', midColor: '#a855f7', baseColor: '#7c3aed', acidLabel: 'زەرد', baseLabel: 'مۆری تۆخ', bestFor: 'ترشی بەهێز / تفتی لاواز' },
  { name: 'سووری مەثیل (Methyl red)', range: '4.4 – 6.2', low: 4.4, high: 6.2, acidColor: '#dc2626', midColor: '#f97316', baseColor: '#facc15', acidLabel: 'سوور', baseLabel: 'زەرد', bestFor: 'ترشی بەهێز / تفتی بەهێز' },
  { name: 'شینی برۆمۆثیمۆڵ (Bromothymol blue)', range: '6.2 – 7.6', low: 6.2, high: 7.6, acidColor: '#eab308', midColor: '#10b981', baseColor: '#2563eb', acidLabel: 'زەرد', baseLabel: 'شین', bestFor: 'ترشی بەهێز / تفتی بەهێز' },
  { name: 'سووری فینۆڵ (Phenol red)', range: '6.4 – 8.0', low: 6.4, high: 8.0, acidColor: '#eab308', midColor: '#f97316', baseColor: '#ec4899', acidLabel: 'زەرد', baseLabel: 'سووری پەمەیی', bestFor: 'ترشی لاواز / تفتی بەهێز' },
  { name: 'فینۆڵفثالین (Phenolphthalein)', range: '8.0 – 10.0', low: 8.0, high: 10.0, acidColor: '#e2e8f0', midColor: '#f9a8d4', baseColor: '#db2777', acidLabel: 'بێڕەنگ', baseLabel: 'پەمەیی تۆخ', bestFor: 'ترشی لاواز / تفتی بەهێز' },
];

export const SPECIFIC_HEAT_TABLE = [
  { substance: 'ئاو (شل)', cp: 4.18, state: 'l' },
  { substance: 'ئیتانۆڵ (شل)', cp: 2.44, state: 'l' },
  { substance: 'ئەمۆنیا (هەڵم)', cp: 2.09, state: 'g' },
  { substance: 'ئاو (ڕەق / سەهۆڵ)', cp: 2.06, state: 's' },
  { substance: 'ئاو (هەڵم)', cp: 1.87, state: 'g' },
  { substance: 'بەنزین (شل)', cp: 1.74, state: 'l' },
  { substance: 'ئەلەمنیۆم (ڕەق)', cp: 0.897, state: 's' },
  { substance: 'کاربۆن (ڕەق)', cp: 0.709, state: 's' },
  { substance: 'کالیسیۆم (ڕەق)', cp: 0.647, state: 's' },
  { substance: 'ئاسن (ڕەق)', cp: 0.449, state: 's' },
  { substance: 'مس (ڕەق)', cp: 0.385, state: 's' },
  { substance: 'جیوە (شل)', cp: 0.140, state: 'l' },
  { substance: 'زێڕ (ڕەق)', cp: 0.129, state: 's' },
  { substance: 'قورقوشم (ڕەق)', cp: 0.129, state: 's' },
];

export const ENTHALPY_FORMATION_TABLE = [
  { name: 'ئۆکسجین، هایدرۆجین، کاربۆن (گرافیت)', formula: '\\ce{O2(g), H2(g), C(s)}', dhf: 0.0 },
  { name: 'کاربۆن (ئەڵماس)', formula: '\\ce{C(s)}', dhf: 1.9 },
  { name: 'ئاو (شل)', formula: '\\ce{H2O(l)}', dhf: -285.8 },
  { name: 'ئاو (هەڵم)', formula: '\\ce{H2O(g)}', dhf: -241.8 },
  { name: 'دوانۆکسیدی کاربۆن', formula: '\\ce{CO2(g)}', dhf: -393.5 },
  { name: 'یەکۆکسیدی کاربۆن', formula: '\\ce{CO(g)}', dhf: -110.5 },
  { name: 'کاربۆناتی کالیسیۆم', formula: '\\ce{CaCO3(s)}', dhf: -1207.6 },
  { name: 'ئۆکسیدی کالیسیۆم', formula: '\\ce{CaO(s)}', dhf: -634.9 },
  { name: 'ئەمۆنیا', formula: '\\ce{NH3(g)}', dhf: -45.9 },
  { name: 'یەکۆکسیدی نایترۆجین', formula: '\\ce{NO(g)}', dhf: 90.29 },
  { name: 'دوانۆکسیدی نایترۆجین', formula: '\\ce{NO2(g)}', dhf: 33.2 },
  { name: 'یۆدیدی هایدرۆجین', formula: '\\ce{HI(g)}', dhf: 26.5 },
  { name: 'ئێثاین (ئەسیتیلین)', formula: '\\ce{C2H2(g)}', dhf: 228.2 },
  { name: 'میثان', formula: '\\ce{CH4(g)}', dhf: -74.9 },
];

export const KSP_TABLE = [
  { salt: '\\ce{AgCl}', expr: '[\\ce{Ag+}][\\ce{Cl-}]', ksp: '1.8 \\times 10^{-10}', type: 'AB (s²)' },
  { salt: '\\ce{AgBr}', expr: '[\\ce{Ag+}][\\ce{Br-}]', ksp: '5.0 \\times 10^{-13}', type: 'AB (s²)' },
  { salt: '\\ce{Ag2S}', expr: '[\\ce{Ag+}]^2[\\ce{S^{2-}}]', ksp: '6.3 \\times 10^{-50}', type: 'A₂B (4s³)' },
  { salt: '\\ce{BaSO4}', expr: '[\\ce{Ba^{2+}}][\\ce{SO4^{2-}}]', ksp: '1.1 \\times 10^{-10}', type: 'AB (s²)' },
  { salt: '\\ce{BaCO3}', expr: '[\\ce{Ba^{2+}}][\\ce{CO3^{2-}}]', ksp: '5.1 \\times 10^{-9}', type: 'AB (s²)' },
  { salt: '\\ce{CaCO3}', expr: '[\\ce{Ca^{2+}}][\\ce{CO3^{2-}}]', ksp: '2.8 \\times 10^{-9}', type: 'AB (s²)' },
  { salt: '\\ce{CaF2}', expr: '[\\ce{Ca^{2+}}][\\ce{F-}]^2', ksp: '5.3 \\times 10^{-9}', type: 'AB₂ (4s³)' },
  { salt: '\\ce{Ca(OH)2}', expr: '[\\ce{Ca^{2+}}][\\ce{OH-}]^2', ksp: '5.5 \\times 10^{-6}', type: 'AB₂ (4s³)' },
  { salt: '\\ce{CdS}', expr: '[\\ce{Cd^{2+}}][\\ce{S^{2-}}]', ksp: '8.0 \\times 10^{-27}', type: 'AB (s²)' },
  { salt: '\\ce{CuCl}', expr: '[\\ce{Cu+}][\\ce{Cl-}]', ksp: '1.2 \\times 10^{-6}', type: 'AB (s²)' },
  { salt: '\\ce{PbCl2}', expr: '[\\ce{Pb^{2+}}][\\ce{Cl-}]^2', ksp: '1.6 \\times 10^{-5}', type: 'AB₂ (4s³)' },
  { salt: '\\ce{PbSO4}', expr: '[\\ce{Pb^{2+}}][\\ce{SO4^{2-}}]', ksp: '1.6 \\times 10^{-8}', type: 'AB (s²)' },
];

export const ORGANIC_GROUPS_TABLE = [
  { family: 'هالیدی ئەلکیل', general: '\\ce{R-X}', group: '-\\ce{F, -Cl, -Br, -I}', suffix: 'پێشگر (برۆمۆ، کلۆرۆ...)', example: '\\ce{CCl3F} (فریۆن-١١)', hbondWater: 'نا', bpNote: 'نزم – مامناوەند' },
  { family: 'کحول', general: '\\ce{R-OH}', group: '-\\ce{OH}', suffix: '-ۆڵ (-ol)', example: '\\ce{C2H5OH} (ئیتانۆڵ)', hbondWater: 'بەڵێ (+ خۆیشی)', bpNote: 'بەرز (بەندی هایدرۆجینی)' },
  { family: 'ئیتەر', general: '\\ce{R-O-R\'}', group: '-\\ce{O}-', suffix: '... ئیتەر', example: '\\ce{CH3-O-CH3}', hbondWater: 'بەڵێ (لەگەڵ ئاو تەنها)', bpNote: 'نزمتر لە کحولی هاوئایزۆمەر' },
  { family: 'ئەلدیهاید', general: '\\ce{R-CHO}', group: '-\\ce{CHO}', suffix: '-اڵ (-al)', example: '\\ce{HCHO} (میثاناڵ)', hbondWater: 'بەڵێ (بچووکەکان)', bpNote: 'مامناوەند' },
  { family: 'کیتۆن', general: '\\ce{R-CO-R\'}', group: '\\ce{-CO-}', suffix: '-ۆن (-one)', example: '\\ce{CH3COCH3} (ئەسیتۆن)', hbondWater: 'بەڵێ (بچووکەکان)', bpNote: 'مامناوەند' },
  { family: 'ترشی کاربۆکسیلی', general: '\\ce{R-COOH}', group: '-\\ce{COOH}', suffix: 'ترشی ...-ۆیک', example: '\\ce{CH3COOH} (ئێثانۆیک)', hbondWater: 'بەڵێ (بەهێزترین!)', bpNote: 'زۆر بەرز' },
  { family: 'ئێستەر', general: '\\ce{R-COO-R\'}', group: '-\\ce{COO}-', suffix: 'ئەلکیل ...-وات', example: '\\ce{HCOOCH3} (سادەترین)', hbondWater: 'بچووکەکان کەمێک', bpNote: 'بۆن و تامی میوەکان' },
  { family: 'ئەماین', general: '\\ce{R-NH2 / R-NH-R\' / R3N}', group: '-\\ce{NH2}', suffix: '... ئەماین', example: '\\ce{CH3NH2} (مەثیل ئەماین)', hbondWater: 'بەڵێ (تفتی لاواز)', bpNote: 'بۆنی ماسی و نیمچە ئەلکالی' },
];

export const CHEMICAL_EQUATIONS: ChemicalEquationRef[] = [
  { id: 'eq-1-1', chapterId: 1, name: 'لێکهەڵوەشانی گۆگرداتی ئەلەمنیۆم', category: 'لێکهەڵوەشان', latex: '\\ce{Al2(SO4)3(s) ->[H2O] 2Al^{3+}(aq) + 3SO4^{2-}(aq)}', meaning: '١ مۆڵ خوێ = ٥ مۆڵ ئایۆن ($2$ کاتایۆن + $3$ ئانایۆن)', wizariNote: 'زۆرترین جار لە وزاری ٢٠١٤–٢٠٢٥ دووبارە بووەتەوە!' },
  { id: 'eq-1-2', chapterId: 1, name: 'ئایۆنە هاوکێشەی پەتی نیشتنی CdS', category: 'نیشاندن', latex: '\\ce{Cd^{2+}(aq) + S^{2-}(aq) -> CdS(s)}', meaning: 'تەنها ئایۆنە نیشتوو دروستکەرەکان دەنووسرێن و سەیرکەرەکان لادەبرێن', wizariNote: 'ئەم هاوکێشەیە بۆ هەر دوو گیراوەیەک ڕاستە کە $\\ce{Cd^{2+}}$ و $\\ce{S^{2-}}$یان تێدابێت.' },
  { id: 'eq-1-3', chapterId: 1, name: 'ئایۆنینی ترشی لاواز (HF)', category: 'ئایۆنین', latex: '\\ce{HF(aq) + H2O(l) <=> H3O+(aq) + F-(aq)}', meaning: 'لەبەر بەهێزی بەندی $\\ce{H-F}$ بە بەشەکی دەئایۆنرێت', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ١' },
  { id: 'eq-1-4', chapterId: 1, name: 'یاساکانی پلەی بەستن و کوڵان', category: 'ڕەوشە کۆکارییەکان', latex: '\\Delta t_f = i \\cdot K_f \\cdot m \\qquad , \\qquad \\Delta t_b = i \\cdot K_b \\cdot m', meaning: 'بۆ ئاو: $K_f = -1.86\\,^\\circ\\text{C/m}$ و $K_b = +0.51\\,^\\circ\\text{C/m}$', wizariNote: 'بۆ گۆڕینی بەستن بۆ کوڵان: $\\Delta t_b / \\Delta t_f = K_b / K_f$.' },
  { id: 'eq-2-1', chapterId: 2, name: 'دوو قۆناغەکەی ئایۆنینی ترشی گۆگردیک', category: 'ترشە فرەپرۆتۆنەکان', latex: '\\ce{H2SO4 + H2O -> H3O+ + HSO4-} \\quad , \\quad \\ce{HSO4- + H2O <=> H3O+ + SO4^{2-}}', meaning: 'قۆناغی یەکەم تەواوە و قۆناغی دووەم لاوازە', wizariNote: 'گەردی $\\ce{H2SO4}$ لە ئاوەگیراوەکەیدا نامێنێت!' },
  { id: 'eq-2-2', chapterId: 2, name: 'کارلێکی ترش–تفتی لویس', category: 'بیردۆزی لویس', latex: '\\ce{BF3 + NH3 -> F3B-NH3} \\quad , \\quad \\ce{AlCl3 + Cl- -> AlCl4-}', meaning: '$\\ce{BF3}$ و $\\ce{AlCl3}$ جووت ئەلیکترۆن وەردەگرن (ترشی لویس)', wizariNote: 'پێویستی بە بوونی پرۆتۆن $\\ce{H+}$ نییە!' },
  { id: 'eq-2-3', chapterId: 2, name: 'ئایۆنە هاوکێشەی پەتی کانزا + ترش', category: 'کارلێکی ترش–تفت', latex: '\\ce{2Al(s) + 6H3O+(aq) -> 2Al^{3+}(aq) + 6H2O(l) + 3H2(g)}', meaning: 'کانزای چالاک لەگەڵ ترشدا گازی $\\ce{H2}$ دەردەپەڕێنێت', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ١' },
  { id: 'eq-2-4', chapterId: 2, name: 'ئایۆنە هاوکێشەی پەتی هاوکێشبوون', category: 'هاوکێشبوون', latex: '\\ce{H3O+(aq) + OH-(aq) -> 2H2O(l)}', meaning: 'بۆ ترشی بەهێز + تفتی بەهێز کە خوێیەکەیان تواوە بێت', wizariNote: 'بۆ $\\ce{Ba(OH)2 + H2SO4}$ ڕاست نییە چونکە $\\ce{BaSO4}$ نیشتووە!' },
  { id: 'eq-3-1', chapterId: 3, name: 'خۆئایۆنینی ئاو و جێگیری $K_w$', category: 'هایدرۆجینە ڕەنووس', latex: '\\ce{2H2O(l) + \\text{وزە} <=> H3O+(aq) + OH-(aq)} \\quad , \\quad K_w = [\\ce{H3O+}][\\ce{OH-}]', meaning: 'لە $25\\,^\\circ\\text{C}$دا $K_w = 1.0\\times 10^{-14}$؛ بە گەرمکردن $K_w$ زیاد دەکات', wizariNote: 'ئاوی خاوێن لە هەموو پلەیەکی گەرمیدا $[\\ce{H3O+}] = [\\ce{OH-}]$ و هاوکێشە!' },
  { id: 'eq-3-2', chapterId: 3, name: 'یاساکانی $\\text{pH}$، $\\text{pOH}$ و سەنگاندن', category: 'سەنگاندن', latex: '\\text{pH} + \\text{pOH} = 14 \\quad , \\quad (M \\cdot V \\cdot n_{\\ce{H+}})_a = (M \\cdot V \\cdot n_{\\ce{OH-}})_b', meaning: 'خێراترین یاسا بۆ شیکاری هەموو پرسیارەکانی سەنگاندن', wizariNote: 'لەبیرت نەچێت $n=2$ بۆ $\\ce{H2SO4, Ca(OH)2, Ba(OH)2}$.' },
  { id: 'eq-4-1', chapterId: 4, name: 'گەرمیپێو و گەرمی جۆری', category: 'کیمیای گەرمی', latex: 'q = c_p \\cdot m \\cdot \\Delta T', meaning: 'بڕی وزەی مژراو یان دەرپەڕیو بەندە لەسەر بارستە، $c_p$ و $\\Delta T$', wizariNote: 'هەمیشە $q$ بگۆڕە بۆ جوول ($\\times 1000$) ئەگەر بە $\\text{kJ}$ درابوو!' },
  { id: 'eq-4-2', chapterId: 4, name: 'یاسای هێس و وزەی سەربەستی گیبس', category: 'هێزە هاندەرەکان', latex: '\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{بەرهەم}) - \\sum \\Delta H_f^\\circ(\\text{کارلێککردوو}) \\quad , \\quad \\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ', meaning: 'ئەگەر $\\Delta G^\\circ < 0$ کارلێک خۆییە؛ پلەی گەرمی ژوور $= 298\\text{ K}$', wizariNote: 'یەکەی $\\Delta S^\\circ$ دەبێت $\\text{kJ/(mol}\\cdot\\text{K)}$ بێت!' },
  { id: 'eq-5-1', chapterId: 5, name: 'پەیوەندی وزەکانی چالاککردن و ئینساڵپی', category: 'هێڵکاری وزە', latex: '\\Delta H = E_a - E_a\' = E_{\\text{بەرهەم}} - E_{\\text{کارلێککردوو}}', meaning: 'هاندەر $E_a$ و $E_a\'$ بە هەمان بڕ کەم دەکاتەوە بێ گۆڕینی $\\Delta H$', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢' },
  { id: 'eq-5-2', chapterId: 5, name: 'یاسای خێرایی و ڕێبازی $\\ce{H2O2}$ بە $\\ce{I-}$', category: 'خێرایی کارلێک', latex: 'R = k[A]^n[B]^m \\quad | \\quad \\ce{H2O2 + I- -> H2O + IO-} \\; , \\; \\ce{H2O2 + IO- -> H2O + O2 + I-}', meaning: '$\\ce{I-}$ هاندەرە و $\\ce{IO-}$ ماددەی ناوەندەییە', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ١' },
  { id: 'eq-6-1', chapterId: 6, name: 'جێگیری هاوسەنگی ($K$) و کردەی هابەر', category: 'هاوسەنگی', latex: '\\ce{N2(g) + 3H2(g) <=> 2NH3(g) + 92 kJ} \\implies K = \\frac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}', meaning: 'تەنها پلەی گەرمی بەهای $K$ دەگۆڕێت!', wizariNote: 'ماددەی ڕەق $(s)$ و شلی خاوێن $(l)$ لە یاسای $K$دا نانووسرێن.' },
  { id: 'eq-6-2', chapterId: 6, name: 'شیبوونەوەی ئاوی ئانایۆن و کاتایۆن', category: 'شیبوونەوەی ئاوی', latex: '\\ce{CN- + H2O <=> HCN + OH-} \\quad | \\quad \\ce{NH4+ + H2O <=> NH3 + H3O+}', meaning: 'خوێی تفت ($\\ce{KCN}$) و خوێی ترش ($\\ce{NH4Cl}$)', wizariNote: 'ئایۆنی هاتوو لە ترش و تفتی بەهێز ($\\ce{K+, Na+, Cl-, ClO4-}$) شیبوونەوەی ئاوی ناکەن!' },
  { id: 'eq-6-3', chapterId: 6, name: 'هاوسەنگی توانەوە ($K_{sp}$) بۆ $\\ce{CaF2}$ و $\\ce{PbCl2}$', category: 'هاوسەنگی توانەوە', latex: '\\ce{CaF2(s) <=> Ca^{2+}(aq) + 2F-(aq)} \\implies K_{sp} = [\\ce{Ca^{2+}}][\\ce{F-}]^2 = 4s^3', meaning: 'ئەگەر $Q > K_{sp}$ نیشتوو دروست دەبێت', wizariNote: '$[\\ce{F-}] = 2s$ لەبیر مەکە!' },
  { id: 'eq-9-1', chapterId: 9, name: 'سووتانی تەواوی سادەترین ئەلکاین', category: 'هایدرۆکاربۆنەکان', latex: '\\ce{C2H2(g) + \\frac{5}{2}O2(g) -> 2CO2(g) + H2O(l)}', meaning: 'سووتانی ئەسیتیلین لە لەحیمکردنی ئۆکسی-ئەسیتیلیندا', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢' },
  { id: 'eq-10-1', chapterId: 10, name: 'چڕبوونەوەی ئێستەراندن (ترش + کحول)', category: 'کارلێکی ئەندامی', latex: '\\ce{CH3COOH + CH3OH -> CH3COOCH3 + H2O}', meaning: 'ترشی ئێثانۆیک + میثانۆڵ $\\to$ مەثیل ئێثانوات + ئاو', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢' },
  { id: 'eq-10-2', chapterId: 10, name: 'کارلێکی زیادکردن لەسەر ئەلکین', category: 'کارلێکی ئەندامی', latex: '\\ce{CH2=CH-CH3 + HCl -> CH3-CHCl-CH3}', meaning: 'پرۆپین + $\\ce{HCl}$ $\\to$ ٢-کلۆرۆ پرۆپان', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ١' },
  { id: 'eq-10-3', chapterId: 10, name: 'پۆلیمەراندنی تێفلۆن و پۆلی‌ئێثیلین', category: 'پۆلیمەرەکان', latex: '\\ce{n CF2=CF2 -> (-CF2-CF2-)_n} \\quad | \\quad \\ce{n CH2=CH2 -> (-CH2-CH2-)_n}', meaning: 'مۆنۆمەری تێفلۆن $\\ce{C2F4}$ە و بەندی دووانی هەیە', wizariNote: 'وزاری ٢٠٢٥–٢٠٢٦ خ٢' },
];
