// Cross-Platform Chinese Pronunciation Engine (zh-CN)
// Automatically uses Native iOS AVSpeechSynthesizer / Android TextToSpeech on mobile apps,
// and falls back to Web Speech API on desktop/mobile browsers.

import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { isNativeMobile } from './nativeBridge';

let cachedZhVoice: SpeechSynthesisVoice | null = null;
let activeSequenceAbort: { aborted: boolean } | null = null;

function pickBestChineseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  if (cachedZhVoice) return cachedZhVoice;

  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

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

  if (isNativeMobile()) {
    TextToSpeech.stop().catch(() => {});
    return;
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
  const cleaned = text.replace(/★/g, '').trim();
  if (!cleaned) {
    options?.onEnd?.();
    return;
  }

  // 1. Native Android / iOS Engine via Capacitor
  if (isNativeMobile()) {
    TextToSpeech.stop()
      .catch(() => {})
      .finally(() => {
        TextToSpeech.speak({
          text: cleaned,
          lang: 'zh-CN',
          rate: options?.rate ?? 0.92,
          pitch: 1.0,
          volume: 1.0,
          category: 'ambient',
        })
          .then(() => options?.onEnd?.())
          .catch(() => options?.onEnd?.());
      });
    return;
  }

  // 2. Web Browser Engine (deferred off synchronous click frame for smooth 60fps UI)
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  window.requestAnimationFrame(() => {
    window.setTimeout(() => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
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

  if (!lines.length) {
    options.onFinish();
    return () => {};
  }

  // 1. Native Android / iOS Sequential Dialogue Playback
  if (isNativeMobile()) {
    (async () => {
      for (let i = 0; i < lines.length; i += 1) {
        if (token.aborted) return;
        options.onLineStart(i);
        try {
          await TextToSpeech.speak({
            text: lines[i].replace(/★/g, '').trim(),
            lang: 'zh-CN',
            rate: options.rate ?? 0.9,
            pitch: 1.0,
            volume: 1.0,
            category: 'ambient',
          });
        } catch {
          // Proceed to next line even if one utterance fails
        }
        if (token.aborted) return;
        await new Promise((r) => setTimeout(r, 340));
      }
      if (!token.aborted) {
        options.onFinish();
      }
    })();

    return () => {
      token.aborted = true;
      TextToSpeech.stop().catch(() => {});
    };
  }

  // 2. Web Browser Sequential Dialogue Playback
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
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
