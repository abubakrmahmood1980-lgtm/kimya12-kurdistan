import React from 'react';
import { ChapterId } from '../../types';
import {
  DissociationLabSim,
  ColligativeLabSim,
  AcidBaseLabSim,
  TitrationLabSim,
  ThermoGibbsLabSim,
} from './SimulationsCh1_4';
import {
  KineticsLabSim,
  LeChatelierLabSim,
  BufferKspLabSim,
  Organic3DLabSim,
  PolymersLabSim,
} from './SimulationsCh5_10';

export interface SimulationMeta {
  id: string;
  chapterId: ChapterId;
  title: string;
  subtitle: string;
  formula: string;
  component: React.FC;
}

export const SIMULATIONS: SimulationMeta[] = [
  {
    id: 'sim-ch1-dissociation',
    chapterId: 1,
    title: 'تاقیگەی لێکهەڵوەشان، ئایۆنین و گەیاندنی کارەبا',
    subtitle: 'تاقیکردنەوەی گڵۆپی کارەبا و جووڵەی ئایۆنەکان بۆ NaCl, CaCl₂, Al₂(SO₄)₃, HF و گلوکۆز',
    formula: '\\ce{Al2(SO4)3(s) ->[H2O] 2Al^{3+}(aq) + 3SO4^{2-}(aq)}',
    component: DissociationLabSim,
  },
  {
    id: 'sim-ch1-colligative',
    chapterId: 1,
    title: 'تاقیگەی ڕەوشە کۆکارییەکان و دەڵاندن',
    subtitle: 'گۆڕانی هەڵمەپەستان، پلەی بەستن، پلەی کوڵان و پەستانی دەڵاندن بە گۆڕینی $i \\cdot m$',
    formula: '\\Delta t_f = i K_f m \\quad , \\quad \\Delta t_b = i K_b m',
    component: ColligativeLabSim,
  },
  {
    id: 'sim-ch2-acidbase',
    chapterId: 2,
    title: 'تاقیگەی هێزی ترش و تفت و بیردۆزەکان',
    subtitle: 'پشکنینی ڕێژەی ئایۆنین لە HCl, HF, H₂SO₄, NH₃ و بەندی لویس BF₃ + NH₃',
    formula: '\\ce{BF3 + NH3 -> F3B-NH3}',
    component: AcidBaseLabSim,
  },
  {
    id: 'sim-ch3-titration',
    chapterId: 3,
    title: 'تاقیگەی سەنگاندن (تیتراسیۆن) و ناسەرەوەکان',
    subtitle: 'دڵۆپاندنی زیندووی NaOH لەگەڵ کێشانی چەماوەی pH و گۆڕانی ڕەنگی فلاسکەکە',
    formula: '(M \\cdot V \\cdot n_{\\ce{H+}})_a = (M \\cdot V \\cdot n_{\\ce{OH-}})_b',
    component: TitrationLabSim,
  },
  {
    id: 'sim-ch4-thermogibbs',
    chapterId: 4,
    title: 'تاقیگەی وزەی سەربەستی گیبس و خۆییبوون',
    subtitle: 'گۆڕینی ΔH و ΔS و پلەی گەرمی T بۆ دۆزینەوەی خاڵی گۆڕانی خۆییبوون',
    formula: '\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ',
    component: ThermoGibbsLabSim,
  },
  {
    id: 'sim-ch5-kinetics',
    chapterId: 5,
    title: 'تاقیگەی بیردۆزی پێکداکەوتن و هاندەر (Ea)',
    subtitle: 'بینینی جووڵەی گەردەکان و کاریگەری هاندەر لەسەر دابەزاندنی Ea بێ گۆڕینی ΔH',
    formula: 'R = k[A]^n[B]^m \\quad , \\quad \\Delta H = E_a - E_a\'',
    component: KineticsLabSim,
  },
  {
    id: 'sim-ch6-lechatelier',
    chapterId: 6,
    title: 'تاقیگەی بنەمای لۆشاتلیێ (کردەی هابەر)',
    subtitle: 'کاریگەری پلەی گەرمی، پەستان، خەستی و هاندەر لەسەر ئاراستەی لادان و بەهای K',
    formula: '\\ce{N2(g) + 3H2(g) <=> 2NH3(g) + 92 kJ}',
    component: LeChatelierLabSim,
  },
  {
    id: 'sim-ch6-bufferksp',
    chapterId: 6,
    title: 'تاقیگەی هاوسەنگی توانەوە ($K_{sp}$) و نیشتن',
    subtitle: 'تێکەڵکردنی ئایۆنەکانی Ca²⁺ و F⁻ و بەراوردکردنی زیندووی Q لەگەڵ Ksp',
    formula: 'Q = [\\ce{Ca^{2+}}][\\ce{F-}]^2 \\;\\text{ vs }\\; K_{sp} = 5.3\\times 10^{-9}',
    component: BufferKspLabSim,
  },
  {
    id: 'sim-ch9-organic3d',
    chapterId: 9,
    title: 'تاقیگەی دووڕەگبوون و ئایزۆمەری ئەندازەیی (ل / د)',
    subtitle: 'گۆڕینی sp³, sp², sp و بەراوردی شێوەی (ل) سێس و (د) ترانس',
    formula: '\\text{تاک } sp^3 \\; | \\; \\text{دووانی } sp^2 \\; | \\; \\text{سیانی } sp',
    component: Organic3DLabSim,
  },
  {
    id: 'sim-ch10-polymers',
    chapterId: 10,
    title: 'تاقیگەی پۆلیمەراندن و ڤەڵکەنایزکردن',
    subtitle: 'تێکردنی گۆگرد بۆ پۆلی‌ئایزۆپرین و دروستکردنی زنجیرەی پۆلی‌ئێثیلین و تێفلۆن',
    formula: '\\ce{n CF2=CF2 -> (-CF2-CF2-)_n}',
    component: PolymersLabSim,
  },
];
