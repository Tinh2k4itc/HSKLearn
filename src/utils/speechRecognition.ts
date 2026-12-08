// Cross-Platform Chinese Speech Recognition (zh-CN) & Character-Level Pronunciation Evaluator
// Supports Native Android SpeechRecognizer & iOS SFSpeechRecognizer via Capacitor,
// plus Web Speech Recognition API on Chrome/Edge/Safari.

import { SpeechRecognition as NativeSpeechRecognition } from '@capacitor-community/speech-recognition';
import { isNativeMobile } from './nativeBridge';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

export function isSpeechRecognitionSupported(): boolean {
  if (isNativeMobile()) return true;
  if (typeof window === 'undefined') return false;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

const DIGIT_TO_HANZI: Record<string, string> = {
  '0': '零',
  '1': '一',
  '2': '二',
  '3': '三',
  '4': '四',
  '5': '五',
  '6': '六',
  '7': '七',
  '8': '八',
  '9': '九',
};

function normalizeChineseStream(input: string): string {
  const cleaned = input
    .toUpperCase()
    .replace(/[，。！？、；：“”‘’（）()!?,.;:\s+—\-]/g, '');

  return Array.from(cleaned)
    .map((ch) => DIGIT_TO_HANZI[ch] ?? ch)
    .join('');
}

export interface CharMatchItem {
  char: string;
  isPunctuation: boolean;
  matched: boolean;
}

export interface PronunciationEvaluation {
  score: number;
  recognizedRaw: string;
  charBreakdown: CharMatchItem[];
  feedbackVi: string;
}

export function evaluateChinesePronunciation(
  targetText: string,
  spokenAlternatives: string[]
): PronunciationEvaluation {
  const bestCandidateRaw = spokenAlternatives[0] ?? '';
  const targetNorm = normalizeChineseStream(targetText);

  if (!targetNorm) {
    return {
      score: 100,
      recognizedRaw: bestCandidateRaw,
      charBreakdown: [],
      feedbackVi: 'Tuyệt vời!',
    };
  }

  let bestScore = -1;
  let bestMatchedIndices = new Set<number>();
  let chosenSpoken = bestCandidateRaw;

  for (const candidate of spokenAlternatives) {
    const spokenNorm = normalizeChineseStream(candidate);
    const m = targetNorm.length;
    const n = spokenNorm.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

    for (let i = 1; i <= m; i += 1) {
      for (let j = 1; j <= n; j += 1) {
        const eq =
          targetNorm[i - 1] === spokenNorm[j - 1] ||
          (targetNorm[i - 1] === '两' && spokenNorm[j - 1] === '二') ||
          (targetNorm[i - 1] === '二' && spokenNorm[j - 1] === '两');
        if (eq) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    const matchedSet = new Set<number>();
    let i = m;
    let j = n;
    while (i > 0 && j > 0) {
      const eq =
        targetNorm[i - 1] === spokenNorm[j - 1] ||
        (targetNorm[i - 1] === '两' && spokenNorm[j - 1] === '二') ||
        (targetNorm[i - 1] === '二' && spokenNorm[j - 1] === '两');
      if (eq) {
        matchedSet.add(i - 1);
        i -= 1;
        j -= 1;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        i -= 1;
      } else {
        j -= 1;
      }
    }

    const recall = matchedSet.size / m;
    const lengthPenalty = n > m * 1.8 ? Math.max(0.75, 1 - (n - m) * 0.05) : 1;
    const score = Math.min(100, Math.round(recall * lengthPenalty * 100));

    if (score > bestScore) {
      bestScore = score;
      bestMatchedIndices = matchedSet;
      chosenSpoken = candidate;
    }
  }

  let normCursor = 0;
  const charBreakdown: CharMatchItem[] = Array.from(targetText).map((ch) => {
    const isPunct = /[，。！？、；：“”‘’（）()!?,.;:\s+—\-]/.test(ch);
    if (isPunct) {
      return { char: ch, isPunctuation: true, matched: true };
    }
    const matched = bestMatchedIndices.has(normCursor);
    normCursor += 1;
    return { char: ch, isPunctuation: false, matched };
  });

  const finalScore = Math.max(0, bestScore);
  let feedbackVi = 'Hãy nghe lại mẫu 0.65x rồi đọc to, rõ từng thanh điệu nhé!';
  if (finalScore >= 92) {
    feedbackVi = 'Phát âm cực chuẩn! Máy nhận diện chính xác gần như tuyệt đối.';
  } else if (finalScore >= 75) {
    feedbackVi = 'Rất khá! Chỉ còn 1–2 âm tiết màu đỏ cần giữ thanh điệu rõ hơn.';
  } else if (finalScore >= 50) {
    feedbackVi = 'Đã bắt được ý chính! Hãy chú ý các chữ tô đỏ và thử đọc chậm rãi hơn.';
  }

  return {
    score: finalScore,
    recognizedRaw: chosenSpoken,
    charBreakdown,
    feedbackVi,
  };
}

export function startChineseSpeechRecognition(callbacks: {
  onInterim: (transcript: string) => void;
  onFinal: (alternatives: string[]) => void;
  onError: (messageVi: string) => void;
  onEnd: () => void;
}): () => void {
  // 1. Native Android / iOS Speech Recognition via Capacitor
  if (isNativeMobile()) {
    let latestMatches: string[] = [];
    let stopped = false;

    const cleanupNative = async () => {
      if (stopped) return;
      stopped = true;
      try {
        await NativeSpeechRecognition.stop();
      } catch {
        // ignore
      }
      try {
        await NativeSpeechRecognition.removeAllListeners();
      } catch {
        // ignore
      }
      if (latestMatches.length > 0) {
        callbacks.onFinal(latestMatches);
      }
      callbacks.onEnd();
    };

    (async () => {
      try {
        const avail = await NativeSpeechRecognition.available();
        if (!avail.available) {
          callbacks.onError('Thiết bị di động của bạn chưa bật dịch vụ nhận diện giọng nói.');
          callbacks.onEnd();
          return;
        }

        const perm = await NativeSpeechRecognition.checkPermissions();
        if (perm.speechRecognition !== 'granted') {
          const req = await NativeSpeechRecognition.requestPermissions();
          if (req.speechRecognition !== 'granted') {
            callbacks.onError('Vui lòng cấp quyền Micro & Nhận diện giọng nói trong Cài đặt máy.');
            callbacks.onEnd();
            return;
          }
        }

        await NativeSpeechRecognition.addListener(
          'partialResults',
          (data: { matches?: string[] }) => {
            if (data.matches && data.matches.length > 0) {
              latestMatches = data.matches;
              callbacks.onInterim(data.matches[0]);
            }
          }
        );

        await NativeSpeechRecognition.addListener(
          'listeningState',
          (state: { status: 'started' | 'stopped' }) => {
            if (state.status === 'stopped' && !stopped) {
              cleanupNative();
            }
          }
        );

        const res = await NativeSpeechRecognition.start({
          language: 'zh-CN',
          maxResults: 4,
          partialResults: true,
          popup: false,
        });

        if (res?.matches && res.matches.length > 0) {
          latestMatches = res.matches;
          if (!stopped) {
            stopped = true;
            await NativeSpeechRecognition.removeAllListeners().catch(() => {});
            callbacks.onFinal(res.matches);
            callbacks.onEnd();
          }
        }
      } catch {
        if (!stopped) {
          callbacks.onError('Không nhận diện được giọng đọc. Hãy nhấn Micro và thử lại nhé.');
          callbacks.onEnd();
        }
      }
    })();

    return () => {
      cleanupNative();
    };
  }

  // 2. Web Browser Speech Recognition
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;

  if (!Ctor) {
    callbacks.onError(
      'Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói. Vui lòng mở bằng App Android/iOS, Chrome hoặc Edge.'
    );
    callbacks.onEnd();
    return () => {};
  }

  const recognition = new Ctor();
  recognition.lang = 'zh-CN';
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 4;

  recognition.onresult = (event) => {
    let interimText = '';
    const finalAlts: string[] = [];

    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const res = event.results[i];
      if (res.isFinal) {
        for (let k = 0; k < res.length; k += 1) {
          if (res[k]?.transcript) finalAlts.push(res[k].transcript);
        }
      } else if (res[0]?.transcript) {
        interimText += res[0].transcript;
      }
    }

    if (interimText) {
      callbacks.onInterim(interimText);
    }

    if (finalAlts.length > 0) {
      callbacks.onFinal(finalAlts);
    }
  };

  recognition.onerror = (event) => {
    const code = event.error;
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      callbacks.onError('Vui lòng cấp quyền truy cập Micro cho ứng dụng để chấm phát âm.');
    } else if (code === 'no-speech') {
      callbacks.onError('Chưa nghe thấy giọng đọc. Hãy đưa micro lại gần và đọc to hơn nhé!');
    } else if (code !== 'aborted') {
      callbacks.onError(`Không nhận diện được âm thanh (${code}). Hãy thử lại nhé.`);
    }
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  try {
    recognition.start();
  } catch {
    callbacks.onError('Không thể khởi động Micro, vui lòng thử lại.');
    callbacks.onEnd();
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore
    }
  };
}
