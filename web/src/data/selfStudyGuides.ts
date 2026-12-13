import { SectionSelfStudyGuide } from './selfStudyTypes';
import { SELF_STUDY_GUIDES_1_3 } from './selfStudyGuides1_3';
import { SELF_STUDY_GUIDES_4_6 } from './selfStudyGuides4_6';
import { SELF_STUDY_GUIDES_9_10 } from './selfStudyGuides9_10';

export const SELF_STUDY_GUIDES: Record<string, SectionSelfStudyGuide> = {
  ...SELF_STUDY_GUIDES_1_3,
  ...SELF_STUDY_GUIDES_4_6,
  ...SELF_STUDY_GUIDES_9_10,
};
