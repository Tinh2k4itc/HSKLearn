import { ALL_GRAMMAR_POINTS, ALL_LESSONS, ALL_VOCABULARY } from './curriculumIndex';
import { UNITS_METADATA } from './foundationData';
import { LessonData, UnitMetadata } from '../types/curriculum';

export interface CourseBook {
  slug: string;
  code: string;
  badgeVi: string;
  titleVi: string;
  titleZh: string;
  subtitleVi: string;
  descriptionVi: string;
  status: 'published' | 'coming-soon';
  coverPrimary: string;
  coverSecondary: string;
  sealChar: string;
  lessonsCount: number;
  vocabCount: number;
  grammarCount: number;
  dialoguesCount: number;
  estimatedHours: number;
  units?: UnitMetadata[];
  lessons?: LessonData[];
}

export const COURSES_CATALOG: CourseBook[] = [
  {
    slug: 'new-hsk-1',
    code: 'HSK 3.0 · CẤP 1',
    badgeVi: 'Đang mở học · Đầy đủ 100%',
    titleVi: 'Giáo Trình New HSK 1',
    titleZh: '新HSK教程 1',
    subtitleVi: 'Nhập môn toàn diện Ngữ âm, Chữ Hán, 330 Từ vựng & 44 Chủ điểm Ngữ pháp',
    descriptionVi:
      'Cuốn giáo trình chính thống theo khung chuẩn HSK 3.0 mới nhất gồm 5 chặng – 15 bài học tình huống xoay quanh AI Tiểu Ngữ, lớp học quốc tế và đời sống gia đình tại Bắc Kinh.',
    status: 'published',
    coverPrimary: '#b83025',
    coverSecondary: '#7f1d16',
    sealChar: '壹',
    lessonsCount: ALL_LESSONS.length,
    vocabCount: ALL_VOCABULARY.length,
    grammarCount: ALL_GRAMMAR_POINTS.length,
    dialoguesCount: ALL_LESSONS.reduce((s, l) => s + l.dialogues.length, 0),
    estimatedHours: 36,
    units: UNITS_METADATA,
    lessons: ALL_LESSONS,
  },
  {
    slug: 'new-hsk-2',
    code: 'HSK 3.0 · CẤP 2',
    badgeVi: 'Sắp cập nhật giáo trình',
    titleVi: 'Giáo Trình New HSK 2',
    titleZh: '新HSK教程 2',
    subtitleVi: 'Mở rộng giao tiếp đời sống, công sở, so sánh & bổ ngữ kết quả cơ bản',
    descriptionVi:
      'Tiếp nối New HSK 1 theo chuẩn HSK 3.0 với hơn 470 từ mới mở rộng, hệ thống bổ ngữ thời lượng, câu chữ 把 sơ cấp và hội thoại giao tiếp dài.',
    status: 'coming-soon',
    coverPrimary: '#1f5d54',
    coverSecondary: '#133d37',
    sealChar: '贰',
    lessonsCount: 15,
    vocabCount: 480,
    grammarCount: 45,
    dialoguesCount: 45,
    estimatedHours: 45,
  },
  {
    slug: 'new-hsk-3',
    code: 'HSK 3.0 · CẤP 3',
    badgeVi: 'Sắp cập nhật giáo trình',
    titleVi: 'Giáo Trình New HSK 3',
    titleZh: '新HSK教程 3',
    subtitleVi: 'Hoàn tất Bậc Sơ Cấp (三等九级) · Thành thạo đọc hiểu & giao tiếp độc lập',
    descriptionVi:
      'Chinh phục trọn vẹn Bậc Sơ cấp HSK 3.0, làm chủ từ đồng nghĩa, thành ngữ thông dụng, đoạn văn nghị luận ngắn và kỹ năng phản xạ nghe - nói tự nhiên.',
    status: 'coming-soon',
    coverPrimary: '#294878',
    coverSecondary: '#1a2f52',
    sealChar: '叁',
    lessonsCount: 18,
    vocabCount: 650,
    grammarCount: 50,
    dialoguesCount: 54,
    estimatedHours: 60,
  },
  {
    slug: 'han-ngu-giao-tiep-chuyen-de',
    code: 'CHUYÊN ĐỀ MỞ RỘNG',
    badgeVi: 'Khung giáo trình tuỳ chỉnh',
    titleVi: 'Giáo Trình Khẩu Ngữ & Chuyên Đề',
    titleZh: '实用汉语与专项教材',
    subtitleVi: 'Không gian dành cho các bộ giáo trình PDF tiếp theo bạn tải lên hệ thống',
    descriptionVi:
      'Kiến trúc dữ liệu của nền tảng đã sẵn sàng để nhập thêm bất kỳ bộ giáo trình Hán ngữ, Boya, Msutong hay tài liệu chuyên ngành nào thành các đầu sách độc lập.',
    status: 'coming-soon',
    coverPrimary: '#5c4033',
    coverSecondary: '#3b2820',
    sealChar: '书',
    lessonsCount: 12,
    vocabCount: 360,
    grammarCount: 36,
    dialoguesCount: 36,
    estimatedHours: 30,
  },
];

export function getCourseBySlug(slug: string): CourseBook | undefined {
  return COURSES_CATALOG.find((c) => c.slug === slug);
}
