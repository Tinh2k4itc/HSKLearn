import { GrammarPoint, LessonData, VocabItem } from '../types/curriculum';
import { unit1Lessons } from './lessons/unit1';
import { unit2Lessons } from './lessons/unit2';
import { unit3Lessons } from './lessons/unit3';
import { unit4Lessons } from './lessons/unit4';
import { unit5Lessons } from './lessons/unit5';

export const ALL_LESSONS: LessonData[] = [
  ...unit1Lessons,
  ...unit2Lessons,
  ...unit3Lessons,
  ...unit4Lessons,
  ...unit5Lessons,
].sort((a, b) => a.id - b.id);

export const ALL_VOCABULARY: VocabItem[] = ALL_LESSONS.flatMap((lesson) => lesson.vocabulary);

export const ALL_GRAMMAR_POINTS: GrammarPoint[] = ALL_LESSONS.flatMap(
  (lesson) => lesson.grammarPoints
);

export function getLessonById(id: number): LessonData | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getLessonsByUnit(unitId: number): LessonData[] {
  return ALL_LESSONS.filter((l) => l.unitId === unitId);
}
