import type { LessonData } from '../../types/curriculum';

export const unit1Lessons: LessonData[] = [
  // ==========================================================================
  // LESSON 1: AI小语，你好！ (Xin chào AI Tiểu Ngữ!)
  // ==========================================================================
  {
    id: 1,
    unitId: 1,
    bookPageStart: 1,
    titleZh: 'AI小语，你好！',
    titlePinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
    titleVi: 'Xin chào AI Tiểu Ngữ!',
    themeTagVi: 'Chào hỏi, cảm ơn & tạm biệt',
    estimatedMinutes: 35,
    summaryVi:
      'Làm quen với các mẫu câu giao tiếp lịch sự đầu tiên trong tiếng Trung: chào hỏi thường ngày và trang trọng với đại từ kính xưng “您”, chào tập thể với “大家 / 你们”, nói lời cảm ơn “谢谢 - 不客气” và tạm biệt “再见”.',
    objectivesVi: [
      'Có thể nghe hiểu và sử dụng được ngôn ngữ lịch sự để chào hỏi, cảm ơn và tạm biệt.',
      'Hiểu về nghi thức giao tiếp tiếng Trung Quốc, có thể nghe hiểu và sử dụng được đại từ nhân xưng ngôi thứ hai mang tính trang trọng “您”.',
    ],
    warmup: {
      type: 'tongue-twister',
      titleVi: 'Cùng đọc bài vè (跟读绕口令)',
      subtitleVi: 'Luyện phân biệt 4 thanh điệu tiếng Trung qua âm tiết “ma”',
      contentZh: '妈种麻，我放马。\n马吃麻，妈骂马。',
      contentPinyin: 'Mā zhòng má, wǒ fàng mǎ.\nMǎ chī má, mā mà mǎ.',
      contentVi: 'Mẹ trồng cây gai, tôi thả ngựa.\nNgựa ăn cây gai, mẹ mắng ngựa.',
      items: [
        {
          zh: '妈种麻，我放马。',
          pinyin: 'Mā zhòng má, wǒ fàng mǎ.',
          vi: 'Mẹ trồng cây gai, tôi thả ngựa.',
        },
        {
          zh: '马吃麻，妈骂马。',
          pinyin: 'Mǎ chī má, mā mà mǎ.',
          vi: 'Ngựa ăn cây gai, mẹ mắng ngựa.',
        },
      ],
    },
    vocabulary: [
      // --- Bài khoá 1 ---
      {
        id: 'l1-w1',
        lessonId: 1,
        dialogueIndex: 1,
        hanzi: '你好',
        pinyin: 'nǐ hǎo',
        pinyinPlain: 'ni hao',
        tones: [3, 3],
        pos: 'cụm.',
        meaningVi: 'xin chào, chào bạn',
        hanViet: 'NHĨ HẢO',
        memoryTipVi:
          'Ghép từ 你 (bạn) + 好 (tốt lành): chúc đối phương tốt lành. Lưu ý biến điệu: hai thanh 3 đi liền nhau, chữ 你 đọc thành thanh 2 là “ní hǎo” nhưng khi viết Pinyin vẫn giữ dấu thanh 3 gốc.',
        collocations: [
          {
            hanzi: '老师，你好！',
            pinyin: 'Lǎoshī, nǐ hǎo!',
            meaningVi: 'Chào thầy/cô!',
          },
          {
            hanzi: '你好，小语！',
            pinyin: 'Nǐ hǎo, Xiǎoyǔ!',
            meaningVi: 'Chào Tiểu Ngữ!',
          },
        ],
        example: {
          hanzi: 'AI小语，你好！',
          pinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
          meaningVi: 'Xin chào AI Tiểu Ngữ!',
        },
      },
      {
        id: 'l1-w2',
        lessonId: 1,
        dialogueIndex: 1,
        hanzi: '王老师',
        pinyin: 'Wáng lǎoshī',
        pinyinPlain: 'wang laoshi',
        tones: [2, 3, 1],
        pos: 'dtr.',
        meaningVi: 'cô Vương',
        hanViet: 'VƯƠNG LÃO SƯ',
        isProperNoun: true,
        memoryTipVi:
          '王 (Vương - vua, một trong những họ phổ biến nhất Trung Quốc, gồm 3 nét ngang nối bởi 1 nét sổ) + 老师 (giáo viên). Trong tiếng Trung, Họ luôn đứng TRƯỚC chức danh/nghề nghiệp: 王老师 (cô/thầy Vương), không nói *老师王.',
        collocations: [
          {
            hanzi: '王老师好',
            pinyin: 'Wáng lǎoshī hǎo',
            meaningVi: 'Chào cô Vương',
          },
          {
            hanzi: '王老师，再见！',
            pinyin: 'Wáng lǎoshī, zàijiàn!',
            meaningVi: 'Tạm biệt cô Vương!',
          },
        ],
        example: {
          hanzi: '王老师，你好！',
          pinyin: 'Wáng lǎoshī, nǐ hǎo!',
          meaningVi: 'Chào cô Vương!',
        },
      },
      // --- Bài khoá 2 ---
      {
        id: 'l1-w3',
        lessonId: 1,
        dialogueIndex: 2,
        hanzi: '大家',
        pinyin: 'dàjiā',
        pinyinPlain: 'dajia',
        tones: [4, 1],
        pos: 'đt.',
        meaningVi: 'mọi người',
        hanViet: 'ĐẠI GIA',
        memoryTipVi:
          '大 (đại - to lớn, hình người dang rộng hai tay) + 家 (gia - nhà, bộ Miên 宀 mái nhà bên trên bộ Thỉ 豕). “Cả nhà lớn” chính là tất cả mọi người đang có mặt.',
        collocations: [
          {
            hanzi: '大家好',
            pinyin: 'dàjiā hǎo',
            meaningVi: 'chào mọi người / chào cả lớp',
          },
          {
            hanzi: '谢谢大家',
            pinyin: 'xièxie dàjiā',
            meaningVi: 'cảm ơn mọi người',
          },
        ],
        example: {
          hanzi: '大家好！我是王老师。',
          pinyin: 'Dàjiā hǎo! Wǒ shì Wáng lǎoshī.',
          meaningVi: 'Chào mọi người! Cô là cô Vương.',
        },
      },
      {
        id: 'l1-w4',
        lessonId: 1,
        dialogueIndex: 2,
        hanzi: '好',
        pinyin: 'hǎo',
        pinyinPlain: 'hao',
        tones: [3],
        pos: 'tt.',
        meaningVi: 'tốt, khoẻ',
        hanViet: 'HẢO',
        memoryTipVi:
          'Chữ hội ý kinh điển: bên trái là bộ Nữ 女 (người mẹ/con gái), bên phải là bộ Tử 子 (đứa con) — mẹ con quây quần bên nhau là điều “tốt đẹp” nhất. Đặt sau đại từ/danh từ chỉ người để tạo lời chào (老师好, 大家好).',
        collocations: [
          {
            hanzi: '老师好',
            pinyin: 'lǎoshī hǎo',
            meaningVi: 'chào thầy/cô',
          },
          {
            hanzi: '好学生',
            pinyin: 'hǎo xuéshēng',
            meaningVi: 'học sinh giỏi / ngoan',
          },
        ],
        example: {
          hanzi: '同学们好！',
          pinyin: 'Tóngxuémen hǎo!',
          meaningVi: 'Chào các em học sinh!',
        },
      },
      {
        id: 'l1-w5',
        lessonId: 1,
        dialogueIndex: 2,
        hanzi: '学生',
        pinyin: 'xuéshēng',
        pinyinPlain: 'xuesheng',
        tones: [2, 1],
        pos: 'dt.',
        meaningVi: 'học sinh, sinh viên',
        hanViet: 'HỌC SINH',
        memoryTipVi:
          '学 (học - phía trên có mái che, phía dưới là chữ Tử 子 đứa trẻ đang học bài) + 生 (sinh - mầm cây mọc lên từ đất, người theo học). Lưu ý vận mẫu “ue” khi đi sau “x” thực chất là “üe” (tròn môi: xué).',
        collocations: [
          {
            hanzi: '学生们',
            pinyin: 'xuéshēngmen',
            meaningVi: 'các em học sinh',
          },
          {
            hanzi: '好学生',
            pinyin: 'hǎo xuéshēng',
            meaningVi: 'học sinh ngoan / giỏi',
          },
        ],
        example: {
          hanzi: '学生们，你们好！',
          pinyin: 'Xuéshēngmen, nǐmen hǎo!',
          meaningVi: 'Các em học sinh, chào các em!',
        },
      },
      {
        id: 'l1-w6',
        lessonId: 1,
        dialogueIndex: 2,
        hanzi: '们',
        pinyin: 'men',
        pinyinPlain: 'men',
        tones: [0],
        pos: 'htố.',
        meaningVi: 'dùng sau đại từ nhân xưng hoặc danh từ để chỉ số nhiều',
        hanViet: 'MÔN',
        memoryTipVi:
          'Bộ Nhân đứng 亻 (chỉ người) + chữ Môn 门 (cánh cửa, gợi âm đọc “men”). Luôn đọc thanh nhẹ (khinh thanh) và CHỈ dùng sau đại từ nhân xưng hoặc danh từ chỉ người (你们, 学生们, 同学们).',
        collocations: [
          {
            hanzi: '学生们',
            pinyin: 'xuéshēngmen',
            meaningVi: 'các bạn học sinh',
          },
          {
            hanzi: '同学们',
            pinyin: 'tóngxuémen',
            meaningVi: 'các bạn học / cả lớp',
          },
        ],
        example: {
          hanzi: '同学们，大家好！',
          pinyin: 'Tóngxuémen, dàjiā hǎo!',
          meaningVi: 'Các em học sinh, chào cả lớp!',
        },
      },
      {
        id: 'l1-w7',
        lessonId: 1,
        dialogueIndex: 2,
        hanzi: '老师',
        pinyin: 'lǎoshī',
        pinyinPlain: 'laoshi',
        tones: [3, 1],
        pos: 'dt.',
        meaningVi: 'thầy giáo, cô giáo, giáo viên',
        hanViet: 'LÃO SƯ',
        memoryTipVi:
          '老 (lão - người dày dặn kinh nghiệm) + 师 (sư - bậc thầy chỉ dạy). Không phân biệt giới tính nam hay nữ — cả thầy giáo lẫn cô giáo đều gọi chung là 老师.',
        collocations: [
          {
            hanzi: '老师，您好！',
            pinyin: 'Lǎoshī, nín hǎo!',
            meaningVi: 'Em chào thầy/cô ạ!',
          },
          {
            hanzi: '老师，再见！',
            pinyin: 'Lǎoshī, zàijiàn!',
            meaningVi: 'Em chào tạm biệt thầy/cô ạ!',
          },
        ],
        example: {
          hanzi: '老师，您好！谢谢您！',
          pinyin: 'Lǎoshī, nín hǎo! Xièxie nín!',
          meaningVi: 'Em chào cô ạ! Em cảm ơn cô!',
        },
      },
      {
        id: 'l1-w8',
        lessonId: 1,
        dialogueIndex: 2,
        hanzi: '您',
        pinyin: 'nín',
        pinyinPlain: 'nin',
        tones: [2],
        pos: 'đt.',
        meaningVi: 'ngài, ông, bà... (đại từ nhân xưng ngôi thứ hai thể hiện sự trang trọng)',
        hanViet: 'NẪM',
        memoryTipVi:
          'Bên trên là chữ 你 (bạn), bên dưới đặt thêm bộ Tâm 心 (trái tim): đặt đối phương lên trên trái tim mình để bày tỏ lòng kính trọng! Lưu ý: Không có dạng số nhiều *您们.',
        collocations: [
          {
            hanzi: '您好',
            pinyin: 'nín hǎo',
            meaningVi: 'xin chào ngài / chào thầy cô ạ',
          },
          {
            hanzi: '谢谢您',
            pinyin: 'xièxie nín',
            meaningVi: 'xin cảm ơn ngài / thầy / cô ạ',
          },
        ],
        example: {
          hanzi: '王老师，您好！',
          pinyin: 'Wáng lǎoshī, nín hǎo!',
          meaningVi: 'Em chào cô Vương ạ!',
        },
      },
      {
        id: 'l1-w9',
        lessonId: 1,
        dialogueIndex: 2,
        hanzi: '你们',
        pinyin: 'nǐmen',
        pinyinPlain: 'nimen',
        tones: [3, 0],
        pos: 'đt.',
        meaningVi: 'các bạn, các anh, các chị... (đại từ nhân xưng ngôi thứ hai số nhiều)',
        hanViet: 'NHĨ MÔN',
        memoryTipVi:
          '你 (nǐ - bạn, số ít) + hậu tố 们 (men - chỉ số nhiều) = các bạn. Khi chào từ hai người trở lên, dùng “你们好！” thay vì “你好！”.',
        collocations: [
          {
            hanzi: '你们好',
            pinyin: 'nǐmen hǎo',
            meaningVi: 'chào các bạn',
          },
          {
            hanzi: '谢谢你们',
            pinyin: 'xièxie nǐmen',
            meaningVi: 'cảm ơn các bạn',
          },
        ],
        example: {
          hanzi: '你们好！我是小语。',
          pinyin: 'Nǐmen hǎo! Wǒ shì Xiǎoyǔ.',
          meaningVi: 'Chào các bạn! Mình là Tiểu Ngữ.',
        },
      },
      // --- Bài khoá 3 ---
      {
        id: 'l1-w10',
        lessonId: 1,
        dialogueIndex: 3,
        hanzi: '谢谢',
        pinyin: 'xièxie',
        pinyinPlain: 'xiexie',
        tones: [4, 0],
        pos: 'đgt.',
        meaningVi: 'cảm ơn',
        hanViet: 'TẠ TẠ',
        memoryTipVi:
          'Bộ Ngôn 讠 (lời nói) + 身 (thân mình) + 寸 (tấc, phép tắc): cúi mình dùng lời nói đúng mực để cảm tạ. Âm tiết thứ hai lặp lại đọc thanh nhẹ ngắn gọn: xièxie.',
        collocations: [
          {
            hanzi: '谢谢你',
            pinyin: 'xièxie nǐ',
            meaningVi: 'cảm ơn bạn',
          },
          {
            hanzi: '谢谢老师',
            pinyin: 'xièxie lǎoshī',
            meaningVi: 'cảm ơn thầy/cô',
          },
        ],
        example: {
          hanzi: '谢谢你，小语！',
          pinyin: 'Xièxie nǐ, Xiǎoyǔ!',
          meaningVi: 'Cảm ơn bạn nhé, Tiểu Ngữ!',
        },
      },
      {
        id: 'l1-w11',
        lessonId: 1,
        dialogueIndex: 3,
        hanzi: '不客气',
        pinyin: 'bú kèqi',
        pinyinPlain: 'bu keqi',
        tones: [2, 4, 0],
        pos: 'cụm.',
        meaningVi: 'đừng khách sáo, không cần khách khí',
        hanViet: 'BẤT KHÁCH KHÍ',
        memoryTipVi:
          '不 (không) + 客气 (khách khí/khách sáo). Lưu ý biến điệu quan trọng: chữ 不 vốn mang thanh 4 (bù), nhưng khi đứng trước chữ 客 (kè - thanh 4) phải đọc vút lên thành thanh 2: “bú kèqi”, còn 气 đọc thanh nhẹ.',
        collocations: [
          {
            hanzi: '谢谢！— 不客气！',
            pinyin: 'Xièxie! — Bú kèqi!',
            meaningVi: 'Cảm ơn! — Đừng khách sáo!',
          },
          {
            hanzi: '不用客气',
            pinyin: 'búyòng kèqi',
            meaningVi: 'không cần khách sáo đâu',
          },
        ],
        example: {
          hanzi: '不客气，再见！',
          pinyin: 'Bú kèqi, zàijiàn!',
          meaningVi: 'Đừng khách sáo, tạm biệt nhé!',
        },
      },
      {
        id: 'l1-w12',
        lessonId: 1,
        dialogueIndex: 3,
        hanzi: '同学',
        pinyin: 'tóngxué',
        pinyinPlain: 'tongxue',
        tones: [2, 2],
        pos: 'dt.',
        meaningVi: 'bạn học',
        hanViet: 'ĐỒNG HỌC',
        memoryTipVi:
          '同 (đồng - cùng nhau) + 学 (học - học tập): người học cùng lớp, cùng trường. Giáo viên Trung Quốc cũng rất hay gọi cả lớp một cách thân mật là “同学们” (các em / cả lớp).',
        collocations: [
          {
            hanzi: '同学们',
            pinyin: 'tóngxuémen',
            meaningVi: 'các bạn học / các em học sinh',
          },
          {
            hanzi: '好同学',
            pinyin: 'hǎo tóngxué',
            meaningVi: 'người bạn học tốt',
          },
        ],
        example: {
          hanzi: '同学们，再见！',
          pinyin: 'Tóngxuémen, zàijiàn!',
          meaningVi: 'Tạm biệt các em!',
        },
      },
      {
        id: 'l1-w13',
        lessonId: 1,
        dialogueIndex: 3,
        hanzi: '再见',
        pinyin: 'zàijiàn',
        pinyinPlain: 'zaijian',
        tones: [4, 4],
        pos: 'đgt.',
        meaningVi: 'tạm biệt',
        hanViet: 'TÁI KIẾN',
        memoryTipVi:
          '再 (tái - một lần nữa) + 见 (kiến - gặp gỡ, nhìn thấy): “hẹn gặp lại lần nữa”. Cả hai âm đều mang thanh 4 dứt khoát (zài-jiàn).',
        collocations: [
          {
            hanzi: '老师，再见！',
            pinyin: 'Lǎoshī, zàijiàn!',
            meaningVi: 'Tạm biệt thầy/cô ạ!',
          },
          {
            hanzi: '大家再见',
            pinyin: 'dàjiā zàijiàn',
            meaningVi: 'tạm biệt mọi người',
          },
        ],
        example: {
          hanzi: '王老师，再见！',
          pinyin: 'Wáng lǎoshī, zàijiàn!',
          meaningVi: 'Em chào tạm biệt cô Vương ạ!',
        },
      },
    ],
    dialogues: [
      {
        id: 'l1-d1',
        index: 1,
        titleVi: 'Bài khoá 1',
        contextZh: '开学第一天，在办公室里，王一飞和AI助教小语打招呼。',
        contextVi: 'Ngày đầu tiên đi học, Vương Nhất Phi chào hỏi trợ giảng AI Tiểu Ngữ ở trong văn phòng.',
        lines: [
          {
            speakerId: 'wang-yifei',
            speakerZh: '王一飞',
            speakerVi: 'Vương Nhất Phi',
            hanzi: 'AI小语，你好！',
            pinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
            meaningVi: 'Xin chào AI Tiểu Ngữ!',
          },
          {
            speakerId: 'xiaoyu',
            speakerZh: '小语',
            speakerVi: 'Tiểu Ngữ',
            hanzi: '王老师，你好！',
            pinyin: 'Wáng lǎoshī, nǐ hǎo!',
            meaningVi: 'Chào cô Vương!',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Trật tự gọi tên kèm chức danh: Họ + 老师',
            contentVi:
              'Khi chào giáo viên trong tiếng Trung, luôn đặt Họ đứng trước danh từ “老师” (vd: 王老师 - cô Vương). Ngược với tiếng Việt (“cô Vương”), tiếng Trung tuyệt đối không nói “*老师王”.',
            examples: [
              {
                hanzi: '王老师，你好！',
                pinyin: 'Wáng lǎoshī, nǐ hǎo!',
                meaningVi: 'Chào cô Vương!',
              },
            ],
          },
        ],
      },
      {
        id: 'l1-d2',
        index: 2,
        titleVi: 'Bài khoá 2',
        contextZh: '开学第一天，课堂上，学生们学习打招呼用语。',
        contextVi: 'Ngày đầu tiên đi học, các bạn học sinh học cách diễn đạt chào hỏi tại lớp.',
        lines: [
          {
            speakerId: 'wang-yifei',
            speakerZh: '王一飞',
            speakerVi: 'Vương Nhất Phi',
            hanzi: '大家好！',
            pinyin: 'Dàjiā hǎo!',
            meaningVi: 'Chào cả lớp!',
          },
          {
            speakerId: 'xueshengmen',
            speakerZh: '学生们',
            speakerVi: 'Học sinh',
            hanzi: '老师，您好！',
            pinyin: 'Lǎoshī, nín hǎo!',
            meaningVi: 'Chào cô ạ!',
          },
          {
            speakerId: 'xiaoyu',
            speakerZh: '小语',
            speakerVi: 'Tiểu Ngữ',
            hanzi: '你们好！',
            pinyin: 'Nǐmen hǎo!',
            meaningVi: 'Chào các bạn!',
          },
          {
            speakerId: 'xueshengmen',
            speakerZh: '学生们',
            speakerVi: 'Học sinh',
            hanzi: '你好，小语！',
            pinyin: 'Nǐ hǎo, Xiǎoyǔ!',
            meaningVi: 'Chào Tiểu Ngữ!',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Đại từ kính xưng “您” (Tiểu Ngữ giúp sức)',
            contentVi:
              '“您” là đại từ nhân xưng mang sắc thái trang trọng, được dùng để xưng hô với người lớn tuổi hoặc những người mà bạn kính trọng (như thầy cô giáo, cấp trên, khách hàng).',
            examples: [
              {
                hanzi: '老师，您好！',
                pinyin: 'Lǎoshī, nín hǎo!',
                meaningVi: 'Chào cô ạ!',
              },
              {
                hanzi: '王老师，您好！',
                pinyin: 'Wáng lǎoshī, nín hǎo!',
                meaningVi: 'Em chào cô Vương ạ!',
              },
            ],
          },
        ],
      },
      {
        id: 'l1-d3',
        index: 3,
        titleVi: 'Bài khoá 3',
        contextZh: '开学第一天，课堂上，学生们学习致谢语、告别语。',
        contextVi: 'Ngày đầu tiên đi học, các bạn học sinh học các mẫu câu cảm ơn và tạm biệt ở trong lớp học.',
        lines: [
          {
            speakerId: 'xueshengmen',
            speakerZh: '学生们',
            speakerVi: 'Học sinh',
            hanzi: '谢谢！',
            pinyin: 'Xièxie!',
            meaningVi: 'Cảm ơn bạn!',
          },
          {
            speakerId: 'xiaoyu',
            speakerZh: '小语',
            speakerVi: 'Tiểu Ngữ',
            hanzi: '不客气！',
            pinyin: 'Bú kèqi!',
            meaningVi: 'Đừng khách sáo!',
          },
          {
            speakerId: 'wang-yifei',
            speakerZh: '王一飞',
            speakerVi: 'Vương Nhất Phi',
            hanzi: '同学们，再见！',
            pinyin: 'Tóngxuémen, zàijiàn!',
            meaningVi: 'Tạm biệt các em!',
          },
          {
            speakerId: 'xueshengmen',
            speakerZh: '学生们',
            speakerVi: 'Học sinh',
            hanzi: '老师，再见！',
            pinyin: 'Lǎoshī, zàijiàn!',
            meaningVi: 'Tạm biệt cô ạ!',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Biến điệu của “不” trong “不客气”',
            contentVi:
              'Chữ “不” gốc mang thanh 4 (bù), nhưng khi đứng trước một âm tiết thanh 4 khác như “客” (kè) thì tự động đổi sang thanh 2 thành “bú kèqi” để câu nói mượt mà, dễ phát âm hơn.',
            examples: [
              {
                hanzi: '谢谢你！— 不客气！',
                pinyin: 'Xièxie nǐ! — Bú kèqi!',
                meaningVi: 'Cảm ơn bạn! — Đừng khách sáo!',
              },
            ],
          },
        ],
      },
    ],
    grammarPoints: [
      {
        id: 'l1-g1',
        lessonId: 1,
        index: 1,
        titleZh: '敬称“您”与复数后缀“们”',
        titleVi: 'Cách chào hỏi lịch sự, đại từ kính xưng “您” & hậu tố số nhiều “们”',
        category: 'pronouns-questions',
        summaryVi:
          'Sử dụng “Đối tượng + 好” để chào hỏi phù hợp từng tình huống: “你好” (ngang hàng), “您好” (kính trọng với người lớn/thầy cô), và “你们好 / 大家好” (chào nhiều người).',
        formulas: [
          {
            label: 'Chào thông thường (1 người)',
            pattern: '(Tên / Danh xưng +) 你好！',
            exampleZh: 'AI小语，你好！',
            examplePinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
            exampleVi: 'Xin chào AI Tiểu Ngữ!',
          },
          {
            label: 'Chào trang trọng / kính ngữ',
            pattern: '(Chức danh +) 您好！',
            exampleZh: '老师，您好！',
            examplePinyin: 'Lǎoshī, nín hǎo!',
            exampleVi: 'Em chào thầy/cô ạ!',
          },
          {
            label: 'Chào số nhiều / tập thể',
            pattern: '你们好！ / 大家好！ / Danh từ + 们 + 好！',
            exampleZh: '同学们好！ / 大家好！',
            examplePinyin: 'Tóngxuémen hǎo! / Dàjiā hǎo!',
            exampleVi: 'Chào các em học sinh! / Chào mọi người!',
          },
        ],
        explanationVi:
          'Trong tiếng Trung, mẫu câu chào phổ biến nhất được tạo bằng cách ghép đại từ nhân xưng hoặc danh từ chỉ đối tượng giao tiếp với tính từ “好” (tốt đẹp). Với bạn bè đồng trang lứa dùng “你好”; với người lớn tuổi, thầy cô giáo hoặc cấp trên dùng đại từ kính xưng “您” (“您好”). Khi đối tượng giao tiếp có từ 2 người trở lên, thêm hậu tố “们” (men, đọc thanh nhẹ) sau đại từ nhân xưng hoặc danh từ chỉ người (như 你们, 学生们, 同学们), hoặc dùng đại từ tập thể “大家” (mọi người).',
        usageNotesVi: [
          'Lỗi người Việt rất hay mắc: KHÔNG tồn tại từ “*您们” trong tiếng Trung chuẩn! Khi muốn chào nhiều thầy cô hoặc nhiều vị khách trang trọng, hãy dùng “老师们好！” hoặc “大家好！”, tuyệt đối không nói “*您们好”.',
          'Khi trước danh từ chỉ người đã có con số hoặc từ chỉ lượng cụ thể thì KHÔNG được thêm “们” nữa (ví dụ: không nói “ba các bạn học sinh” với 们).',
          'Khi gọi tên kèm chức danh, cấu trúc bắt buộc là “Họ + Chức danh” (王老师 - cô Vương), không đảo thành “*老师王” theo thói quen tiếng Việt.',
        ],
        examples: [
          {
            hanzi: '王老师，您好！',
            pinyin: 'Wáng lǎoshī, nín hǎo!',
            meaningVi: 'Em chào cô Vương ạ!',
          },
          {
            hanzi: '大家好！',
            pinyin: 'Dàjiā hǎo!',
            meaningVi: 'Chào mọi người! / Chào cả lớp!',
          },
          {
            hanzi: '你们好！',
            pinyin: 'Nǐmen hǎo!',
            meaningVi: 'Chào các bạn!',
          },
          {
            hanzi: '同学们，再见！',
            pinyin: 'Tóngxuémen, zàijiàn!',
            meaningVi: 'Tạm biệt các em học sinh!',
          },
        ],
        miniExercises: [
          {
            id: 'l1-g1-me1',
            type: 'fill-blank',
            promptVi: 'Điền đại từ thích hợp để học sinh chào cô giáo một cách lễ phép:',
            questionZh: '王老师，____好！',
            questionPinyin: 'Wáng lǎoshī, ____ hǎo!',
            options: ['您', '你们', '们', '大家'],
            answer: '您',
            explanationVi:
              'Khi học sinh chào thầy/cô giáo (1 người, cần thể hiện sự kính trọng), dùng đại từ kính xưng “您” -> “王老师，您好！”.',
          },
          {
            id: 'l1-g1-me2',
            type: 'multiple-choice',
            promptVi: 'Khi muốn chào cả một nhóm bạn học cùng lớp, câu nào sau đây là ĐÚNG?',
            options: ['你们好！', '您们好！', '好你们！', '们你好！'],
            answer: '你们好！',
            explanationVi:
              'Đại từ ngôi thứ hai số nhiều là “你们” + “好” -> “你们好！”. Tiếng Trung không dùng “*您们好！”.',
          },
        ],
      },
      {
        id: 'l1-g2',
        lessonId: 1,
        index: 2,
        titleZh: '变调规则与致谢、告别用语',
        titleVi: 'Quy tắc biến điệu hai thanh 3 (“你好”) & mẫu câu cảm ơn - đáp lễ (“谢谢 / 不客气”)',
        category: 'sentence-order',
        summaryVi:
          'Nắm vững hai quy tắc biến điệu cốt lõi (hai thanh 3 liền nhau và biến điệu của “不”) cùng cặp câu giao tiếp lịch sự “谢谢 — 不客气” và lời chào tạm biệt “再见”.',
        formulas: [
          {
            label: 'Cảm ơn',
            pattern: '谢谢 (+ Đối tượng)！',
            exampleZh: '谢谢王老师！ / 谢谢您！',
            examplePinyin: 'Xièxie Wáng lǎoshī! / Xièxie nín!',
            exampleVi: 'Em cảm ơn cô Vương! / Em cảm ơn cô ạ!',
          },
          {
            label: 'Đáp lại lời cảm ơn',
            pattern: '不客气！',
            exampleZh: 'A: 谢谢！ B: 不客气！',
            examplePinyin: 'A: Xièxie! B: Bú kèqi!',
            exampleVi: 'A: Cảm ơn bạn! B: Đừng khách sáo!',
          },
          {
            label: 'Chào tạm biệt',
            pattern: '(Đối tượng + ，) 再见！',
            exampleZh: '同学们，再见！',
            examplePinyin: 'Tóngxuémen, zàijiàn!',
            exampleVi: 'Tạm biệt các em!',
          },
        ],
        explanationVi:
          'Ngay từ Bài 1, có hai hiện tượng ngữ âm tự nhiên giúp tiếng Trung trôi chảy: (1) Biến điệu thanh 3: Khi hai âm tiết mang thanh 3 đi sát nhau như “你好” (nǐ + hǎo) hoặc “小语” (Xiǎo + yǔ), âm tiết đứng trước đọc thành thanh 2 (ní hǎo, Xiáoyǔ), nhưng mặt chữ Pinyin vẫn viết thanh 3 gốc. (2) Biến điệu của “不”: Chữ “不” gốc là thanh 4 (bù), nhưng khi đứng trước một âm tiết thanh 4 khác như “客” (kè) trong “不客气”, nó đổi thành thanh 2 (bú kèqi — sách giáo khoa ghi rõ thanh đã biến đổi này cho cụm cố định).',
        usageNotesVi: [
          'Lỗi người Việt hay mắc: Đọc “你好” thành hai dấu hỏi nặng nề tách rời, hoặc viết sai Pinyin thành “*ní hǎo”. Hãy nhớ nguyên tắc: “Đọc thành thanh 2 (ní hǎo), viết giữ thanh 3 (nǐ hǎo)”.',
          'Trong “谢谢” (xièxie) và “不客气” (bú kèqi), âm tiết cuối đều mang thanh nhẹ (khinh thanh), cần đọc lướt nhẹ và ngắn, không nhấn mạnh thành thanh 4.',
          'Khi tạm biệt, tiếng Trung đặt tên/danh xưng người nghe lên trước hoặc sau “再见” có dấu phẩy ngăn cách: “老师，再见！” (Tạm biệt cô ạ!), KHÔNG ghép trực tiếp kiểu tiếng Việt “*再见老师” như động từ + tân ngữ.',
        ],
        examples: [
          {
            hanzi: '你好，小语！',
            pinyin: 'Nǐ hǎo, Xiǎoyǔ!',
            meaningVi: 'Chào Tiểu Ngữ! (Cả 你好 và 小语 đều biến điệu thanh 3 + 3 -> 2 + 3 khi đọc)',
          },
          {
            hanzi: '谢谢您，王老师！',
            pinyin: 'Xièxie nín, Wáng lǎoshī!',
            meaningVi: 'Em cảm ơn cô ạ, cô Vương!',
          },
          {
            hanzi: '不客气！',
            pinyin: 'Bú kèqi!',
            meaningVi: 'Đừng khách sáo!',
          },
          {
            hanzi: '老师，再见！',
            pinyin: 'Lǎoshī, zàijiàn!',
            meaningVi: 'Tạm biệt cô ạ!',
          },
        ],
        miniExercises: [
          {
            id: 'l1-g2-me1',
            type: 'dialogue-complete',
            promptVi: 'Chọn câu đáp lễ tự nhiên nhất khi bạn học nói lời cảm ơn:',
            questionZh: '学生：谢谢！\n小语：____',
            questionPinyin: 'Xuéshēng: Xièxie!\nXiǎoyǔ: ____',
            options: ['不客气！', '再见！', '大家好！', '您好！'],
            answer: '不客气！',
            explanationVi:
              'Khi ai đó nói “谢谢！” (Cảm ơn!), câu đáp lễ lịch sự chuẩn mực là “不客气！” (Đừng khách sáo!).',
          },
          {
            id: 'l1-g2-me2',
            type: 'sentence-order',
            promptVi: 'Sắp xếp các từ sau thành câu chào tạm biệt cả lớp của cô giáo:',
            tokens: ['再见', '，', '同学们', '！'],
            answer: '同学们，再见！',
            explanationVi:
              'Đặt danh xưng đối tượng giao tiếp “同学们” ở đầu câu, ngăn cách bằng dấu phẩy rồi đến lời tạm biệt “再见！”.',
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'l1-ex1',
        type: 'fill-blank',
        promptVi: 'Điền từ thích hợp vào chỗ trống khi cô Vương bước vào lớp chào tất cả học sinh:',
        questionZh: '____好！',
        questionPinyin: '____ hǎo!',
        contextVi: 'Vương Nhất Phi chào cả lớp trong buổi học đầu tiên.',
        options: ['大家', '您', '们', '不客气'],
        answer: '大家',
        explanationVi:
          '“大家好！” (Chào mọi người / Chào cả lớp!) dùng khi một người chào toàn thể tập thể trước mặt.',
      },
      {
        id: 'l1-ex2',
        type: 'dialogue-complete',
        promptVi: 'Hoàn thành đoạn hội thoại chào hỏi giữa học sinh và cô giáo:',
        questionZh: '王一飞：大家好！\n学生们：老师，____！',
        questionPinyin: 'Wáng Yīfēi: Dàjiā hǎo!\nXuéshēngmen: Lǎoshī, ____!',
        options: ['您好', '你们好', '不客气', '大家'],
        answer: '您好',
        explanationVi:
          'Học sinh chào cô giáo (1 người, vai trên đáng kính) nên dùng “您好” để thể hiện sự lễ phép.',
      },
      {
        id: 'l1-ex3',
        type: 'dialogue-complete',
        promptVi: 'Chọn câu đáp lại phù hợp cho đoạn hội thoại sau:',
        questionZh: '学生们：谢谢！\n小语：____',
        questionPinyin: 'Xuéshēngmen: Xièxie!\nXiǎoyǔ: ____',
        options: ['不客气！', '再见！', '你们好！', '老师好！'],
        answer: '不客气！',
        explanationVi: 'Cặp câu cảm ơn - đáp lễ cơ bản là “谢谢！” — “不客气！” (Đừng khách sáo!).',
      },
      {
        id: 'l1-ex4',
        type: 'multiple-choice',
        promptVi: 'Cách gọi “cô Vương” đúng trật tự trong tiếng Trung là gì?',
        options: ['王老师', '老师王', '王好', '您王'],
        answer: '王老师',
        explanationVi:
          'Trong tiếng Trung, Họ luôn đặt trước chức danh nghề nghiệp: Họ 王 (Vương) + 老师 (giáo viên) = 王老师.',
      },
      {
        id: 'l1-ex5',
        type: 'sentence-order',
        promptVi: 'Sắp xếp các từ sau thành câu chào cô Vương đúng ngữ pháp:',
        tokens: ['你好', '，', '王老师', '！'],
        answer: '王老师，你好！',
        explanationVi:
          'Nêu danh xưng người nghe “王老师” trước dấu phẩy, theo sau là lời chào “你好！”.',
      },
      {
        id: 'l1-ex6',
        type: 'sentence-order',
        promptVi: 'Sắp xếp các từ sau thành câu học sinh chào tạm biệt giáo viên:',
        tokens: ['！', '再见', '老师', '，'],
        answer: '老师，再见！',
        explanationVi:
          'Trong tiếng Trung, gọi danh xưng “老师，” trước rồi nói “再见！” (Tạm biệt cô ạ!).',
      },
      {
        id: 'l1-ex7',
        type: 'fill-blank',
        promptVi: 'Điền hậu tố số nhiều thích hợp vào chỗ trống:',
        questionZh: '同学____，再见！',
        questionPinyin: 'Tóngxué____, zàijiàn!',
        options: ['们', '好', '您', '大家'],
        answer: '们',
        explanationVi:
          'Hậu tố “们” đặt sau danh từ chỉ người “同学” tạo thành số nhiều “同学们” (các bạn học / các em).',
      },
    ],
    roleplayTask: {
      titleVi: 'Hoạt động trên lớp: Chào hỏi, cảm ơn & tạm biệt bằng tên thật',
      instructionVi:
        'Hai người một nhóm hoặc nhiều người một nhóm, phân vai giáo viên và các bạn học sinh trong ngày đầu đến lớp, sử dụng họ tên thật của nhau để chào hỏi lịch sự, cảm ơn và tạm biệt.',
      sampleLines: [
        {
          speaker: 'Giáo viên',
          zh: '同学们，大家好！',
          pinyin: 'Tóngxuémen, dàjiā hǎo!',
          vi: 'Các em học sinh, chào cả lớp!',
        },
        {
          speaker: 'Học sinh',
          zh: '王老师，您好！',
          pinyin: 'Wáng lǎoshī, nín hǎo!',
          vi: 'Em chào cô Vương ạ!',
        },
        {
          speaker: 'Học sinh',
          zh: '谢谢王老师！',
          pinyin: 'Xièxie Wáng lǎoshī!',
          vi: 'Em cảm ơn cô Vương ạ!',
        },
        {
          speaker: 'Giáo viên',
          zh: '不客气！同学们，再见！',
          pinyin: 'Bú kèqi! Tóngxuémen, zàijiàn!',
          vi: 'Đừng khách sáo! Tạm biệt các em!',
        },
      ],
    },
    easterEgg: {
      titleZh: '汉语拼音',
      titleVi: 'Phiên âm tiếng Trung Quốc',
      summaryVi:
        'Hệ thống phiên âm La-tinh Hanyu Pinyin (汉语拼音) là chiếc chìa khoá giúp người học phát âm chuẩn tiếng Phổ thông Trung Quốc và gõ chữ Hán trên điện thoại, máy tính.',
      keyPointsVi: [
        'Mỗi âm tiết Pinyin thường gồm 3 thành phần: Thanh mẫu (phụ âm đầu, vd: n, h, l) + Vận mẫu (vần, vd: i, ao, a) + Thanh điệu (dấu đặt trên nguyên âm chính).',
        'Tiếng Trung có 4 thanh điệu chính: Thanh 1 cao ngang (mā - 妈), Thanh 2 đi lên (má - 麻), Thanh 3 trầm xuống rồi lên (mǎ - 马), Thanh 4 đi xuống dứt khoát (mà - 骂) và Thanh nhẹ (khinh thanh, đọc ngắn nhẹ không dấu như “men” trong 你们).',
        'Quy tắc biến điệu hai thanh 3: Khi hai âm tiết thanh 3 đi liền nhau (như 你好 nǐ hǎo), âm đầu đọc thành thanh 2 (ní hǎo), nhưng khi viết vẫn giữ nguyên dấu thanh 3 gốc.',
        'Khi gõ chữ Hán bằng bàn phím Pinyin, bạn chỉ cần gõ chuỗi chữ cái không dấu (pinyinPlain), ví dụ gõ “nihao” sẽ hiện ra chữ “你好”.',
      ],
    },
  },

  // ==========================================================================
  // LESSON 2: 我叫李文 (Mình tên là Lý Văn)
  // ==========================================================================
  {
    id: 2,
    unitId: 1,
    bookPageStart: 5,
    titleZh: '我叫李文',
    titlePinyin: 'Wǒ jiào Lǐ Wén',
    titleVi: 'Mình tên là Lý Văn',
    themeTagVi: 'Giới thiệu họ tên & xin lỗi',
    estimatedMinutes: 40,
    summaryVi:
      'Học cách hỏi và giới thiệu họ tên lịch sự với “请问，你叫什么名字？”, bày tỏ niềm vui khi mới quen “很高兴认识你”, nói lời xin lỗi và đáp lại tự nhiên (“对不起 — 没关系 / 没事”), đồng thời nắm vững trật tự câu SVO cơ bản trong tiếng Trung.',
    objectivesVi: [
      'Có thể nghe hiểu và tự giới thiệu họ tên mình bằng tiếng Trung Quốc.',
      'Có thể nghe hiểu và sử dụng được cách nói xin lỗi, biết dùng “对不起” để xin lỗi và đáp lại bằng “没关系”.',
      'Nắm vững trật tự từ cơ bản của câu trong tiếng Trung Quốc.',
      'Hiểu về cấu trúc họ tên của người Trung Quốc.',
    ],
    warmup: {
      type: 'tongue-twister',
      titleVi: 'Cùng đọc bài vè (跟读绕口令)',
      subtitleVi: 'Luyện phát âm nhóm thanh mẫu mặt lưỡi j - q và vận mẫu ia / ian',
      contentZh: '七加一，再减一，加完减完等于几？加完减完还是七。',
      contentPinyin: 'Qī jiā yī, zài jiǎn yī, jiāwán jiǎnwán děngyú jǐ? Jiāwán jiǎnwán hái shì qī.',
      contentVi: 'Bảy cộng một, lại trừ một.\nCộng xong trừ xong thì bằng mấy?\nCộng xong trừ xong vẫn là bảy.',
      items: [
        {
          zh: '七加一，再减一，',
          pinyin: 'Qī jiā yī, zài jiǎn yī,',
          vi: 'Bảy cộng một, lại trừ một,',
        },
        {
          zh: '加完减完等于几？',
          pinyin: 'jiāwán jiǎnwán děngyú jǐ?',
          vi: 'Cộng xong trừ xong thì bằng mấy?',
        },
        {
          zh: '加完减完还是七。',
          pinyin: 'Jiāwán jiǎnwán hái shì qī.',
          vi: 'Cộng xong trừ xong vẫn là bảy.',
        },
      ],
    },
    vocabulary: [
      // --- Bài khoá 1 ---
      {
        id: 'l2-w1',
        lessonId: 2,
        dialogueIndex: 1,
        hanzi: '请问',
        pinyin: 'qǐngwèn',
        pinyinPlain: 'qingwen',
        tones: [3, 4],
        pos: 'đgt.',
        meaningVi: 'xin hỏi',
        hanViet: 'THỈNH VẤN',
        memoryTipVi:
          '请 (thỉnh - mời, xin, có bộ Ngôn 讠 lời nói lịch sự) + 问 (vấn - hỏi, cái miệng 口 ở giữa cánh cửa 门 để hỏi thăm). Luôn đặt ở đầu câu hỏi để thể hiện phép lịch sự.',
        collocations: [
          {
            hanzi: '请问，你叫什么名字？',
            pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?',
            meaningVi: 'Xin hỏi, bạn tên là gì?',
          },
          {
            hanzi: '请问，您是老师吗？',
            pinyin: 'Qǐngwèn, nín shì lǎoshī ma?',
            meaningVi: 'Xin hỏi, ngài là giáo viên phải không ạ?',
          },
        ],
        example: {
          hanzi: '请问，你叫什么名字？',
          pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?',
          meaningVi: 'Xin hỏi, em tên là gì?',
        },
      },
      {
        id: 'l2-w2',
        lessonId: 2,
        dialogueIndex: 1,
        hanzi: '你',
        pinyin: 'nǐ',
        pinyinPlain: 'ni',
        tones: [3],
        pos: 'đt.',
        meaningVi: 'bạn, anh, chị, em... (đại từ nhân xưng ngôi thứ hai số ít)',
        hanViet: 'NHĨ',
        memoryTipVi:
          'Bộ Nhân đứng 亻 (người) + chữ Nhĩ 尔 (gợi âm đọc). Dùng cho mọi ngôi thứ hai số ít ngang hàng hoặc thân mật (bạn, cậu, anh, chị, em).',
        collocations: [
          {
            hanzi: '你叫什么名字',
            pinyin: 'nǐ jiào shénme míngzi',
            meaningVi: 'bạn tên là gì',
          },
          {
            hanzi: '认识你',
            pinyin: 'rènshi nǐ',
            meaningVi: 'làm quen với bạn',
          },
        ],
        example: {
          hanzi: '你好！你叫什么名字？',
          pinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?',
          meaningVi: 'Chào bạn! Bạn tên là gì?',
        },
      },
      {
        id: 'l2-w3',
        lessonId: 2,
        dialogueIndex: 1,
        hanzi: '叫',
        pinyin: 'jiào',
        pinyinPlain: 'jiao',
        tones: [4],
        pos: 'đgt.',
        meaningVi: 'gọi là, tên là',
        hanViet: 'KHIẾU',
        memoryTipVi:
          'Bên trái có bộ Khẩu 口 (cái miệng dùng để gọi tên), bên phải là nét sổ móc vươn lên gợi âm vang. Dùng giới thiệu cả họ tên đầy đủ lẫn tên gọi thân mật (我叫李文).',
        collocations: [
          {
            hanzi: '我叫李文',
            pinyin: 'wǒ jiào Lǐ Wén',
            meaningVi: 'mình tên là Lý Văn',
          },
          {
            hanzi: '叫什么名字',
            pinyin: 'jiào shénme míngzi',
            meaningVi: 'gọi là tên gì / tên là gì',
          },
        ],
        example: {
          hanzi: '我叫陈天中。',
          pinyin: 'Wǒ jiào Chén Tiānzhōng.',
          meaningVi: 'Em tên là Trần Thiên Trung ạ.',
        },
      },
      {
        id: 'l2-w4',
        lessonId: 2,
        dialogueIndex: 1,
        hanzi: '什么',
        pinyin: 'shénme',
        pinyinPlain: 'shenme',
        tones: [2, 0],
        pos: 'đt.',
        meaningVi: 'gì, cái gì',
        hanViet: 'THẬP MA',
        memoryTipVi:
          'Chú ý phát âm: 什 đọc là “shén” (cong lưỡi, thanh 2), 么 đọc thanh nhẹ “me”. Đặc biệt lưu ý vị trí: khi bổ nghĩa cho danh từ, 什么 đứng TRƯỚC danh từ đó (什么名字 = tên gì, ngược với tiếng Việt!).',
        collocations: [
          {
            hanzi: '什么名字',
            pinyin: 'shénme míngzi',
            meaningVi: 'tên gì',
          },
          {
            hanzi: '叫什么',
            pinyin: 'jiào shénme',
            meaningVi: 'gọi là gì / tên là gì',
          },
        ],
        example: {
          hanzi: '请问，你叫什么名字？',
          pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?',
          meaningVi: 'Xin hỏi, bạn tên là gì?',
        },
      },
      {
        id: 'l2-w5',
        lessonId: 2,
        dialogueIndex: 1,
        hanzi: '名字',
        pinyin: 'míngzi',
        pinyinPlain: 'mingzi',
        tones: [2, 0],
        pos: 'dt.',
        meaningVi: 'tên',
        hanViet: 'DANH TỰ',
        memoryTipVi:
          '名 (danh - buổi tối 夕 trời tối không nhìn rõ mặt nhau nên phải dùng miệng 口 xưng tên) + 字 (tự - chữ viết, tên tự; đọc thanh nhẹ “zi”).',
        collocations: [
          {
            hanzi: '什么名字',
            pinyin: 'shénme míngzi',
            meaningVi: 'tên là gì',
          },
          {
            hanzi: '好名字',
            pinyin: 'hǎo míngzi',
            meaningVi: 'tên đẹp / tên hay',
          },
        ],
        example: {
          hanzi: '你叫什么名字？',
          pinyin: 'Nǐ jiào shénme míngzi?',
          meaningVi: 'Bạn tên là gì?',
        },
      },
      {
        id: 'l2-w6',
        lessonId: 2,
        dialogueIndex: 1,
        hanzi: '我',
        pinyin: 'wǒ',
        pinyinPlain: 'wo',
        tones: [3],
        pos: 'đt.',
        meaningVi: 'tôi, mình... (đại từ nhân xưng ngôi thứ nhất số ít)',
        hanViet: 'NGÃ',
        memoryTipVi:
          'Kết hợp nét tay cầm vũ khí bảo vệ bản thân (bộ Qua 戈 bên phải) -> khẳng định cái “tôi” (bản ngã). Dùng chung cho mọi sắc thái “tôi, mình, tớ, em, con” trong tiếng Trung.',
        collocations: [
          {
            hanzi: '我叫白家月',
            pinyin: 'wǒ jiào Bái Jiāyuè',
            meaningVi: 'mình tên là Bạch Gia Nguyệt',
          },
          {
            hanzi: '我是学生',
            pinyin: 'wǒ shì xuéshēng',
            meaningVi: 'mình là học sinh',
          },
        ],
        example: {
          hanzi: '你好！我叫李文。',
          pinyin: 'Nǐ hǎo! Wǒ jiào Lǐ Wén.',
          meaningVi: 'Chào bạn! Mình tên là Lý Văn.',
        },
      },
      // --- Bài khoá 2 ---
      {
        id: 'l2-w7',
        lessonId: 2,
        dialogueIndex: 2,
        hanzi: '不',
        pinyin: 'bù',
        pinyinPlain: 'bu',
        tones: [4],
        pos: 'phó.',
        meaningVi: 'không',
        hanViet: 'BẤT',
        memoryTipVi:
          'Hình mầm cây vươn lên chạm mặt đất ngang (一) chưa mọc lên được -> nghĩa là “không”. Quy tắc vàng: đứng trước thanh 1, 2, 3 đọc giữ thanh 4 (bù), nhưng đứng trước thanh 4 (như 是 shì) phải biến điệu thành thanh 2 (bú shì)!',
        collocations: [
          {
            hanzi: '不是',
            pinyin: 'bú shì',
            meaningVi: 'không phải là',
          },
          {
            hanzi: '不客气',
            pinyin: 'bú kèqi',
            meaningVi: 'đừng khách sáo',
          },
        ],
        example: {
          hanzi: '我不是安妮，我是白家月。',
          pinyin: 'Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè.',
          meaningVi: 'Mình không phải là Annie, mình là Bạch Gia Nguyệt.',
        },
      },
      {
        id: 'l2-w8',
        lessonId: 2,
        dialogueIndex: 2,
        hanzi: '是',
        pinyin: 'shì',
        pinyinPlain: 'shi',
        tones: [4],
        pos: 'đgt.',
        meaningVi: 'là',
        hanViet: 'THỊ',
        memoryTipVi:
          'Bên trên là bộ Nhật 日 (mặt trời chiếu sáng rõ ràng), bên dưới là chữ Chính 正 (đúng đắn) -> khẳng định điều đúng sự thật: “là”. Phát âm cong lưỡi “shì” (thanh 4).',
        collocations: [
          {
            hanzi: '我是学生',
            pinyin: 'wǒ shì xuéshēng',
            meaningVi: 'mình là học sinh',
          },
          {
            hanzi: '不是老师',
            pinyin: 'bú shì lǎoshī',
            meaningVi: 'không phải là giáo viên',
          },
        ],
        example: {
          hanzi: '我是王一飞，是老师。',
          pinyin: 'Wǒ shì Wáng Yīfēi, shì lǎoshī.',
          meaningVi: 'Tôi là Vương Nhất Phi, là giáo viên.',
        },
      },
      {
        id: 'l2-w9',
        lessonId: 2,
        dialogueIndex: 2,
        hanzi: '对不起',
        pinyin: 'duìbuqǐ',
        pinyinPlain: 'duibuqi',
        tones: [4, 0, 3],
        pos: 'đgt.',
        meaningVi: 'xin lỗi',
        hanViet: 'ĐỐI BẤT KHỞI',
        memoryTipVi:
          '对 (đối diện) + 不 (không) + 起 (ngẩng lên nổi): cảm thấy có lỗi đến mức không dám ngẩng đầu nhìn đối phương -> “xin lỗi”. Chữ 不 ở giữa đọc thanh nhẹ: duìbuqǐ.',
        collocations: [
          {
            hanzi: '对不起，老师！',
            pinyin: 'Duìbuqǐ, lǎoshī!',
            meaningVi: 'Em xin lỗi cô ạ!',
          },
          {
            hanzi: '对不起！— 没关系！',
            pinyin: 'Duìbuqǐ! — Méi guānxi!',
            meaningVi: 'Xin lỗi bạn! — Không sao đâu!',
          },
        ],
        example: {
          hanzi: '对不起，我不是王老师。',
          pinyin: 'Duìbuqǐ, wǒ bú shì Wáng lǎoshī.',
          meaningVi: 'Xin lỗi, tôi không phải là cô Vương.',
        },
      },
      {
        id: 'l2-w10',
        lessonId: 2,
        dialogueIndex: 2,
        hanzi: '没关系',
        pinyin: 'méi guānxi',
        pinyinPlain: 'mei guanxi',
        tones: [2, 1, 0],
        pos: 'cụm.',
        meaningVi: 'không sao, không có gì',
        hanViet: 'MỘT QUAN HỆ',
        memoryTipVi:
          '没 (không có) + 关系 (quan hệ/ảnh hưởng hệ trọng): “chuyện đó không ảnh hưởng gì đâu / không sao đâu”. Dùng lịch sự để đáp lại lời xin lỗi “对不起”; chữ 系 đọc thanh nhẹ “xi”.',
        collocations: [
          {
            hanzi: '对不起！— 没关系！',
            pinyin: 'Duìbuqǐ! — Méi guānxi!',
            meaningVi: 'Xin lỗi! — Không sao đâu!',
          },
          {
            hanzi: '没关系，不客气',
            pinyin: 'méi guānxi, bú kèqi',
            meaningVi: 'không sao đâu, đừng khách sáo',
          },
        ],
        example: {
          hanzi: '没关系！我是白家月。',
          pinyin: 'Méi guānxi! Wǒ shì Bái Jiāyuè.',
          meaningVi: 'Không sao đâu! Mình là Bạch Gia Nguyệt.',
        },
      },
      {
        id: 'l2-w11',
        lessonId: 2,
        dialogueIndex: 2,
        hanzi: '没事',
        pinyin: 'méishì',
        pinyinPlain: 'meishi',
        tones: [2, 4],
        pos: 'đgt.',
        meaningVi: 'không sao, không có gì',
        hanViet: 'MỘT SỰ',
        memoryTipVi:
          '没 (không có) + 事 (sự việc/chuyện gì): “không có chuyện gì đâu”. Cách nói ngắn gọn, cực kỳ phổ biến trong khẩu ngữ thân mật hằng ngày thay cho “没关系”, hay lặp đôi thành “没事没事”.',
        collocations: [
          {
            hanzi: '没事没事',
            pinyin: 'méishì méishì',
            meaningVi: 'không sao, không sao đâu (khẩu ngữ)',
          },
          {
            hanzi: '对不起！— 没事！',
            pinyin: 'Duìbuqǐ! — Méishì!',
            meaningVi: 'Xin lỗi nhé! — Không sao!',
          },
        ],
        example: {
          hanzi: '没事没事，我们是好同学！',
          pinyin: 'Méishì méishì, wǒmen shì hǎo tóngxué!',
          meaningVi: 'Không sao không sao đâu, chúng mình là bạn học tốt mà!',
        },
      },
      // --- Bài khoá 3 ---
      {
        id: 'l2-w12',
        lessonId: 2,
        dialogueIndex: 3,
        hanzi: '很',
        pinyin: 'hěn',
        pinyinPlain: 'hen',
        tones: [3],
        pos: 'phó.',
        meaningVi: 'rất',
        hanViet: 'HẨN',
        memoryTipVi:
          'Bộ Xích 彳 (bước chân) + chữ Cấn 艮 (vững chắc). Trong câu vị ngữ tính từ tiếng Trung (như 我很高兴), “很” thường đứng trước tính từ để câu cân đối tự nhiên mà không dùng động từ “是”.',
        collocations: [
          {
            hanzi: '很高兴',
            pinyin: 'hěn gāoxìng',
            meaningVi: 'rất vui',
          },
          {
            hanzi: '很好',
            pinyin: 'hěn hǎo',
            meaningVi: 'rất tốt / rất khoẻ',
          },
        ],
        example: {
          hanzi: '很高兴认识你。',
          pinyin: 'Hěn gāoxìng rènshi nǐ.',
          meaningVi: 'Rất vui được làm quen với bạn.',
        },
      },
      {
        id: 'l2-w13',
        lessonId: 2,
        dialogueIndex: 3,
        hanzi: '高兴',
        pinyin: 'gāoxìng',
        pinyinPlain: 'gaoxing',
        tones: [1, 4],
        pos: 'tt.',
        meaningVi: 'vui, vui vẻ',
        hanViet: 'CAO HỨNG',
        memoryTipVi:
          '高 (cao - toà lầu cao vút) + 兴 (hứng - hứng khởi, phấn chấn): tinh thần dâng cao đầy hứng khởi -> “vui mừng, vui vẻ”.',
        collocations: [
          {
            hanzi: '很高兴认识你',
            pinyin: 'hěn gāoxìng rènshi nǐ',
            meaningVi: 'rất vui được làm quen với bạn',
          },
          {
            hanzi: '我也很高兴',
            pinyin: 'wǒ yě hěn gāoxìng',
            meaningVi: 'mình cũng rất vui',
          },
        ],
        example: {
          hanzi: '认识你我也很高兴。',
          pinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng.',
          meaningVi: 'Mình cũng rất vui được làm quen với bạn.',
        },
      },
      {
        id: 'l2-w14',
        lessonId: 2,
        dialogueIndex: 3,
        hanzi: '认识',
        pinyin: 'rènshi',
        pinyinPlain: 'renshi',
        tones: [4, 0],
        pos: 'đgt.',
        meaningVi: 'quen, làm quen',
        hanViet: 'NHẬN THỨC',
        memoryTipVi:
          'Cả hai chữ 认 và 识 đều mang bộ Ngôn 讠 (lời nói): trò chuyện với nhau để nhận biết và quen biết nhau. Âm tiết thứ hai đọc thanh nhẹ: rènshi.',
        collocations: [
          {
            hanzi: '认识你',
            pinyin: 'rènshi nǐ',
            meaningVi: 'quen biết bạn / làm quen với bạn',
          },
          {
            hanzi: '不认识',
            pinyin: 'bú rènshi',
            meaningVi: 'không quen biết',
          },
        ],
        example: {
          hanzi: '你好！很高兴认识你。',
          pinyin: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.',
          meaningVi: 'Xin chào! Rất vui được làm quen với bạn.',
        },
      },
      {
        id: 'l2-w15',
        lessonId: 2,
        dialogueIndex: 3,
        hanzi: '也',
        pinyin: 'yě',
        pinyinPlain: 'ye',
        tones: [3],
        pos: 'phó.',
        meaningVi: 'cũng',
        hanViet: 'DÃ',
        memoryTipVi:
          'Nét chữ uốn lượn mềm mại nối tiếp ý câu trước. Lưu ý vị trí cố định: phó từ “也” LUÔN đứng sau chủ ngữ và đứng TRƯỚC động từ hoặc phó từ “很” (我也叫…, 我也很高兴), không bao giờ đứng đầu câu hay cuối câu.',
        collocations: [
          {
            hanzi: '我也很高兴',
            pinyin: 'wǒ yě hěn gāoxìng',
            meaningVi: 'mình cũng rất vui',
          },
          {
            hanzi: '也是学生',
            pinyin: 'yě shì xuéshēng',
            meaningVi: 'cũng là học sinh',
          },
        ],
        example: {
          hanzi: '我也是王老师的学生。',
          pinyin: 'Wǒ yě shì Wáng lǎoshī de xuéshēng.',
          meaningVi: 'Mình cũng là học sinh của cô Vương.',
        },
      },
    ],
    dialogues: [
      {
        id: 'l2-d1',
        index: 1,
        titleVi: 'Bài khoá 1',
        contextZh: '在教室里，王一飞在认识学生。',
        contextVi: 'Vương Nhất Phi đang làm quen với học sinh ở trong lớp học.',
        lines: [
          {
            speakerId: 'wang-yifei',
            speakerZh: '王一飞',
            speakerVi: 'Vương Nhất Phi',
            hanzi: '请问，你叫什么名字？',
            pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?',
            meaningVi: 'Xin hỏi, em tên là gì?',
          },
          {
            speakerId: 'chen-tianzhong',
            speakerZh: '陈天中',
            speakerVi: 'Trần Thiên Trung',
            hanzi: '我叫陈天中。',
            pinyin: 'Wǒ jiào Chén Tiānzhōng.',
            meaningVi: 'Em tên là Trần Thiên Trung ạ.',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Kính ngữ “请问” (Tiểu Ngữ giúp sức)',
            contentVi:
              '“请问” là một kính ngữ, được sử dụng ở đầu câu hỏi khi đề nghị ai đó trả lời câu hỏi một cách lịch sự (tương đương “Xin hỏi / Cho phép hỏi...”).',
            examples: [
              {
                hanzi: '请问，你叫什么名字？',
                pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?',
                meaningVi: 'Xin hỏi, em tên là gì?',
              },
            ],
          },
        ],
      },
      {
        id: 'l2-d2',
        index: 2,
        titleVi: 'Bài khoá 2',
        contextZh: '在校园里，陈天中和白家月打招呼时认错了人。',
        contextVi: 'Trần Thiên Trung đã nhầm Bạch Gia Nguyệt với người khác khi chào hỏi cô ấy ở trong khuôn viên trường.',
        lines: [
          {
            speakerId: 'chen-tianzhong',
            speakerZh: '陈天中',
            speakerVi: 'Trần Thiên Trung',
            hanzi: '你好，安妮！',
            pinyin: 'Nǐ hǎo, Ānnī!',
            meaningVi: 'Chào Annie!',
          },
          {
            speakerId: 'bai-jiayue',
            speakerZh: '白家月',
            speakerVi: 'Bạch Gia Nguyệt',
            hanzi: '你好，陈天中！我不是安妮，我是白家月。',
            pinyin: 'Nǐ hǎo, Chén Tiānzhōng! Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè.',
            meaningVi: 'Chào Trần Thiên Trung! Mình không phải là Annie, mình là Bạch Gia Nguyệt.',
          },
          {
            speakerId: 'chen-tianzhong',
            speakerZh: '陈天中',
            speakerVi: 'Trần Thiên Trung',
            hanzi: '对不起！',
            pinyin: 'Duìbuqǐ!',
            meaningVi: 'Xin lỗi bạn!',
          },
          {
            speakerId: 'bai-jiayue',
            speakerZh: '白家月',
            speakerVi: 'Bạch Gia Nguyệt',
            hanzi: '没关系！',
            pinyin: 'Méi guānxi!',
            meaningVi: 'Không sao đâu!',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Cách nói “没事” trong văn nói (Tiểu Ngữ giúp sức)',
            contentVi:
              'Khi đáp lại lời xin lỗi “对不起”, ngoài “没关系”, trong văn nói mọi người cũng rất hay dùng “没事” hoặc lặp lại “没事没事” với sắc thái gần gũi, thoải mái.',
            examples: [
              {
                hanzi: '对不起！— 没事没事！',
                pinyin: 'Duìbuqǐ! — Méishì méishì!',
                meaningVi: 'Xin lỗi nhé! — Không sao, không sao đâu!',
              },
            ],
          },
        ],
      },
      {
        id: 'l2-d3',
        index: 3,
        titleVi: 'Bài khoá 3',
        contextZh: '在校园里，李文和白家月第一次相遇。',
        contextVi: 'Lý Văn và Bạch Gia Nguyệt lần đầu gặp nhau trong khuôn viên trường.',
        lines: [
          {
            speakerId: 'li-wen',
            speakerZh: '李文',
            speakerVi: 'Lý Văn',
            hanzi: '你好！我叫李文。',
            pinyin: 'Nǐ hǎo! Wǒ jiào Lǐ Wén.',
            meaningVi: 'Chào bạn! Mình tên là Lý Văn.',
          },
          {
            speakerId: 'bai-jiayue',
            speakerZh: '白家月',
            speakerVi: 'Bạch Gia Nguyệt',
            hanzi: '你好！我叫白家月。',
            pinyin: 'Nǐ hǎo! Wǒ jiào Bái Jiāyuè.',
            meaningVi: 'Xin chào! Mình tên là Bạch Gia Nguyệt.',
          },
          {
            speakerId: 'li-wen',
            speakerZh: '李文',
            speakerVi: 'Lý Văn',
            hanzi: '很高兴认识你。',
            pinyin: 'Hěn gāoxìng rènshi nǐ.',
            meaningVi: 'Rất vui được làm quen với bạn.',
          },
          {
            speakerId: 'bai-jiayue',
            speakerZh: '白家月',
            speakerVi: 'Bạch Gia Nguyệt',
            hanzi: '认识你我也很高兴。',
            pinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng.',
            meaningVi: 'Mình cũng rất vui được làm quen với bạn.',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Cấu trúc họ tên người Trung Quốc: Họ + Tên (Tiểu Ngữ giúp sức)',
            contentVi:
              'Họ tên của người Trung Quốc gồm: Họ (姓) + Tên (名). Họ thường gồm 1 chữ Hán (như 李 Lǐ - Lý, 白 Bái - Bạch, 陈 Chén - Trần, 王 Wáng - Vương), còn tên gồm 1 hoặc 2 chữ Hán (như 文 Wén, 家月 Jiāyuè, 天中 Tiānzhōng). Khi viết Pinyin, viết hoa chữ cái đầu của Họ và chữ cái đầu của Tên, tách nhau bằng khoảng trắng.',
            examples: [
              {
                hanzi: '我叫李文。',
                pinyin: 'Wǒ jiào Lǐ Wén.',
                meaningVi: 'Mình tên là Lý Văn. (Họ Lý 李, tên Văn 文)',
              },
              {
                hanzi: '我叫白家月。',
                pinyin: 'Wǒ jiào Bái Jiāyuè.',
                meaningVi: 'Mình tên là Bạch Gia Nguyệt. (Họ Bạch 白, tên Gia Nguyệt 家月)',
              },
            ],
          },
        ],
      },
    ],
    grammarPoints: [
      {
        id: 'l2-g1',
        lessonId: 2,
        index: 1,
        titleZh: '汉语的基本语序',
        titleVi: 'Trật tự từ cơ bản của câu trong tiếng Trung Quốc',
        category: 'sentence-order',
        summaryVi:
          'Trật tự câu cơ bản trong tiếng Trung giống tiếng Việt ở khung chính: Chủ ngữ (S) + Vị ngữ (V) + Tân ngữ (O), nhưng phó từ (不, 很, 也) luôn đứng trước vị ngữ và từ để hỏi “什么” đứng trước danh từ mà nó bổ nghĩa.',
        formulas: [
          {
            label: 'Khẳng định (SVO)',
            pattern: 'Chủ ngữ + Vị ngữ (Động từ) + Tân ngữ',
            exampleZh: '我叫陈天中。',
            examplePinyin: 'Wǒ jiào Chén Tiānzhōng.',
            exampleVi: 'Mình tên là Trần Thiên Trung.',
          },
          {
            label: 'Phủ định',
            pattern: 'Chủ ngữ + 不 + Động từ + Tân ngữ',
            exampleZh: '我不是安妮。',
            examplePinyin: 'Wǒ bú shì Ānnī.',
            exampleVi: 'Mình không phải là Annie.',
          },
          {
            label: 'Nghi vấn (hỏi tên)',
            pattern: 'Chủ ngữ + 叫 + 什么 (+ 名字)？',
            exampleZh: '你叫什么名字？',
            examplePinyin: 'Nǐ jiào shénme míngzi?',
            exampleVi: 'Bạn tên là gì?',
          },
          {
            label: 'Câu có phó từ (也 / 很)',
            pattern: 'Chủ ngữ + (也) + (很) + Tính từ / Động từ',
            exampleZh: '认识你我也很高兴。',
            examplePinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng.',
            exampleVi: 'Mình cũng rất vui được làm quen với bạn.',
          },
        ],
        explanationVi:
          'Trật tự từ cơ bản của câu trong tiếng Trung Quốc là: Chủ ngữ (主语) + Vị ngữ (谓语) + Tân ngữ (宾语). Ví dụ trong câu “我叫陈天中”: “我” là chủ ngữ, “叫” là vị ngữ, “陈天中” là tân ngữ. Điểm đặc biệt thuận lợi của tiếng Trung là câu hỏi dùng đại từ nghi vấn (như “什么”) giữ nguyên trật tự SVO như câu trần thuật — muốn hỏi thành phần nào thì đặt từ nghi vấn ngay tại vị trí của thành phần đó (“你叫什么名字？” -> trả lời thay đúng vào cụm “什么名字”: “我叫白家月。”).',
        usageNotesVi: [
          'Lỗi người Việt cực kỳ hay mắc với “什么”: Tiếng Việt nói “tên gì” (danh từ + gì), nhưng tiếng Trung định ngữ đứng trước danh từ nên BẮT BUỘC nói “什么名字” (gì + tên), tuyệt đối không nói “*你叫名字什么？”.',
          'Lỗi thừa chữ “是” trước tính từ: Trong tiếng Trung, tính từ trực tiếp làm vị ngữ kèm phó từ “很” (我很高兴 = Mình rất vui), KHÔNG nói “*我是很高兴”.',
          'Thứ tự khi kết hợp hai phó từ “也” và “很”: “也” luôn đứng TRƯỚC “很” -> “也很高兴” (cũng rất vui), không đảo thành “*很也高兴”.',
        ],
        examples: [
          {
            hanzi: '你叫什么名字？',
            pinyin: 'Nǐ jiào shénme míngzi?',
            meaningVi: 'Bạn tên là gì?',
          },
          {
            hanzi: '我叫白家月。',
            pinyin: 'Wǒ jiào Bái Jiāyuè.',
            meaningVi: 'Mình tên là Bạch Gia Nguyệt.',
          },
          {
            hanzi: '我是学生。',
            pinyin: 'Wǒ shì xuéshēng.',
            meaningVi: 'Mình là học sinh.',
          },
          {
            hanzi: '我不是老师，我也是学生。',
            pinyin: 'Wǒ bú shì lǎoshī, wǒ yě shì xuéshēng.',
            meaningVi: 'Mình không phải là giáo viên, mình cũng là học sinh.',
          },
        ],
        miniExercises: [
          {
            id: 'l2-g1-me1',
            type: 'sentence-order',
            promptVi: 'Sắp xếp các từ sau thành câu hỏi tên đúng trật tự tiếng Trung:',
            tokens: ['名字', '叫', '你', '什么', '？'],
            answer: '你叫什么名字？',
            explanationVi:
              'Theo cấu trúc SVO: Chủ ngữ “你” + Vị ngữ “叫” + Tân ngữ “什么名字” (什么 đứng trước 名字) + “？”.',
          },
          {
            id: 'l2-g1-me2',
            type: 'multiple-choice',
            promptVi: 'Câu nào dưới đây diễn đạt ĐÚNG ý “Mình cũng rất vui”?',
            options: ['我也很高兴。', '我很也高兴。', '我是很高兴也。', '也我很高兴。'],
            answer: '我也很高兴。',
            explanationVi:
              'Phó từ đứng sau chủ ngữ “我” và trước tính từ “高兴”, trong đó “也” bắt buộc đứng trước “很” -> “我也很高兴。”.',
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'l2-ex1',
        type: 'fill-blank',
        promptVi: 'Điền kính ngữ lịch sự vào đầu câu hỏi tên:',
        questionZh: '____，你叫什么名字？',
        questionPinyin: '____, nǐ jiào shénme míngzi?',
        options: ['请问', '对不起', '不客气', '没关系'],
        answer: '请问',
        explanationVi:
          '“请问” (Xin hỏi) đặt ở đầu câu hỏi để thể hiện thái độ lịch sự với người đối thoại.',
      },
      {
        id: 'l2-ex2',
        type: 'dialogue-complete',
        promptVi: 'Chọn câu đáp lại phù hợp khi bạn nhầm tên người khác và người đó nói xin lỗi:',
        questionZh: '陈天中：对不起！\n白家月：____',
        questionPinyin: 'Chén Tiānzhōng: Duìbuqǐ!\nBái Jiāyuè: ____',
        options: ['没关系！', '不客气！', '再见！', '请问！'],
        answer: '没关系！',
        explanationVi:
          'Phân biệt rõ hai cặp câu: “谢谢 -> 不客气” (cảm ơn -> đừng khách sáo) và “对不起 -> 没关系 / 没事” (xin lỗi -> không sao đâu).',
      },
      {
        id: 'l2-ex3',
        type: 'fill-blank',
        promptVi: 'Điền động từ thích hợp vào chỗ trống để giới thiệu tên:',
        questionZh: '你好！我____李文。',
        questionPinyin: 'Nǐ hǎo! Wǒ ____ Lǐ Wén.',
        options: ['叫', '问', '认识', '好'],
        answer: '叫',
        explanationVi: '“我叫 + Tên” (Mình tên là...) là mẫu câu chuẩn để tự giới thiệu tên.',
      },
      {
        id: 'l2-ex4',
        type: 'multiple-choice',
        promptVi: 'Trong khẩu ngữ tiếng Trung, từ nào có thể dùng thay thế cho “没关系！” khi ai đó nói “对不起！”?',
        options: ['没事！', '不客气！', '谢谢！', '请问！'],
        answer: '没事！',
        explanationVi:
          'Theo mục Tiểu Ngữ giúp sức Bài 2, trong văn nói mọi người thường dùng “没事” hoặc “没事没事” thay cho “没关系”.',
      },
      {
        id: 'l2-ex5',
        type: 'sentence-order',
        promptVi: 'Sắp xếp các từ sau thành câu phủ định đúng ngữ pháp:',
        tokens: ['安妮', '不是', '我', '。'],
        answer: '我不是安妮。',
        explanationVi:
          'Chủ ngữ “我” + phủ định “不是” + tân ngữ “安妮” -> “我不是安妮。” (Mình không phải là Annie.).',
      },
      {
        id: 'l2-ex6',
        type: 'sentence-order',
        promptVi: 'Sắp xếp các từ sau thành câu bày tỏ niềm vui khi làm quen:',
        tokens: ['你', '认识', '很高兴', '。'],
        answer: '很高兴认识你。',
        explanationVi:
          'Cụm giao tiếp quen thuộc khi lần đầu gặp gỡ: “很高兴认识你。” (Rất vui được làm quen với bạn.).',
      },
      {
        id: 'l2-ex7',
        type: 'dialogue-complete',
        promptVi: 'Hoàn thành lời đáp của Bạch Gia Nguyệt khi lần đầu làm quen với Lý Văn:',
        questionZh: '李文：很高兴认识你。\n白家月：____',
        questionPinyin: 'Lǐ Wén: Hěn gāoxìng rènshi nǐ.\nBái Jiāyuè: ____',
        options: ['认识你我也很高兴。', '没关系！', '我叫什么名字？', '对不起！'],
        answer: '认识你我也很高兴。',
        explanationVi:
          'Đáp lại “很高兴认识你” một cách tự nhiên và lịch sự bằng “认识你我也很高兴。” (Mình cũng rất vui được làm quen với bạn.).',
      },
    ],
    roleplayTask: {
      titleVi: 'Hoạt động trên lớp: Hỏi tên & làm quen bằng tên thật',
      instructionVi:
        'Hai người một nhóm, đóng vai lần đầu gặp nhau trong lớp học hoặc khuôn viên trường, dùng “请问，你叫什么名字？” để hỏi tên thật của nhau và bày tỏ niềm vui khi làm quen.',
      sampleLines: [
        {
          speaker: 'Bạn A',
          zh: '你好！请问，你叫什么名字？',
          pinyin: 'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?',
          vi: 'Chào bạn! Xin hỏi, bạn tên là gì?',
        },
        {
          speaker: 'Bạn B',
          zh: '你好！我叫陈天中。你叫什么名字？',
          pinyin: 'Nǐ hǎo! Wǒ jiào Chén Tiānzhōng. Nǐ jiào shénme míngzi?',
          vi: 'Xin chào! Mình tên là Trần Thiên Trung. Còn bạn tên là gì?',
        },
        {
          speaker: 'Bạn A',
          zh: '我叫李文。很高兴认识你。',
          pinyin: 'Wǒ jiào Lǐ Wén. Hěn gāoxìng rènshi nǐ.',
          vi: 'Mình tên là Lý Văn. Rất vui được làm quen với bạn.',
        },
        {
          speaker: 'Bạn B',
          zh: '认识你我也很高兴。',
          pinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng.',
          vi: 'Mình cũng rất vui được làm quen với bạn.',
        },
      ],
    },
    easterEgg: {
      titleZh: '世界各国的中文名称',
      titleVi: 'Tên tiếng Trung Quốc của các nước trên thế giới',
      summaryVi:
        'Tên gọi các quốc gia trong tiếng Trung vừa phản ánh cách phiên âm thú vị từ tên quốc tế, vừa giúp bạn mở rộng vốn từ chỉ quốc tịch và ngôn ngữ cực nhanh.',
      keyPointsVi: [
        'Nhóm tên kết thúc bằng chữ “国” (guó - quốc gia): 中国 (Zhōngguó - Trung Quốc), 法国 (Fǎguó - Pháp), 泰国 (Tàiguó - Thái Lan), 美国 (Měiguó - Mỹ), 英国 (Yīngguó - Anh), 德国 (Déguó - Đức), 韩国 (Hánguó - Hàn Quốc).',
        'Nhóm quốc gia đồng văn Á Đông giữ nguyên chữ Hán truyền thống: 越南 (Yuènán - Việt Nam), 日本 (Rìběn - Nhật Bản).',
        'Nhóm tên phiên âm đa âm tiết theo âm quốc tế: 加拿大 (Jiānádà - Canada), 澳大利亚 (Àodàlìyà - Australia/Úc), 新加坡 (Xīnjiāpō - Singapore).',
        'Công thức nhân đôi từ vựng: “Tên nước + 人 (rén)” = người nước đó (ví dụ: 越南人 Yuènán rén - người Việt Nam; 中国人 Zhōngguó rén - người Trung Quốc).',
      ],
    },
  },

  // ==========================================================================
  // LESSON 3: 我是中国人 (Mình là người Trung Quốc) + TỔNG KẾT HỌC TẬP 1~3
  // ==========================================================================
  {
    id: 3,
    unitId: 1,
    bookPageStart: 10,
    titleZh: '我是中国人',
    titlePinyin: 'Wǒ shì Zhōngguó rén',
    titleVi: 'Mình là người Trung Quốc',
    themeTagVi: 'Quốc tịch, mối quan hệ & thăm hỏi',
    estimatedMinutes: 45,
    summaryVi:
      'Làm chủ 3 trụ cột ngữ pháp nền tảng của HSK 1: câu chữ “是” để giới thiệu quốc tịch và nghề nghiệp, trợ từ sở hữu “的” (cùng quy tắc lược bỏ “的” với người thân), và câu hỏi có-không dùng trợ từ “吗”, kết hợp giao tiếp gọi điện hỏi thăm công việc và gia đình.',
    objectivesVi: [
      'Có thể nghe hiểu và sử dụng được câu chữ “是” để diễn đạt sự đồng nhất hoặc phân loại.',
      'Nắm vững cách dùng của trợ từ kết cấu “的”.',
      'Nắm vững cách dùng của câu hỏi “có... (hay) không” sử dụng từ “吗”.',
    ],
    warmup: {
      type: 'tongue-twister',
      titleVi: 'Cùng đọc bài vè (跟读绕口令)',
      subtitleVi: 'Luyện phân biệt thanh mẫu đầu lưỡi thẳng “s” (四) và âm cong lưỡi “sh” (十, 是)',
      contentZh: '四是四，十是十。\n十四是十四，四十是四十。',
      contentPinyin: 'Sì shì sì, shí shì shí.\nShísì shì shísì, sìshí shì sìshí.',
      contentVi: 'Bốn là bốn, mười là mười.\nMười bốn là mười bốn, bốn mươi là bốn mươi.',
      items: [
        {
          zh: '四是四，十是十。',
          pinyin: 'Sì shì sì, shí shì shí.',
          vi: 'Bốn là bốn, mười là mười.',
        },
        {
          zh: '十四是十四，四十是四十。',
          pinyin: 'Shísì shì shísì, sìshí shì sìshí.',
          vi: 'Mười bốn là mười bốn, bốn mươi là bốn mươi.',
        },
      ],
    },
    vocabulary: [
      // --- Bài khoá 1 ---
      {
        id: 'l3-w1',
        lessonId: 3,
        dialogueIndex: 1,
        hanzi: '人',
        pinyin: 'rén',
        pinyinPlain: 'ren',
        tones: [2],
        pos: 'dt.',
        meaningVi: 'người',
        hanViet: 'NHÂN',
        memoryTipVi:
          'Chữ tượng hình đơn giản nhất gồm 1 nét phẩy và 1 nét mác tựa vào nhau như đôi chân người đang bước đi. Đặt sau tên quốc gia tạo thành từ chỉ quốc tịch (中国人, 法国人).',
        collocations: [
          {
            hanzi: '中国人',
            pinyin: 'Zhōngguó rén',
            meaningVi: 'người Trung Quốc',
          },
          {
            hanzi: '哪国人',
            pinyin: 'nǎ guó rén',
            meaningVi: 'người nước nào',
          },
        ],
        example: {
          hanzi: '我是中国人。',
          pinyin: 'Wǒ shì Zhōngguó rén.',
          meaningVi: 'Mình là người Trung Quốc.',
        },
      },
      {
        id: 'l3-w2',
        lessonId: 3,
        dialogueIndex: 1,
        hanzi: '的',
        pinyin: 'de',
        pinyinPlain: 'de',
        tones: [0],
        pos: 'trợ.',
        meaningVi: 'của (dùng sau định ngữ)',
        hanViet: 'ĐÍCH',
        memoryTipVi:
          'Bộ Bạch 白 (màu trắng) + bộ Chước 勺 (cái muôi). Luôn đọc thanh nhẹ “de”. Cảnh báo ngược trật tự tiếng Việt: “A 的 B” dịch là “B của A” (我的老师 = giáo viên của tôi)!',
        collocations: [
          {
            hanzi: '我的中文老师',
            pinyin: 'wǒ de Zhōngwén lǎoshī',
            meaningVi: 'giáo viên tiếng Trung Quốc của mình',
          },
          {
            hanzi: '你的名字',
            pinyin: 'nǐ de míngzi',
            meaningVi: 'tên của bạn',
          },
        ],
        example: {
          hanzi: '我的中文老师也是中国人。',
          pinyin: 'Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.',
          meaningVi: 'Giáo viên tiếng Trung Quốc của mình cũng là người Trung Quốc.',
        },
      },
      {
        id: 'l3-w3',
        lessonId: 3,
        dialogueIndex: 1,
        hanzi: '中国',
        pinyin: 'Zhōngguó',
        pinyinPlain: 'zhongguo',
        tones: [1, 2],
        pos: 'dtr.',
        meaningVi: 'Trung Quốc (tên nước)',
        hanViet: 'TRUNG QUỐC',
        isProperNoun: true,
        memoryTipVi:
          '中 (trung - nét sổ xuyên chính giữa hình chữ nhật) + 国 (quốc - viên ngọc 玉 quý nằm trong biên cương 囗 đất nước).',
        collocations: [
          {
            hanzi: '中国人',
            pinyin: 'Zhōngguó rén',
            meaningVi: 'người Trung Quốc',
          },
          {
            hanzi: '中国老师',
            pinyin: 'Zhōngguó lǎoshī',
            meaningVi: 'giáo viên người Trung Quốc',
          },
        ],
        example: {
          hanzi: '李文是中国人。',
          pinyin: 'Lǐ Wén shì Zhōngguó rén.',
          meaningVi: 'Lý Văn là người Trung Quốc.',
        },
      },
      {
        id: 'l3-w4',
        lessonId: 3,
        dialogueIndex: 1,
        hanzi: '法国',
        pinyin: 'Fǎguó',
        pinyinPlain: 'faguo',
        tones: [3, 2],
        pos: 'dtr.',
        meaningVi: 'Pháp (tên nước)',
        hanViet: 'PHÁP QUỐC',
        isProperNoun: true,
        memoryTipVi:
          '法 (Pháp - bộ Chấm thuỷ 氵 + chữ Khứ 去, âm Hán-Việt là Pháp, lấy từ chữ đầu phiên âm France) + 国 (quốc gia).',
        collocations: [
          {
            hanzi: '法国人',
            pinyin: 'Fǎguó rén',
            meaningVi: 'người Pháp',
          },
          {
            hanzi: '法国学生',
            pinyin: 'Fǎguó xuéshēng',
            meaningVi: 'học sinh người Pháp',
          },
        ],
        example: {
          hanzi: '白家月是法国人。',
          pinyin: 'Bái Jiāyuè shì Fǎguó rén.',
          meaningVi: 'Bạch Gia Nguyệt là người Pháp.',
        },
      },
      {
        id: 'l3-w5',
        lessonId: 3,
        dialogueIndex: 1,
        hanzi: '中文',
        pinyin: 'Zhōngwén',
        pinyinPlain: 'zhongwen',
        tones: [1, 2],
        pos: 'dtr.',
        meaningVi: 'tiếng Trung Quốc',
        hanViet: 'TRUNG VĂN',
        isProperNoun: true,
        memoryTipVi:
          '中 (Trung Quốc) + 文 (văn tự, ngôn ngữ) = ngôn ngữ và chữ viết Trung Quốc (tiếng Trung). Đặt trước 老师 tạo thành “中文老师” (giáo viên dạy tiếng Trung).',
        collocations: [
          {
            hanzi: '中文老师',
            pinyin: 'Zhōngwén lǎoshī',
            meaningVi: 'giáo viên tiếng Trung Quốc',
          },
          {
            hanzi: '中文名字',
            pinyin: 'Zhōngwén míngzi',
            meaningVi: 'tên tiếng Trung',
          },
        ],
        example: {
          hanzi: '王一飞是我们的中文老师。',
          pinyin: 'Wáng Yīfēi shì wǒmen de Zhōngwén lǎoshī.',
          meaningVi: 'Vương Nhất Phi là giáo viên tiếng Trung Quốc của chúng mình.',
        },
      },
      // --- Bài khoá 2 ---
      {
        id: 'l3-w6',
        lessonId: 3,
        dialogueIndex: 2,
        hanzi: '这',
        pinyin: 'zhè',
        pinyinPlain: 'zhe',
        tones: [4],
        pos: 'đt.',
        meaningVi: 'này, đây',
        hanViet: 'GIÁ',
        memoryTipVi:
          'Chữ Văn 文 đặt trên bộ Sước 辶 (bước đi tới gần): chỉ người hoặc vật ở ngay gần người nói (“đây / này”). Mẫu câu “这是…” dùng để giới thiệu cả người lẫn vật.',
        collocations: [
          {
            hanzi: '这是谁',
            pinyin: 'zhè shì shéi',
            meaningVi: 'đây là ai',
          },
          {
            hanzi: '这是我老师',
            pinyin: 'zhè shì wǒ lǎoshī',
            meaningVi: 'đây là thầy/cô giáo của mình',
          },
        ],
        example: {
          hanzi: '这是我女朋友。',
          pinyin: 'Zhè shì wǒ nǚpéngyou.',
          meaningVi: 'Đây là bạn gái mình.',
        },
      },
      {
        id: 'l3-w7',
        lessonId: 3,
        dialogueIndex: 2,
        hanzi: '谁',
        pinyin: 'shéi/shuí',
        pinyinPlain: 'shei',
        tones: [2],
        pos: 'đt.',
        meaningVi: 'ai',
        hanViet: 'THÙY',
        memoryTipVi:
          'Bộ Ngôn 讠 (dùng lời nói để hỏi) + bộ Chuỷ 隹 (chim đuôi ngắn, có 4 nét ngang bên phải — đừng viết thiếu!). Đọc là “shéi” (phổ biến trong khẩu ngữ) hoặc “shuí” đều đúng.',
        collocations: [
          {
            hanzi: '这是谁？',
            pinyin: 'Zhè shì shéi?',
            meaningVi: 'Đây là ai?',
          },
          {
            hanzi: '她是谁？',
            pinyin: 'Tā shì shéi?',
            meaningVi: 'Cô ấy là ai?',
          },
        ],
        example: {
          hanzi: '请问，这是谁？',
          pinyin: 'Qǐngwèn, zhè shì shéi?',
          meaningVi: 'Xin hỏi, đây là ai vậy?',
        },
      },
      {
        id: 'l3-w8',
        lessonId: 3,
        dialogueIndex: 2,
        hanzi: '女朋友',
        pinyin: 'nǚpéngyou',
        pinyinPlain: 'nupengyou',
        tones: [3, 2, 0],
        pos: 'dt.',
        meaningVi: 'bạn gái, người yêu',
        hanViet: 'NỮ BẰNG HỮU',
        memoryTipVi:
          '女 (nǚ - nữ giới) + 朋友 (péngyou - bạn bè, chữ 朋 gồm hai vầng trăng 月 sóng đôi bên nhau). Khi gõ bàn phím Pinyin, nguyên âm “ü” trong “nǚ” được gõ bằng phím “v” (gõ “nvpengyou”).',
        collocations: [
          {
            hanzi: '我女朋友',
            pinyin: 'wǒ nǚpéngyou',
            meaningVi: 'bạn gái của mình',
          },
          {
            hanzi: '他的女朋友',
            pinyin: 'tā de nǚpéngyou',
            meaningVi: 'bạn gái của anh ấy',
          },
        ],
        example: {
          hanzi: '你女朋友是哪国人？',
          pinyin: 'Nǐ nǚpéngyou shì nǎ guó rén?',
          meaningVi: 'Bạn gái của bạn là người nước nào?',
        },
      },
      {
        id: 'l3-w9',
        lessonId: 3,
        dialogueIndex: 2,
        hanzi: '哪',
        pinyin: 'nǎ',
        pinyinPlain: 'na',
        tones: [3],
        pos: 'đt.',
        meaningVi: 'nào',
        hanViet: 'NÃ',
        memoryTipVi:
          'Có bộ Khẩu 口 ở bên trái vì dùng miệng để đặt câu hỏi “nào?” (giúp phân biệt với chữ 那 nà - kia/đó không có bộ Khẩu). Ghép “哪国人” = người nước nào.',
        collocations: [
          {
            hanzi: '哪国人',
            pinyin: 'nǎ guó rén',
            meaningVi: 'người nước nào',
          },
          {
            hanzi: '哪个老师',
            pinyin: 'nǎge lǎoshī',
            meaningVi: 'giáo viên nào',
          },
        ],
        example: {
          hanzi: '请问，你是哪国人？',
          pinyin: 'Qǐngwèn, nǐ shì nǎ guó rén?',
          meaningVi: 'Xin hỏi, bạn là người nước nào?',
        },
      },
      {
        id: 'l3-w10',
        lessonId: 3,
        dialogueIndex: 2,
        hanzi: '国',
        pinyin: 'guó',
        pinyinPlain: 'guo',
        tones: [2],
        pos: 'dt.',
        meaningVi: 'quốc gia, đất nước',
        hanViet: 'QUỐC',
        memoryTipVi:
          'Bộ Vi 囗 (đường biên giới bao quanh bốn phía) ôm trọn chữ Ngọc 玉 (báu vật quốc gia) ở bên trong.',
        collocations: [
          {
            hanzi: '哪国',
            pinyin: 'nǎ guó',
            meaningVi: 'nước nào',
          },
          {
            hanzi: '中国',
            pinyin: 'Zhōngguó',
            meaningVi: 'Trung Quốc',
          },
        ],
        example: {
          hanzi: '你的老师是哪国人？',
          pinyin: 'Nǐ de lǎoshī shì nǎ guó rén?',
          meaningVi: 'Giáo viên của bạn là người nước nào?',
        },
      },
      {
        id: 'l3-w11',
        lessonId: 3,
        dialogueIndex: 2,
        hanzi: '她',
        pinyin: 'tā',
        pinyinPlain: 'ta',
        tones: [1],
        pos: 'đt.',
        meaningVi: 'cô ấy, chị ấy, bạn ấy...',
        hanViet: 'THA',
        memoryTipVi:
          'Bộ Nữ 女 (phái nữ) + chữ Dã 也: dùng riêng cho ngôi thứ ba số ít giới tính nữ. Phát âm hoàn toàn giống chữ “他” (anh ấy - bộ Nhân đứng 亻), đều đọc là “tā” (thanh 1).',
        collocations: [
          {
            hanzi: '她是谁',
            pinyin: 'tā shì shéi',
            meaningVi: 'cô ấy là ai',
          },
          {
            hanzi: '她的工作',
            pinyin: 'tā de gōngzuò',
            meaningVi: 'công việc của cô ấy',
          },
        ],
        example: {
          hanzi: '她也是泰国人。',
          pinyin: 'Tā yě shì Tàiguó rén.',
          meaningVi: 'Cô ấy cũng là người Thái Lan.',
        },
      },
      {
        id: 'l3-w12',
        lessonId: 3,
        dialogueIndex: 2,
        hanzi: '泰国',
        pinyin: 'Tàiguó',
        pinyinPlain: 'taiguo',
        tones: [4, 2],
        pos: 'dtr.',
        meaningVi: 'Thái Lan (tên nước)',
        hanViet: 'THÁI QUỐC',
        isProperNoun: true,
        memoryTipVi:
          '泰 (Thái - bình an, thái bình, phiên âm âm đầu của Thailand) + 国 (quốc gia) = đất nước Thái Lan.',
        collocations: [
          {
            hanzi: '泰国人',
            pinyin: 'Tàiguó rén',
            meaningVi: 'người Thái Lan',
          },
          {
            hanzi: '泰国同学',
            pinyin: 'Tàiguó tóngxué',
            meaningVi: 'bạn học người Thái Lan',
          },
        ],
        example: {
          hanzi: '陈天中是泰国人。',
          pinyin: 'Chén Tiānzhōng shì Tàiguó rén.',
          meaningVi: 'Trần Thiên Trung là người Thái Lan.',
        },
      },
      // --- Bài khoá 3 ---
      {
        id: 'l3-w13',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '喂',
        pinyin: 'wèi',
        pinyinPlain: 'wei',
        tones: [4],
        pos: 'ct.',
        meaningVi: 'a lô',
        hanViet: 'ỦY',
        memoryTipVi:
          'Bộ Khẩu 口 (cái miệng) mở đầu cuộc gọi điện thoại hoặc gọi video: “A lô!”. Trong sách ghi thanh 4 (wèi), ngoài thực tế khi bắt máy hỏi thăm người Trung Quốc cũng hay kéo giọng thanh 2 (wéi?).',
        collocations: [
          {
            hanzi: '喂，你好！',
            pinyin: 'Wèi, nǐ hǎo!',
            meaningVi: 'A lô, xin chào!',
          },
          {
            hanzi: '喂，姐姐！',
            pinyin: 'Wèi, jiějie!',
            meaningVi: 'A lô, chị ơi!',
          },
        ],
        example: {
          hanzi: '喂，一飞！你工作还忙吗？',
          pinyin: 'Wèi, Yīfēi! Nǐ gōngzuò hái máng ma?',
          meaningVi: 'A lô, Nhất Phi à! Công việc của em vẫn bận lắm à?',
        },
      },
      {
        id: 'l3-w14',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '姐姐',
        pinyin: 'jiějie',
        pinyinPlain: 'jiejie',
        tones: [3, 0],
        pos: 'dt.',
        meaningVi: 'chị gái',
        hanViet: 'TỶ TỶ',
        memoryTipVi:
          'Bộ Nữ 女 (phụ nữ) + chữ Thả 且 (gợi âm). Các từ xưng hô ruột thịt trong tiếng Trung thường lặp lại âm tiết, âm thứ hai đọc thanh nhẹ: jiějie (chị gái).',
        collocations: [
          {
            hanzi: '我姐姐',
            pinyin: 'wǒ jiějie',
            meaningVi: 'chị gái của mình (lược bỏ 的)',
          },
          {
            hanzi: '好姐姐',
            pinyin: 'hǎo jiějie',
            meaningVi: 'người chị tốt',
          },
        ],
        example: {
          hanzi: '我姐姐也是老师。',
          pinyin: 'Wǒ jiějie yě shì lǎoshī.',
          meaningVi: 'Chị gái của mình cũng là giáo viên.',
        },
      },
      {
        id: 'l3-w15',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '工作',
        pinyin: 'gōngzuò',
        pinyinPlain: 'gongzuo',
        tones: [1, 4],
        pos: 'dt.',
        meaningVi: 'công việc',
        hanViet: 'CÔNG TÁC',
        memoryTipVi:
          '工 (công - hình thước thợ của người lao động) + 作 (tác - bộ Nhân đứng 亻 chỉ con người làm việc). Trong bài này dùng làm danh từ chỉ “công việc” (你工作忙吗？).',
        collocations: [
          {
            hanzi: '工作很忙',
            pinyin: 'gōngzuò hěn máng',
            meaningVi: 'công việc rất bận rộn',
          },
          {
            hanzi: '好工作',
            pinyin: 'hǎo gōngzuò',
            meaningVi: 'công việc tốt',
          },
        ],
        example: {
          hanzi: '我姐姐的工作不太忙。',
          pinyin: 'Wǒ jiějie de gōngzuò bú tài máng.',
          meaningVi: 'Công việc của chị gái mình không bận lắm.',
        },
      },
      {
        id: 'l3-w16',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '还',
        pinyin: 'hái',
        pinyinPlain: 'hai',
        tones: [2],
        pos: 'phó.',
        meaningVi: 'vẫn',
        hanViet: 'HOÀN',
        memoryTipVi:
          'Chữ Bất 不 đi trên bộ Sước 辶 -> trạng thái vẫn tiếp diễn như trước (“vẫn, còn”). Chú ý đây là chữ đa âm: khi làm phó từ mang nghĩa “vẫn / còn” đọc là “hái” (không đọc là huán).',
        collocations: [
          {
            hanzi: '还很忙',
            pinyin: 'hái hěn máng',
            meaningVi: 'vẫn rất bận',
          },
          {
            hanzi: '还好',
            pinyin: 'hái hǎo',
            meaningVi: 'vẫn ổn / cũng tạm ổn',
          },
        ],
        example: {
          hanzi: '你工作还忙吗？',
          pinyin: 'Nǐ gōngzuò hái máng ma?',
          meaningVi: 'Công việc của em vẫn bận lắm à?',
        },
      },
      {
        id: 'l3-w17',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '忙',
        pinyin: 'máng',
        pinyinPlain: 'mang',
        tones: [2],
        pos: 'tt.',
        meaningVi: 'bận, bận rộn',
        hanViet: 'MANG',
        memoryTipVi:
          'Chiết tự cực hay: bộ Tâm đứng 忄 (trái tim) + chữ Vong 亡 (mất): bận rộn cuốn cuồng đến mức “tim như quên mất nhịp”! Hay dùng trong câu hỏi thăm “你忙吗？”.',
        collocations: [
          {
            hanzi: '很忙',
            pinyin: 'hěn máng',
            meaningVi: 'rất bận',
          },
          {
            hanzi: '不太忙',
            pinyin: 'bú tài máng',
            meaningVi: 'không bận lắm',
          },
        ],
        example: {
          hanzi: '王老师工作很忙。',
          pinyin: 'Wáng lǎoshī gōngzuò hěn máng.',
          meaningVi: 'Công việc của cô Vương rất bận.',
        },
      },
      {
        id: 'l3-w18',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '吗',
        pinyin: 'ma',
        pinyinPlain: 'ma',
        tones: [0],
        pos: 'trợ.',
        meaningVi: '... phải không? (dùng ở cuối câu để hỏi)',
        hanViet: 'MA',
        memoryTipVi:
          'Bộ Khẩu 口 (cái miệng bật câu hỏi) + chữ Mã 马 (gợi âm đọc “ma”). Luôn đọc thanh nhẹ và đặt ở CUỐI câu trần thuật để biến câu đó thành câu hỏi có-không.',
        collocations: [
          {
            hanzi: '你是老师吗？',
            pinyin: 'Nǐ shì lǎoshī ma?',
            meaningVi: 'Bạn là giáo viên phải không?',
          },
          {
            hanzi: '你好吗？',
            pinyin: 'Nǐ hǎo ma?',
            meaningVi: 'Bạn có khoẻ không?',
          },
        ],
        example: {
          hanzi: '你也很忙吗？',
          pinyin: 'Nǐ yě hěn máng ma?',
          meaningVi: 'Chị cũng bận lắm phải không?',
        },
      },
      {
        id: 'l3-w19',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '对',
        pinyin: 'duì',
        pinyinPlain: 'dui',
        tones: [4],
        pos: 'tt.',
        meaningVi: 'đúng',
        hanViet: 'ĐỐI',
        memoryTipVi:
          'Bộ Hựu 又 (bàn tay) + bộ Thốn 寸 (thước đo chuẩn xác): làm việc chuẩn từng tấc -> “đúng, chính xác”. Rất hay đứng đầu câu trả lời xác nhận câu hỏi “吗” (“对，…” = Đúng vậy / Vâng).',
        collocations: [
          {
            hanzi: '对，我是学生',
            pinyin: 'duì, wǒ shì xuéshēng',
            meaningVi: 'đúng vậy, mình là học sinh',
          },
          {
            hanzi: '不对',
            pinyin: 'bú duì',
            meaningVi: 'không đúng',
          },
        ],
        example: {
          hanzi: '对，我还很忙。',
          pinyin: 'Duì, wǒ hái hěn máng.',
          meaningVi: 'Vâng / Đúng vậy, em vẫn rất bận.',
        },
      },
      {
        id: 'l3-w20',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '太',
        pinyin: 'tài',
        pinyinPlain: 'tai',
        tones: [4],
        pos: 'phó.',
        meaningVi: 'quá, lắm',
        hanViet: 'THÁI',
        memoryTipVi:
          'Chữ Đại 大 (to lớn) thêm một dấu chấm ở dưới chân -> mức độ còn vượt hơn cả lớn: “quá, lắm”. Khi phủ định dùng “不太 + Tính từ” (bú tài…, biến điệu 不 thành thanh 2) mang nghĩa nhẹ nhàng “không … lắm”.',
        collocations: [
          {
            hanzi: '不太忙',
            pinyin: 'bú tài máng',
            meaningVi: 'không bận lắm',
          },
          {
            hanzi: '不太好',
            pinyin: 'bú tài hǎo',
            meaningVi: 'không tốt lắm',
          },
        ],
        example: {
          hanzi: '我不太忙。',
          pinyin: 'Wǒ bú tài máng.',
          meaningVi: 'Chị không bận lắm.',
        },
      },
      {
        id: 'l3-w21',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '我们',
        pinyin: 'wǒmen',
        pinyinPlain: 'women',
        tones: [3, 0],
        pos: 'đt.',
        meaningVi: 'chúng tôi, chúng ta (đại từ nhân xưng ngôi thứ nhất số nhiều)',
        hanViet: 'NGÃ MÔN',
        memoryTipVi:
          '我 (wǒ - tôi) + hậu tố số nhiều 们 (men) = chúng tôi, chúng mình, tụi mình, gia đình mình.',
        collocations: [
          {
            hanzi: '我们的老师',
            pinyin: 'wǒmen de lǎoshī',
            meaningVi: 'giáo viên của chúng mình',
          },
          {
            hanzi: '我们很想你',
            pinyin: 'wǒmen hěn xiǎng nǐ',
            meaningVi: 'chúng mình / cả nhà rất nhớ bạn',
          },
        ],
        example: {
          hanzi: '我们都是王老师的学生。',
          pinyin: 'Wǒmen dōu shì Wáng lǎoshī de xuéshēng.',
          meaningVi: 'Chúng mình đều là học sinh của cô Vương.',
        },
      },
      {
        id: 'l3-w22',
        lessonId: 3,
        dialogueIndex: 3,
        hanzi: '想',
        pinyin: 'xiǎng',
        pinyinPlain: 'xiang',
        tones: [3],
        pos: 'đgt.',
        meaningVi: 'nhớ',
        hanViet: 'TƯỞNG',
        memoryTipVi:
          'Bên trên là chữ Tương 相 (hình ảnh người thương: bộ Mộc 木 + bộ Mục 目 con mắt), bên dưới là bộ Tâm 心 (trái tim): khắc ghi hình bóng người thân trong tim chính là “nhớ nhung” (想你 = nhớ bạn/em).',
        collocations: [
          {
            hanzi: '很想你',
            pinyin: 'hěn xiǎng nǐ',
            meaningVi: 'rất nhớ bạn / em',
          },
          {
            hanzi: '想你们',
            pinyin: 'xiǎng nǐmen',
            meaningVi: 'nhớ mọi người / nhớ các bạn',
          },
        ],
        example: {
          hanzi: '我们很想你。— 我也想你们。',
          pinyin: 'Wǒmen hěn xiǎng nǐ. — Wǒ yě xiǎng nǐmen.',
          meaningVi: 'Cả nhà rất nhớ em. — Em cũng nhớ mọi người.',
        },
      },
    ],
    dialogues: [
      {
        id: 'l3-d1',
        index: 1,
        titleVi: 'Bài khoá 1',
        contextZh: '在校园里，李文和白家月第一次相遇，两人继续聊天儿。',
        contextVi: 'Lý Văn và Bạch Gia Nguyệt gặp nhau lần đầu, hai người tiếp tục trò chuyện trong khuôn viên trường.',
        lines: [
          {
            speakerId: 'li-wen',
            speakerZh: '李文',
            speakerVi: 'Lý Văn',
            hanzi: '我是中国人。',
            pinyin: 'Wǒ shì Zhōngguó rén.',
            meaningVi: 'Mình là người Trung Quốc.',
          },
          {
            speakerId: 'bai-jiayue',
            speakerZh: '白家月',
            speakerVi: 'Bạch Gia Nguyệt',
            hanzi: '我是法国人。我的中文老师也是中国人。',
            pinyin: 'Wǒ shì Fǎguó rén. Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.',
            meaningVi: 'Mình là người Pháp. Giáo viên tiếng Trung Quốc của mình cũng là người Trung Quốc.',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Trật tự cụm danh từ “我的中文老师”',
            contentVi:
              'Trong tiếng Trung, mọi thành phần bổ nghĩa đều đứng TRƯỚC danh từ chính “老师”: 我的 (của mình) + 中文 (tiếng Trung) + 老师 (giáo viên) = “Giáo viên tiếng Trung Quốc của mình”.',
            examples: [
              {
                hanzi: '我的中文老师',
                pinyin: 'wǒ de Zhōngwén lǎoshī',
                meaningVi: 'giáo viên tiếng Trung Quốc của mình',
              },
            ],
          },
        ],
      },
      {
        id: 'l3-d2',
        index: 2,
        titleVi: 'Bài khoá 2',
        contextZh: '在教室里，下课后，安妮在看陈天中手机里的照片。',
        contextVi: 'Sau giờ học, Annie đang xem ảnh trên điện thoại di động của Trần Thiên Trung ở trong lớp học.',
        lines: [
          {
            speakerId: 'anni',
            speakerZh: '安妮',
            speakerVi: 'Annie',
            hanzi: '这是谁？',
            pinyin: 'Zhè shì shéi?',
            meaningVi: 'Đây là ai vậy?',
          },
          {
            speakerId: 'chen-tianzhong',
            speakerZh: '陈天中',
            speakerVi: 'Trần Thiên Trung',
            hanzi: '这是我女朋友。',
            pinyin: 'Zhè shì wǒ nǚpéngyou.',
            meaningVi: 'Đây là bạn gái mình.',
          },
          {
            speakerId: 'anni',
            speakerZh: '安妮',
            speakerVi: 'Annie',
            hanzi: '你女朋友是哪国人？',
            pinyin: 'Nǐ nǚpéngyou shì nǎ guó rén?',
            meaningVi: 'Bạn gái của bạn là người nước nào?',
          },
          {
            speakerId: 'chen-tianzhong',
            speakerZh: '陈天中',
            speakerVi: 'Trần Thiên Trung',
            hanzi: '她也是泰国人。',
            pinyin: 'Tā yě shì Tàiguó rén.',
            meaningVi: 'Cô ấy cũng là người Thái Lan.',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Cách đọc từ “谁” (Tiểu Ngữ giúp sức)',
            contentVi:
              'Từ “谁” (ai) thường được đọc là “shéi” trong giao tiếp hằng ngày, ngoài ra cũng có thể đọc là “shuí”. Cả hai cách đọc đều được chấp nhận trong tiếng Phổ thông chuẩn.',
            examples: [
              {
                hanzi: '这是谁？',
                pinyin: 'Zhè shì shéi? / Zhè shì shuí?',
                meaningVi: 'Đây là ai vậy?',
              },
            ],
          },
        ],
      },
      {
        id: 'l3-d3',
        index: 3,
        titleVi: 'Bài khoá 3',
        contextZh: '在家里，王一雪给王一飞打视频电话。',
        contextVi: 'Vương Nhất Tuyết đang gọi video cho Vương Nhất Phi ở trong nhà.',
        lines: [
          {
            speakerId: 'wang-yixue',
            speakerZh: '王一雪',
            speakerVi: 'Vương Nhất Tuyết',
            hanzi: '喂，一飞！',
            pinyin: 'Wèi, Yīfēi!',
            meaningVi: 'A lô, Nhất Phi à!',
          },
          {
            speakerId: 'wang-yifei',
            speakerZh: '王一飞',
            speakerVi: 'Vương Nhất Phi',
            hanzi: '姐姐！',
            pinyin: 'Jiějie!',
            meaningVi: 'Vâng, chị!',
          },
          {
            speakerId: 'wang-yixue',
            speakerZh: '王一雪',
            speakerVi: 'Vương Nhất Tuyết',
            hanzi: '你工作还忙吗？',
            pinyin: 'Nǐ gōngzuò hái máng ma?',
            meaningVi: 'Công việc của em vẫn bận lắm à?',
          },
          {
            speakerId: 'wang-yifei',
            speakerZh: '王一飞',
            speakerVi: 'Vương Nhất Phi',
            hanzi: '对，还很忙。你也很忙吗？',
            pinyin: 'Duì, hái hěn máng. Nǐ yě hěn máng ma?',
            meaningVi: 'Vâng, vẫn rất bận. Chị cũng bận lắm phải không?',
          },
          {
            speakerId: 'wang-yixue',
            speakerZh: '王一雪',
            speakerVi: 'Vương Nhất Tuyết',
            hanzi: '我不太忙。我们很想你。',
            pinyin: 'Wǒ bú tài máng. Wǒmen hěn xiǎng nǐ.',
            meaningVi: 'Chị không bận lắm. Mọi người đều rất nhớ em.',
          },
          {
            speakerId: 'wang-yifei',
            speakerZh: '王一飞',
            speakerVi: 'Vương Nhất Phi',
            hanzi: '我也想你们。',
            pinyin: 'Wǒ yě xiǎng nǐmen.',
            meaningVi: 'Em cũng nhớ mọi người.',
          },
        ],
        xiaoyuTips: [
          {
            title: 'Biến điệu của “不” trong “不太忙”',
            contentVi:
              'Vì “太” (tài) mang thanh 4 nên “不” đứng trước nó phải biến điệu thành thanh 2: “bú tài máng” (không bận lắm) — cách nói giảm nhẹ rất lịch sự và tự nhiên trong tiếng Trung.',
            examples: [
              {
                hanzi: '我不太忙。',
                pinyin: 'Wǒ bú tài máng.',
                meaningVi: 'Chị không bận lắm.',
              },
            ],
          },
        ],
      },
    ],
    grammarPoints: [
      {
        id: 'l3-g1',
        lessonId: 3,
        index: 1,
        titleZh: '“是”字句',
        titleVi: 'Câu chữ “是”',
        category: 'verbs-modals',
        summaryVi:
          'Câu chữ “是” dùng để định danh, giới thiệu tên tuổi, nghề nghiệp, quốc tịch hoặc phân loại người/sự vật; hình thức phủ định là “不是” (bú shì).',
        formulas: [
          {
            label: 'Khẳng định',
            pattern: 'Chủ ngữ + 是 + Danh từ / Cụm danh từ',
            exampleZh: '我是法国人。',
            examplePinyin: 'Wǒ shì Fǎguó rén.',
            exampleVi: 'Mình là người Pháp.',
          },
          {
            label: 'Phủ định',
            pattern: 'Chủ ngữ + 不是 + Danh từ / Cụm danh từ',
            exampleZh: '我老师不是法国人。',
            examplePinyin: 'Wǒ lǎoshī bú shì Fǎguó rén.',
            exampleVi: 'Giáo viên của mình không phải là người Pháp.',
          },
          {
            label: 'Nghi vấn (吗 / 谁 / 哪国人)',
            pattern: 'Chủ ngữ + 是 + Tân ngữ + 吗？ / 主语 + 是 + 谁 / 哪国人？',
            exampleZh: '你女朋友是哪国人？',
            examplePinyin: 'Nǐ nǚpéngyou shì nǎ guó rén?',
            exampleVi: 'Bạn gái của bạn là người nước nào?',
          },
        ],
        explanationVi:
          'Câu chữ “是” được dùng để diễn đạt sự đồng nhất (định danh người/vật là ai, cái gì, ví dụ “这是我女朋友”) hoặc phân loại thuộc nhóm nào (quốc tịch, nghề nghiệp, ví dụ “她是中文老师”). Để phủ định, đặt phó từ “不” ngay trước “是” tạo thành “不是” (chú ý biến điệu đọc là “bú shì”). Khi có thêm các phó từ như “也” (cũng), đặt “也” đứng trước “是” hoặc “不是” (“她也是泰国人”).',
        usageNotesVi: [
          'Lỗi người Việt hay mắc nhất: Dùng “是” trước tính từ theo kiểu dịch từng chữ từ tiếng Anh (to be + adj) như “*我是忙” hay “*她是高兴”. Hãy nhớ: “是” nối với DANH TỪ; còn với tính từ phải dùng “很 / 不太” (“我很忙”, “我不太忙”).',
          'Khi hỏi quốc tịch, cấu trúc cố định là “Chủ ngữ + 是 + 哪国人？” (người nước nào), không nói “*什么国人”.',
          'Khi giới thiệu một người qua ảnh hoặc trực tiếp trước mặt, dùng đại từ “这” làm chủ ngữ: “这是王老师” (Đây là cô Vương), không nói “*她是这…”.',
        ],
        examples: [
          {
            hanzi: '我是法国人。',
            pinyin: 'Wǒ shì Fǎguó rén.',
            meaningVi: 'Mình là người Pháp.',
          },
          {
            hanzi: '她是中文老师。',
            pinyin: 'Tā shì Zhōngwén lǎoshī.',
            meaningVi: 'Cô ấy là giáo viên tiếng Trung Quốc.',
          },
          {
            hanzi: '我老师不是法国人。',
            pinyin: 'Wǒ lǎoshī bú shì Fǎguó rén.',
            meaningVi: 'Giáo viên của mình không phải là người Pháp.',
          },
          {
            hanzi: '这是谁？— 这是我女朋友。',
            pinyin: 'Zhè shì shéi? — Zhè shì wǒ nǚpéngyou.',
            meaningVi: 'Đây là ai vậy? — Đây là bạn gái mình.',
          },
        ],
        miniExercises: [
          {
            id: 'l3-g1-me1',
            type: 'sentence-order',
            promptVi: 'Sắp xếp các từ sau thành câu phủ định chữ “是” đúng ngữ pháp:',
            tokens: ['法国人', '不是', '我老师', '。'],
            answer: '我老师不是法国人。',
            explanationVi:
              'Chủ ngữ “我老师” + vị ngữ phủ định “不是” + tân ngữ chỉ quốc tịch “法国人” -> “我老师不是法国人。”.',
          },
          {
            id: 'l3-g1-me2',
            type: 'multiple-choice',
            promptVi: 'Câu nào sau đây dùng ĐÚNG ngữ pháp tiếng Trung?',
            options: ['她是中文老师。', '她是很忙。', '我是很高兴。', '你是国哪人？'],
            answer: '她是中文老师。',
            explanationVi:
              '“是” dùng để nối chủ ngữ với danh từ “中文老师”. Các câu “*她是很忙” và “*我是很高兴” sai vì thừa “是” trước tính từ.',
          },
        ],
      },
      {
        id: 'l3-g2',
        lessonId: 3,
        index: 2,
        titleZh: '结构助词“的”',
        titleVi: 'Trợ từ kết cấu “的” & quy tắc lược bỏ “的”',
        category: 'particles',
        summaryVi:
          'Trợ từ “的” đặt giữa Định ngữ và Trung tâm ngữ (“Định ngữ + 的 + Danh từ chính”) để chỉ quan hệ sở hữu; có thể lược bỏ “的” khi đại từ nhân xưng đi với người thân hoặc quan hệ gần gũi.',
        formulas: [
          {
            label: 'Sở hữu tiêu chuẩn',
            pattern: 'Định ngữ (Chủ sở hữu) + 的 + Trung tâm ngữ (Danh từ chính)',
            exampleZh: '白家月的中文老师 / 你的名字',
            examplePinyin: 'Bái Jiāyuè de Zhōngwén lǎoshī / nǐ de míngzi',
            exampleVi: 'giáo viên tiếng Trung của Bạch Gia Nguyệt / tên của bạn',
          },
          {
            label: 'Lược bỏ “的” (thân thuộc)',
            pattern: 'Đại từ nhân xưng (我/你/他/她) + Danh từ người thân / quan hệ gần',
            exampleZh: '我妈妈 / 我姐姐 / 我老师 / 你同学',
            examplePinyin: 'wǒ māma / wǒ jiějie / wǒ lǎoshī / nǐ tóngxué',
            exampleVi: 'mẹ mình / chị gái mình / thầy cô mình / bạn học của bạn',
          },
        ],
        explanationVi:
          'Trợ từ kết cấu “的” được đặt giữa định ngữ (thành phần bổ nghĩa/sở hữu) và trung tâm ngữ (danh từ chính) để diễn đạt mối quan hệ sở hữu hoặc phụ thuộc. Quy tắc quan trọng trong sách: Trong trường hợp trước “的” là đại từ nhân xưng (我, 你, 他, 她, 我们…) và sau “的” là từ chỉ quan hệ thân thuộc trong gia đình (妈妈, 姐姐…) hoặc danh từ chỉ người có quan hệ gắn bó gần gũi (老师, 学生, 同学, 女朋友), chữ “的” có thể được lược bỏ để câu nói tự nhiên, thân mật hơn.',
        usageNotesVi: [
          'Cảnh báo lỗi ngược trật tự số 1 của người Việt: Tiếng Việt nói “Cái B của A” (tên của bạn, bạn gái của Trần Thiên Trung), nhưng tiếng Trung BẮT BUỘC lật ngược lại thành “A 的 B” (“你的名字”, “陈天中的女朋友”), tuyệt đối không nói “*名字的你”!',
          'Khi chủ sở hữu là tên riêng (không phải đại từ nhân xưng) hoặc danh từ chính là đồ vật/khái niệm trừu tượng (như 名字), thường PHẢI GIỮ “的” (ví dụ: “白家月的中文老师”, “你的名字”, không nói “*你名字”).',
          'Nếu trước danh từ chỉ người đã có thêm một định ngữ khác đứng chắn giữa (như “中文” trong “我的中文老师”), ta thường giữ lại “的” để nhịp câu rõ ràng.',
        ],
        examples: [
          {
            hanzi: '白家月的中文老师是中国人。',
            pinyin: 'Bái Jiāyuè de Zhōngwén lǎoshī shì Zhōngguó rén.',
            meaningVi: 'Giáo viên tiếng Trung của Bạch Gia Nguyệt là người Trung Quốc.',
          },
          {
            hanzi: '你的名字很好！',
            pinyin: 'Nǐ de míngzi hěn hǎo!',
            meaningVi: 'Tên của bạn rất hay!',
          },
          {
            hanzi: '这是我老师。',
            pinyin: 'Zhè shì wǒ lǎoshī.',
            meaningVi: 'Đây là giáo viên của mình. (Lược bỏ 的 giữa đại từ 我 và 老师)',
          },
          {
            hanzi: '她是陈天中的女朋友。',
            pinyin: 'Tā shì Chén Tiānzhōng de nǚpéngyou.',
            meaningVi: 'Cô ấy là bạn gái của Trần Thiên Trung.',
          },
        ],
        miniExercises: [
          {
            id: 'l3-g2-me1',
            type: 'dialogue-complete',
            promptVi: 'Hoàn thành đoạn hội thoại theo bài tập trong sách giáo khoa (trang 12):',
            questionZh: 'A：这是我____。\nB：老师，您好！',
            questionPinyin: 'A: Zhè shì wǒ ____.\nB: Lǎoshī, nín hǎo!',
            options: ['老师', '学生', '名字', '工作'],
            answer: '老师',
            explanationVi:
              'Người B chào “老师，您好！”, suy ra người A đang giới thiệu giáo viên của mình: “这是我老师。” (lược bỏ 的 sau đại từ 我).',
          },
          {
            id: 'l3-g2-me2',
            type: 'dialogue-complete',
            promptVi: 'Hoàn thành đoạn hội thoại hỏi tên giáo viên (bài tập sách giáo khoa trang 12):',
            questionZh: '李文：请问，你____叫什么名字？\n白家月：我老师叫王一飞。',
            questionPinyin: 'Lǐ Wén: Qǐngwèn, nǐ ____ jiào shénme míngzi?\nBái Jiāyuè: Wǒ lǎoshī jiào Wáng Yīfēi.',
            options: ['老师', '的你', '什么', '名字'],
            answer: '老师',
            explanationVi:
              'Câu trả lời là “我老师叫王一飞” (Giáo viên của mình tên là Vương Nhất Phi), nên câu hỏi tương ứng là “你老师叫什么名字？” (lược bỏ 的).',
          },
        ],
      },
      {
        id: 'l3-g3',
        lessonId: 3,
        index: 3,
        titleZh: '用“吗”的是非问句',
        titleVi: 'Câu hỏi “có... (hay) không?” sử dụng từ “吗”',
        category: 'particles',
        summaryVi:
          'Đặt trợ từ ngữ khí “吗” (đọc thanh nhẹ) vào ngay cuối câu trần thuật để tạo thành câu hỏi đúng-sai / có-không (“……吗？”) mà không cần đảo trật tự từ.',
        formulas: [
          {
            label: 'Câu hỏi với “吗”',
            pattern: 'Câu trần thuật (Khẳng định / Phủ định) + 吗？',
            exampleZh: '你是他的中文老师吗？ / 你也很忙吗？',
            examplePinyin: 'Nǐ shì tā de Zhōngwén lǎoshī ma? / Nǐ yě hěn máng ma?',
            exampleVi: 'Bạn là giáo viên tiếng Trung của anh ấy phải không? / Bạn cũng rất bận à?',
          },
          {
            label: 'Trả lời khẳng định',
            pattern: '对 / 是（的），+ Câu khẳng định',
            exampleZh: '对，我还很忙。',
            examplePinyin: 'Duì, wǒ hái hěn máng.',
            exampleVi: 'Vâng / Đúng vậy, em vẫn rất bận.',
          },
          {
            label: 'Trả lời phủ định',
            pattern: '不 / 不是，+ Câu phủ định (不是 / 不太…)',
            exampleZh: '我不太忙。 / 我不是老师。',
            examplePinyin: 'Wǒ bú tài máng. / Wǒ bú shì lǎoshī.',
            exampleVi: 'Mình không bận lắm. / Mình không phải là giáo viên.',
          },
        ],
        explanationVi:
          '“吗” là trợ từ ngữ khí thường được đặt ở cuối câu trần thuật và thêm dấu chấm hỏi để tạo thành câu hỏi “có... (hay) không?” hoặc “... phải không?”. Bạn không cần thay đổi bất kỳ vị trí từ nào trong câu gốc: ví dụ từ câu kể “你是学生。” (Bạn là học sinh.) chỉ cần thêm “吗？” vào cuối là thành “你是学生吗？” (Bạn là học sinh phải không?).',
        usageNotesVi: [
          'Lỗi người Việt cực kỳ hay mắc: TUYỆT ĐỐI KHÔNG gắn thêm “吗” vào câu đã có đại từ nghi vấn như 什么, 谁, 哪! Ví dụ: nói “你叫什么名字？” hoặc “这是谁？”, KHÔNG BAO GIỜ nói “*你叫什么名字吗？” hay “*这是谁吗？”.',
          'Trong câu hỏi với “吗” có vị ngữ tính từ, người Trung Quốc thường lược bỏ “很” nếu hỏi trung tính (“你工作忙吗？” = Công việc của bạn có bận không?), hoặc giữ “很” khi phỏng đoán theo ý trước đó (“你也很忙吗？” = Chị cũng rất bận phải không?).',
        ],
        examples: [
          {
            hanzi: '你也很忙吗？',
            pinyin: 'Nǐ yě hěn máng ma?',
            meaningVi: 'Chị cũng rất bận phải không?',
          },
          {
            hanzi: '你是他的中文老师吗？',
            pinyin: 'Nǐ shì tā de Zhōngwén lǎoshī ma?',
            meaningVi: 'Cô là giáo viên tiếng Trung Quốc của cậu ấy phải không?',
          },
          {
            hanzi: '你有姐姐吗？',
            pinyin: 'Nǐ yǒu jiějie ma?',
            meaningVi: 'Bạn có chị gái không?',
          },
          {
            hanzi: '你工作还忙吗？— 我不太忙。',
            pinyin: 'Nǐ gōngzuò hái máng ma? — Wǒ bú tài máng.',
            meaningVi: 'Công việc của bạn vẫn bận à? — Mình không bận lắm.',
          },
        ],
        miniExercises: [
          {
            id: 'l3-g3-me1',
            type: 'fill-blank',
            promptVi: 'Điền trợ từ thích hợp vào cuối câu để tạo câu hỏi “có... không”:',
            questionZh: '你是白家月的同学____？',
            questionPinyin: 'Nǐ shì Bái Jiāyuè de tóngxué ____?',
            options: ['吗', '的', '们', '什么'],
            answer: '吗',
            explanationVi:
              'Câu chưa có từ nghi vấn, thêm trợ từ ngữ khí “吗” vào cuối câu để hỏi “Bạn là bạn học của Bạch Gia Nguyệt phải không?”.',
          },
          {
            id: 'l3-g3-me2',
            type: 'multiple-choice',
            promptVi: 'Câu hỏi nào dưới đây bị SAI ngữ pháp do dùng thừa từ “吗”?',
            options: [
              '你叫什么名字吗？',
              '你是中国人吗？',
              '你工作还忙吗？',
              '她是你的中文老师吗？',
            ],
            answer: '你叫什么名字吗？',
            explanationVi:
              'Câu đã có đại từ nghi vấn “什么” thì không được thêm “吗” ở cuối câu (chỉ nói “你叫什么名字？”).',
          },
        ],
      },
    ],
    exercises: [
      // Sách giáo khoa Bài tập tổng hợp trang 15: câu (1)~(4) + mô tả tranh + sắp xếp câu
      {
        id: 'l3-ex1',
        type: 'fill-blank',
        promptVi: '[Bài tập tổng hợp 1] Chọn từ thích hợp điền vào chỗ trống:',
        questionZh: '你工作忙____？',
        questionPinyin: 'Nǐ gōngzuò máng ____?',
        options: ['吗', '哪', '谁', '想'],
        answer: '吗',
        explanationVi:
          'Đặt trợ từ ngữ khí “吗” ở cuối câu trần thuật “你工作忙” để tạo câu hỏi “Công việc của bạn có bận không?”.',
      },
      {
        id: 'l3-ex2',
        type: 'fill-blank',
        promptVi: '[Bài tập tổng hợp 2] Chọn từ thích hợp điền vào chỗ trống:',
        questionZh: '我很____你们。',
        questionPinyin: 'Wǒ hěn ____ nǐmen.',
        options: ['想', '吗', '谁', '哪'],
        answer: '想',
        explanationVi:
          'Sau phó từ chỉ mức độ “很” và trước tân ngữ chỉ người “你们”, điền động từ tâm lý “想” -> “我很想你们。” (Mình rất nhớ các bạn / mọi người.).',
      },
      {
        id: 'l3-ex3',
        type: 'dialogue-complete',
        promptVi: '[Bài tập tổng hợp 3] Hoàn thành đoạn hội thoại hỏi quốc tịch giữa Bạch Gia Nguyệt và Lý Văn:',
        questionZh: '白家月：你是____国人？\n李文：我是中国人。',
        questionPinyin: 'Bái Jiāyuè: Nǐ shì ____ guó rén?\nLǐ Wén: Wǒ shì Zhōngguó rén.',
        options: ['哪', '谁', '什么', '吗'],
        answer: '哪',
        explanationVi:
          'Mẫu câu hỏi quốc tịch cố định là “你是哪国人？” (Bạn là người nước nào?) — trả lời “我是中国人。”.',
      },
      {
        id: 'l3-ex4',
        type: 'dialogue-complete',
        promptVi: '[Bài tập tổng hợp 4] Hoàn thành đoạn hội thoại giữa Bạch Gia Nguyệt và Annie:',
        questionZh: '白家月：她是____？\n安妮：她是陈天中的女朋友。',
        questionPinyin: 'Bái Jiāyuè: Tā shì ____?\nĀnnī: Tā shì Chén Tiānzhōng de nǚpéngyou.',
        options: ['谁', '哪', '吗', '什么'],
        answer: '谁',
        explanationVi:
          'Câu trả lời giới thiệu danh tính một người (“Cô ấy là bạn gái của Trần Thiên Trung”), nên câu hỏi dùng đại từ nghi vấn “谁” (ai): “她是谁？”.',
      },
      {
        id: 'l3-ex5',
        type: 'fill-blank',
        promptVi: '[Mô tả hình ảnh SGK] Điền từ thích hợp để hoàn chỉnh câu giới thiệu Trần Thiên Trung:',
        questionZh: '他叫陈天中，是泰国人，他____也是泰国人。',
        questionPinyin: 'Tā jiào Chén Tiānzhōng, shì Tàiguó rén, tā ____ yě shì Tàiguó rén.',
        contextVi: 'Dựa vào nội dung Bài khoá 2 về Trần Thiên Trung và bạn gái.',
        options: ['女朋友', '中文', '名字', '工作'],
        answer: '女朋友',
        explanationVi:
          'Theo Bài khoá 2, bạn gái của Trần Thiên Trung cũng là người Thái Lan: “他女朋友也是泰国人。”.',
      },
      {
        id: 'l3-ex6',
        type: 'multiple-choice',
        promptVi: 'Cách dịch cụm “Giáo viên tiếng Trung Quốc của mình” nào sau đây ĐÚNG chuẩn?',
        options: [
          '我的中文老师',
          '老师的中文我',
          '我老师中文的',
          '中文的老师我',
        ],
        answer: '我的中文老师',
        explanationVi:
          'Trong tiếng Trung, định ngữ sở hữu “我的” đứng đầu, tiếp đến là định ngữ chuyên môn “中文”, và danh từ chính “老师” đứng cuối cùng: “我的中文老师”.',
      },
      {
        id: 'l3-ex7',
        type: 'sentence-order',
        promptVi: 'Sắp xếp các từ sau thành câu giới thiệu quốc tịch đúng ngữ pháp:',
        tokens: ['中国人', '是', '我', '。'],
        answer: '我是中国人。',
        explanationVi:
          'Câu chữ “是” cơ bản: Chủ ngữ “我” + động từ “是” + tân ngữ “中国人” -> “我是中国人。”.',
      },
      {
        id: 'l3-ex8',
        type: 'sentence-order',
        promptVi: 'Sắp xếp các từ sau thành câu hỏi thăm công việc bằng trợ từ “吗”:',
        tokens: ['忙', '你工作', '吗', '还', '？'],
        answer: '你工作还忙吗？',
        explanationVi:
          'Chủ ngữ “你工作” + phó từ “还” (vẫn) + tính từ “忙” + trợ từ nghi vấn cuối câu “吗？”.',
      },
    ],
    roleplayTask: {
      titleVi: 'Hoạt động trên lớp: Hoạt động nhóm tự giới thiệu & giới thiệu bạn học',
      instructionVi:
        'Ba đến bốn người một nhóm, lần lượt tự giới thiệu họ tên, quốc tịch của mình và giới thiệu các bạn cùng nhóm (dùng câu chữ “是” và trợ từ “的”), sau đó trình bày trước lớp.',
      sampleLines: [
        {
          speaker: 'Bạch Gia Nguyệt',
          zh: '大家好！我叫白家月，我是法国人。',
          pinyin: 'Dàjiā hǎo! Wǒ jiào Bái Jiāyuè, wǒ shì Fǎguó rén.',
          vi: 'Chào mọi người! Mình tên là Bạch Gia Nguyệt, mình là người Pháp.',
        },
        {
          speaker: 'Bạch Gia Nguyệt',
          zh: '陈天中是我同学，他是泰国人。',
          pinyin: 'Chén Tiānzhōng shì wǒ tóngxué, tā shì Tàiguó rén.',
          vi: 'Trần Thiên Trung là bạn học của mình, bạn ấy là người Thái Lan.',
        },
        {
          speaker: 'Lý Văn',
          zh: '大家好！我叫李文，我是中国人。王一飞是我们的中文老师。',
          pinyin: 'Dàjiā hǎo! Wǒ jiào Lǐ Wén, wǒ shì Zhōngguó rén. Wáng Yīfēi shì wǒmen de Zhōngwén lǎoshī.',
          vi: 'Chào mọi người! Mình tên là Lý Văn, mình là người Trung Quốc. Vương Nhất Phi là giáo viên tiếng Trung của chúng mình.',
        },
        {
          speaker: 'Cả nhóm',
          zh: '很高兴认识大家，谢谢！',
          pinyin: 'Hěn gāoxìng rènshi dàjiā, xièxie!',
          vi: 'Rất vui được làm quen với mọi người, xin cảm ơn!',
        },
      ],
    },
    unitCheckpoint: {
      rangeLabel: 'Bài 1 ~ Bài 3',
      canDoStatements: [
        {
          skillZh: '汉语的基本语序',
          skillVi: 'Trật tự từ cơ bản của câu trong tiếng Trung Quốc',
          exampleZh: '我叫白家月。',
          exampleVi: 'Mình tên là Bạch Gia Nguyệt.',
        },
        {
          skillZh: '招呼语',
          skillVi: 'Cách chào hỏi',
          exampleZh: '你好！',
          exampleVi: 'Xin chào!',
        },
        {
          skillZh: '致谢语',
          skillVi: 'Cách bày tỏ cảm ơn',
          exampleZh: '谢谢！',
          exampleVi: 'Cảm ơn!',
        },
        {
          skillZh: '告别语',
          skillVi: 'Cách tạm biệt',
          exampleZh: '再见！',
          exampleVi: 'Tạm biệt!',
        },
        {
          skillZh: '致歉语',
          skillVi: 'Cách xin lỗi',
          exampleZh: '对不起。',
          exampleVi: 'Xin lỗi.',
        },
        {
          skillZh: '自我介绍、互相介绍',
          skillVi: 'Tự giới thiệu và giới thiệu lẫn nhau',
          exampleZh: '我叫李文。',
          exampleVi: 'Mình tên là Lý Văn.',
        },
        {
          skillZh: '“是”字句',
          skillVi: 'Câu chữ “是”',
          exampleZh: '我是学生。',
          exampleVi: 'Mình là học sinh.',
        },
        {
          skillZh: '结构助词“的”',
          skillVi: 'Trợ từ kết cấu “的”',
          exampleZh: '我的中文老师。',
          exampleVi: 'Giáo viên tiếng Trung Quốc của mình.',
        },
        {
          skillZh: '用“吗”的是非问句',
          skillVi: 'Câu hỏi “có... (hay) không” sử dụng từ “吗”',
          exampleZh: '你是学生吗？',
          exampleVi: 'Bạn là học sinh phải không?',
        },
      ],
    },
  },
];
