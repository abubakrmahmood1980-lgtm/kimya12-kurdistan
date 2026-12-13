import { ChapterData } from '../types';
import { CHAPTERS_1_3 } from './chapters1_3';
import { CHAPTERS_4_6 } from './chapters4_6';
import { CHAPTERS_9_10 } from './chapters9_10';

export const CHAPTERS: ChapterData[] = [
  ...CHAPTERS_1_3,
  ...CHAPTERS_4_6,
  ...CHAPTERS_9_10,
];

export const OMITTED_CHAPTERS_NOTICE = {
  title: 'ئاگاداری فەرمی پڕۆگرامی ٢٠٢٦–٢٠٢٧: بەندی ٧ و بەندی ٨ تەرک کراون',
  detail:
    'بەپێی بڕیاری وەزارەتی پەروەردە بۆ تاقیکردنەوە وزارییەکان، بەندی حەوتەم (کارلێکەکانی ئۆکسان و لێکردنەوە) و بەندی هەشتەم (کیمیای کارەبایی) تەرک کراون و هیچ پرسیارێکیان لێ نایەتەوە. هەموو وانە، وێنە، فلاش کارت، تاقیکردنەوە و پێشبینییەکانی ئەم پلاتفۆڕمە ١٠٠٪ چڕکراونەتەوە لەسەر ٨ بەندە داواکراوەکە (بەندەکانی ١، ٢، ٣، ٤، ٥، ٦، ٩ و ١٠).',
  omittedList: [
    { number: 'بەندی ٧', title: 'کارلێکەکانی ئۆکسان و لێکردنەوە (تەرک کراوە)' },
    { number: 'بەندی ٨', title: 'کیمیای کارەبایی (تەرک کراوە)' },
  ],
};

export function getChapterById(id: number): ChapterData {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}
