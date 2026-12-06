export type PartOfSpeechCode =
  | 'dt.'     // danh từ (名词)
  | 'đgt.'    // động từ (动词)
  | 'tt.'     // tính từ (形容词)
  | 'đt.'     // đại từ (代词)
  | 'phó.'    // phó từ (副词)
  | 'giới.'   // giới từ (介词)
  | 'liên.'   // liên từ (连词)
  | 'trợ.'    // trợ từ (助词)
  | 'số.'     // từ chỉ số đếm (数词)
  | 'lượng.'  // lượng từ (量词)
  | 'sl.'     // từ chỉ số lượng (数量词)
  | 'ct.'     // từ cảm thán (叹词)
  | 'tượng.'  // từ tượng thanh (拟声词)
  | 'đtnn.'   // động từ năng nguyện (能愿动词)
  | 'ttố.'    // tiền tố (前缀)
  | 'htố.'    // hậu tố (后缀)
  | 'cụm.'    // cụm từ giao tiếp cố định (như 你好, 不客气, 没关系)
  | 'dtr.';   // danh từ riêng (专有名词)

export type GrammarCategory =
  | 'sentence-order'
  | 'verbs-modals'
  | 'particles'
  | 'numbers-time-money'
  | 'pronouns-questions'
  | 'prepositions-space'
  | 'clauses';

export interface VocabCollocation {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
}

export interface VocabItem {
  id: string;              // e.g. 'l1-w1'
  lessonId: number;        // 1..15
  dialogueIndex?: number;  // 1, 2, or 3
  hanzi: string;           // e.g. '你好'
  pinyin: string;          // e.g. 'nǐ hǎo'
  pinyinPlain: string;     // ASCII lowercase without tones, e.g. 'ni hao'
  tones: number[];         // tone per syllable: 1..4, or 0 for neutral tone
  pos: PartOfSpeechCode;
  meaningVi: string;       // textbook Vietnamese meaning
  hanViet?: string;        // Sino-Vietnamese reading, e.g. 'NHĨ HẢO'
  isExtra?: boolean;       // true if marked with ★ (từ vượt khung HSK 1)
  isProperNoun?: boolean;  // true if 专有名词 Danh từ riêng
  memoryTipVi?: string;    // chiết tự bộ thủ, lưu ý phát âm, hoặc mẹo ghi nhớ sâu
  collocations?: VocabCollocation[];
  example: {
    hanzi: string;
    pinyin: string;
    meaningVi: string;
  };
}

export interface DialogueLine {
  speakerId: string;
  speakerZh: string;
  speakerVi: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
}

export interface XiaoyuTip {
  title: string;
  contentVi: string;
  examples?: { hanzi: string; pinyin: string; meaningVi: string }[];
}

export interface DialogueSection {
  id: string;              // e.g. 'l1-d1'
  index: number;           // 1, 2, 3
  titleVi: string;         // e.g. 'Bài khoá 1'
  contextZh: string;
  contextVi: string;
  lines: DialogueLine[];
  xiaoyuTips?: XiaoyuTip[];
}

export type ExerciseType =
  | 'multiple-choice'
  | 'fill-blank'
  | 'sentence-order'
  | 'dialogue-complete';

export interface LessonExercise {
  id: string;
  type: ExerciseType;
  promptVi: string;
  questionZh?: string;       // Use '____' for blank if fill-blank or dialogue-complete
  questionPinyin?: string;
  contextVi?: string;
  options?: string[];        // Required for multiple-choice, fill-blank, dialogue-complete
  tokens?: string[];         // Required for sentence-order (shuffled Chinese segments)
  answer: string;            // Exact target string (for sentence-order: joined tokens without spaces)
  explanationVi: string;
}

export interface GrammarFormulaRow {
  label: string;             // e.g. 'Khẳng định', 'Phủ định', 'Nghi vấn'
  pattern: string;           // e.g. 'Chủ ngữ + 是 + Tân ngữ'
  exampleZh: string;
  examplePinyin: string;
  exampleVi: string;
}

export interface GrammarPoint {
  id: string;                // e.g. 'l3-g1'
  lessonId: number;
  index: number;             // 1, 2, 3, 4
  titleZh: string;
  titleVi: string;
  category: GrammarCategory;
  summaryVi: string;         // 1-2 câu tóm tắt cốt lõi
  formulas: GrammarFormulaRow[];
  explanationVi: string;     // Giải thích chuẩn sách + phân tích chuyên sâu
  usageNotesVi: string[];    // Các lưu ý chuyên sâu, trường hợp đặc biệt & lỗi người Việt hay mắc
  examples: {
    hanzi: string;
    pinyin: string;
    meaningVi: string;
  }[];
  miniExercises: LessonExercise[];
}

export interface LessonData {
  id: number;                // 1..15
  unitId: number;            // 1..5
  bookPageStart: number;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  themeTagVi: string;
  estimatedMinutes: number;
  summaryVi: string;
  objectivesVi: string[];
  warmup?: {
    type: 'tongue-twister' | 'warmup';
    titleVi: string;
    subtitleVi?: string;
    contentZh?: string;
    contentPinyin?: string;
    contentVi?: string;
    items?: { zh: string; pinyin: string; vi: string }[];
  };
  vocabulary: VocabItem[];
  dialogues: DialogueSection[];
  grammarPoints: GrammarPoint[];
  exercises: LessonExercise[];
  roleplayTask?: {
    titleVi: string;
    instructionVi: string;
    sampleLines: { speaker: string; zh: string; pinyin: string; vi: string }[];
  };
  easterEgg?: {
    titleZh: string;
    titleVi: string;
    summaryVi: string;
    keyPointsVi: string[];
  };
  unitCheckpoint?: {
    rangeLabel: string;
    canDoStatements: {
      skillZh: string;
      skillVi: string;
      exampleZh: string;
      exampleVi: string;
    }[];
  };
}

export interface UnitMetadata {
  id: number;
  titleVi: string;
  subtitleVi: string;
  lessonIds: number[];
  focusSummaryVi: string;
  accentLabel: string;
}
