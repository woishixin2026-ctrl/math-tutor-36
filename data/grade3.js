// 人教版三年级（上/下）系统拔升 + 浅奥拓展 + 奥数实练 + 轻量双语题库
// 课内骨架对齐开源项目 xiaowen-pm/pep-primary-math-taxonomy (3-up & 3-down)
window.GRADE3_MODULES = [
  {
    id: 'g3_calc',
    grade: 3,
    order: 1,
    title: '混合运算与巧算速算',
    subtitle: '从运算顺序到“带符号搬家”、凑整与分组巧算',
    pepUnit: '人教版三上 · 数的运算（混合运算、括号与多位数乘法）',
    olympiadTag: '浅奥 · 计算技巧',
    coreIdea: '课内要求掌握“先乘除后加减、有括号先算括号内”。浅奥拔升的关键是观察数字特征：利用“凑整好朋友”（25×4、125×8）、“带符号搬家”、“基准数法”和“分组配对”减少硬算。',
    diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="10" width="344" height="92" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#2C3A36">巧算三大法宝</text>
      <rect x="24" y="48" width="96" height="38" rx="8" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.4"/>
      <text x="72" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="#1B997E">25 × 4 = 100</text>
      <rect x="132" y="48" width="96" height="38" rx="8" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.4"/>
      <text x="180" y="71" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B997E">125 × 8 = 1000</text>
      <rect x="240" y="48" width="96" height="38" rx="8" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.4"/>
      <text x="288" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="#F45D22">带符号搬家</text>
    </svg>`,
    vocab: [
      {
        en: 'parentheses',
        zh: '括号',
        phonetic: '/pəˈren.θə.siːz/',
        example: 'Solve inside the parentheses first.',
        exampleZh: '先计算括号里面的部分。'
      },
      {
        en: 'sum',
        zh: '和（加法结果）',
        phonetic: '/sʌm/',
        example: 'The sum of 28 and 72 is 100.',
        exampleZh: '28 和 72 的和是 100。'
      },
      {
        en: 'difference',
        zh: '差（减法结果）',
        phonetic: '/ˈdɪf.ər.əns/',
        example: 'Find the difference between 100 and 37.',
        exampleZh: '求 100 和 37 的差。'
      },
      {
        en: 'product',
        zh: '积（乘法结果）',
        phonetic: '/ˈprɒd.ʌkt/',
        example: 'The product of 25 and 4 is 100.',
        exampleZh: '25 和 4 的积是 100。'
      }
    ],
    problems: [
      {
        id: 'g3_calc_1',
        tier: 'foundation',
        title: '带括号的混合运算',
        prompt: '计算：(128 - 43) × 4 + 60 = ？',
        answer: '400',
        acceptAnswers: ['400'],
        hints: [
          '先看有没有括号：括号里的减法必须最先计算。',
          '128 - 43 = 85，接着计算 85 × 4。',
          '85 × 4 = 340，最后 340 + 60 = 400。'
        ],
        solution: '第一步先算括号内：128 - 43 = 85；第二步算乘法：85 × 4 = 340；第三步算加法：340 + 60 = 400。'
      },
      {
        id: 'g3_calc_2',
        tier: 'foundation',
        title: '除加乘混合运算顺序',
        prompt: '计算：240 ÷ 6 + 15 × 8 = ？',
        answer: '160',
        acceptAnswers: ['160'],
        hints: [
          '没有括号时，要先算乘除法，再算加减法。',
          '左边 240 ÷ 6 = 40，右边 15 × 8 = 120。',
          '把两部分的结果相加：40 + 120 = 160。'
        ],
        solution: '乘除优先同时算：240 ÷ 6 = 40，15 × 8 = 120，最后相加 40 + 120 = 160。'
      },
      {
        id: 'g3_calc_3',
        tier: 'foundation',
        title: '两步乘减应用题',
        prompt: '学校图书馆买来 6 箱新书，每箱有 25 本，分给 3 个年级后还剩 18 本。3 个年级一共分到多少本？',
        answer: '132',
        acceptAnswers: ['132', '132本'],
        hints: [
          '先算一共买来多少本新书：6 × 25。',
          '6 × 25 = 150（本），再看题目说“还剩 18 本”。',
          '总数减去剩下的，就是分出去的：150 - 18 = 132（本）。'
        ],
        solution: '总本数 = 6 × 25 = 150（本），分出去的本数 = 150 - 18 = 132（本）。'
      },
      {
        id: 'g3_calc_4',
        tier: 'olympiad',
        title: '拆数凑整巧算',
        prompt: '用简便方法计算：199 + 198 + 197 + 6 = ？',
        answer: '600',
        acceptAnswers: ['600'],
        hints: [
          '观察 199、198、197，它们都离哪个整百数很近？',
          '199 差 1 到 200，198 差 2 到 200，197 差 3 到 200。',
          '把最后的 6 拆成 1 + 2 + 3，分别分给前面三个数，变成 200 + 200 + 200。'
        ],
        solution: '将 6 拆成 1 + 2 + 3，原式 = (199 + 1) + (198 + 2) + (197 + 3) = 200 + 200 + 200 = 600。'
      },
      {
        id: 'g3_calc_5',
        tier: 'olympiad',
        title: '基准数法求总和',
        prompt: '5 名同学的跳绳成绩分别是：98 下、103 下、101 下、97 下、101 下。他们一共跳了多少下？',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="22" y1="44" x2="338" y2="44" stroke="#F45D22" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="336" y="38" text-anchor="end" font-size="10" fill="#F45D22" font-weight="700">基准 100</text>
          <rect x="38" y="48" width="36" height="28" rx="4" fill="#CBE3DC" stroke="#1B997E"/><text x="56" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">98</text>
          <rect x="98" y="28" width="36" height="48" rx="4" fill="#1B997E"/><text x="116" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">103</text>
          <rect x="158" y="38" width="36" height="38" rx="4" fill="#1B997E"/><text x="176" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">101</text>
          <rect x="218" y="54" width="36" height="22" rx="4" fill="#CBE3DC" stroke="#1B997E"/><text x="236" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">97</text>
          <rect x="278" y="38" width="36" height="38" rx="4" fill="#1B997E"/><text x="296" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">101</text>
        </svg>`,
        answer: '500',
        acceptAnswers: ['500', '500下'],
        hints: [
          '这 5 个数都围绕在 100 附近，可以把 100 当作“基准数”。',
          '分别看每个数比 100 多多少或少多少：-2、+3、+1、-3、+1。',
          '多出来的和少掉的正好抵消：-2 + 3 + 1 - 3 + 1 = 0，所以总数就是 100 × 5！'
        ],
        solution: '以 100 为基准数：5 个数与 100 的差依次为 -2、+3、+1、-3、+1，差的总和为 0。总下数 = 100 × 5 + 0 = 500（下）。'
      },
      {
        id: 'g3_calc_6',
        tier: 'olympiad',
        title: '带符号搬家凑整',
        prompt: '用简便方法计算：468 - 175 + 32 - 25 = ？',
        answer: '300',
        acceptAnswers: ['300'],
        hints: [
          '每个数要连同它前面的运算符号一起“搬家”。',
          '把 +32 搬到 468 旁边，变成 (468 + 32)；把 -175 和 -25 放在一起。',
          '减两个数等于减去它们的和：500 - (175 + 25) = 500 - 200 = 300。'
        ],
        solution: '原式 = (468 + 32) - (175 + 25) = 500 - 200 = 300。'
      },
      {
        id: 'g3_calc_7',
        tier: 'olympiad',
        title: '拆数找好朋友连乘',
        prompt: '用简便方法计算：125 × 25 × 32 = ？',
        answer: '100000',
        acceptAnswers: ['100000', '10万'],
        hints: [
          '找好朋友：125 喜欢 8，25 喜欢 4。',
          '看看 32 能不能正好拆成 8 和 4 的乘积？32 = 8 × 4。',
          '重新分组：(125 × 8) × (25 × 4) = 1000 × 100 = 100000。'
        ],
        solution: '把 32 拆成 8 × 4，原式 = (125 × 8) × (25 × 4) = 1000 × 100 = 100000。'
      },
      {
        id: 'g3_calc_8',
        tier: 'olympiad',
        title: '提取公因数巧算',
        prompt: '用简便方法计算：37 × 6 + 37 × 4 + 37 × 10 = ？',
        answer: '740',
        acceptAnswers: ['740'],
        hints: [
          '观察三个乘法算式，它们都含有同一个因数 37。',
          '可以理解成“6 个 37”加上“4 个 37”再加上“10 个 37”。',
          '一共有 6 + 4 + 10 = 20 个 37，也就是 37 × 20 = 740。'
        ],
        solution: '利用乘法分配律提取公因数 37：原式 = 37 × (6 + 4 + 10) = 37 × 20 = 740。'
      },
      {
        id: 'g3_calc_9',
        tier: 'competition',
        title: '迎春杯经典 · 偶数加减分组巧算',
        prompt: '计算：100 - 98 + 96 - 94 + 92 - 90 + … + 8 - 6 + 4 - 2 = ？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="20" y="24" width="76" height="32" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <text x="58" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">100 − 98</text>
          <text x="108" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#1B997E">+</text>
          <rect x="120" y="24" width="72" height="32" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <text x="156" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">96 − 94</text>
          <text x="208" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#5A6F69">+ … +</text>
          <rect x="232" y="24" width="60" height="32" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <text x="262" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">4 − 2</text>
          <text x="322" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#F45D22">= ?</text>
          <text x="180" y="72" text-anchor="middle" font-size="10.5" font-weight="600" fill="#2C3A36">两两一组：先数清一共有多少个数，再看能分成几组</text>
        </svg>`,
        answer: '50',
        acceptAnswers: ['50'],
        hints: [
          '先把相邻的两项加括号分成一组：(100 - 98) + (96 - 94) + … + (4 - 2)。',
          '算一算每一组的差都是多少？每组的结果都是 2。',
          '关键是“一共有多少组”！从 2 到 100 的所有偶数共有 100 ÷ 2 = 50 个数。',
          '每 2 个偶数分为一组，一共分成 50 ÷ 2 = 25 组，所以总和 = 25 × 2 = 50。'
        ],
        solution: '从 2 到 100 共有 100 ÷ 2 = 50 个偶数，按两两配对：(100 - 98) + (96 - 94) + … + (4 - 2)，共分成 50 ÷ 2 = 25 组。每组差均为 2，所以原式 = 25 × 2 = 50。'
      },
      {
        id: 'g3_calc_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Smart Calculation',
        prompt: 'Tom has 25 packs of stickers. Each pack has 12 stickers. What is the total product (total number of stickers)?',
        zhTranslation: '汤姆有 25 包贴纸，每包有 12 张贴纸。贴纸总数（积）是多少？',
        answer: '300',
        acceptAnswers: ['300', '300张'],
        hints: [
          '关键词：product 表示“乘积”，也就是求 25 × 12。',
          '不要列竖式硬算！想想 25 的好朋友是 4，可以把 12 拆成 4 × 3。',
          '25 × 12 = (25 × 4) × 3 = 100 × 3 = 300。'
        ],
        solution: '利用拆数凑整：25 × 12 = 25 × (4 × 3) = (25 × 4) × 3 = 100 × 3 = 300。'
      }
    ]
  },
  {
    id: 'g3_sum_diff',
    grade: 3,
    order: 2,
    title: '乘除法与和差倍问题',
    subtitle: '新加坡画线段图法：轻松拿下和倍、差倍、和差与暗倍',
    pepUnit: '人教版三下 · 除数是一位数的除法与数量关系',
    olympiadTag: '浅奥 · 线段图建模',
    coreIdea: '和差倍是三年级奥数最核心的思维跃迁！核心秘诀只有一句话：把较小的数看作“1 份”，画线段图找出“总数对应几份”或“差值对应几份”，先求 1 份！',
    diagramSvg: `<svg viewBox="0 0 360 116" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="100" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="26" y="37" font-size="12" font-weight="700" fill="#2C3A36">小数 (1份):</text>
      <rect x="108" y="24" width="58" height="18" rx="4" fill="#1B997E"/>
      <text x="26" y="70" font-size="12" font-weight="700" fill="#2C3A36">大数 (3份):</text>
      <rect x="108" y="57" width="58" height="18" rx="4" fill="#1B997E"/>
      <rect x="170" y="57" width="58" height="18" rx="4" fill="#CBE3DC" stroke="#1B997E"/>
      <rect x="232" y="57" width="58" height="18" rx="4" fill="#CBE3DC" stroke="#1B997E"/>
      <path d="M 170 81 L 170 86 L 290 86 L 290 81" fill="none" stroke="#F45D22" stroke-width="1.6"/>
      <text x="230" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">多出 (3 − 1) 份 = 两数之差</text>
    </svg>`,
    vocab: [
      {
        en: 'multiple',
        zh: '倍数',
        phonetic: '/ˈmʌl.tɪ.pəl/',
        example: '12 is a multiple of 3.',
        exampleZh: '12 是 3 的倍数。'
      },
      {
        en: 'quotient',
        zh: '商（除法结果）',
        phonetic: '/ˈkwəʊ.ʃənt/',
        example: 'The quotient of 36 divided by 4 is 9.',
        exampleZh: '36 除以 4 的商是 9。'
      },
      {
        en: 'twice',
        zh: '两倍',
        phonetic: '/twaɪs/',
        example: 'Lily has twice as many books as Ben.',
        exampleZh: '莉莉的书是本的两倍。'
      },
      {
        en: 'altogether',
        zh: '总共、合起来',
        phonetic: '/ˌɔːl.təˈɡeð.ər/',
        example: 'They have 48 apples altogether.',
        exampleZh: '他们一共有 48 个苹果。'
      }
    ],
    problems: [
      {
        id: 'g3_sd_1',
        tier: 'foundation',
        title: '除法验算与逆推',
        prompt: '一个数除以 7，商是 18，余数是 5，这个数是多少？',
        answer: '131',
        acceptAnswers: ['131'],
        hints: [
          '回忆有余数除法的验算公式：被除数 = 商 × 除数 + 余数。',
          '先算 18 × 7 = 126。',
          '再加上余数 5：126 + 5 = 131。'
        ],
        solution: '根据“被除数 = 商 × 除数 + 余数”，18 × 7 + 5 = 126 + 5 = 131。'
      },
      {
        id: 'g3_sd_2',
        tier: 'foundation',
        title: '商中间有 0 的除法',
        prompt: '学校买了 618 本练习本，平均分给 6 个班，每个班分到多少本？',
        answer: '103',
        acceptAnswers: ['103', '103本'],
        hints: [
          '列出算式 618 ÷ 6，注意十位上的 1 不够除以 6，要商 0 占位！',
          '把 618 拆成 600 + 18 更快：600 ÷ 6 = 100，18 ÷ 6 = 3。',
          '100 + 3 = 103（本）。'
        ],
        solution: '618 ÷ 6 = (600 + 18) ÷ 6 = 100 + 3 = 103（本）。'
      },
      {
        id: 'g3_sd_3',
        tier: 'foundation',
        title: '有余数除法（进一法）',
        prompt: '三（2）班有 46 名同学去划船，每条船最多坐 4 人，至少需要租多少条船？',
        answer: '12',
        acceptAnswers: ['12', '12条'],
        hints: [
          '先算 46 ÷ 4 = 11（条）…… 2（人）。',
          '剩下的 2 名同学也需要坐船，不能丢下不管。',
          '所以至少需要 11 + 1 = 12（条）船。'
        ],
        solution: '46 ÷ 4 = 11（条）…… 2（人），余下的 2 人还需再租 1 条船，共 11 + 1 = 12（条）。'
      },
      {
        id: 'g3_sd_4',
        tier: 'olympiad',
        title: '经典和倍问题',
        prompt: '哥哥和弟弟一共有 48 张卡片，哥哥的卡片数是弟弟的 3 倍。哥哥有多少张卡片？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="68" y="33" text-anchor="end" font-size="11.5" font-weight="700" fill="#2C3A36">弟弟：</text>
          <rect x="76" y="18" width="54" height="20" rx="4" fill="#1B997E"/>
          <text x="68" y="64" text-anchor="end" font-size="11.5" font-weight="700" fill="#2C3A36">哥哥：</text>
          <rect x="76" y="49" width="54" height="20" rx="4" fill="#1B997E"/>
          <rect x="134" y="49" width="54" height="20" rx="4" fill="#1B997E"/>
          <rect x="192" y="49" width="54" height="20" rx="4" fill="#1B997E"/>
          <path d="M 258 18 L 266 18 L 266 69 L 258 69" fill="none" stroke="#F45D22" stroke-width="1.8"/>
          <text x="274" y="48" font-size="11.5" font-weight="700" fill="#F45D22">共 48 张</text>
        </svg>`,
        answer: '36',
        acceptAnswers: ['36', '36张'],
        hints: [
          '把弟弟的卡片数看作 1 份，那么哥哥就是 3 份。',
          '两人合起来一共是 1 + 3 = 4 份，总共 48 张，那 1 份是多少张？',
          '1 份 = 48 ÷ 4 = 12 张（弟弟）。注意题目问的是“哥哥”有几张！'
        ],
        solution: '总份数 = 1 + 3 = 4（份）。弟弟（1 份）= 48 ÷ 4 = 12（张），哥哥（3 份）= 12 × 3 = 36（张）。'
      },
      {
        id: 'g3_sd_5',
        tier: 'olympiad',
        title: '带“多几”的差倍进阶',
        prompt: '书架上层比下层多 26 本书，且上层的本数比下层的 3 倍还多 2 本。下层有多少本书？',
        diagramSvg: `<svg viewBox="0 0 360 96" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="88" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="68" y="32" text-anchor="end" font-size="11.5" font-weight="700" fill="#2C3A36">下层：</text>
          <rect x="76" y="18" width="52" height="19" rx="4" fill="#1B997E"/>
          <text x="68" y="61" text-anchor="end" font-size="11.5" font-weight="700" fill="#2C3A36">上层：</text>
          <rect x="76" y="47" width="52" height="19" rx="4" fill="#1B997E"/>
          <rect x="132" y="47" width="52" height="19" rx="4" fill="#CBE3DC" stroke="#1B997E"/>
          <rect x="188" y="47" width="52" height="19" rx="4" fill="#CBE3DC" stroke="#1B997E"/>
          <rect x="244" y="47" width="32" height="19" rx="4" fill="#F45D22"/><text x="260" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">+2</text>
          <path d="M 132 72 L 132 77 L 276 77 L 276 72" fill="none" stroke="#2C3A36" stroke-width="1.4"/>
          <text x="204" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">相差 26 本</text>
        </svg>`,
        answer: '12',
        acceptAnswers: ['12', '12本'],
        hints: [
          '先画线段图：下层 1 份，上层是“3 份 + 2 本”。',
          '如果把上层多出的那 2 本先拿走，上层就正好是下层的 3 倍，此时上层比下层多 26 - 2 = 24 本。',
          '这 24 本正好对应 3 - 1 = 2 份！所以 1 份 = 24 ÷ 2 = 12 本。'
        ],
        solution: '拿走多余的 2 本后，差变为 26 - 2 = 24（本），对应 3 - 1 = 2（份）。下层 = 24 ÷ 2 = 12（本）。'
      },
      {
        id: 'g3_sd_6',
        tier: 'olympiad',
        title: '经典和差问题',
        prompt: '甲、乙两个花坛一共种了 74 盆花，甲花坛比乙花坛多 16 盆。甲花坛种了多少盆花？',
        answer: '45',
        acceptAnswers: ['45', '45盆'],
        hints: [
          '画线段图：如果给乙花坛再补上 16 盆，两个花坛就一样多，且都等于甲花坛！',
          '补完后总盆数变成 74 + 16 = 90（盆）。',
          '这 90 盆正好是 2 个甲花坛，所以甲 = 90 ÷ 2 = 45（盆）。'
        ],
        solution: '利用“大数 = (和 + 差) ÷ 2”：(74 + 16) ÷ 2 = 90 ÷ 2 = 45（盆）。（验算：乙有 45 - 16 = 29 盆，45 + 29 = 74）'
      },
      {
        id: 'g3_sd_7',
        tier: 'olympiad',
        title: '移多补少求暗差',
        prompt: '小华和小明原来各有若干颗糖，小华给了小明 8 颗后，两人的糖就一样多了。原来小华比小明多多少颗糖？',
        answer: '16',
        acceptAnswers: ['16', '16颗'],
        hints: [
          '注意！给出去后不是“只差 8 颗”哦。',
          '小华少了 8 颗，同时小明多了 8 颗，两人之间的差距一共缩小了两次 8 颗！',
          '所以原来相差 8 × 2 = 16（颗）。'
        ],
        solution: '移多补少规律：原来的差 = 移动数量 × 2 = 8 × 2 = 16（颗）。'
      },
      {
        id: 'g3_sd_8',
        tier: 'olympiad',
        title: '暗倍（给来给去后的和倍）',
        prompt: '两筐苹果一共重 60 千克。如果从第一筐拿 6 千克放进第二筐，第一筐就正好是第二筐的 2 倍。第一筐原来有多少千克苹果？',
        answer: '46',
        acceptAnswers: ['46', '46千克', '46kg'],
        hints: [
          '苹果在两筐之间倒来倒去，两筐的总重量有没有变化？依然是 60 千克！',
          '拿完之后，第二筐是 1 份，第一筐是 2 份，合起来 3 份 = 60 千克。',
          '先求出拿完后第一筐 = 60 ÷ 3 × 2 = 40 千克，别忘了把拿走的 6 千克加回来！'
        ],
        solution: '总数不变仍为 60 千克。变化后总份数 = 2 + 1 = 3（份），第二筐 = 60 ÷ 3 = 20（千克），第一筐 = 40（千克）。第一筐原来 = 40 + 6 = 46（千克）。'
      },
      {
        id: 'g3_sd_9',
        tier: 'competition',
        title: '希望杯经典 · 三量综合和倍问题',
        prompt: '农场里养了鸡、鸭、鹅共 100 只。鸡的只数是鸭的 2 倍多 3 只，鸭的只数是鹅的 3 倍少 1 只。请问鸡有多少只？',
        diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="104" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="48" y="30" text-anchor="end" font-size="11.5" font-weight="700" fill="#2C3A36">鹅：</text>
          <rect x="56" y="16" width="34" height="18" rx="4" fill="#1B997E"/><text x="73" y="29" text-anchor="middle" font-size="9.5" fill="#FFFFFF" font-weight="700">1份</text>
          <text x="48" y="58" text-anchor="end" font-size="11.5" font-weight="700" fill="#2C3A36">鸭：</text>
          <rect x="56" y="44" width="102" height="18" rx="4" fill="#CBE3DC" stroke="#1B997E"/><text x="107" y="57" text-anchor="middle" font-size="10" fill="#2C3A36" font-weight="700">3份</text>
          <rect x="162" y="44" width="28" height="18" rx="4" fill="#FFFFFF" stroke="#F45D22" stroke-dasharray="3 2"/><text x="176" y="57" text-anchor="middle" font-size="9.5" fill="#F45D22" font-weight="700">-1</text>
          <text x="48" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#2C3A36">鸡：</text>
          <rect x="56" y="72" width="198" height="18" rx="4" fill="#CBE3DC" stroke="#1B997E"/><text x="155" y="85" text-anchor="middle" font-size="10" fill="#2C3A36" font-weight="700">2 × (3份 − 1)</text>
          <rect x="258" y="72" width="28" height="18" rx="4" fill="#F45D22"/><text x="272" y="85" text-anchor="middle" font-size="9.5" fill="#FFFFFF" font-weight="700">+3</text>
          <path d="M 298 16 L 306 16 L 306 90 L 298 90" fill="none" stroke="#F45D22" stroke-width="1.6"/>
          <text x="313" y="50" font-size="10.5" font-weight="700" fill="#F45D22">共</text>
          <text x="313" y="65" font-size="10.5" font-weight="700" fill="#F45D22">100只</text>
        </svg>`,
        answer: '61',
        acceptAnswers: ['61', '61只'],
        hints: [
          '把最少的“鹅”看作 1 份，那么“鸭”就是“3 份少 1 只”。',
          '鸡是鸭的 2 倍多 3 只：先把“3 份少 1 只”乘以 2，得到“6 份少 2 只”，再加上 3 只，鸡就是“6 份多 1 只”！',
          '看看总数：鹅(1 份) + 鸭(3 份 - 1) + 鸡(6 份 + 1)，一减一加正好抵消，一共是 1 + 3 + 6 = 10 份 = 100 只！',
          '算出 1 份（鹅）= 10 只，再算出鸭 = 3 × 10 - 1 = 29 只，最后求鸡 = 2 × 29 + 3。'
        ],
        solution: '设鹅为 1 份，则鸭为（3 份 - 1），鸡为 2 ×（3 份 - 1）+ 3 =（6 份 + 1）。三者总和 = 1 份 +（3 份 - 1）+（6 份 + 1）= 10 份 = 100 只，所以 1 份（鹅）= 10 只，鸭 = 3 × 10 - 1 = 29（只），鸡 = 2 × 29 + 3 = 61（只）。'
      },
      {
        id: 'g3_sd_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Bar Model',
        prompt: 'Mia has twice as many pencils as Leo. Altogether, they have 36 pencils. How many pencils does Mia have?',
        zhTranslation: '米娅的铅笔数量是利奥的两倍（twice）。他们一共有（altogether）36 支铅笔。米娅有多少支铅笔？',
        answer: '24',
        acceptAnswers: ['24', '24支'],
        hints: [
          'twice 表示“2 倍”，altogether 表示“总共”。',
          'Leo = 1 份，Mia = 2 份，合起来 3 份 = 36 支。',
          '1 份 = 36 ÷ 3 = 12 支，Mia 有 2 份 = 24 支。'
        ],
        solution: '总份数 = 1 + 2 = 3 份，Leo = 36 ÷ 3 = 12（支），Mia = 12 × 2 = 24（支）。'
      }
    ]
  },
  {
    id: 'g3_cycle',
    grade: 3,
    order: 3,
    title: '周期规律与年月日推算',
    subtitle: '用有余数除法一眼看穿第 N 个图形、总和与星期几',
    pepUnit: '人教版三下 · 年月日与 24 时计时法',
    olympiadTag: '浅奥 · 周期问题',
    coreIdea: '遇到重复出现的排列、星期几或日期推算，先找“一个周期有几个”，再用“总数 ÷ 周期长度 = 商……余数”。余数是几，就数周期里的第几个；没有余数（余 0），就是周期里的最后一个！',
    diagramSvg: `<svg viewBox="0 0 360 106" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="90" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2C3A36">周期定位口诀：先找 1 组长度，再看余数</text>
      <g transform="translate(30,44)">
        <rect x="0" y="0" width="132" height="36" rx="18" fill="#FFFFFF" stroke="#1B997E" stroke-dasharray="4 3" stroke-width="1.4"/>
        <circle cx="20" cy="18" r="11" fill="#1B997E"/><text x="20" y="22" text-anchor="middle" font-size="10.5" fill="#FFFFFF" font-weight="700">1</text>
        <circle cx="50" cy="18" r="11" fill="#CBE3DC" stroke="#1B997E"/><text x="50" y="22" text-anchor="middle" font-size="10.5" fill="#2C3A36" font-weight="700">2</text>
        <circle cx="80" cy="18" r="11" fill="#F45D22"/><text x="80" y="22" text-anchor="middle" font-size="10.5" fill="#FFFFFF" font-weight="700">3</text>
        <circle cx="110" cy="18" r="11" fill="#2C3A36"/><text x="110" y="22" text-anchor="middle" font-size="10.5" fill="#FFFFFF" font-weight="700">0</text>
        <text x="150" y="15" font-size="11" fill="#2C3A36" font-weight="700">余数 = 1 → 第 1 个</text>
        <text x="150" y="31" font-size="11" fill="#F45D22" font-weight="700">余数 = 0 → 最后一个</text>
      </g>
    </svg>`,
    vocab: [
      {
        en: 'pattern',
        zh: '规律、图案',
        phonetic: '/ˈpæt.ən/',
        example: 'Find the repeating pattern.',
        exampleZh: '找出重复出现的规律。'
      },
      {
        en: 'cycle',
        zh: '周期',
        phonetic: '/ˈsaɪ.kəl/',
        example: 'Each cycle has 5 beads.',
        exampleZh: '每个周期有 5 颗珠子。'
      },
      {
        en: 'remainder',
        zh: '余数',
        phonetic: '/rɪˈmeɪn.dər/',
        example: '17 divided by 5 leaves a remainder of 2.',
        exampleZh: '17 除以 5 的余数是 2。'
      },
      {
        en: 'leap year',
        zh: '闰年',
        phonetic: '/ˈliːp ˌjɪər/',
        example: 'A leap year has 366 days.',
        exampleZh: '闰年有 366 天。'
      }
    ],
    problems: [
      {
        id: 'g3_cyc_1',
        tier: 'foundation',
        title: '平年与闰年天数',
        prompt: '2028 年是闰年，这一年的 2 月和 3 月一共有多少天？',
        answer: '60',
        acceptAnswers: ['60', '60天'],
        hints: [
          '闰年的 2 月有多少天？（29 天，平年是 28 天）',
          '3 月是大月，有 31 天。',
          '29 + 31 = 60 天。'
        ],
        solution: '2028 能被 4 整除是闰年，2 月有 29 天，3 月有 31 天，共 29 + 31 = 60（天）。'
      },
      {
        id: 'g3_cyc_2',
        tier: 'foundation',
        title: '24 时计时法经过时间',
        prompt: '一场少年科学讲座从上午 9:30 开始，到下午 2:10 结束。这场讲座一共进行了多少分钟？',
        answer: '280',
        acceptAnswers: ['280', '280分钟'],
        hints: [
          '先把下午 2:10 改写成 24 时计时法：14:10。',
          '从 9:30 到 14:10：先到 13:30 是 4 小时，再到 14:10 是 40 分钟。',
          '换算成分钟：4 × 60 + 40 = 280（分钟）。'
        ],
        solution: '下午 2:10 = 14:10。14:10 - 9:30 = 4 小时 40 分钟 = 4 × 60 + 40 = 280（分钟）。'
      },
      {
        id: 'g3_cyc_3',
        tier: 'foundation',
        title: '数一数闰年的个数',
        prompt: '从 2020 年到 2027 年这 8 年里，一共有多少个闰年？',
        answer: '2',
        acceptAnswers: ['2', '2个'],
        hints: [
          '普通年份（非整百年）只要能被 4 整除就是闰年。',
          '逐年检查 2020～2027 中哪些年份能被 4 整除。',
          '只有 2020 年和 2024 年满足条件，共 2 个。'
        ],
        solution: '非整百年份能被 4 整除为闰年，2020～2027 中只有 2020 年和 2024 年是闰年，共 2 个。'
      },
      {
        id: 'g3_cyc_4',
        tier: 'olympiad',
        title: '珠子颜色与数量统计',
        prompt: '一串珠子按“2 红、3 白、1 黑”的顺序循环排列，一共穿了 50 颗珠子。其中白珠子有多少颗？',
        diagramSvg: `<svg viewBox="0 0 360 66" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="58" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="20" y="16" width="194" height="34" rx="17" fill="#FFFFFF" stroke="#1B997E" stroke-dasharray="4 3" stroke-width="1.4"/>
          <circle cx="40" cy="33" r="10" fill="#F45D22"/><circle cx="70" cy="33" r="10" fill="#F45D22"/>
          <circle cx="100" cy="33" r="10" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.4"/><circle cx="130" cy="33" r="10" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.4"/><circle cx="160" cy="33" r="10" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.4"/>
          <circle cx="190" cy="33" r="10" fill="#2C3A36"/>
          <text x="228" y="37" font-size="11.5" font-weight="700" fill="#2C3A36">1组 = 6颗（共 50 颗）</text>
        </svg>`,
        answer: '24',
        acceptAnswers: ['24', '24颗'],
        hints: [
          '先找周期长度：2 + 3 + 1 = 6 颗为一组，每组里有 3 颗白珠子。',
          '算 50 ÷ 6 = 8（组）…… 2（颗）。',
          '8 组里有 8 × 3 = 24 颗白珠；剩下的 2 颗按顺序是“红、红”，没有白珠，所以总共 24 颗！'
        ],
        solution: '每组 6 颗（2 红 3 白 1 黑）。50 ÷ 6 = 8（组）…… 2（颗）。8 组含白珠 8 × 3 = 24（颗），余下 2 颗都是红珠，故白珠共 24 颗。'
      },
      {
        id: 'g3_cyc_5',
        tier: 'olympiad',
        title: '跨月推算星期几',
        prompt: '某年的 5 月 1 日是星期三，那么这一年的 6 月 1 日是星期几？（直接填汉字，如：星期六）',
        answer: '星期六',
        acceptAnswers: ['星期六', '周六', '六'],
        hints: [
          '5 月是大月，有 31 天。从 5 月 1 日到 6 月 1 日一共经过了 31 天。',
          '星期以 7 天为一个周期，算 31 ÷ 7 = 4（周）…… 3（天）。',
          '从星期三往后数 3 天：星期四、星期五、星期六！'
        ],
        solution: '5 月有 31 天，5 月 1 日到 6 月 1 日经过 31 天。31 ÷ 7 = 4（周）…… 3（天），星期三往后推 3 天是星期六。'
      },
      {
        id: 'g3_cyc_6',
        tier: 'olympiad',
        title: '汉字循环周期定位',
        prompt: '有一列汉字按“数学真有趣数学真有趣……”的规律不断重复排列，第 43 个汉字是什么？（填单个汉字）',
        answer: '真',
        acceptAnswers: ['真'],
        hints: [
          '找出一个完整周期：“数、学、真、有、趣”，共有 5 个字。',
          '计算 43 ÷ 5 = 8（组）…… 3（个）。',
          '余数是 3，对应周期里的第 3 个汉字。'
        ],
        solution: '周期长度为 5（数、学、真、有、趣）。43 ÷ 5 = 8……3，余数为 3，第 43 个汉字是“真”。'
      },
      {
        id: 'g3_cyc_7',
        tier: 'olympiad',
        title: '周期内数字求和',
        prompt: '有一列数按“3，1，4，2，3，1，4，2……”循环排列，前 30 个数的总和是多少？',
        answer: '74',
        acceptAnswers: ['74'],
        hints: [
          '一个周期是“3，1，4，2”，长度是 4，这一组的和是 3 + 1 + 4 + 2 = 10。',
          '计算 30 ÷ 4 = 7（组）…… 2（个）。',
          '7 组的和是 7 × 10 = 70，再加上余下的前 2 个数（3 和 1）即可！'
        ],
        solution: '每组 4 个数，组内和为 3 + 1 + 4 + 2 = 10。30 ÷ 4 = 7（组）…… 2（个），总和 = 7 × 10 + (3 + 1) = 74。'
      },
      {
        id: 'g3_cyc_8',
        tier: 'olympiad',
        title: '开头不参与循环的周期题',
        prompt: '走廊上挂彩灯，最前面先挂了 2 盏紫灯，之后按“红、黄、蓝、绿”的顺序循环排列。请问第 37 盏彩灯是什么颜色？（直接填汉字，如：红）',
        answer: '蓝',
        acceptAnswers: ['蓝', '蓝色', '蓝灯'],
        hints: [
          '注意最前面的 2 盏紫灯不参与循环，要先减掉！',
          '循环部分共有 37 - 2 = 35（盏）。',
          '按 4 盏一组计算：35 ÷ 4 = 8（组）…… 3（盏），对应循环里的第 3 种颜色。'
        ],
        solution: '去掉最前面不循环的 2 盏紫灯，剩下 37 - 2 = 35（盏）。35 ÷ 4 = 8（组）…… 3（盏），余 3 对应“红、黄、蓝、绿”中的第 3 个，即蓝色。'
      },
      {
        id: 'g3_cyc_9',
        tier: 'competition',
        title: '迎春杯经典 · 月历中的“5 个星期六”',
        prompt: '某年的 4 月一共有 30 天，这个月里有 5 个星期六，但只有 4 个星期日。请问这一年的 4 月 1 日是星期几？（直接填汉字，如：星期六）',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="20" y="20" width="186" height="36" rx="7" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <text x="113" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">4 个完整周（28 天）：每天 4 次</text>
          <text x="220" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1B997E">+</text>
          <rect x="234" y="20" width="50" height="36" rx="7" fill="#FDECE4" stroke="#F45D22" stroke-width="1.5"/>
          <text x="259" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">第29天</text>
          <rect x="292" y="20" width="50" height="36" rx="7" fill="#FDECE4" stroke="#F45D22" stroke-width="1.5"/>
          <text x="317" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">第30天</text>
          <text x="180" y="75" text-anchor="middle" font-size="10.5" font-weight="600" fill="#2C3A36">提示：多出的 2 天必须是相邻两天，且包含星期六、不含星期日！</text>
        </svg>`,
        answer: '星期五',
        acceptAnswers: ['星期五', '周五', '五'],
        hints: [
          '4 月有 30 天，算一算 30 ÷ 7 = 4（周）…… 2（天）。前 28 天里，星期一到星期日各自正好出现 4 次。',
          '因此，只有最后多出来的第 29 天和第 30 天（也就是与 4 月 1 日、4 月 2 日相同的两个星期几）才会出现 5 次！',
          '题目说有 5 个星期六，说明这连续两天里一定有星期六：只可能是“周五、周六”或“周六、周日”。',
          '再看条件“只有 4 个星期日”，排除了“周六、周日”，所以 4 月 1 日和 4 月 2 日只能是星期五和星期六！'
        ],
        solution: '30 ÷ 7 = 4（周）…… 2（天），说明只有与 4 月 1 日、2 日相同的两个相邻星期几会出现 5 次。已知有 5 个星期六、4 个星期日，所以这两个相邻星期几不能含星期日，只能是“星期五、星期六”。因此 4 月 1 日是星期五。（验算：1、8、15、22、29 为周五，2、9、16、23、30 为周六，周日仅 3、10、17、24 共 4 个）'
      },
      {
        id: 'g3_cyc_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Repeating Pattern',
        prompt: 'Flags are hung in a repeating cycle: Red, Blue, Yellow, Green, Red, Blue, Yellow, Green... What color is the 35th flag? (填 Red / Blue / Yellow / Green 或对应中文)',
        diagramSvg: `<svg viewBox="0 0 360 64" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="56" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="18" y1="16" x2="342" y2="16" stroke="#2C3A36" stroke-width="1.5"/>
          <polygon points="32,16 54,16 43,39" fill="#F45D22"/><text x="43" y="51" text-anchor="middle" font-size="9.5" fill="#2C3A36">1 R</text>
          <polygon points="68,16 90,16 79,39" fill="#2C3A36"/><text x="79" y="51" text-anchor="middle" font-size="9.5" fill="#2C3A36">2 B</text>
          <polygon points="104,16 126,16 115,39" fill="#CBE3DC" stroke="#2C3A36"/><text x="115" y="51" text-anchor="middle" font-size="9.5" fill="#2C3A36">3 Y</text>
          <polygon points="140,16 162,16 151,39" fill="#1B997E"/><text x="151" y="51" text-anchor="middle" font-size="9.5" fill="#2C3A36">4 G</text>
          <polygon points="184,16 206,16 195,39" fill="#F45D22"/><text x="195" y="51" text-anchor="middle" font-size="9.5" fill="#2C3A36">5 R</text>
          <polygon points="220,16 242,16 231,39" fill="#2C3A36"/><text x="231" y="51" text-anchor="middle" font-size="9.5" fill="#2C3A36">6 B</text>
          <text x="260" y="36" font-size="12" font-weight="700" fill="#1B997E">…… 35th = ?</text>
        </svg>`,
        zhTranslation: '彩旗按“红、蓝、黄、绿”的周期循环悬挂，第 35 面旗是什么颜色？',
        answer: 'Yellow',
        acceptAnswers: ['Yellow', 'yellow', '黄', '黄色'],
        hints: [
          'Each cycle has 4 flags (Red=1, Blue=2, Yellow=3, Green=0).',
          'Divide 35 by 4: 35 ÷ 4 = 8 with a remainder of 3.',
          'Remainder 3 means the 3rd color in the cycle: Yellow（黄色）.'
        ],
        solution: '周期长度为 4，35 ÷ 4 = 8……3，余数为 3，对应周期第 3 个颜色 Yellow（黄色）。'
      }
    ]
  },
  {
    id: 'g3_geo',
    grade: 3,
    order: 4,
    title: '周长与面积的巧算',
    subtitle: '平移变长方形、割补求面积，打通三年级几何难关',
    pepUnit: '人教版三下 · 长方形和正方形的周长与面积',
    olympiadTag: '浅奥 · 平移与割补',
    coreIdea: '求“楼梯形 / 凹字形”不规则图形的周长时，不要一段段傻算！用“平移法”把零散边移到外框，往往能还原成一个完整的长方形（凹槽多出的两段竖边要加上）。面积题善用“大减小”与“平移拼合”。',
    diagramSvg: `<svg viewBox="0 0 360 116" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="100" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <path d="M 36 92 L 36 28 L 86 28 L 86 58 L 136 58 L 136 92 Z" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
      <line x1="86" y1="28" x2="136" y2="28" stroke="#F45D22" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="136" y1="28" x2="136" y2="58" stroke="#F45D22" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="166" y="52" font-size="12.5" font-weight="700" fill="#2C3A36">平移法（楼梯形）</text>
      <text x="166" y="72" font-size="11.5" fill="#2C3A36">向右、向上平移后，周长 =</text>
      <text x="166" y="89" font-size="11.5" font-weight="700" fill="#F45D22">完整大长方形的周长！</text>
    </svg>`,
    vocab: [
      {
        en: 'perimeter',
        zh: '周长',
        phonetic: '/pəˈrɪm.ɪ.tər/',
        example: 'Find the perimeter of the rectangle.',
        exampleZh: '求出这个长方形的周长。'
      },
      {
        en: 'area',
        zh: '面积',
        phonetic: '/ˈeə.ri.ə/',
        example: 'Area = length × width.',
        exampleZh: '面积 = 长 × 宽。'
      },
      {
        en: 'rectangle',
        zh: '长方形',
        phonetic: '/ˈrek.tæŋ.ɡəl/',
        example: 'A rectangle has 4 right angles.',
        exampleZh: '长方形有 4 个直角。'
      },
      {
        en: 'square',
        zh: '正方形',
        phonetic: '/skweər/',
        example: 'All 4 sides of a square are equal.',
        exampleZh: '正方形的 4 条边都相等。'
      }
    ],
    problems: [
      {
        id: 'g3_geo_1',
        tier: 'foundation',
        title: '由周长反推面积',
        prompt: '一根铁丝正好围成一个长 12 厘米、宽 8 厘米的长方形。如果把这根铁丝改围成一个正方形，这个正方形的面积是多少平方厘米？',
        answer: '100',
        acceptAnswers: ['100', '100平方厘米'],
        hints: [
          '铁丝长度不变，说明长方形和正方形的“周长”相等。',
          '先算周长：(12 + 8) × 2 = 40 厘米。',
          '正方形边长 = 40 ÷ 4 = 10 厘米，面积 = 10 × 10 = 100 平方厘米。'
        ],
        solution: '周长 = (12 + 8) × 2 = 40（厘米），正方形边长 = 40 ÷ 4 = 10（厘米），面积 = 10 × 10 = 100（平方厘米）。'
      },
      {
        id: 'g3_geo_2',
        tier: 'foundation',
        title: '单位换算与铺地砖',
        prompt: '一间书房长 6 米、宽 4 米。如果用边长是 2 分米的正方形地砖铺满地面，一共需要多少块地砖？',
        answer: '600',
        acceptAnswers: ['600', '600块'],
        hints: [
          '先统一单位！1 米 = 10 分米，所以书房长 60 分米、宽 40 分米。',
          '方法一：书房面积 = 60 × 40 = 2400（平方分米），每块砖面积 = 2 × 2 = 4（平方分米）。',
          '地砖块数 = 2400 ÷ 4 = 600（块）。'
        ],
        solution: '6 米 = 60 分米，4 米 = 40 分米。沿长边可铺 60 ÷ 2 = 30 块，沿宽边可铺 40 ÷ 2 = 20 块，共 30 × 20 = 600（块）。'
      },
      {
        id: 'g3_geo_3',
        tier: 'foundation',
        title: '靠墙围篱笆求最短长度',
        prompt: '爷爷用篱笆围一块长 10 米、宽 6 米的长方形菜地，其中一条长边靠墙（不用围篱笆）。至少需要多长的篱笆？',
        answer: '22',
        acceptAnswers: ['22', '22米'],
        hints: [
          '靠墙的那一条长边不需要围篱笆。',
          '只需要围剩下的一条长边和两条宽边。',
          '篱笆总长 = 10 + 6 + 6 = 22（米）。'
        ],
        solution: '长边靠墙最省篱笆，需要 1 条长边和 2 条宽边：10 + 6 × 2 = 22（米）。'
      },
      {
        id: 'g3_geo_4',
        tier: 'olympiad',
        title: '“凹”字形平移求周长',
        prompt: '一个大长方形长 15 厘米、宽 10 厘米。在它的一条长边中间挖去一个边长为 3 厘米的小正方形（形成“凹”字形）。新图形的周长是多少厘米？',
        diagramSvg: `<svg viewBox="0 0 360 98" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="90" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <path d="M 88 78 L 88 20 L 152 20 L 152 44 L 188 44 L 188 20 L 252 20 L 252 78 Z" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
          <line x1="152" y1="20" x2="188" y2="20" stroke="#F45D22" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="170" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">15 cm</text>
          <text x="80" y="53" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">10 cm</text>
          <text x="170" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">3×3</text>
          <text x="268" y="50" font-size="10.5" fill="#F45D22" font-weight="700">← 挖去凹槽</text>
        </svg>`,
        answer: '56',
        acceptAnswers: ['56', '56厘米'],
        hints: [
          '大长方形原本的周长是 (15 + 10) × 2 = 50 厘米。',
          '在长边“中间”挖去小正方形，把凹槽底部的边向上平移，正好补齐原来缺口。',
          '但左右两条竖直的边（各长 3 厘米）是新多出来的！所以周长 = 50 + 3 × 2 = 56 厘米。'
        ],
        solution: '原周长 = (15 + 10) × 2 = 50（厘米）。在边中间挖去小正方形，底边平移补齐缺口，左右多出两条 3 厘米的边，新周长 = 50 + 3 × 2 = 56（厘米）。'
      },
      {
        id: 'g3_geo_5',
        tier: 'olympiad',
        title: '拼接图形的周长变化',
        prompt: '把 3 个边长都是 4 厘米的小正方形拼成一个大长方形，大长方形的周长比原来 3 个小正方形的周长总和减少了多少厘米？',
        diagramSvg: `<svg viewBox="0 0 360 76" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="68" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="86" y="18" width="54" height="40" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
          <rect x="140" y="18" width="54" height="40" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
          <rect x="194" y="18" width="54" height="40" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
          <line x1="140" y1="18" x2="140" y2="58" stroke="#F45D22" stroke-width="2.4" stroke-dasharray="4 3"/>
          <line x1="194" y1="18" x2="194" y2="58" stroke="#F45D22" stroke-width="2.4" stroke-dasharray="4 3"/>
          <text x="113" y="42" text-anchor="middle" font-size="10.5" fill="#2C3A36" font-weight="700">4cm</text>
          <text x="262" y="42" font-size="10.5" fill="#F45D22" font-weight="700">虚线 = 拼接缝</text>
        </svg>`,
        answer: '16',
        acceptAnswers: ['16', '16厘米'],
        hints: [
          '想一想 3 个正方形排成一排，有几处拼接缝？每拼一次有 2 条边藏进里面。',
          '3 个正方形拼成一排，共有 2 处拼接，藏进去了 2 × 2 = 4 条边。',
          '每条边长 4 厘米，一共减少了 4 × 4 = 16 厘米！'
        ],
        solution: '3 个正方形排一排有 2 个拼接处，每处减少 2 条边，共减少 4 条边：4 × 4 = 16（厘米）。（也可验算：原总周长 48 - 新周长 32 = 16）'
      },
      {
        id: 'g3_geo_6',
        tier: 'olympiad',
        title: '楼梯形平移求周长',
        prompt: '一个楼梯形图形的总底边长 18 厘米，总高 12 厘米，右上方被切掉了几级台阶（所有拐角都是直角）。这个图形的周长是多少厘米？',
        diagramSvg: `<svg viewBox="0 0 360 100" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="92" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <path d="M 102 78 L 102 18 L 138 18 L 138 38 L 176 38 L 176 58 L 218 58 L 218 78 Z" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
          <line x1="138" y1="18" x2="218" y2="18" stroke="#F45D22" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="218" y1="18" x2="218" y2="58" stroke="#F45D22" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="160" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">总底 18 cm</text>
          <text x="94" y="52" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">总高 12 cm</text>
        </svg>`,
        answer: '60',
        acceptAnswers: ['60', '60厘米'],
        hints: [
          '把楼梯上所有水平短边都向上平移到顶边，它们的长度之和正好等于总底边 18 厘米。',
          '把楼梯上所有竖直短边都向右平移到右边，它们的长度之和正好等于总高 12 厘米。',
          '平移后正好是一个完整长方形，周长 = (18 + 12) × 2 = 60（厘米）。'
        ],
        solution: '利用平移法还原为长 18 厘米、宽 12 厘米的长方形，周长 = (18 + 12) × 2 = 60（厘米）。'
      },
      {
        id: 'g3_geo_7',
        tier: 'olympiad',
        title: '长宽增减反求原面积',
        prompt: '一个长方形如果宽不变，长增加 4 厘米，面积就增加 28 平方厘米；如果长不变，宽减少 2 厘米，面积就减少 24 平方厘米。原来长方形的面积是多少平方厘米？',
        answer: '84',
        acceptAnswers: ['84', '84平方厘米'],
        hints: [
          '长增加 4 厘米，增加的小长方形面积是 28 平方厘米，它的宽就是原来的宽：28 ÷ 4 = 7（厘米）。',
          '宽减少 2 厘米，减少的小长方形面积是 24 平方厘米，它的长就是原来的长：24 ÷ 2 = 12（厘米）。',
          '原来长方形面积 = 12 × 7 = 84（平方厘米）。'
        ],
        solution: '原宽 = 28 ÷ 4 = 7（厘米），原长 = 24 ÷ 2 = 12（厘米），原面积 = 12 × 7 = 84（平方厘米）。'
      },
      {
        id: 'g3_geo_8',
        tier: 'olympiad',
        title: '割补法求“L”形面积',
        prompt: '一块“L”形木板的外框总宽 12 厘米、总高 10 厘米，右上角切去了一个长 7 厘米、宽 4 厘米的小长方形。这块木板的面积是多少平方厘米？',
        diagramSvg: `<svg viewBox="0 0 360 98" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="90" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <path d="M 106 78 L 106 18 L 156 18 L 156 44 L 226 44 L 226 78 Z" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
          <rect x="156" y="18" width="70" height="26" fill="#FDECE4" stroke="#F45D22" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="191" y="35" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">切去 7×4</text>
          <text x="166" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">总宽 12 cm</text>
          <text x="98" y="52" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">总高 10 cm</text>
        </svg>`,
        answer: '92',
        acceptAnswers: ['92', '92平方厘米'],
        hints: [
          '补全法最简单：先算出完整大长方形的面积 = 12 × 10 = 120（平方厘米）。',
          '再算出右上角被切去的小长方形面积 = 7 × 4 = 28（平方厘米）。',
          '两者相减：120 - 28 = 92（平方厘米）。'
        ],
        solution: '木板面积 = 大长方形面积 - 切去的小长方形面积 = 12 × 10 - 7 × 4 = 120 - 28 = 92（平方厘米）。'
      },
      {
        id: 'g3_geo_9',
        tier: 'competition',
        title: '希望杯经典 · “十”字小路平移巧求面积',
        prompt: '一块长 20 米、宽 14 米的长方形草坪，中间修了两条宽都是 2 米的小路（一条横着，一条竖着，呈“十”字形把草坪分成 4 小块）。剩下的草坪总面积是多少平方米？',
        diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="104" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="78" y="18" width="160" height="72" rx="2" fill="#1B997E" fill-opacity="0.28" stroke="#1B997E" stroke-width="1.8"/>
          <rect x="148" y="18" width="18" height="72" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.2"/>
          <rect x="78" y="46" width="160" height="16" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.2"/>
          <rect x="148" y="46" width="18" height="16" fill="#FDECE4" stroke="#F45D22" stroke-width="1.2"/>
          <text x="158" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">总长 20 米（竖路宽 2 米）</text>
          <text x="72" y="58" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">总宽 14 米</text>
          <text x="248" y="48" font-size="10.5" font-weight="700" fill="#F45D22">← 横路宽 2 米</text>
          <text x="248" y="64" font-size="10" fill="#2C3A36">试试把两路</text>
          <text x="248" y="77" font-size="10" fill="#2C3A36">平移到边上！</text>
        </svg>`,
        answer: '216',
        acceptAnswers: ['216', '216平方米'],
        hints: [
          '千万别漏掉两条小路交叉处的小正方形！用“平移法”可以一次避开这个陷阱。',
          '把竖着的小路推到最左边，把横着的小路推到最上边，4 块草坪就会严丝合缝地拼成 1 个大长方形！',
          '算一算新拼成的草坪长方形：长 = 20 - 2 = 18（米），宽 = 14 - 2 = 12（米）。',
          '最后计算草坪面积 = 18 × 12 = 216（平方米）。（也可以用容斥验算：280 - 40 - 28 + 4）'
        ],
        solution: '利用平移法，将横路向上移、竖路向左移，4 块草坪拼成一个长为 20 - 2 = 18（米）、宽为 14 - 2 = 12（米）的新长方形，草坪面积 = 18 × 12 = 216（平方米）。（验算：大面积 20×14 = 280，减去两路并加回交叉处：280 - 20×2 - 14×2 + 2×2 = 280 - 40 - 28 + 4 = 216 平方米）'
      },
      {
        id: 'g3_geo_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Area & Perimeter',
        prompt: 'A square garden has a perimeter of 32 meters. What is the area of this garden in square meters?',
        zhTranslation: '一个正方形花园的周长（perimeter）是 32 米，它的面积（area）是多少平方米？',
        answer: '64',
        acceptAnswers: ['64', '64平方米'],
        hints: [
          'square 表示正方形，perimeter 表示周长，area 表示面积。',
          '正方形有 4 条相等的边：边长 = 32 ÷ 4 = 8 米。',
          'Area = 8 × 8 = 64 平方米。'
        ],
        solution: '边长 = 32 ÷ 4 = 8（米），面积 Area = 8 × 8 = 64（平方米）。'
      }
    ]
  },
  {
    id: 'g3_interval_venn',
    grade: 3,
    order: 5,
    title: '植树间隔与重叠（容斥）',
    subtitle: '分清“棵数与段数”，用韦恩图秒解双集合与三集合容斥',
    pepUnit: '人教版三下 · 数学思维（重叠问题容斥思想）与长度计量',
    olympiadTag: '浅奥 · 植树与容斥',
    coreIdea: '植树问题记住“手掌模型”：5 根手指 4 个空（两端都栽：棵数 = 间隔数 + 1；锯木头/敲钟：次数 = 段数 - 1）。重叠问题记住容斥公式：总数 = A + B - 重叠。',
    diagramSvg: `<svg viewBox="0 0 360 110" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="94" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <circle cx="102" cy="56" r="32" fill="#1B997E" fill-opacity="0.22" stroke="#1B997E" stroke-width="1.8"/>
      <circle cx="144" cy="56" r="32" fill="#F45D22" fill-opacity="0.18" stroke="#F45D22" stroke-width="1.8"/>
      <text x="84" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#2C3A36">A</text>
      <text x="123" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">重叠</text>
      <text x="162" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#2C3A36">B</text>
      <text x="198" y="48" font-size="12" font-weight="700" fill="#2C3A36">韦恩图容斥原理</text>
      <text x="198" y="69" font-size="11.5" font-weight="700" fill="#1B997E">总数 = A + B − 重叠</text>
    </svg>`,
    vocab: [
      {
        en: 'interval',
        zh: '间隔',
        phonetic: '/ˈɪn.tə.vəl/',
        example: 'The interval between two trees is 5 meters.',
        exampleZh: '两棵树之间的间隔是 5 米。'
      },
      {
        en: 'overlap',
        zh: '重叠',
        phonetic: '/ˌəʊ.vəˈlæp/',
        example: 'Subtract the overlap once.',
        exampleZh: '把重叠部分减去一次。'
      },
      {
        en: 'both',
        zh: '两者都',
        phonetic: '/bəʊθ/',
        example: '6 students like both math and art.',
        exampleZh: '有 6 名学生既喜欢数学又喜欢美术。'
      },
      {
        en: 'total',
        zh: '总数',
        phonetic: '/ˈtəʊ.təl/',
        example: 'Find the total number of students.',
        exampleZh: '求出学生的总人数。'
      }
    ],
    problems: [
      {
        id: 'g3_iv_1',
        tier: 'foundation',
        title: '重叠问题（容斥基础）',
        prompt: '三（1）班参加数学小组的有 22 人，参加英语小组的有 18 人，两个小组都参加的有 6 人。至少参加一个小组的一共有多少人？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <circle cx="138" cy="44" r="28" fill="#1B997E" fill-opacity="0.22" stroke="#1B997E" stroke-width="1.8"/>
          <circle cx="176" cy="44" r="28" fill="#F45D22" fill-opacity="0.18" stroke="#F45D22" stroke-width="1.8"/>
          <text x="122" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">数学</text>
          <text x="157" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#F45D22">6</text>
          <text x="192" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">英语</text>
          <text x="228" y="39" font-size="10.5" font-weight="700" fill="#1B997E">数学圈 22 人</text>
          <text x="228" y="56" font-size="10.5" font-weight="700" fill="#F45D22">英语圈 18 人</text>
        </svg>`,
        answer: '34',
        acceptAnswers: ['34', '34人'],
        hints: [
          '把 22 和 18 直接加起来时，那 6 个“两边都参加”的同学被数了几次？',
          '被重复数了 2 次，所以要减去多算的 1 次！',
          '22 + 18 - 6 = 34 人。'
        ],
        solution: '根据容斥原理：总人数 = 22 + 18 - 6 = 34（人）。'
      },
      {
        id: 'g3_iv_2',
        tier: 'foundation',
        title: '排队中的重叠计数',
        prompt: '小朋友们排成一排做操，从左数乐乐排第 8 个，从右数乐乐排第 11 个。这一排一共有多少个小朋友？',
        answer: '18',
        acceptAnswers: ['18', '18个', '18人'],
        hints: [
          '从左数到乐乐有 8 人，从右数到乐乐有 11 人。',
          '把 8 和 11 加起来时，乐乐自己被重复数了几次？',
          '乐乐被数了 2 次，所以总数 = 8 + 11 - 1 = 18（个）。'
        ],
        solution: '乐乐被重复计数 1 次，总人数 = 8 + 11 - 1 = 18（个）。'
      },
      {
        id: 'g3_iv_3',
        tier: 'foundation',
        title: '敲钟的间隔时间',
        prompt: '大厅的挂钟敲 3 下用了 6 秒，照这样计算，敲 6 下需要多少秒？',
        answer: '15',
        acceptAnswers: ['15', '15秒'],
        hints: [
          '敲 3 下中间有几个间隔？不是 3 个，而是 3 - 1 = 2 个间隔！',
          '每个间隔需要 6 ÷ 2 = 3 秒。',
          '敲 6 下有 6 - 1 = 5 个间隔，共需要 5 × 3 = 15 秒。'
        ],
        solution: '敲 3 下有 2 个间隔，每个间隔 6 ÷ 2 = 3（秒）；敲 6 下有 5 个间隔，共需 5 × 3 = 15（秒）。'
      },
      {
        id: 'g3_iv_4',
        tier: 'olympiad',
        title: '锯木头（间隔陷阱）',
        prompt: '把一根木头锯成 4 段需要 12 分钟。照这样计算，把同样一根木头锯成 8 段需要多少分钟？',
        diagramSvg: `<svg viewBox="0 0 360 66" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="58" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="30" y="22" width="300" height="22" rx="5" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.6"/>
          <line x1="105" y1="12" x2="105" y2="54" stroke="#F45D22" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="180" y1="12" x2="180" y2="54" stroke="#F45D22" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="255" y1="12" x2="255" y2="54" stroke="#F45D22" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="67" y="37" text-anchor="middle" font-size="10.5" fill="#2C3A36" font-weight="700">1段</text>
          <text x="142" y="37" text-anchor="middle" font-size="10.5" fill="#2C3A36" font-weight="700">2段</text>
          <text x="217" y="37" text-anchor="middle" font-size="10.5" fill="#2C3A36" font-weight="700">3段</text>
          <text x="292" y="37" text-anchor="middle" font-size="10.5" fill="#2C3A36" font-weight="700">4段</text>
        </svg>`,
        answer: '28',
        acceptAnswers: ['28', '28分钟'],
        hints: [
          '千万别用 12 × 2 = 24！想一想，锯成 4 段实际锯了几刀？',
          '锯成 4 段只需锯 4 - 1 = 3 刀，所以每锯 1 刀需要 12 ÷ 3 = 4 分钟。',
          '锯成 8 段需要锯 8 - 1 = 7 刀，共需 7 × 4 = 28 分钟！'
        ],
        solution: '锯成 4 段需锯 3 次，每次耗时 12 ÷ 3 = 4（分钟）。锯成 8 段需锯 7 次，共需 7 × 4 = 28（分钟）。'
      },
      {
        id: 'g3_iv_5',
        tier: 'olympiad',
        title: '道路两旁植树',
        prompt: '一条长 60 米的小路【两旁】都要栽树（两端都栽），每隔 5 米栽一棵。一共要栽多少棵树？',
        answer: '26',
        acceptAnswers: ['26', '26棵'],
        hints: [
          '先算一旁有几个间隔：60 ÷ 5 = 12 个间隔。',
          '两端都栽，一旁需要栽 12 + 1 = 13 棵树。',
          '注意题目加粗的关键词“两旁”！13 × 2 = 26 棵。'
        ],
        solution: '一旁间隔数 = 60 ÷ 5 = 12，一旁棵数 = 12 + 1 = 13（棵），两旁共 13 × 2 = 26（棵）。'
      },
      {
        id: 'g3_iv_6',
        tier: 'olympiad',
        title: '环形花坛放盆花',
        prompt: '一个周长为 40 米的圆形花坛周围，每隔 4 米放一盆鲜花。一共需要放多少盆鲜花？',
        answer: '10',
        acceptAnswers: ['10', '10盆'],
        hints: [
          '封闭图形（圆形）围一圈时，首尾相连，盆数和间隔数有什么关系？',
          '在环形里，盆数 = 间隔数（不用再加 1！）。',
          '40 ÷ 4 = 10（盆）。'
        ],
        solution: '环形封闭问题中“棵数 = 间隔数”，40 ÷ 4 = 10（盆）。'
      },
      {
        id: 'g3_iv_7',
        tier: 'olympiad',
        title: '爬楼梯与楼层间隔',
        prompt: '小明从 1 楼走到 4 楼用了 36 秒，如果他每层走的速度相同，从 1 楼走到 7 楼一共需要多少秒？',
        answer: '72',
        acceptAnswers: ['72', '72秒'],
        hints: [
          '从 1 楼到 4 楼，实际只爬了 4 - 1 = 3 层楼梯！',
          '所以爬 1 层楼梯需要 36 ÷ 3 = 12 秒。',
          '从 1 楼到 7 楼要爬 7 - 1 = 6 层，共需要 6 × 12 = 72 秒。'
        ],
        solution: '1 楼到 4 楼共 3 层间隔，每层耗时 36 ÷ 3 = 12（秒）；1 楼到 7 楼共 6 层间隔，需 6 × 12 = 72（秒）。'
      },
      {
        id: 'g3_iv_8',
        tier: 'olympiad',
        title: '含“都不会”的反求重叠',
        prompt: '三（3）班共有 40 人，会游泳的有 25 人，会骑车的有 22 人，两样都不会的有 4 人。两样都会的有多少人？',
        answer: '11',
        acceptAnswers: ['11', '11人'],
        hints: [
          '先减去两样都不会的 4 人：至少会一样的有 40 - 4 = 36（人）。',
          '把会游泳的和会骑车的加起来：25 + 22 = 47（人）。',
          '多出来的人就是被数了两次的“两样都会”：47 - 36 = 11（人）。'
        ],
        solution: '至少会一样的人数 = 40 - 4 = 36（人），两样都会 = 25 + 22 - 36 = 11（人）。'
      },
      {
        id: 'g3_iv_9',
        tier: 'competition',
        title: '迎春杯经典 · 三集合韦恩图容斥',
        prompt: '三（2）班组织兴趣小组：参加书法的有 20 人，绘画的有 18 人，音乐的有 16 人；同时参加书法和绘画的有 7 人，绘画和音乐的有 6 人，书法和音乐的有 5 人；三项都参加的有 2 人。请问至少参加一项的一共有多少人？',
        diagramSvg: `<svg viewBox="0 0 360 118" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="110" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <circle cx="145" cy="48" r="30" fill="#1B997E" fill-opacity="0.20" stroke="#1B997E" stroke-width="1.6"/>
          <circle cx="185" cy="48" r="30" fill="#CBE3DC" fill-opacity="0.45" stroke="#2C3A36" stroke-width="1.6"/>
          <circle cx="165" cy="76" r="30" fill="#F45D22" fill-opacity="0.16" stroke="#F45D22" stroke-width="1.6"/>
          <text x="128" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2C3A36">书法</text>
          <text x="128" y="53" text-anchor="middle" font-size="9" fill="#1B997E" font-weight="700">20</text>
          <text x="202" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2C3A36">绘画</text>
          <text x="202" y="53" text-anchor="middle" font-size="9" fill="#2C3A36" font-weight="700">18</text>
          <text x="165" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">音乐 16</text>
          <text x="165" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#F45D22">2</text>
          <text x="242" y="42" font-size="10" font-weight="700" fill="#2C3A36">书∩画 = 7</text>
          <text x="242" y="58" font-size="10" font-weight="700" fill="#2C3A36">画∩音 = 6</text>
          <text x="242" y="74" font-size="10" font-weight="700" fill="#2C3A36">书∩音 = 5</text>
          <text x="242" y="92" font-size="9.5" fill="#F45D22" font-weight="700">注意中心“2”被减了几次？</text>
        </svg>`,
        answer: '38',
        acceptAnswers: ['38', '38人'],
        hints: [
          '先把三个圈直接相加：20 + 18 + 16 = 54（人）。这时“两项都参加的”被算了 2 次，“三项都参加的”被算了 3 次！',
          '接着减去三个两两重叠：54 - 7 - 6 - 5 = 36（人）。',
          '仔细追踪中心那 2 个“三项都参加”的同学：前面加了 3 次，刚刚又减了 3 次，相当于一次都没算进去！',
          '所以最后必须把中心的 2 人再加回来：36 + 2 = 38（人）！'
        ],
        solution: '根据三集合容斥原理：总数 = A + B + C - (A∩B + B∩C + A∩C) + A∩B∩C = (20 + 18 + 16) - (7 + 6 + 5) + 2 = 54 - 18 + 2 = 38（人）。（逐区验算：三项都会 2；仅书画 5、仅画音 4、仅书音 3；仅书 10、仅画 7、仅音 7，求和 2+5+4+3+10+7+7 = 38）'
      },
      {
        id: 'g3_iv_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Venn Diagram',
        prompt: 'In a class, 15 kids like apples, 14 kids like bananas, and 5 kids like both. How many kids like at least one of these fruits in total?',
        zhTranslation: '班里有 15 个孩子喜欢苹果，14 个喜欢香蕉，5 个两者都（both）喜欢。喜欢至少一种水果的共有（total）多少人？',
        answer: '24',
        acceptAnswers: ['24', '24人'],
        hints: [
          'both 表示“两者都”，也就是韦恩图的重叠（overlap）部分。',
          'Total = 15 + 14 - 5。',
          '29 - 5 = 24。'
        ],
        solution: 'Total = 15 + 14 - 5 = 24（人）。'
      }
    ]
  },
  {
    id: 'g3_frac_logic',
    grade: 3,
    order: 6,
    title: '分数初步与等量代换推理',
    subtitle: '理解整体与部分，用天平代换与消元打开方程思维大门',
    pepUnit: '人教版三上/三下 · 分数初步、小数初步与综合推理',
    olympiadTag: '浅奥 · 等量代换',
    coreIdea: '等量代换就是小学版的“解方程”！看到两个未知量时，把其中一个用另一个替换掉（或者把两道算式相加/相减消掉一个量），问题就迎刃而解。分数应用要先认清“把谁看作整体 1”。',
    diagramSvg: `<svg viewBox="0 0 360 106" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="90" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="33" text-anchor="middle" font-size="13" font-weight="700" fill="#2C3A36">等量代换（天平思维）</text>
      <text x="180" y="59" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B997E">★ + ★ + ● = 20   且   ● = ★ + ★</text>
      <text x="180" y="83" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F45D22">把 ● 替换成 2 个 ★ → 只剩一种图形！</text>
    </svg>`,
    vocab: [
      {
        en: 'fraction',
        zh: '分数',
        phonetic: '/ˈfræk.ʃən/',
        example: '1/4 is a fraction.',
        exampleZh: '1/4 是一个分数。'
      },
      {
        en: 'half',
        zh: '一半（二分之一）',
        phonetic: '/hɑːf/',
        example: 'She ate half of the cake.',
        exampleZh: '她吃了一半的蛋糕。'
      },
      {
        en: 'equal',
        zh: '相等的',
        phonetic: '/ˈiː.kwəl/',
        example: 'One melon is equal to 3 apples.',
        exampleZh: '一个西瓜等于三个苹果。'
      },
      {
        en: 'weight',
        zh: '重量',
        phonetic: '/weɪt/',
        example: 'What is the weight of one pear?',
        exampleZh: '一个梨重多少？'
      }
    ],
    problems: [
      {
        id: 'g3_fl_1',
        tier: 'foundation',
        title: '分数的实际应用',
        prompt: '一盒巧克力有 24 块，哥哥吃了这盒巧克力的 1/3，妹妹吃了这盒巧克力的 1/4，还剩下多少块？',
        answer: '10',
        acceptAnswers: ['10', '10块'],
        hints: [
          '1/3 的意思是把 24 平均分成 3 份，取 1 份：24 ÷ 3 = 8 块。',
          '1/4 的意思是把 24 平均分成 4 份，取 1 份：24 ÷ 4 = 6 块。',
          '剩下 24 - 8 - 6 = 10 块。'
        ],
        solution: '哥哥吃了 24 ÷ 3 = 8（块），妹妹吃了 24 ÷ 4 = 6（块），剩下 24 - 8 - 6 = 10（块）。'
      },
      {
        id: 'g3_fl_2',
        tier: 'foundation',
        title: '同分母分数相加',
        prompt: '妈妈买了一块大披萨，平均切成 8 小块。小明吃了 2/8，爸爸吃了 3/8，他们一共吃了这块披萨的几分之几？（用 / 表示，如 3/8）',
        answer: '5/8',
        acceptAnswers: ['5/8', '八分之五'],
        hints: [
          '同分母分数相加时，分母（总份数）不变，只把分子相加。',
          '2 个 1/8 加上 3 个 1/8，一共有几个 1/8？',
          '2 + 3 = 5，所以是 5/8。'
        ],
        solution: '同分母分数相加：2/8 + 3/8 = (2 + 3)/8 = 5/8。'
      },
      {
        id: 'g3_fl_3',
        tier: 'foundation',
        title: '求一个数的几分之几',
        prompt: '果园里一共摘了 36 千克草莓，把其中的 2/9 装进礼盒送给奶奶。送给奶奶多少千克草莓？',
        answer: '8',
        acceptAnswers: ['8', '8千克', '8kg'],
        hints: [
          '2/9 表示把 36 千克平均分成 9 份，取其中的 2 份。',
          '先求 1 份：36 ÷ 9 = 4（千克）。',
          '再求 2 份：4 × 2 = 8（千克）。'
        ],
        solution: '1 份 = 36 ÷ 9 = 4（千克），2 份 = 4 × 2 = 8（千克）。'
      },
      {
        id: 'g3_fl_4',
        tier: 'olympiad',
        title: '天平等量代换',
        prompt: '已知：1 个西瓜的重量 = 2 个哈密瓜的重量，1 个哈密瓜的重量 = 4 个苹果的重量。如果 1 个苹果重 200 克，那么 1 个西瓜重多少克？',
        diagramSvg: `<svg viewBox="0 0 360 68" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="60" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <circle cx="46" cy="34" r="15" fill="#1B997E"/><text x="46" y="38" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">西瓜</text>
          <text x="74" y="39" font-size="13" font-weight="700" fill="#2C3A36">=</text>
          <circle cx="102" cy="34" r="12" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.5"/><circle cx="130" cy="34" r="12" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.5"/>
          <text x="156" y="38" font-size="11" fill="#2C3A36" font-weight="700">且</text>
          <circle cx="186" cy="34" r="12" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.5"/>
          <text x="210" y="39" font-size="13" font-weight="700" fill="#2C3A36">=</text>
          <circle cx="236" cy="34" r="8" fill="#F45D22"/><circle cx="256" cy="34" r="8" fill="#F45D22"/>
          <circle cx="276" cy="34" r="8" fill="#F45D22"/><circle cx="296" cy="34" r="8" fill="#F45D22"/>
          <text x="312" y="38" font-size="10" fill="#F45D22" font-weight="700">200g</text>
        </svg>`,
        answer: '1600',
        acceptAnswers: ['1600', '1600克'],
        hints: [
          '先把 1 个西瓜换成苹果：1 西瓜 = 2 哈密瓜。',
          '每个哈密瓜 = 4 苹果，所以 2 哈密瓜 = 2 × 4 = 8 个苹果。',
          '8 × 200 = 1600 克。'
        ],
        solution: '1 西瓜 = 2 哈密瓜 = 2 × 4 = 8 个苹果，重 8 × 200 = 1600（克）。'
      },
      {
        id: 'g3_fl_5',
        tier: 'olympiad',
        title: '购物代换求单价',
        prompt: '买 1 支钢笔的钱可以买 3 支铅笔。乐乐买了 2 支钢笔和 4 支铅笔，一共花了 30 元。1 支钢笔多少钱？',
        answer: '9',
        acceptAnswers: ['9', '9元'],
        hints: [
          '把 2 支钢笔全部换成铅笔：2 支钢笔 = 2 × 3 = 6 支铅笔。',
          '所以 30 元一共相当于买了 6 + 4 = 10 支铅笔，每支铅笔 30 ÷ 10 = 3 元。',
          '注意题目问的是“钢笔”！1 支钢笔 = 3 × 3 = 9 元。'
        ],
        solution: '2 钢笔 = 6 铅笔，总计相当于 6 + 4 = 10 支铅笔，铅笔单价 = 30 ÷ 10 = 3（元），钢笔单价 = 3 × 3 = 9（元）。'
      },
      {
        id: 'g3_fl_6',
        tier: 'olympiad',
        title: '倒推还原（吃桃子）',
        prompt: '一篮桃子，第一天吃了全部的一半多 2 个，第二天吃了剩下的一半，最后还剩 5 个。这篮桃子原来有多少个？',
        answer: '24',
        acceptAnswers: ['24', '24个'],
        hints: [
          '从最后倒着往前算！第二天吃了剩下的一半后剩 5 个，说明第二天开始时有 5 × 2 = 10（个）。',
          '第一天吃了全部的一半“多 2 个”才剩 10 个，如果没多吃那 2 个，就会剩下 10 + 2 = 12（个）。',
          '这 12 个正好是原来全部的一半，所以原来有 12 × 2 = 24（个）。'
        ],
        solution: '倒推法：第二天前有 5 × 2 = 10（个）；第一天前（原来）有 (10 + 2) × 2 = 24（个）。（验算：第一天吃 12+2=14 剩 10，第二天吃 5 剩 5）'
      },
      {
        id: 'g3_fl_7',
        tier: 'olympiad',
        title: '整体打包代换（消元入门）',
        prompt: '已知：○ + △ = 15，○ + △ + △ = 23。请问 ○ 是多少？',
        answer: '7',
        acceptAnswers: ['7'],
        hints: [
          '把“○ + △”当成一个整体打包！',
          '把第二道算式里的“○ + △”换成 15，变成：15 + △ = 23。',
          '先求出 △ = 8，再代回第一道算式：○ = 15 - 8 = 7。'
        ],
        solution: '将 ○ + △ = 15 代入第二式得 15 + △ = 23，所以 △ = 8，○ = 15 - 8 = 7。'
      },
      {
        id: 'g3_fl_8',
        tier: 'olympiad',
        title: '分数中的“剩下的一半”',
        prompt: '一根彩带，第一次用去它的 1/2，第二次用去【剩下】的 1/2，这时还剩下 6 米。这根彩带原来长多少米？',
        answer: '24',
        acceptAnswers: ['24', '24米'],
        hints: [
          '注意关键词【剩下】！第二次不是用去整根的 1/2，而是用去第一次剩下的那一段的 1/2。',
          '第二次用去一半后剩 6 米，说明第一次用完后还剩 6 × 2 = 12（米）。',
          '第一次用去全长的一半后剩 12 米，所以全长 = 12 × 2 = 24（米）。'
        ],
        solution: '第一次后剩余 6 × 2 = 12（米），原长 = 12 × 2 = 24（米）。（验算：24 用一半剩 12，再用一半剩 6）'
      },
      {
        id: 'g3_fl_9',
        tier: 'competition',
        title: '希望杯经典 · 对称打包消元法',
        prompt: '买 2 个足球和 3 个篮球一共花 260 元；买 3 个足球和 2 个篮球一共花 240 元。请问 1 个足球多少元？',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <g transform="translate(22,18)">
            <circle cx="14" cy="12" r="10" fill="#2C3A36"/><text x="14" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">足</text>
            <circle cx="38" cy="12" r="10" fill="#2C3A36"/><text x="38" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">足</text>
            <text x="56" y="16" font-size="12" font-weight="700" fill="#2C3A36">+</text>
            <circle cx="76" cy="12" r="10" fill="#F45D22"/><text x="76" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">篮</text>
            <circle cx="100" cy="12" r="10" fill="#F45D22"/><text x="100" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">篮</text>
            <circle cx="124" cy="12" r="10" fill="#F45D22"/><text x="124" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">篮</text>
            <text x="146" y="16" font-size="12" font-weight="700" fill="#2C3A36">= 260 元</text>
          </g>
          <g transform="translate(22,50)">
            <circle cx="14" cy="12" r="10" fill="#2C3A36"/><text x="14" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">足</text>
            <circle cx="38" cy="12" r="10" fill="#2C3A36"/><text x="38" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">足</text>
            <circle cx="62" cy="12" r="10" fill="#2C3A36"/><text x="62" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">足</text>
            <text x="80" y="16" font-size="12" font-weight="700" fill="#2C3A36">+</text>
            <circle cx="100" cy="12" r="10" fill="#F45D22"/><text x="100" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">篮</text>
            <circle cx="124" cy="12" r="10" fill="#F45D22"/><text x="124" y="16" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">篮</text>
            <text x="146" y="16" font-size="12" font-weight="700" fill="#2C3A36">= 240 元</text>
          </g>
          <text x="292" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">两式相加</text>
          <text x="292" y="58" text-anchor="middle" font-size="10" fill="#2C3A36">先求 1足+1篮！</text>
        </svg>`,
        answer: '40',
        acceptAnswers: ['40', '40元'],
        hints: [
          '直接单算一种球很难，试试把两次购物的算式【相加】！',
          '相加得到：5 个足球 + 5 个篮球 = 260 + 240 = 500（元），所以“1 个足球 + 1 个篮球”= 500 ÷ 5 = 100（元）。',
          '那么“2 个足球 + 2 个篮球”= 200（元）。对比第一句“2 个足球 + 3 个篮球 = 260 元”，多出的 1 个篮球 = 260 - 200 = 60（元）！',
          '最后别忘了题目问的是【足球】：1 个足球 = 100 - 60 = 40（元）。'
        ],
        solution: '两式相加得：5 足球 + 5 篮球 = 260 + 240 = 500（元），所以 1 足球 + 1 篮球 = 100（元），2 足球 + 2 篮球 = 200（元）。与第一式比较得：1 篮球 = 260 - 200 = 60（元），故 1 足球 = 100 - 60 = 40（元）。（验算：2×40 + 3×60 = 260，3×40 + 2×60 = 240）'
      },
      {
        id: 'g3_fl_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Balance Scale',
        prompt: 'On a balance scale, 1 box is equal to 3 balls. If 2 boxes and 1 ball have a total weight of 28 kg, what is the weight of 1 ball (in kg)?',
        diagramSvg: `<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="64" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="34" y="24" width="26" height="22" rx="4" fill="#1B997E"/><text x="47" y="39" text-anchor="middle" font-size="9" fill="#FFFFFF" font-weight="700">box</text>
          <text x="74" y="40" font-size="13" font-weight="700" fill="#2C3A36">=</text>
          <circle cx="98" cy="35" r="8" fill="#F45D22"/><circle cx="118" cy="35" r="8" fill="#F45D22"/><circle cx="138" cy="35" r="8" fill="#F45D22"/>
          <line x1="168" y1="16" x2="168" y2="54" stroke="#CBE3DC" stroke-width="1.6"/>
          <rect x="184" y="24" width="24" height="20" rx="4" fill="#1B997E"/><rect x="212" y="24" width="24" height="20" rx="4" fill="#1B997E"/>
          <circle cx="250" cy="35" r="8" fill="#F45D22"/>
          <text x="270" y="39" font-size="12" font-weight="700" fill="#2C3A36">= 28 kg</text>
        </svg>`,
        zhTranslation: '天平上 1 个盒子等于（equal to）3 个球。如果 2 个盒子和 1 个球总重（weight）28 千克，1 个球重多少千克？',
        answer: '4',
        acceptAnswers: ['4', '4kg', '4千克'],
        hints: [
          'Replace 2 boxes with balls: 2 boxes = 6 balls.',
          'Total = 6 balls + 1 ball = 7 balls = 28 kg.',
          '1 ball = 28 ÷ 7 = 4 kg.'
        ],
        solution: '2 个盒子 = 6 个球，共 6 + 1 = 7 个球重 28 千克，每个球重 28 ÷ 7 = 4 千克。'
      }
    ]
  }
];
