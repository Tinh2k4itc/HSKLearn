import { PartOfSpeechCode, UnitMetadata } from '../types/curriculum';

export const UNITS_METADATA: UnitMetadata[] = [
  {
    id: 1,
    titleVi: 'Chặng 1 · Nhập Môn Ngữ Âm & Làm Quen Giao Tiếp',
    subtitleVi: 'Bài 1 – Bài 3 · Nền tảng phát âm, chào hỏi lịch nghi, tự giới thiệu tên & quốc tịch',
    lessonIds: [1, 2, 3],
    focusSummaryVi:
      'Làm chủ Pinyin, biến điệu thanh 3 & chữ 不, đại từ kính xưng 您, hậu tố số nhiều 们, trật tự câu cơ bản S-V-O, câu chữ 是, trợ từ sở hữu 的 và câu hỏi 吗.',
    accentLabel: 'Khởi đầu · 01–03',
  },
  {
    id: 2,
    titleVi: 'Chặng 2 · Gia Đình, Con Số, Thời Gian & Liên Lạc',
    subtitleVi: 'Bài 4 – Bài 6 · Nói về thành viên gia đình, tuổi tác, lịch trình ngày tháng & hẹn gặp',
    lessonIds: [4, 5, 6],
    focusSummaryVi:
      'Nắm vững câu chữ 有, hệ thống số đếm & phân biệt 二/两, lượng từ 个/口, cách nói năm-tháng-ngày-thứ, câu vị ngữ danh từ, động từ năng nguyện 会/想, câu liên động & hỏi cách thức với 怎么.',
    accentLabel: 'Kết nối · 04–06',
  },
  {
    id: 3,
    titleVi: 'Chặng 3 · Nhịp Sống Hàng Ngày, Không Gian & Trường Lớp',
    subtitleVi: 'Bài 7 – Bài 9 · Giờ giấc sinh hoạt, nơi làm việc, phương vị từ & kế hoạch học tập',
    lessonIds: [7, 8, 9],
    focusSummaryVi:
      'Diễn đạt giờ-phút (点, 半, 分), trợ từ ngữ khí 吧 & 呢, phương vị từ, giới từ 在, động từ năng nguyện 能, câu tồn hiện, quy tắc vàng "Thời gian trước - Nơi chốn sau - Động từ cuối" và số thứ tự 第.',
    accentLabel: 'Không gian · 07–09',
  },
  {
    id: 4,
    titleVi: 'Chặng 4 · Mua Sắm, Hành Động Tiếp Diễn & Thời Tiết',
    subtitleVi: 'Bài 10 – Bài 12 · Mặc cả mua bán, đời sống sinh viên đại học, thời tiết & sức khoẻ',
    lessonIds: [10, 11, 12],
    focusSummaryVi:
      'Đơn vị tiền tệ 块/元, câu vị ngữ tính từ (không dùng 是!), câu hỏi chính phản V不V, thể tiếp diễn 在/正在…呢, động từ năng nguyện 要, câu phi chủ vị, trợ từ ngữ khí 了 (1) & cấu trúc cảm thán 太……了.',
    accentLabel: 'Đời sống · 10–12',
  },
  {
    id: 5,
    titleVi: 'Chặng 5 · Ẩm Thực, Trải Nghiệm Đã Qua & Lên Đường',
    subtitleVi: 'Bài 13 – Bài 15 · Gọi món tại quán, kể chuyện quá khứ, văn hoá tiếp khách & ra sân bay',
    lessonIds: [13, 14, 15],
    focusSummaryVi:
      'Động từ năng nguyện 可以, giảm nhẹ ngữ khí với V+一下, câu hai tân ngữ với 给, trợ từ động thái 了 (2), cấu trúc đặc biệt của từ li hợp (睡觉, 做饭), phó từ phạm vi 都 & câu ghép đẳng lập ……，还/也…….',
    accentLabel: 'Thành thạo · 13–15',
  },
];

export const POS_LABELS: Record<PartOfSpeechCode, { zh: string; vi: string }> = {
  'dt.': { zh: '名词', vi: 'Danh từ' },
  'đgt.': { zh: '动词', vi: 'Động từ' },
  'tt.': { zh: '形容词', vi: 'Tính từ' },
  'đt.': { zh: '代词', vi: 'Đại từ' },
  'phó.': { zh: '副词', vi: 'Phó từ' },
  'giới.': { zh: '介词', vi: 'Giới từ' },
  'liên.': { zh: '连词', vi: 'Liên từ' },
  'trợ.': { zh: '助词', vi: 'Trợ từ' },
  'số.': { zh: '数词', vi: 'Từ chỉ số đếm' },
  'lượng.': { zh: '量词', vi: 'Lượng từ' },
  'sl.': { zh: '数量词', vi: 'Từ chỉ số lượng' },
  'ct.': { zh: '叹词', vi: 'Từ cảm thán' },
  'tượng.': { zh: '拟声词', vi: 'Từ tượng thanh' },
  'đtnn.': { zh: '能愿动词', vi: 'Động từ năng nguyện' },
  'ttố.': { zh: '前缀', vi: 'Tiền tố' },
  'htố.': { zh: '后缀', vi: 'Hậu tố' },
  'cụm.': { zh: '常用语', vi: 'Cụm giao tiếp' },
  'dtr.': { zh: '专有名词', vi: 'Danh từ riêng' },
};

export interface CharacterProfile {
  id: string;
  nameZh: string;
  namePinyin: string;
  nameVi: string;
  scene: 'ai' | 'overseas' | 'china';
  roleVi: string;
  bioVi: string;
  avatarText: string;
  badgeColor: string;
}

export const TEXTBOOK_CHARACTERS: CharacterProfile[] = [
  {
    id: 'xiaoyu',
    nameZh: 'AI小语',
    namePinyin: 'AI Xiǎoyǔ',
    nameVi: 'AI Tiểu Ngữ',
    scene: 'ai',
    roleVi: 'Trợ giảng AI thông minh',
    bioVi: 'Nhân vật linh hồn kết nối giáo trình với người học qua các chuyên mục "Tiểu Ngữ giúp sức", "Lớp học của Tiểu Ngữ" và "Món quà của Tiểu Ngữ".',
    avatarText: '语',
    badgeColor: '#C83E31',
  },
  {
    id: 'wang_yifei',
    nameZh: '王一飞',
    namePinyin: 'Wáng Yìfēi',
    nameVi: 'Vương Nhất Phi',
    scene: 'overseas',
    roleVi: 'Giảng viên tiếng Trung (Bắc Kinh, ~30 tuổi)',
    bioVi: 'Giảng viên tiếng Trung Quốc quốc tế được cử sang giảng dạy tại một trường đại học ở nước ngoài.',
    avatarText: '飞',
    badgeColor: '#9A3412',
  },
  {
    id: 'bai_jiayue',
    nameZh: '白家月',
    namePinyin: 'Bái Jiāyuè',
    nameVi: 'Bạch Gia Nguyệt',
    scene: 'overseas',
    roleVi: 'Sinh viên người Pháp (>20 tuổi)',
    bioVi: 'Sinh viên đại học ở nước ngoài, theo học lớp tiếng Trung của cô Vương Nhất Phi.',
    avatarText: '月',
    badgeColor: '#236B62',
  },
  {
    id: 'anni',
    nameZh: '安妮',
    namePinyin: 'Ānnī',
    nameVi: 'Annie',
    scene: 'overseas',
    roleVi: 'Sinh viên người Canada (>20 tuổi)',
    bioVi: 'Bạn cùng lớp tiếng Trung với Bạch Gia Nguyệt và Trần Thiên Trung.',
    avatarText: '安',
    badgeColor: '#355996',
  },
  {
    id: 'chen_tianzhong',
    nameZh: '陈天中',
    namePinyin: 'Chén Tiānzhōng',
    nameVi: 'Trần Thiên Trung',
    scene: 'overseas',
    roleVi: 'Sinh viên người Thái Lan (>20 tuổi)',
    bioVi: 'Nam sinh viên năng động trong lớp tiếng Trung của cô Vương Nhất Phi.',
    avatarText: '中',
    badgeColor: '#7C4D2B',
  },
  {
    id: 'li_wen',
    nameZh: '李文',
    namePinyin: 'Lǐ Wén',
    nameVi: 'Lý Văn',
    scene: 'overseas',
    roleVi: 'Du học sinh Trung Quốc ngành Y (>20 tuổi)',
    bioVi: 'Người Bắc Kinh, du học ngành Y cùng trường đại học và là bạn thân của Bạch Gia Nguyệt, Annie, Trần Thiên Trung.',
    avatarText: '文',
    badgeColor: '#1E4E5F',
  },
  {
    id: 'wang_yixue',
    nameZh: '王一雪',
    namePinyin: 'Wáng Yìxuě',
    nameVi: 'Vương Nhất Tuyết',
    scene: 'china',
    roleVi: 'Nhân viên văn phòng tại Bắc Kinh (>30 tuổi)',
    bioVi: 'Chị họ của Vương Nhất Phi, làm việc tại chi nhánh Bắc Kinh của một công ty đa quốc gia.',
    avatarText: '雪',
    badgeColor: '#8B3A62',
  },
  {
    id: 'liu_ming',
    nameZh: '刘明',
    namePinyin: 'Liú Míng',
    nameVi: 'Lưu Minh',
    scene: 'china',
    roleVi: 'Bác sĩ tại Bắc Kinh (~40 tuổi)',
    bioVi: 'Chồng của Vương Nhất Tuyết, bác sĩ làm việc tại bệnh viện ở Bắc Kinh.',
    avatarText: '明',
    badgeColor: '#2A6F68',
  },
  {
    id: 'liu_xiaoxue',
    nameZh: '刘小雪',
    namePinyin: 'Liú Xiǎoxuě',
    nameVi: 'Lưu Tiểu Tuyết',
    scene: 'china',
    roleVi: 'Học sinh tiểu học (12 tuổi)',
    bioVi: 'Con gái lớn của bác sĩ Lưu Minh và Vương Nhất Tuyết.',
    avatarText: '小',
    badgeColor: '#B45309',
  },
  {
    id: 'liu_xiaoming',
    nameZh: '刘小明',
    namePinyin: 'Liú Xiǎomíng',
    nameVi: 'Lưu Tiểu Minh',
    scene: 'china',
    roleVi: 'Học sinh mẫu giáo (5 tuổi)',
    bioVi: 'Con trai út đáng yêu của Lưu Minh và Vương Nhất Tuyết.',
    avatarText: '明',
    badgeColor: '#4D7C0F',
  },
  {
    id: 'yang_tongle',
    nameZh: '杨同乐',
    namePinyin: 'Yáng Tónglè',
    nameVi: 'Dương Đồng Lạc',
    scene: 'china',
    roleVi: 'Đồng nghiệp người Thượng Hải (>30 tuổi)',
    bioVi: 'Đồng nghiệp cùng văn phòng với Vương Nhất Tuyết tại Bắc Kinh.',
    avatarText: '乐',
    badgeColor: '#5B4B8A',
  },
];

export interface ClassroomPhrase {
  role: 'teacher' | 'student';
  hanzi: string;
  pinyin: string;
  meaningVi: string;
}

export const CLASSROOM_PHRASES: ClassroomPhrase[] = [
  { role: 'teacher', hanzi: '现在上课。', pinyin: 'Xiànzài shàngkè.', meaningVi: 'Chúng ta vào học nhé.' },
  { role: 'teacher', hanzi: '请打开书，第1页。', pinyin: 'Qǐng dǎkāi shū, dì yī yè.', meaningVi: 'Các em mở sách, trang số 1.' },
  { role: 'teacher', hanzi: '今天学习第一课。', pinyin: 'Jīntiān xuéxí dì yī kè.', meaningVi: 'Hôm nay chúng ta học bài 1.' },
  { role: 'teacher', hanzi: '这是什么？', pinyin: 'Zhè shì shénme?', meaningVi: 'Đây là cái gì?' },
  { role: 'teacher', hanzi: '请跟我读。', pinyin: 'Qǐng gēn wǒ dú.', meaningVi: 'Hãy đọc theo thầy/cô.' },
  { role: 'teacher', hanzi: '请你读。', pinyin: 'Qǐng nǐ dú.', meaningVi: 'Mời em đọc.' },
  { role: 'teacher', hanzi: '请再读一遍。', pinyin: 'Qǐng zài dú yí biàn.', meaningVi: 'Mời em đọc lại một lần nữa.' },
  { role: 'teacher', hanzi: '请你问，他回答。', pinyin: 'Qǐng nǐ wèn, tā huídá.', meaningVi: 'Mời em đặt câu hỏi, bạn ấy trả lời.' },
  { role: 'teacher', hanzi: '请坐。', pinyin: 'Qǐng zuò.', meaningVi: 'Mời ngồi.' },
  { role: 'teacher', hanzi: '下课。', pinyin: 'Xiàkè.', meaningVi: 'Tan học.' },
  { role: 'student', hanzi: '请再说一遍。', pinyin: 'Qǐng zài shuō yí biàn.', meaningVi: 'Xin thầy/cô nói lại một lần nữa.' },
  { role: 'student', hanzi: '请再读一遍。', pinyin: 'Qǐng zài dú yí biàn.', meaningVi: 'Xin thầy/cô đọc lại một lần nữa.' },
  { role: 'student', hanzi: '老师，请慢点儿说。', pinyin: 'Lǎoshī, qǐng màn diǎnr shuō.', meaningVi: 'Thưa thầy/cô, xin nói chậm một chút.' },
  { role: 'student', hanzi: '这个是什么意思？', pinyin: 'Zhège shì shénme yìsi?', meaningVi: 'Cái này có nghĩa là gì ạ?' },
];

export const TONE_GUIDE = [
  {
    tone: 1,
    nameVi: 'Thanh 1 (Âm bình)',
    pitch: '55 · Cao và bằng phẳng',
    mark: 'ˉ (ā)',
    color: 'var(--tone-1)',
    sampleZh: '妈',
    samplePinyin: 'mā',
    sampleVi: 'mẹ',
    tipVi: 'Giữ giọng cao, đều và ngân ngang từ đầu đến cuối, không hạ giọng.',
  },
  {
    tone: 2,
    nameVi: 'Thanh 2 (Dương bình)',
    pitch: '35 · Đi lên dứt khoát',
    mark: 'ˊ (á)',
    color: 'var(--tone-2)',
    sampleZh: '麻',
    samplePinyin: 'má',
    sampleVi: 'cây gai / tê',
    tipVi: 'Đưa giọng từ tầm trung vút lên cao giống như khi hỏi "Hả?" trong tiếng Việt.',
  },
  {
    tone: 3,
    nameVi: 'Thanh 3 (Thượng thanh)',
    pitch: '214 · Trầm xuống rồi vòng lên',
    mark: 'ˇ (ǎ)',
    color: 'var(--tone-3)',
    sampleZh: '马',
    samplePinyin: 'mǎ',
    sampleVi: 'con ngựa',
    tipVi: 'Hạ giọng xuống thấp rồi lượn lên. Khi đứng trước âm tiết khác (bán thượng thanh), chỉ đọc phần trầm 21.',
  },
  {
    tone: 4,
    nameVi: 'Thanh 4 (Khứ thanh)',
    pitch: '51 · Từ cao chém mạnh xuống',
    mark: 'ˋ (à)',
    color: 'var(--tone-4)',
    sampleZh: '骂',
    samplePinyin: 'mà',
    sampleVi: 'mắng',
    tipVi: 'Phát âm dứt khoát, mạnh và ngắn từ cao nhất rơi thẳng xuống thấp.',
  },
  {
    tone: 0,
    nameVi: 'Thanh nhẹ (Khinh thanh)',
    pitch: 'Nhẹ · Ngắn · Phụ thuộc âm trước',
    mark: 'không dấu (a)',
    color: 'var(--tone-0)',
    sampleZh: '吗',
    samplePinyin: 'ma',
    sampleVi: 'trợ từ nghi vấn',
    tipVi: 'Đọc lướt nhẹ bằng khoảng 1/2 độ dài âm tiết bình thường (như 妈妈 māma, 谢谢 xièxie, 桌子 zhuōzi).',
  },
];

export const TONE_SANDHI_RULES = [
  {
    title: '1. Biến điệu hai thanh 3 đi liền (3 + 3 → 2 + 3)',
    explanation:
      'Khi hai âm tiết thanh 3 đứng sát nhau, âm tiết thứ nhất đổi sang đọc như thanh 2, nhưng khi viết Pinyin vẫn giữ nguyên dấu thanh 3 gốc.',
    examples: [
      { zh: '你好', written: 'nǐ hǎo', spoken: 'ní hǎo', vi: 'xin chào' },
      { zh: '很好', written: 'hěn hǎo', spoken: 'hén hǎo', vi: 'rất khoẻ / rất tốt' },
      { zh: '水果', written: 'shuǐguǒ', spoken: 'shuíguǒ', vi: 'hoa quả, trái cây' },
      { zh: '可以', written: 'kěyǐ', spoken: 'kéyǐ', vi: 'có thể' },
    ],
  },
  {
    title: '2. Biến điệu của “不” (bù + thanh 4 → bú)',
    explanation:
      'Bình thường “不” mang thanh 4 (bù). Khi đứng trước một âm tiết mang thanh 4 khác, “不” biến điệu thành thanh 2 (bú) để phát âm mượt mà.',
    examples: [
      { zh: '不是', written: 'bú shì', spoken: 'bú shì', vi: 'không phải là' },
      { zh: '不客气', written: 'bú kèqi', spoken: 'bú kèqi', vi: 'đừng khách sáo' },
      { zh: '不要', written: 'búyào', spoken: 'búyào', vi: 'đừng / không cần' },
      { zh: '不好 (trước T1/2/3)', written: 'bù hǎo', spoken: 'bù hǎo', vi: 'không tốt (giữ nguyên bù)' },
    ],
  },
  {
    title: '3. Biến điệu của “一” (yī → yí / yì)',
    explanation:
      'Khi đếm số hoặc chỉ thứ tự (第一), “一” đọc thanh 1 (yī). Khi đứng trước thanh 4 đổi thành thanh 2 (yí); khi đứng trước thanh 1, 2, 3 đổi thành thanh 4 (yì).',
    examples: [
      { zh: '一下', written: 'yíxià', spoken: 'yíxià', vi: 'một chút (trước thanh 4)' },
      { zh: '一半', written: 'yíbàn', spoken: 'yíbàn', vi: 'một nửa (trước thanh 4)' },
      { zh: '一杯茶', written: 'yìbēi chá', spoken: 'yìbēi chá', vi: 'một cốc trà (trước thanh 1)' },
      { zh: '一点儿', written: 'yìdiǎnr', spoken: 'yìdiǎnr', vi: 'một ít (trước thanh 3)' },
    ],
  },
];

export const STROKE_RULES = [
  { rule: '1. Ngang trước, sổ sau (先横后竖)', sample: '十 · 干', detail: 'Viết nét ngang (一) trước rồi mới viết nét sổ (丨) cắt qua.' },
  { rule: '2. Phẩy trước, mác sau (先撇后捺)', sample: '人 · 八 · 大', detail: 'Viết nét phẩy sang trái (丿) trước, nét mác sang phải (㇏) sau để giữ thăng bằng.' },
  { rule: '3. Trên trước, dưới sau (从上到下)', sample: '三 · 二 · 李', detail: 'Các bộ phận phía trên viết trước, phía dưới viết sau.' },
  { rule: '4. Trái trước, phải sau (从左到右)', sample: '你 · 好 · 吗', detail: 'Với chữ kết cấu trái - phải, viết bộ bên trái trước rồi đến phần bên phải.' },
  { rule: '5. Ngoài trước, trong sau (先外后内)', sample: '月 · 同 · 问', detail: 'Viết khung bao phía ngoài trước, sau đó điền các nét bên trong.' },
  { rule: '6. Vào trước, đóng sau (先里后封口)', sample: '国 · 回 · 四', detail: 'Với khung kín 4 phía, viết phần bên trong xong mới viết nét ngang đáy đóng khung.' },
  { rule: '7. Giữa trước, hai bên sau (先中间后两边)', sample: '小 · 水', detail: 'Khi có trục đối xứng ở giữa, viết nét trụ giữa trước rồi mới chấm/phẩy hai bên.' },
];

export interface GrammarContrastPair {
  id: string;
  title: string;
  subtitle: string;
  items: {
    term: string;
    usage: string;
    exampleZh: string;
    examplePinyin: string;
    exampleVi: string;
  }[];
  pitfallVi: string;
}

export const GRAMMAR_CONTRASTS: GrammarContrastPair[] = [
  {
    id: 'er-vs-liang',
    title: 'Phân biệt “二” (èr) và “两” (liǎng)',
    subtitle: 'Cùng nghĩa là số 2 nhưng vị trí dùng hoàn toàn khác nhau',
    items: [
      {
        term: '二 (èr)',
        usage: 'Dùng khi đếm số, đọc số điện thoại/phòng, số thứ tự (第二), số hàng chục/đơn vị (十二, 二十).',
        exampleZh: '十二月二十二号 / 第二课',
        examplePinyin: 'shí’èr yuè èrshí’èr hào / dì-èr kè',
        exampleVi: 'Ngày 22 tháng 12 / Bài thứ hai',
      },
      {
        term: '两 (liǎng)',
        usage: 'Dùng trước LƯỢNG TỪ (个, 口, 本, 杯, 块, 点...) và trước 百/千 khi chỉ số lượng "hai cái/hai người".',
        exampleZh: '我有两个孩子。 / 两点半',
        examplePinyin: 'Wǒ yǒu liǎng gè háizi. / liǎng diǎn bàn',
        exampleVi: 'Chị có hai người con. / 2 giờ rưỡi',
      },
    ],
    pitfallVi: 'Tuyệt đối KHÔNG nói "二个孩子" hay "二点", phải dùng "两个孩子" và "两点"!',
  },
  {
    id: 'bu-vs-mei',
    title: 'Phân biệt phủ định “不” (bù) và “没 / 没有” (méi)',
    subtitle: 'Phủ định ý chí/hiện tại/tương lai vs. Phủ định sở hữu & hành động quá khứ',
    items: [
      {
        term: '不 (bù)',
        usage: 'Phủ định hiện tại, tương lai, thói quen, tính chất (tính từ), câu chữ 是 và động từ năng nguyện (不想, 不会, 不能).',
        exampleZh: '我不是法国人，明天我不去学校。',
        examplePinyin: 'Wǒ bú shì Fǎguó rén, míngtiān wǒ bú qù xuéxiào.',
        exampleVi: 'Mình không phải người Pháp, ngày mai mình không đến trường.',
      },
      {
        term: '没 / 没有 (méi)',
        usage: '1) Duy nhất dùng để phủ định động từ “有” (没有). 2) Phủ định hành động ĐÃ KHÔNG XẢY RA trong quá khứ (và phải bỏ 了!).',
        exampleZh: '我没有姐姐。 / 昨天我没看电影。',
        examplePinyin: 'Wǒ méiyǒu jiějie. / Zuótiān wǒ méi kàn diànyǐng.',
        exampleVi: 'Mình không có chị gái. / Hôm qua mình đã không xem phim.',
      },
    ],
    pitfallVi: 'KHÔNG BAO GIỜ nói "不有" (phải là 没有) và KHÔNG dùng "没……了" cùng nhau ("昨天我没去了" là SAI → "昨天我没去")!',
  },
  {
    id: 'modals-hui-neng-keyi',
    title: 'Bộ 3 Động từ năng nguyện: “会” · “能” · “可以”',
    subtitle: 'Cùng dịch là "biết / có thể" nhưng sắc thái khác biệt rõ rệt',
    items: [
      {
        term: '会 (huì)',
        usage: 'Biết làm một kỹ năng nhờ HỌC TẬP, rèn luyện mà thành (nói ngoại ngữ, nấu ăn, lái xe).',
        exampleZh: '我会说中文，也会做中国菜。',
        examplePinyin: 'Wǒ huì shuō Zhōngwén, yě huì zuò Zhōngguó cài.',
        exampleVi: 'Mình biết nói tiếng Trung, cũng biết nấu món Trung Quốc.',
      },
      {
        term: '能 (néng)',
        usage: 'Có năng lực thực tế hoặc điều kiện khách quan cho phép làm việc gì.',
        exampleZh: '明天上午你能来学校吗？',
        examplePinyin: 'Míngtiān shàngwǔ nǐ néng lái xuéxiào ma?',
        exampleVi: 'Sáng mai cậu có thể đến trường được không?',
      },
      {
        term: '可以 (kěyǐ)',
        usage: 'Xin phép hoặc cho phép một cách lịch sự (được phép làm gì, gọi món, mượn đồ).',
        exampleZh: '我可以坐这儿吗？',
        examplePinyin: 'Wǒ kěyǐ zuò zhèr ma?',
        exampleVi: 'Mình có thể ngồi ở đây được không?',
      },
    ],
    pitfallVi: 'Khi nói "biết bơi / biết lái xe / biết nói tiếng Hán" phải dùng 会, không dùng 知道 (知道 chỉ là biết thông tin)!',
  },
  {
    id: 'le1-vs-le2',
    title: 'Phân biệt “了 (1)” cuối câu và “了 (2)” sau động từ',
    subtitle: 'Trợ từ ngữ khí báo sự thay đổi vs. Trợ từ động thái báo hoàn thành',
    items: [
      {
        term: '了 (1) · Ngữ khí (Bài 12)',
        usage: 'Đứng CUỐI CÂU biểu thị tình huống mới xuất hiện hoặc sự thay đổi trạng thái ("...rồi!").',
        exampleZh: '昨天下雪了。 / 天冷了。',
        examplePinyin: 'Zuótiān xià xuě le. / Tiān lěng le.',
        exampleVi: 'Hôm qua tuyết rơi rồi. / Trời trở lạnh rồi.',
      },
      {
        term: '了 (2) · Động thái (Bài 14)',
        usage: 'Đứng NGAY SAU ĐỘNG TỪ (V + 了 + Số lượng + Tân ngữ) biểu thị hành động đã thực hiện/hoàn thành.',
        exampleZh: '我看了一个电影，买了两本书。',
        examplePinyin: 'Wǒ kàn le yí gè diànyǐng, mǎi le liǎng běn shū.',
        exampleVi: 'Mình đã xem một bộ phim và mua hai quyển sách.',
      },
    ],
    pitfallVi: 'Với từ li hợp (như 睡觉, 做饭), “了 (2)” phải chèn vào GIỮA động từ và tân ngữ: 睡了一觉, 吃了早饭 (không nói 睡觉了早饭)!',
  },
  {
    id: 'time-place-order',
    title: 'Trật tự Trạng ngữ Thời gian & Nơi chốn (Ngược hẳn tiếng Việt!)',
    subtitle: 'Quy tắc khung xương sống của câu tiếng Trung (Bài 7, 8, 9)',
    items: [
      {
        term: 'Tiếng Việt',
        usage: 'Động từ thường đi trước, nơi chốn và thời gian đặt ở cuối câu.',
        exampleZh: '(Đối chiếu tư duy tiếng Việt)',
        examplePinyin: 'S + V + [Nơi chốn] + [Thời gian]',
        exampleVi: 'Mình [học tiếng Trung] [ở trường] [vào sáng mai].',
      },
      {
        term: 'Tiếng Trung chuẩn',
        usage: 'Chủ ngữ + [THỜI GIAN] + [Ở + NƠI CHỐN] + [ĐỘNG TỪ + TÂN NGỮ] (Thời gian cũng có thể lên đầu câu).',
        exampleZh: '我明天上午在学校学习中文。',
        examplePinyin: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí Zhōngwén.',
        exampleVi: 'Chủ ngữ (我) + Thời gian (明天上午) + Nơi chốn (在学校) + Động từ (学习中文).',
      },
    ],
    pitfallVi: 'Người Việt rất hay dịch từng chữ thành "我学习在学校明天上午" — đây là lỗi sai nghiêm trọng nhất ở cấp HSK 1!',
  },
  {
    id: 'yidianr-vs-youdianr',
    title: 'Phân biệt “一点儿” và “有点儿” (Bài 12)',
    subtitle: 'Định lượng trước danh từ vs. Phó từ chỉ mức độ trước tính từ',
    items: [
      {
        term: '一点儿 (yìdiǎnr)',
        usage: 'Đứng TRƯỚC DANH TỪ chỉ "một chút, một ít" đồ vật/thức uống.',
        exampleZh: '我想喝一点儿水。',
        examplePinyin: 'Wǒ xiǎng hē yìdiǎnr shuǐ.',
        exampleVi: 'Mình muốn uống một chút nước.',
      },
      {
        term: '有点儿 (yǒudiǎnr)',
        usage: 'Đứng TRƯỚC TÍNH TỪ ("hơi..."), thường mang sắc thái chưa hài lòng nhẹ (hơi lạnh, hơi đắt, hơi bận).',
        exampleZh: '今天有点儿冷，这件衣服有点儿贵。',
        examplePinyin: 'Jīntiān yǒudiǎnr lěng, zhè jiàn yīfu yǒudiǎnr guì.',
        exampleVi: 'Hôm nay hơi lạnh, bộ quần áo này hơi đắt.',
      },
    ],
    pitfallVi: 'Không nói "一点儿冷" hay "有点儿水"! Hãy nhớ công thức vàng: 有点儿 + Tính từ | Động từ + 一点儿 + Danh từ.',
  },
];
