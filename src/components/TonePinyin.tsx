import React from 'react';
import { useLearning } from '../context/LearningContext';

const TONE_MARKS_MAP: Record<string, number> = {
  ā: 1, ē: 1, ī: 1, ō: 1, ū: 1, ǖ: 1, Ā: 1, Ē: 1, Ī: 1, Ō: 1, Ū: 1,
  á: 2, é: 2, í: 2, ó: 2, ú: 2, ǘ: 2, Á: 2, É: 2, Í: 2, Ó: 2, Ú: 2,
  ǎ: 3, ě: 3, ǐ: 3, ǒ: 3, ǔ: 3, ǚ: 3, Ǎ: 3, Ě: 3, Ǐ: 3, Ǒ: 3, Ǔ: 3,
  à: 4, è: 4, ì: 4, ò: 4, ù: 4, ǜ: 4, À: 4, È: 4, Ì: 4, Ò: 4, Ù: 4,
};

export function detectSyllableTone(syllable: string): number {
  for (const ch of syllable) {
    if (TONE_MARKS_MAP[ch] !== undefined) {
      return TONE_MARKS_MAP[ch];
    }
  }
  return 0;
}

export function getToneColorVar(tone: number): string {
  switch (tone) {
    case 1:
      return 'var(--tone-1)';
    case 2:
      return 'var(--tone-2)';
    case 3:
      return 'var(--tone-3)';
    case 4:
      return 'var(--tone-4)';
    default:
      return 'var(--tone-0)';
  }
}

interface TonePinyinProps {
  pinyin: string;
  tones?: number[];
  className?: string;
  size?: number;
}

export const TonePinyin: React.FC<TonePinyinProps> = ({
  pinyin,
  tones,
  className = '',
  size,
}) => {
  const { state } = useLearning();

  if (!state.showToneColors) {
    return (
      <span
        className={`font-mono ${className}`}
        style={{ fontSize: size ? `${size}px` : undefined, color: 'var(--text-secondary)' }}
      >
        {pinyin}
      </span>
    );
  }

  const parts = pinyin.split(/(\s+)/);
  let syllableIdx = 0;

  return (
    <span
      className={`font-mono ${className}`}
      style={{ fontSize: size ? `${size}px` : undefined, fontWeight: 500 }}
    >
      {parts.map((part, i) => {
        if (/^\s+$/.test(part)) {
          return <span key={i}>{part}</span>;
        }
        const explicitTone = tones && tones[syllableIdx] !== undefined ? tones[syllableIdx] : undefined;
        const detected = detectSyllableTone(part);
        const tone = detected !== 0 ? detected : (explicitTone ?? 0);
        syllableIdx += 1;
        return (
          <span key={i} style={{ color: getToneColorVar(tone) }}>
            {part}
          </span>
        );
      })}
    </span>
  );
};
