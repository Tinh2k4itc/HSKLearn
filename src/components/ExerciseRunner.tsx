import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { LessonExercise } from '../types/curriculum';
import { speakChinese } from '../utils/speech';

interface ExerciseRunnerProps {
  exercises: LessonExercise[];
  compact?: boolean;
  onCompleteScore?: (scorePercent: number, correctCount: number, total: number) => void;
}

function normalizeAnswer(str: string): string {
  return str.replace(/\s+/g, '').replace(/[。！？!?.,，]/g, '').trim();
}

export const ExerciseRunner: React.FC<ExerciseRunnerProps> = ({
  exercises,
  compact = false,
  onCompleteScore,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [orderedTokenIndices, setOrderedTokenIndices] = useState<Record<string, number[]>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  if (!exercises.length) return null;

  const isExerciseCorrect = (ex: LessonExercise): boolean => {
    if (ex.type === 'sentence-order') {
      const pickedIndices = orderedTokenIndices[ex.id] ?? [];
      const built = pickedIndices.map((idx) => ex.tokens?.[idx] ?? '').join('');
      return normalizeAnswer(built) === normalizeAnswer(ex.answer);
    }
    const chosen = selectedOptions[ex.id] ?? '';
    return normalizeAnswer(chosen) === normalizeAnswer(ex.answer) || chosen.trim() === ex.answer.trim();
  };

  const handleCheckSingle = (ex: LessonExercise) => {
    const nextChecked = { ...checkedMap, [ex.id]: true };
    setCheckedMap(nextChecked);

    if (isExerciseCorrect(ex)) {
      const targetToSpeak =
        ex.type === 'sentence-order'
          ? ex.answer
          : ex.questionZh
          ? ex.questionZh.replace(/____+/g, ex.answer)
          : ex.answer;
      if (/[\u4e00-\u9fff]/.test(targetToSpeak)) {
        speakChinese(targetToSpeak);
      }
    }

    if (onCompleteScore && Object.keys(nextChecked).length === exercises.length) {
      const correctCount = exercises.filter((item) => {
        if (item.id === ex.id) return isExerciseCorrect(ex);
        return isExerciseCorrect(item);
      }).length;
      const pct = Math.round((correctCount / exercises.length) * 100);
      onCompleteScore(pct, correctCount, exercises.length);
    }
  };

  const handleCheckAll = () => {
    const all: Record<string, boolean> = {};
    exercises.forEach((ex) => {
      all[ex.id] = true;
    });
    setCheckedMap(all);
    const correctCount = exercises.filter(isExerciseCorrect).length;
    const pct = Math.round((correctCount / exercises.length) * 100);
    onCompleteScore?.(pct, correctCount, exercises.length);
  };

  const handleResetAll = () => {
    setSelectedOptions({});
    setOrderedTokenIndices({});
    setCheckedMap({});
  };

  const toggleToken = (ex: LessonExercise, tokenIdx: number) => {
    if (checkedMap[ex.id]) return;
    setOrderedTokenIndices((prev) => {
      const cur = prev[ex.id] ?? [];
      if (cur.includes(tokenIdx)) {
        return { ...prev, [ex.id]: cur.filter((i) => i !== tokenIdx) };
      }
      return { ...prev, [ex.id]: [...cur, tokenIdx] };
    });
  };

  const checkedCount = Object.keys(checkedMap).length;
  const correctSoFar = exercises.filter((ex) => checkedMap[ex.id] && isExerciseCorrect(ex)).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? '12px' : '16px' }}>
      {exercises.map((ex, idx) => {
        const isChecked = !!checkedMap[ex.id];
        const correct = isChecked && isExerciseCorrect(ex);
        const pickedIndices = orderedTokenIndices[ex.id] ?? [];
        const hasAttempt =
          ex.type === 'sentence-order'
            ? pickedIndices.length > 0
            : Boolean(selectedOptions[ex.id]);

        return (
          <div
            key={ex.id}
            className="editorial-card"
            style={{
              padding: compact ? '14px 16px' : '18px 22px',
              borderColor: isChecked
                ? correct
                  ? 'var(--jade-border)'
                  : 'var(--cinnabar-border)'
                : 'var(--border-light)',
              background: isChecked
                ? correct
                  ? '#f8fcfa'
                  : '#fffaf9'
                : 'var(--bg-elevated)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                marginBottom: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Câu {idx + 1}
                </span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {ex.promptVi}
                </span>
              </div>

              {ex.questionZh && (
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => speakChinese(ex.questionZh!.replace(/____+/g, ' '))}
                  title="Nghe câu"
                >
                  <Volume2 size={14} />
                </button>
              )}
            </div>

            {ex.contextVi && (
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '6px' }}>
                {ex.contextVi}
              </div>
            )}

            {ex.questionZh && (
              <div
                className="hanzi-sans"
                style={{
                  fontSize: compact ? '17px' : '19px',
                  fontWeight: 600,
                  marginBottom: ex.questionPinyin ? '2px' : '12px',
                  whiteSpace: 'pre-line',
                }}
              >
                {ex.questionZh}
              </div>
            )}

            {ex.questionPinyin && (
              <div
                className="font-mono"
                style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '12px' }}
              >
                {ex.questionPinyin}
              </div>
            )}

            {/* Sentence Order Builder */}
            {ex.type === 'sentence-order' && ex.tokens ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {/* Answer Tray */}
                <div
                  style={{
                    minHeight: '46px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1.5px dashed var(--border-strong)',
                    background: 'var(--bg-paper)',
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}
                >
                  {pickedIndices.length === 0 ? (
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                      Nhấn vào các thẻ từ bên dưới theo đúng trật tự câu tiếng Trung...
                    </span>
                  ) : (
                    pickedIndices.map((tIdx) => (
                      <button
                        key={tIdx}
                        onClick={() => toggleToken(ex, tIdx)}
                        disabled={isChecked}
                        className="hanzi-sans"
                        style={{
                          padding: '6px 12px',
                          borderRadius: '6px',
                          border: '1px solid var(--cinnabar)',
                          background: 'var(--cinnabar-soft)',
                          color: 'var(--cinnabar)',
                          fontWeight: 600,
                          fontSize: '16px',
                          cursor: isChecked ? 'default' : 'pointer',
                        }}
                      >
                        {ex.tokens![tIdx]}
                      </button>
                    ))
                  )}
                </div>

                {/* Available Tokens */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {ex.tokens.map((tok, tIdx) => {
                    const used = pickedIndices.includes(tIdx);
                    return (
                      <button
                        key={tIdx}
                        disabled={used || isChecked}
                        onClick={() => toggleToken(ex, tIdx)}
                        className="hanzi-sans"
                        style={{
                          padding: '6px 13px',
                          borderRadius: '6px',
                          border: '1px solid var(--border-strong)',
                          background: used ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                          color: used ? 'transparent' : 'var(--text-ink)',
                          fontWeight: 600,
                          fontSize: '16px',
                          cursor: used || isChecked ? 'default' : 'pointer',
                        }}
                      >
                        {tok}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Options Grid */
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                  gap: '8px',
                }}
              >
                {(ex.options ?? []).map((opt, oIdx) => {
                  const chosen = selectedOptions[ex.id] === opt;
                  const isAnswerOpt =
                    normalizeAnswer(opt) === normalizeAnswer(ex.answer) || opt.trim() === ex.answer.trim();

                  let borderColor = chosen ? 'var(--cinnabar)' : 'var(--border-light)';
                  let bg = chosen ? 'var(--cinnabar-soft)' : 'var(--bg-paper)';
                  if (isChecked) {
                    if (isAnswerOpt) {
                      borderColor = 'var(--jade)';
                      bg = 'var(--jade-soft)';
                    } else if (chosen && !isAnswerOpt) {
                      borderColor = 'var(--cinnabar)';
                      bg = 'var(--cinnabar-soft)';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={isChecked}
                      onClick={() => setSelectedOptions((prev) => ({ ...prev, [ex.id]: opt }))}
                      className="hanzi-sans"
                      style={{
                        padding: '10px 13px',
                        borderRadius: '7px',
                        border: `1.5px solid ${borderColor}`,
                        background: bg,
                        textAlign: 'left',
                        fontSize: '15px',
                        fontWeight: 500,
                        cursor: isChecked ? 'default' : 'pointer',
                        color: 'var(--text-ink)',
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Action / Feedback Row */}
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              {!isChecked ? (
                <button
                  className="btn btn-outline btn-sm"
                  disabled={!hasAttempt}
                  onClick={() => handleCheckSingle(ex)}
                >
                  <HelpCircle size={14} /> Kiểm tra đáp án
                </button>
              ) : (
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      fontWeight: 700,
                      fontSize: '13.5px',
                      color: correct ? 'var(--jade)' : 'var(--cinnabar)',
                    }}
                  >
                    {correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    {correct ? 'Chính xác!' : `Chưa đúng — Đáp án chuẩn: ${ex.answer}`}
                    {/[\u4e00-\u9fff]/.test(ex.answer) && (
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => speakChinese(ex.answer)}
                        style={{ padding: '2px 6px' }}
                      >
                        <Volume2 size={13} /> Nghe
                      </button>
                    )}
                  </div>
                  <div style={{ marginTop: '4px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {ex.explanationVi}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Summary Footer */}
      {!compact && exercises.length > 1 && (
        <div
          className="editorial-card"
          style={{
            padding: '14px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: 600 }}>
            Kết quả hiện tại:{' '}
            <span style={{ color: 'var(--jade)' }}>
              {correctSoFar} / {exercises.length} câu đúng
            </span>{' '}
            ({checkedCount}/{exercises.length} câu đã chấm)
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-outline btn-sm" onClick={handleResetAll}>
              <RotateCcw size={14} /> Làm lại từ đầu
            </button>
            <button className="btn btn-primary btn-sm" onClick={handleCheckAll}>
              <CheckCircle2 size={14} /> Chấm toàn bộ & Lưu điểm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
