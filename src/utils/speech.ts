// Web Speech API Chinese Pronunciation Engine (zh-CN)

let cachedZhVoice: SpeechSynthesisVoice | null = null;
let activeSequenceAbort: { aborted: boolean } | null = null;

function pickBestChineseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  if (cachedZhVoice) return cachedZhVoice;

  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  // Prefer natural Mainland Mandarin neural voices on Windows/Edge/Chrome/macOS
  const preferredKeywords = [
    'Xiaoxiao',
    'Yunxi',
    'Xiaoyi',
    'Huihui',
    'Kangkang',
    'Yaoyao',
    'Google 普通话',
    'Tingting',
    'Ting-Ting',
  ];

  const zhCnVoices = voices.filter(
    (v) => v.lang.toLowerCase().startsWith('zh-cn') || v.lang.toLowerCase() === 'zh'
  );
  const anyZhVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('zh'));

  for (const kw of preferredKeywords) {
    const found = zhCnVoices.find((v) => v.name.includes(kw));
    if (found) {
      cachedZhVoice = found;
      return found;
    }
  }

  cachedZhVoice = zhCnVoices[0] || anyZhVoices[0] || null;
  return cachedZhVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedZhVoice = null;
    pickBestChineseVoice();
  };
}

export function stopChineseSpeech(): void {
  if (activeSequenceAbort) {
    activeSequenceAbort.aborted = true;
    activeSequenceAbort = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakChinese(
  text: string,
  options?: {
    rate?: number;
    onEnd?: () => void;
  }
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  const cleaned = text.replace(/★/g, '').trim();
  if (!cleaned) {
    options?.onEnd?.();
    return;
  }

  // Defer Web Speech synthesis off the synchronous click/paint frame to prevent UI jank on Windows browsers
  window.requestAnimationFrame(() => {
    window.setTimeout(() => {
      stopChineseSpeech();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'zh-CN';
      const voice = pickBestChineseVoice();
      if (voice) {
        utterance.voice = voice;
      }
      utterance.rate = options?.rate ?? 0.92;
      utterance.pitch = 1.0;

      utterance.onend = () => {
        options?.onEnd?.();
      };
      utterance.onerror = () => {
        options?.onEnd?.();
      };

      window.speechSynthesis.speak(utterance);
    }, 12);
  });
}

export function speakDialogueSequence(
  lines: string[],
  options: {
    rate?: number;
    onLineStart: (index: number) => void;
    onFinish: () => void;
  }
): () => void {
  stopChineseSpeech();
  const token = { aborted: false };
  activeSequenceAbort = token;

  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !lines.length) {
    options.onFinish();
    return () => {};
  }

  let idx = 0;

  const playNext = () => {
    if (token.aborted || idx >= lines.length) {
      if (!token.aborted) options.onFinish();
      return;
    }

    options.onLineStart(idx);
    const utterance = new SpeechSynthesisUtterance(lines[idx]);
    utterance.lang = 'zh-CN';
    const voice = pickBestChineseVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = options.rate ?? 0.9;

    const advance = () => {
      if (token.aborted) return;
      idx += 1;
      setTimeout(playNext, 360);
    };

    utterance.onend = advance;
    utterance.onerror = advance;
    window.speechSynthesis.speak(utterance);
  };

  playNext();

  return () => {
    token.aborted = true;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };
}
