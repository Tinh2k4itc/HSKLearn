import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mic, MicOff, RotateCcw, Volume2 } from 'lucide-react';
import {
  evaluateChinesePronunciation,
  isSpeechRecognitionSupported,
  PronunciationEvaluation,
  startChineseSpeechRecognition,
} from '../utils/speechRecognition';
import { speakChinese, stopChineseSpeech } from '../utils/speech';
import { useLearning } from '../context/LearningContext';

interface PronunciationCoachProps {
  targetHanzi: string;
  targetPinyin?: string;
  lessonId: number;
  compact?: boolean;
}

export const PronunciationCoach: React.FC<PronunciationCoachProps> = ({
  targetHanzi,
  targetPinyin,
  lessonId,
  compact = false,
}) => {
  const { recordPronunciationScore } = useLearning();
  const [listening, setListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<PronunciationEvaluation | null>(null);

  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setListening(false);
    setInterimText('');
    setErrorMsg(null);
    setResult(null);
    return () => {
      stopRef.current?.();
    };
  }, [targetHanzi]);

  const supported = isSpeechRecognitionSupported();

  const toggleListen = () => {
    if (listening) {
      stopRef.current?.();
      setListening(false);
      return;
    }

    stopChineseSpeech();
    setErrorMsg(null);
    setInterimText('');
    setResult(null);
    setListening(true);

    stopRef.current = startChineseSpeechRecognition({
      onInterim: (txt) => setInterimText(txt),
      onFinal: (alts) => {
        const evalRes = evaluateChinesePronunciation(targetHanzi, alts);
        setResult(evalRes);
        recordPronunciationScore({
          lessonId,
          targetHanzi,
          recognizedHanzi: evalRes.recognizedRaw,
          accuracyScore: evalRes.score,
        });
      },
      onError: (msg) => setErrorMsg(msg),
      onEnd: () => setListening(false),
    });
  };

  if (!supported) {
    return (
      <div
        style={{
          padding: '8px 12px',
          borderRadius: '6px',
          background: 'var(--bg-subtle)',
          fontSize: '12.5px',
          color: 'var(--text-muted)',
        }}
      >
        Trình duyệt này chưa hỗ trợ Web Speech Recognition. Hãy mở bằng Chrome hoặc Edge để chấm điểm phát âm qua Micro.
      </div>
    );
  }

  return (
    <div
      style={{
        padding: compact ? '10px 14px' : '14px 18px',
        borderRadius: '10px',
        background: listening ? '#fff7f5' : 'var(--bg-paper)',
        border: `1.5px solid ${
          listening
            ? 'var(--cinnabar)'
            : result
            ? result.score >= 75
              ? 'var(--jade-border)'
              : 'var(--amber-border)'
            : 'var(--border-strong)'
        }`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${listening ? 'btn-primary' : 'btn-jade'}`}
            onClick={toggleListen}
          >
            {listening ? <MicOff size={14} /> : <Mic size={14} />}
            {listening ? 'Đang nghe... (Bấm để dừng)' : result ? 'Đọc lại để chấm điểm' : 'Bấm Micro đọc tiếng Trung'}
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => speakChinese(targetHanzi, { rate: 0.72 })}
          >
            <Volume2 size={13} /> Nghe mẫu chậm
          </button>

          {result && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setResult(null);
                setInterimText('');
                setErrorMsg(null);
              }}
              title="Xoá kết quả"
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>

        {result && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '13px',
              background: result.score >= 75 ? 'var(--jade-soft)' : 'var(--amber-soft)',
              color: result.score >= 75 ? 'var(--jade)' : 'var(--amber)',
            }}
          >
            <CheckCircle2 size={14} />
            Độ chính xác: {result.score}%
          </div>
        )}
      </div>

      {listening && (
        <div style={{ marginTop: '10px', fontSize: '13px', color: 'var(--cinnabar)', fontWeight: 600 }}>
          🎙️ Hãy đọc to rõ câu tiếng Trung{targetPinyin ? ` (${targetPinyin})` : ''}...{' '}
          {interimText && (
            <span className="hanzi-sans" style={{ color: 'var(--text-ink)' }}>
              Đang nghe thấy: “{interimText}”
            </span>
          )}
        </div>
      )}

      {errorMsg && (
        <div style={{ marginTop: '8px', fontSize: '12.5px', color: 'var(--cinnabar)', fontWeight: 600 }}>
          ⚠️ {errorMsg}
        </div>
      )}

      {result && (
        <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px dashed var(--border-strong)' }}>
          {/* Character-by-character Color Highlight */}
          <div style={{ marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginRight: '8px', fontWeight: 600 }}>
              Phân tích từng chữ:
            </span>
            <span className="hanzi-serif" style={{ fontSize: '22px', letterSpacing: '0.04em' }}>
              {result.charBreakdown.map((item, idx) => (
                <span
                  key={idx}
                  style={{
                    color: item.isPunctuation
                      ? 'var(--text-muted)'
                      : item.matched
                      ? 'var(--jade)'
                      : 'var(--cinnabar)',
                    textDecoration:
                      !item.isPunctuation && !item.matched ? 'underline wavy var(--cinnabar)' : 'none',
                  }}
                  title={
                    item.isPunctuation
                      ? undefined
                      : item.matched
                      ? 'Phát âm chuẩn xác!'
                      : 'Chữ này chưa nghe rõ, hãy kiểm tra thanh điệu'
                  }
                >
                  {item.char}
                </span>
              ))}
            </span>
          </div>

          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Giọng bạn được nhận diện là:{' '}
            <strong className="hanzi-sans" style={{ color: 'var(--text-ink)', fontSize: '14.5px' }}>
              “{result.recognizedRaw || '—'}”
            </strong>{' '}
            · {result.feedbackVi}
          </div>
        </div>
      )}
    </div>
  );
};
