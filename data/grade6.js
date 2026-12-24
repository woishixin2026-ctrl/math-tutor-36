// 人教版六年级（上/下）系统拔升 + 浅奥拓展 + 奥数实练 + 轻量双语题库
// 导出 window.GRADE6_MODULES，包含 5 个专题（order 18–22），每专题 10 题（3 课内 + 5 浅奥 + 1 奥数实练 + 1 双语）及 4 个双语词条
window.GRADE6_MODULES = [
  {
    id: 'g6_frac',
    grade: 6,
    order: 18,
    title: '分数裂项与量率对应',
    subtitle: '单位“1”转化与裂差/裂和巧算',
    pepUnit: '人教版六上 · 分数乘除法',
    olympiadTag: '浅奥 · 单位“1”转化与裂项巧算',
    coreIdea: '分数应用题的核心是找准“单位 1”：知道整体求部分用乘法，知道部分和对应分率求整体用除法（量 ÷ 率 = 单位“1”）。碰到连续分数求和时，把每一项拆成“前一项减后一项”，中间项就会两两抵消，这就是神奇的分数裂项！',
    diagramSvg: `<svg viewBox="0 0 360 116" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="6" y="6" width="348" height="104" rx="12" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B997E">分数裂项相消模型：1 / [n(n+1)] = 1/n − 1/(n+1)</text>
      <rect x="26" y="42" width="66" height="32" rx="7" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.4"/>
      <text x="59" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">1 − 1/2</text>
      <text x="103" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1B997E">+</text>
      <rect x="114" y="42" width="70" height="32" rx="7" fill="#FFFFFF" stroke="#CBE3DC" stroke-width="1.4"/>
      <text x="149" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">1/2 − 1/3</text>
      <text x="197" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#1B997E">+ … +</text>
      <rect x="218" y="42" width="116" height="32" rx="7" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.4"/>
      <text x="276" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">1/n − 1/(n+1)</text>
      <path d="M 74 74 Q 105 90 132 74" fill="none" stroke="#F45D22" stroke-width="1.6" stroke-dasharray="3,2"/>
      <text x="180" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">中间项一正一负全部抵消，只留首尾两项！</text>
    </svg>`,
    vocab: [
      {
        en: 'reciprocal',
        zh: '倒数',
        phonetic: '/rɪˈsɪp.rə.kəl/',
        example: 'The reciprocal of 3/5 is 5/3.',
        exampleZh: '3/5 的倒数是 5/3。'
      },
      {
        en: 'numerator',
        zh: '分子',
        phonetic: '/ˈnjuː.mə.reɪ.tər/',
        example: 'The numerator is smaller than the denominator.',
        exampleZh: '分子比分母小。'
      },
      {
        en: 'denominator',
        zh: '分母',
        phonetic: '/dɪˈnɒm.ɪ.neɪ.tər/',
        example: 'Find a common denominator before adding fractions.',
        exampleZh: '分数相加前先通分找公分母。'
      },
      {
        en: 'telescoping',
        zh: '裂项相消的',
        phonetic: '/ˈtel.ɪ.skəʊ.pɪŋ/',
        example: 'We use a telescoping sum to cancel middle terms.',
        exampleZh: '我们用裂项相消来抵消中间项。'
      }
    ],
    problems: [
      {
        id: 'g6_frc_1',
        tier: 'foundation',
        title: '倒数与分数除法计算',
        prompt: '计算：(3/4 + 1/6) ÷ 11/12 = ？',
        answer: '1',
        acceptAnswers: ['1'],
        hints: [
          '先算括号里的加法：把 3/4 和 1/6 通分到公分母 12。',
          '3/4 + 1/6 = 9/12 + 2/12 = 11/12。',
          '除以一个分数等于乘它的倒数：11/12 × 12/11 = 1。'
        ],
        solution: '括号内通分：3/4 + 1/6 = 9/12 + 2/12 = 11/12；再算除法：(11/12) ÷ (11/12) = (11/12) × (12/11) = 1。'
      },
      {
        id: 'g6_frc_2',
        tier: 'foundation',
        title: '量率对应基础（知部分求整体）',
        prompt: '一本书，小明第一天看了全书的 2/5，正好看了 48 页。这本书一共有多少页？',
        answer: '120',
        acceptAnswers: ['120', '120页'],
        hints: [
          '把“全书总页数”看作单位“1”。',
          '具体量 48 页对应的分率是 2/5。',
          '用“具体量 ÷ 对应分率”：48 ÷ 2/5 = 48 × 5/2。'
        ],
        solution: '全书页数为单位“1”，48 页对应全书的 2/5。总页数 = 48 ÷ (2/5) = 48 × 5/2 = 120（页）。'
      },
      {
        id: 'g6_frc_3',
        tier: 'foundation',
        title: '连续求一个数的几分之几',
        prompt: '一块长方形菜地面积是 180 平方米，其中的 2/3 种白菜，种萝卜的面积是种白菜面积的 3/4。种萝卜的面积是多少平方米？',
        answer: '90',
        acceptAnswers: ['90', '90平方米'],
        hints: [
          '先求种白菜的面积：180 × 2/3。',
          '白菜面积是 120 平方米。',
          '再求白菜面积的 3/4：120 × 3/4 = 90 平方米。'
        ],
        solution: '白菜面积 = 180 × 2/3 = 120（平方米），萝卜面积 = 120 × 3/4 = 90（平方米）。'
      },
      {
        id: 'g6_frc_4',
        tier: 'olympiad',
        title: '基础分数裂差（分母差 1）',
        prompt: '巧算：1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(9×10) = ？（结果填最简分数，如 a/b）',
        answer: '9/10',
        acceptAnswers: ['9/10', '0.9'],
        hints: [
          '观察每一项：1/(1×2) = 1 − 1/2，1/(2×3) = 1/2 − 1/3。',
          '全部展开后，−1/2 与 +1/2 抵消，−1/3 与 +1/3 抵消……',
          '最后只剩下第一项的头和最后一项的尾：1 − 1/10。'
        ],
        solution: '利用裂差公式 1/[n(n+1)] = 1/n − 1/(n+1)，原式 = (1 − 1/2) + (1/2 − 1/3) + … + (1/9 − 1/10) = 1 − 1/10 = 9/10。'
      },
      {
        id: 'g6_frc_5',
        tier: 'olympiad',
        title: '间隔型分数裂差（分母差 2）',
        prompt: '巧算：1/(1×3) + 1/(3×5) + 1/(5×7) + 1/(7×9) + 1/(9×11) = ？（结果填最简分数，如 a/b）',
        answer: '5/11',
        acceptAnswers: ['5/11'],
        hints: [
          '试着算一下 1/1 − 1/3 = 2/3，它是 1/(1×3) 的 2 倍！',
          '所以每一项裂开后都要乘 1/2：原式 = (1/2) × [(1 − 1/3) + (1/3 − 1/5) + … + (1/9 − 1/11)]。',
          '括号里抵消后剩 1 − 1/11 = 10/11，再乘 1/2。'
        ],
        solution: '因为 1/[n(n+2)] = (1/2)[1/n − 1/(n+2)]，原式 = (1/2) × (1 − 1/3 + 1/3 − 1/5 + … + 1/9 − 1/11) = (1/2) × (10/11) = 5/11。'
      },
      {
        id: 'g6_frc_6',
        tier: 'olympiad',
        title: '两次剪绳与量率对应',
        prompt: '一根绳子，第一次剪去全长的 1/3，第二次剪去余下的 2/5，还剩 18 米。这根绳子原来长多少米？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="76" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <text x="180" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">单位“1”转化线段图（全长 = ? 米）</text>
          <rect x="28" y="34" width="100" height="22" rx="4" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.2"/>
          <text x="78" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">剪去全长 1/3</text>
          <rect x="128" y="34" width="80" height="22" rx="4" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.2"/>
          <text x="168" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">余下的 2/5</text>
          <rect x="208" y="34" width="124" height="22" rx="4" fill="#1B997E"/>
          <text x="270" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">剩 18 米</text>
          <path d="M 128 62 L 128 68 L 332 68 L 332 62" fill="none" stroke="#2C3A36" stroke-width="1.2"/>
          <text x="230" y="79" text-anchor="middle" font-size="10" font-weight="600" fill="#2C3A36">第一次剪完后余下全长的 2/3</text>
        </svg>`,
        answer: '45',
        acceptAnswers: ['45', '45米'],
        hints: [
          '可以用倒推法！第二次剪去余下的 2/5，说明 18 米是“第一次后余下”的 1 − 2/5 = 3/5。',
          '先求第一次剪完后余下多少米：18 ÷ 3/5 = 30 米。',
          '30 米又是全长的 1 − 1/3 = 2/3，全长 = 30 ÷ 2/3。'
        ],
        solution: '方法一（倒推）：余下长度 = 18 ÷ (1 − 2/5) = 30（米），原长 = 30 ÷ (1 − 1/3) = 45（米）。方法二（统一单位“1”）：剩余占全长的 (1 − 1/3) × (1 − 2/5) = 2/5，原长 = 18 ÷ (2/5) = 45（米）。'
      },
      {
        id: 'g6_frc_7',
        tier: 'olympiad',
        title: '抓不变量（统一单位“1”）',
        prompt: '六（1）班原来女生占全班人数的 2/5，后来又转来 4 名女生，这时女生占全班人数的 1/2。六（1）班原来一共有多少名学生？',
        answer: '20',
        acceptAnswers: ['20', '20名', '20人'],
        hints: [
          '人数在变，但哪个数量自始至终没有变？——男生人数！',
          '把男生人数看作单位“1”：原来女生占男生的 2/3，现在女生和男生一样多，占男生的 1 倍。',
          '女生增加了 1 − 2/3 = 1/3（相对于男生），对应 4 名女生，先求出男生人数！'
        ],
        solution: '男生人数不变。原来女生占全班 2/5，则女生是男生的 2/(5−2) = 2/3；转来 4 名女生后女生占全班 1/2，则女生是男生的 1/(2−1) = 1。所以男生 = 4 ÷ (1 − 2/3) = 12（名），原来全班 = 12 ÷ (1 − 2/5) = 20（名）。'
      },
      {
        id: 'g6_frc_8',
        tier: 'olympiad',
        title: '量率对应（多几吨少几吨）',
        prompt: '一堆沙子，第一天运走总量的 1/4 多 5 吨，第二天运走总量的 1/3 少 2 吨，还剩 27 吨。这堆沙子原来有多少吨？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="76" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <text x="180" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">把“多 5 吨、少 2 吨”收回到剩余量里凑整分率</text>
          <rect x="24" y="36" width="84" height="24" rx="4" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.3"/>
          <text x="66" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">总量 1/4</text>
          <rect x="108" y="36" width="34" height="24" rx="3" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.2"/>
          <text x="125" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">+5t</text>
          <rect x="142" y="36" width="102" height="24" rx="4" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.3"/>
          <text x="193" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">总量 1/3 (−2t)</text>
          <rect x="244" y="36" width="92" height="24" rx="4" fill="#1B997E"/>
          <text x="290" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">剩 27 吨</text>
          <text x="180" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#2C3A36">提示：27 + 5 − 2 正好对应总量的哪一部分？</text>
        </svg>`,
        answer: '72',
        acceptAnswers: ['72', '72吨'],
        hints: [
          '如果第一天少运 5 吨、第二天多运 2 吨，就正好运走总量的 1/4 + 1/3。',
          '此时剩下的沙子变成：27 + 5 − 2 = 30 吨。',
          '30 吨对应的分率是 1 − 1/4 − 1/3 = 5/12，再用量 ÷ 率。'
        ],
        solution: '凑整分率后剩余具体量 = 27 + 5 − 2 = 30（吨），对应分率 = 1 − 1/4 − 1/3 = 5/12。原来总量 = 30 ÷ (5/12) = 72（吨）。'
      },
      {
        id: 'g6_frc_9',
        tier: 'competition',
        title: '名校小升初压轴：三角数裂项求和',
        prompt: '【名校小升初压轴】巧算：1/(1+2) + 1/(1+2+3) + 1/(1+2+3+4) + … + 1/(1+2+3+…+10) = ？（结果填最简分数，如 a/b）',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="80" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.3"/>
          <text x="180" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B997E">先把分母写成高斯求和公式：1 + 2 + … + n = n(n+1)/2</text>
          <rect x="28" y="38" width="128" height="32" rx="7" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.3"/>
          <text x="92" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">1 / [n(n+1)/2]</text>
          <text x="180" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#F45D22">=</text>
          <rect x="204" y="38" width="128" height="32" rx="7" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.3"/>
          <text x="268" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">2 × [1/n − 1/(n+1)]</text>
        </svg>`,
        answer: '9/11',
        acceptAnswers: ['9/11'],
        hints: [
          '第 1 步（变形分母）：用等差数列求和公式，1 + 2 + … + n = n(n+1) ÷ 2。',
          '第 2 步（翻上去）：所以每一项 1/(1+2+…+n) = 2 / [n(n+1)]。',
          '第 3 步（提 2 裂项）：提取公因数 2 后，原式 = 2 × [1/(2×3) + 1/(3×4) + … + 1/(10×11)]。',
          '第 4 步（抵消收尾）：注意第一项是从 n=2 开始！2 × (1/2 − 1/11) = 2 × 9/22 = ？'
        ],
        solution: '利用高斯求和公式：1 + 2 + … + n = n(n+1)/2，因此通项 1/(1+2+…+n) = 2/[n(n+1)] = 2 × [1/n − 1/(n+1)]。\n原式 = 2 × [(1/2 − 1/3) + (1/3 − 1/4) + … + (1/10 − 1/11)]\n= 2 × (1/2 − 1/11)\n= 2 × 9/22\n= 9/11。'
      },
      {
        id: 'g6_frc_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Fraction & Remainder',
        prompt: 'Mia had 60 stickers. She gave 2/5 of them to her brother, and then gave 1/3 of the remainder to her friend. How many stickers does Mia have left?',
        zhTranslation: '米娅有 60 张贴纸。她把其中的 2/5 给了弟弟，又把剩下部分（remainder）的 1/3 给了朋友。米娅还剩多少张贴纸？',
        answer: '24',
        acceptAnswers: ['24', '24张', '24 stickers'],
        hints: [
          'First find how many stickers she gave to her brother: 60 × 2/5 = 24.',
          'Remainder = 60 − 24 = 36 stickers.',
          'Then she kept 1 − 1/3 = 2/3 of the remainder: 36 × 2/3 = 24.'
        ],
        solution: '给弟弟 60 × 2/5 = 24（张），剩下 60 − 24 = 36（张）；再给朋友余下的 1/3，即 36 × 1/3 = 12（张），最后还剩 36 − 12 = 24（张）。'
      }
    ]
  },

  {
    id: 'g6_ratio',
    grade: 6,
    order: 19,
    title: '比和比例与工程问题',
    subtitle: '连比化简、正反比例与合作工程',
    pepUnit: '人教版六上/六下 · 比、比例与反比例',
    olympiadTag: '浅奥 · 工程合作与比例行程',
    coreIdea: '“比”和“分数”是同一枚硬币的两面：看到连比就找中间量的最小公倍数统一份数；看到工程问题就把总工作量看作单位“1”，工作效率 = 1 ÷ 单独时间；看到路程一定，记住速度和时间成反比例（比值倒过来）！',
    diagramSvg: `<svg viewBox="0 0 360 116" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="6" y="6" width="348" height="104" rx="12" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B997E">工程问题核心三角：工作总量 = 效率 × 时间</text>
      <rect x="28" y="42" width="120" height="24" rx="6" fill="#1B997E"/>
      <text x="88" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">甲工效 = 1 / t₁</text>
      <rect x="156" y="42" width="84" height="24" rx="6" fill="#F45D22"/>
      <text x="198" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">乙工效 = 1 / t₂</text>
      <rect x="248" y="42" width="84" height="24" rx="6" fill="#FFFFFF" stroke="#CBE3DC" stroke-width="1.3"/>
      <text x="290" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">待完成…</text>
      <path d="M 28 76 L 28 84 L 240 84 L 240 76" fill="none" stroke="#1B997E" stroke-width="1.5"/>
      <text x="134" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">合作时间 = 1 ÷ (1/t₁ + 1/t₂)</text>
      <text x="290" y="99" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1B997E">总工程 = “1”</text>
    </svg>`,
    vocab: [
      {
        en: 'ratio',
        zh: '比、比率',
        phonetic: '/ˈreɪ.ʃi.əʊ/',
        example: 'The ratio of boys to girls is 3 to 4.',
        exampleZh: '男生和女生的人数比是 3 比 4。'
      },
      {
        en: 'proportion',
        zh: '比例',
        phonetic: '/prəˈpɔː.ʃən/',
        example: 'Time and speed are in inverse proportion for a fixed distance.',
        exampleZh: '路程一定时，时间和速度成反比例。'
      },
      {
        en: 'efficiency',
        zh: '效率、工作效率',
        phonetic: '/ɪˈfɪʃ.ən.si/',
        example: 'Add their work efficiencies together when they cooperate.',
        exampleZh: '合作时要把他们的工作效率相加。'
      },
      {
        en: 'cooperate',
        zh: '合作',
        phonetic: '/kəʊˈɒp.ə.reɪt/',
        example: 'Team A and Team B cooperate to finish the bridge.',
        exampleZh: '甲队和乙队合作修完这座桥。'
      }
    ],
    problems: [
      {
        id: 'g6_rat_1',
        tier: 'foundation',
        title: '按比分配求内角',
        prompt: '一个三角形三个内角的度数比是 1 : 2 : 3，这个三角形最大的一个内角是多少度？',
        answer: '90',
        acceptAnswers: ['90', '90度', '90°'],
        hints: [
          '三角形三个内角的和是 180°。',
          '总份数是 1 + 2 + 3 = 6 份，每份是多少度？',
          '最大角占 3 份：180 × 3/6 = 90°。'
        ],
        solution: '总份数 = 1 + 2 + 3 = 6，每份度数 = 180 ÷ 6 = 30°。最大内角 = 30 × 3 = 90°（这是一个直角三角形）。'
      },
      {
        id: 'g6_rat_2',
        tier: 'foundation',
        title: '比例的基本性质解比例',
        prompt: '解比例：x : 18 = 5 : 6，x = ？',
        answer: '15',
        acceptAnswers: ['15'],
        hints: [
          '比例的基本性质：外项之积等于内项之积。',
          '列出等式：6x = 18 × 5。',
          '18 × 5 = 90，再除以 6。'
        ],
        solution: '由外项积等于内项积得 6x = 18 × 5 = 90，解得 x = 90 ÷ 6 = 15。'
      },
      {
        id: 'g6_rat_3',
        tier: 'foundation',
        title: '比例尺单位换算',
        prompt: '在一幅比例尺是 1 : 5000000 的地图上，量得甲、乙两地相距 4 厘米。甲、乙两地的实际距离是多少千米？',
        answer: '200',
        acceptAnswers: ['200', '200千米', '200km'],
        hints: [
          '实际距离 = 图上距离 × 5000000（单位先是厘米）。',
          '4 × 5000000 = 20000000 厘米。',
          '记住 1 千米 = 100000 厘米，去掉 5 个零！'
        ],
        solution: '实际距离 = 4 × 5000000 = 20000000（厘米）= 200000（米）= 200（千米）。'
      },
      {
        id: 'g6_rat_4',
        tier: 'olympiad',
        title: '连比化简（统一中间量）',
        prompt: '已知甲、乙两数的比是 2 : 3，乙、丙两数的比是 4 : 5，且甲、乙、丙三数之和是 140。甲数是多少？',
        answer: '32',
        acceptAnswers: ['32'],
        hints: [
          '乙同时出现在两个比里，把乙的份数统一成 3 和 4 的最小公倍数 12。',
          '甲 : 乙 = 8 : 12，乙 : 丙 = 12 : 15，所以连比是 8 : 12 : 15。',
          '总份数是 8 + 12 + 15 = 35 份，先算每份是多少，再乘 8。'
        ],
        solution: '统一乙为 12 份：甲:乙 = 8:12，乙:丙 = 12:15，故甲:乙:丙 = 8:12:15。每份 = 140 ÷ (8 + 12 + 15) = 140 ÷ 35 = 4，甲数 = 8 × 4 = 32。'
      },
      {
        id: 'g6_rat_5',
        tier: 'olympiad',
        title: '基础工程合作',
        prompt: '一项工程，甲队单独做需要 10 天完成，乙队单独做需要 15 天完成。两队合作多少天可以完成这项工程？',
        diagramSvg: `<svg viewBox="0 0 360 80" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="68" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <text x="180" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">把工程总量看作“1”，每天各完成几分之几？</text>
          <rect x="28" y="36" width="144" height="24" rx="5" fill="#1B997E"/>
          <text x="100" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">甲每天：1/10</text>
          <rect x="188" y="36" width="144" height="24" rx="5" fill="#F45D22"/>
          <text x="260" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">乙每天：1/15</text>
        </svg>`,
        answer: '6',
        acceptAnswers: ['6', '6天'],
        hints: [
          '把工程总量看作“1”，甲每天做 1/10，乙每天做 1/15。',
          '合作效率 = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6。',
          '合作时间 = 1 ÷ (1/6) = 6 天。'
        ],
        solution: '合作效率 = 1/10 + 1/15 = 1/6，合作时间 = 1 ÷ (1/6) = 6（天）。'
      },
      {
        id: 'g6_rat_6',
        tier: 'olympiad',
        title: '工程中途休息（补工量思想）',
        prompt: '一件工作，甲单独做需要 12 天，乙单独做需要 18 天。现在甲、乙合作完成，期间甲休息了 3 天，乙没有休息。从开始到完工一共用了多少天？',
        answer: '9',
        acceptAnswers: ['9', '9天'],
        hints: [
          '假设甲没有休息，那这 3 天甲本可以多做 3 × 1/12 = 1/4 的工作量！',
          '把工作总量补成 1 + 1/4 = 5/4，就相当于甲、乙全程都在合作。',
          '总时间 = (5/4) ÷ (1/12 + 1/18)。'
        ],
        solution: '假设甲不休息，两人全程合作完成的总量 = 1 + 3 × (1/12) = 5/4；合作效率 = 1/12 + 1/18 = 5/36。因此总天数 = (5/4) ÷ (5/36) = 9（天）。'
      },
      {
        id: 'g6_rat_7',
        tier: 'olympiad',
        title: '比例行程（速度与时间成反比）',
        prompt: '小明从家去学校，平时每分钟走 60 米；今天他加快速度，每分钟走 75 米，结果比平时提前 3 分钟到校。小明家到学校有多少米？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="76" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <text x="180" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">路程相等：速度比 60 : 75 = 4 : 5 → 时间比反过来</text>
          <text x="58" y="47" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">平时</text>
          <rect x="66" y="34" width="230" height="18" rx="4" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.1"/>
          <text x="181" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">时间 5 份</text>
          <text x="58" y="70" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">今天</text>
          <rect x="66" y="57" width="184" height="18" rx="4" fill="#1B997E"/>
          <text x="158" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">时间 4 份</text>
          <rect x="250" y="57" width="46" height="18" rx="3" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.1" stroke-dasharray="3,2"/>
          <text x="273" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">少3分</text>
        </svg>`,
        answer: '900',
        acceptAnswers: ['900', '900米'],
        hints: [
          '路程不变时，速度和时间成反比。平时与今天的速度比 = 60 : 75 = 4 : 5。',
          '所以平时与今天的时间比 = 5 : 4，相差 1 份正好对应提前的 3 分钟。',
          '平时时间 = 5 × 3 = 15 分钟，路程 = 60 × 15。'
        ],
        solution: '速度比 = 60 : 75 = 4 : 5，路程相同则时间比 = 5 : 4。1 份对应 3 分钟，平时用时 5 × 3 = 15（分钟），家到学校距离 = 60 × 15 = 900（米）。'
      },
      {
        id: 'g6_rat_8',
        tier: 'olympiad',
        title: '进排水管净效率问题',
        prompt: '一个空水池，单开进水管 6 小时可以注满，单开排水管 10 小时可以将满池水排空。如果同时打开进水管和排水管，多少小时可以把空水池注满？',
        answer: '15',
        acceptAnswers: ['15', '15小时'],
        hints: [
          '进水管每小时注入 1/6，排水管每小时排出 1/10。',
          '两管同开时，净效率要用减法：1/6 − 1/10。',
          '通分计算得 2/30 = 1/15，再算 1 ÷ (1/15)。'
        ],
        solution: '每小时净进水量 = 1/6 − 1/10 = 5/30 − 3/30 = 1/15，注满时间 = 1 ÷ (1/15) = 15（小时）。'
      },
      {
        id: 'g6_rat_9',
        tier: 'competition',
        title: '希望杯压轴：交替轮流工程',
        prompt: '【希望杯经典】一项工程，甲单独做需要 8 小时，乙单独做需要 12 小时。现在按照“甲做 1 小时、乙做 1 小时、甲做 1 小时、乙做 1 小时……”的顺序轮流工作，直到完工。完成这项工程一共需要多少小时？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="76" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <text x="180" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">每 2 小时打包为 1 个周期：先算完整周期，再处理零头</text>
          <rect x="26" y="36" width="52" height="24" rx="4" fill="#1B997E"/>
          <text x="52" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">甲 1h</text>
          <rect x="80" y="36" width="36" height="24" rx="4" fill="#F45D22"/>
          <text x="98" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">乙 1h</text>
          <rect x="122" y="36" width="52" height="24" rx="4" fill="#1B997E" opacity="0.82"/>
          <text x="148" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">甲 1h</text>
          <rect x="176" y="36" width="36" height="24" rx="4" fill="#F45D22" opacity="0.82"/>
          <text x="194" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">乙 1h</text>
          <text x="234" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#2C3A36">……</text>
          <rect x="256" y="36" width="78" height="24" rx="4" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.2" stroke-dasharray="3,2"/>
          <text x="295" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#1B997E">余下零头</text>
          <text x="180" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="#2C3A36">提示：统一分母为 24，看看几个周期后还剩多少！</text>
        </svg>`,
        answer: '9.5',
        acceptAnswers: ['9.5', '9.5小时', '19/2', '9又1/2', '9小时30分'],
        hints: [
          '第 1 步（打包周期）：甲 1 小时 + 乙 1 小时 = 2 小时为一个周期，完成 1/8 + 1/12 = 3/24 + 2/24 = 5/24。',
          '第 2 步（算整周期）：1 ÷ (5/24) = 4 余 4/24，即经过 4 个完整周期（8 小时）后，还剩 4/24。',
          '第 3 步（甲先接手）：第 9 小时轮到甲，甲 1 小时只能做 1/8 = 3/24，还没做完！还剩 4/24 − 3/24 = 1/24。',
          '第 4 步（乙来收尾）：剩下的 1/24 轮到乙来做，乙每小时做 1/12 = 2/24，乙只需要 (1/24) ÷ (2/24) = 0.5 小时。'
        ],
        solution: '一个周期（甲 1 小时、乙 1 小时，共 2 小时）完成 1/8 + 1/12 = 5/24。\n4 个完整周期用时 4 × 2 = 8（小时），共完成 4 × 5/24 = 20/24，还剩 4/24。\n第 9 小时甲做 1/8 = 3/24，结束后还剩 4/24 − 3/24 = 1/24。\n最后轮到乙做，乙效率为 1/12 = 2/24，需要 (1/24) ÷ (2/24) = 0.5（小时）。\n总时间 = 8 + 1 + 0.5 = 9.5（小时）。'
      },
      {
        id: 'g6_rat_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Work Rate',
        prompt: 'Pipe A can fill a tank in 6 hours, and Pipe B can fill the same tank in 12 hours. If both pipes work together, how many hours will it take to fill the tank?',
        zhTranslation: '甲管单独注满一个水箱需要 6 小时，乙管单独注满同样的水箱需要 12 小时。如果两管同时开，几小时可以注满？',
        answer: '4',
        acceptAnswers: ['4', '4小时', '4 hours'],
        hints: [
          'Rate of Pipe A = 1/6 tank per hour; Rate of Pipe B = 1/12 tank per hour.',
          'Combined rate = 1/6 + 1/12 = 3/12 = 1/4.',
          'Time = 1 ÷ (1/4) = 4 hours.'
        ],
        solution: '两管合开效率 = 1/6 + 1/12 = 1/4，注满时间 = 1 ÷ (1/4) = 4（小时）。'
      }
    ]
  },

  {
    id: 'g6_circle',
    grade: 6,
    order: 20,
    title: '圆与扇形阴影面积割补',
    subtitle: '方中圆、圆中方与容斥割补法',
    pepUnit: '人教版六上 · 圆的面积与扇形',
    olympiadTag: '浅奥 · 方中圆、圆中方与容斥割补',
    coreIdea: '圆的面积公式 S = πr² 中，往往不需要求出半径 r，只要找到 r² 就能直接整体代入！遇到不规则阴影面积时，常用“方中圆 / 圆中方”“割补平移”和“容斥原理（整体重叠法）”把它变成规则图形的加减。',
    diagramSvg: `<svg viewBox="0 0 360 116" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="6" y="6" width="348" height="104" rx="12" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="#1B997E">两大几何黄金模型：方中圆 vs 圆中方</text>
      <!-- 方中圆 -->
      <rect x="64" y="34" width="60" height="60" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.5"/>
      <circle cx="94" cy="64" r="30" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.6"/>
      <text x="94" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">方中圆</text>
      <text x="94" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2C3A36">S阴 = 4r² − πr² ≈ 0.86r²</text>
      <!-- 圆中方 -->
      <circle cx="266" cy="64" r="30" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.5"/>
      <polygon points="266,34 296,64 266,94 236,64" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.6"/>
      <text x="266" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">圆中方</text>
      <text x="266" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">S阴 = πr² − 2r² ≈ 1.14r²</text>
    </svg>`,
    vocab: [
      {
        en: 'circumference',
        zh: '周长（圆周长）',
        phonetic: '/səˈkʌm.fər.əns/',
        example: 'The circumference of a circle is π times its diameter.',
        exampleZh: '圆的周长等于圆周率乘直径。'
      },
      {
        en: 'radius',
        zh: '半径',
        phonetic: '/ˈreɪ.di.əs/',
        example: 'The diameter is twice the radius.',
        exampleZh: '直径是半径的两倍。'
      },
      {
        en: 'sector',
        zh: '扇形',
        phonetic: '/ˈsek.tər/',
        example: 'A quarter circle is a sector of 90 degrees.',
        exampleZh: '四分之一圆是圆心角为 90° 的扇形。'
      },
      {
        en: 'shaded',
        zh: '阴影部分的',
        phonetic: '/ˈʃeɪ.dɪd/',
        example: 'Find the area of the shaded region.',
        exampleZh: '求阴影部分的面积。'
      }
    ],
    problems: [
      {
        id: 'g6_cir_1',
        tier: 'foundation',
        title: '由直径求圆的面积',
        prompt: '一个圆形花坛的直径是 10 米，它的面积是多少平方米？（π 取 3.14）',
        answer: '78.5',
        acceptAnswers: ['78.5', '78.5平方米'],
        hints: [
          '先别忘了把直径除以 2 得到半径：r = 10 ÷ 2 = 5 米。',
          '套用圆面积公式：S = πr²。',
          '3.14 × 5 × 5 = 3.14 × 25 = 78.5。'
        ],
        solution: '半径 r = 10 ÷ 2 = 5（米），面积 S = 3.14 × 5² = 3.14 × 25 = 78.5（平方米）。'
      },
      {
        id: 'g6_cir_2',
        tier: 'foundation',
        title: '圆环面积计算',
        prompt: '一个圆环形玉佩，外圆半径是 5 厘米，内圆半径是 3 厘米。这个圆环的面积是多少平方厘米？（π 取 3.14）',
        answer: '50.24',
        acceptAnswers: ['50.24', '50.24平方厘米'],
        hints: [
          '圆环面积 = 大圆面积 − 小圆面积 = π(R² − r²)。',
          '先算 R² − r² = 5² − 3² = 25 − 9 = 16。',
          '3.14 × 16 = 50.24。'
        ],
        solution: 'S环 = π(R² − r²) = 3.14 × (5² − 3²) = 3.14 × 16 = 50.24（平方厘米）。'
      },
      {
        id: 'g6_cir_3',
        tier: 'foundation',
        title: '扇形面积基础',
        prompt: '一个圆心角为 90°、半径为 6 厘米的扇形，它的面积是多少平方厘米？（π 取 3.14）',
        answer: '28.26',
        acceptAnswers: ['28.26', '28.26平方厘米'],
        hints: [
          '90° 占整圆 360° 的 90/360 = 1/4。',
          '先算整圆面积：3.14 × 6² = 3.14 × 36。',
          '再乘 1/4：3.14 × 9 = 28.26。'
        ],
        solution: '90° 扇形是四分之一圆，面积 = (90/360) × 3.14 × 6² = (1/4) × 3.14 × 36 = 3.14 × 9 = 28.26（平方厘米）。'
      },
      {
        id: 'g6_cir_4',
        tier: 'olympiad',
        title: '方中圆阴影面积',
        prompt: '如图，在一个边长是 10 厘米的正方形中剪去一个最大的圆（“方中圆”）。剩下的阴影部分面积是多少平方厘米？（π 取 3.14）',
        diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="100" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <rect x="138" y="16" width="76" height="76" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.6"/>
          <circle cx="176" cy="54" r="38" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.6"/>
          <line x1="176" y1="54" x2="214" y2="54" stroke="#F45D22" stroke-width="1.4" stroke-dasharray="3,2"/>
          <text x="195" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">r = ?</text>
          <text x="176" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">边长 = 10 cm</text>
        </svg>`,
        answer: '21.5',
        acceptAnswers: ['21.5', '21.5平方厘米'],
        hints: [
          '最大圆的直径就等于正方形边长 10 厘米，所以半径 r = 5 厘米。',
          '正方形面积 = 10 × 10 = 100 平方厘米。',
          '用正方形面积减去圆面积 3.14 × 5²。'
        ],
        solution: '正方形面积 = 10 × 10 = 100（平方厘米），圆面积 = 3.14 × 5² = 78.5（平方厘米）。阴影面积 = 100 − 78.5 = 21.5（平方厘米）。'
      },
      {
        id: 'g6_cir_5',
        tier: 'olympiad',
        title: '圆中方阴影面积',
        prompt: '如图，一个圆的半径是 10 厘米，圆内有一个最大的正方形（“圆中方”）。圆与正方形之间的阴影部分面积是多少平方厘米？（π 取 3.14）',
        diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="100" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <circle cx="180" cy="56" r="40" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.6"/>
          <polygon points="180,16 220,56 180,96 140,56" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.6"/>
          <line x1="140" y1="56" x2="220" y2="56" stroke="#2C3A36" stroke-width="1.1" stroke-dasharray="3,2"/>
          <line x1="180" y1="16" x2="180" y2="96" stroke="#2C3A36" stroke-width="1.1" stroke-dasharray="3,2"/>
          <text x="200" y="51" font-size="10" font-weight="700" fill="#2C3A36">10 cm</text>
          <text x="180" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#2C3A36">提示：把正方形沿对角线切成 2 个直角三角形</text>
        </svg>`,
        answer: '114',
        acceptAnswers: ['114', '114平方厘米'],
        hints: [
          '圆的面积 = 3.14 × 10² = 314 平方厘米。',
          '圆内最大正方形的对角线就是圆的直径 20 厘米。',
          '正方形面积 = 对角线 × 对角线 ÷ 2 = 20 × 20 ÷ 2 = 200 平方厘米。'
        ],
        solution: '圆面积 = 3.14 × 10² = 314（平方厘米），内接正方形由 2 个底 20、高 10 的三角形组成，面积 = 20 × 10 ÷ 2 × 2 = 200（平方厘米）。阴影面积 = 314 − 200 = 114（平方厘米）。'
      },
      {
        id: 'g6_cir_6',
        tier: 'olympiad',
        title: '整体代入 r²（无需开根号）',
        prompt: '一个正方形的四个顶点都在圆上，已知这个正方形的面积是 20 平方厘米。那么这个外接圆的面积是多少平方厘米？（π 取 3.14）',
        answer: '31.4',
        acceptAnswers: ['31.4', '31.4平方厘米'],
        hints: [
          '正方形四个顶点都在圆上，这就是“圆中方”模型！',
          '把正方形沿两条对角线分成 4 个小直角三角形，每条直角边都是半径 r，总面积 = 2r²。',
          '所以 2r² = 20 → r² = 10，直接把 r² 代入 πr² 即可！'
        ],
        solution: '内接正方形面积 = 2r² = 20，故 r² = 10（无需单独求 r）。外接圆面积 = πr² = 3.14 × 10 = 31.4（平方厘米）。'
      },
      {
        id: 'g6_cir_7',
        tier: 'olympiad',
        title: '双扇形重叠“叶子形”',
        prompt: '一个边长是 10 厘米的正方形中，分别以相对的两个顶点为圆心、以边长为半径画两段四分之一圆弧，两弧围成一片“叶子形”阴影。这片“叶子”的面积是多少平方厘米？（π 取 3.14）',
        answer: '57',
        acceptAnswers: ['57', '57平方厘米'],
        hints: [
          '用容斥原理：把两个四分之一圆拼在一起，正好是一个半径 10 厘米的半圆。',
          '这个半圆盖住了正方形一次，而中间那片“叶子”被多盖了一次！',
          '所以“叶子”面积 = 半圆面积 − 正方形面积。'
        ],
        solution: '两个 1/4 圆合起来是一个半圆，面积 = (1/2) × 3.14 × 10² = 157（平方厘米）；正方形面积 = 10 × 10 = 100（平方厘米）。容斥得重叠“叶子”面积 = 157 − 100 = 57（平方厘米）。'
      },
      {
        id: 'g6_cir_8',
        tier: 'olympiad',
        title: '半圆周长（防漏直径）',
        prompt: '把一个半径是 5 厘米的圆形纸片沿直径剪成两个半圆，其中一个半圆的周长是多少厘米？（π 取 3.14）',
        answer: '25.7',
        acceptAnswers: ['25.7', '25.7厘米'],
        hints: [
          '半圆是封闭图形，周长不只是“弧长的一半”，还必须加上那条直的直径！',
          '弧长 = πr = 3.14 × 5 = 15.7 厘米。',
          '再加上直径 2 × 5 = 10 厘米。'
        ],
        solution: '半圆周长 = 圆周长的一半 + 直径 = πr + 2r = 3.14 × 5 + 10 = 15.7 + 10 = 25.7（厘米）。'
      },
      {
        id: 'g6_cir_9',
        tier: 'competition',
        title: '小升初压轴：大扇形内双半圆等积容斥',
        prompt: '【小升初几何压轴】如图，在一个圆心角为 90°、半径 OA = OB = 10 厘米的大扇形内，分别以 OA 和 OB 为直径作两个半圆，两半圆重叠部分为 S₁，大扇形内位于两半圆之外的空白角区域为 S₂。图中 S₁ 与 S₂ 两块阴影区域的总面积是多少平方厘米？（π 取 3.14）',
        diagramSvg: `<svg viewBox="0 0 360 132" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="120" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.3"/>
          <!-- 大扇形 O(130,112), A(220,112), B(130,22), R=90 -->
          <path d="M 130 112 L 220 112 A 90 90 0 0 0 130 22 Z" fill="#FDE8DF" stroke="#1B997E" stroke-width="1.6"/>
          <!-- 半圆1 (OA 为直径, 圆心(175,112), r=45) -->
          <path d="M 130 112 A 45 45 0 0 1 220 112 Z" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.3"/>
          <!-- 半圆2 (OB 为直径, 圆心(130,67), r=45) -->
          <path d="M 130 112 A 45 45 0 0 0 130 22 Z" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.3"/>
          <!-- 重叠 S1 叶子: 从 O(130,112) 到 P(175,67), 两段 r=45 圆弧 -->
          <path d="M 130 112 A 45 45 0 0 0 175 67 A 45 45 0 0 0 130 112 Z" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.4"/>
          <circle cx="130" cy="112" r="2.5" fill="#2C3A36"/>
          <text x="118" y="116" font-size="11" font-weight="700" fill="#2C3A36">O</text>
          <text x="225" y="116" font-size="11" font-weight="700" fill="#2C3A36">A</text>
          <text x="118" y="25" font-size="11" font-weight="700" fill="#2C3A36">B</text>
          <text x="150" y="92" font-size="10.5" font-weight="700" fill="#F45D22">S₁</text>
          <text x="191" y="56" font-size="10.5" font-weight="700" fill="#F45D22">S₂</text>
          <text x="266" y="58" font-size="10.5" font-weight="700" fill="#2C3A36">OA = OB = 10 cm</text>
          <text x="266" y="76" font-size="9.5" font-weight="600" fill="#1B997E">比比看：大扇形 vs</text>
          <text x="266" y="90" font-size="9.5" font-weight="600" fill="#1B997E">两个半圆的面积和！</text>
        </svg>`,
        answer: '28.5',
        acceptAnswers: ['28.5', '28.5平方厘米'],
        hints: [
          '第 1 步（先算面积和）：大扇形面积 = (1/4) × π × 10² = 78.5；每个小半圆半径 5，两个小半圆面积和 = π × 5² = 78.5。竟然相等！',
          '第 2 步（等积容斥）：由容斥原理，大扇形 = (两半圆面积和 − S₁) + S₂，既然大扇形 = 两半圆面积和，那么 S₂ 一定等于 S₁！',
          '第 3 步（求小叶子 S₁）：S₁ 位于边长为 5 的小正方形内，等于半径 5 的半圆面积减去边长 5 的正方形面积。',
          '第 4 步（合起来）：S₁ = (1/2) × 3.14 × 25 − 25 = 14.25，阴影总面积 = S₁ + S₂ = 2 × S₁。'
        ],
        solution: '① 大扇形面积 = (1/4) × 3.14 × 10² = 78.5（cm²）；② 两个半圆半径均为 5 cm，面积之和 = 2 × (1/2) × 3.14 × 5² = 78.5（cm²）；③ 根据容斥关系：S(大扇形) = S(两半圆之和) − S₁ + S₂。因为 S(大扇形) = S(两半圆之和)，所以 S₂ = S₁！④ 计算小叶子 S₁：过两半圆的交点 P 向 OA、OB 作垂线，围成一个边长 5 cm 的小正方形，小叶子 S₁ 正好等于两个 1/4 小圆（合为一个半径 5 cm 的半圆）减去这个小正方形的面积，即 S₁ = (1/2) × 3.14 × 5² − 5² = 39.25 − 25 = 14.25（cm²）；⑤ 两块阴影总面积 = S₁ + S₂ = 14.25 × 2 = 28.5（cm²）。'
      },
      {
        id: 'g6_cir_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Wheel Distance',
        prompt: 'A bicycle wheel has a radius of 0.5 m. How many meters does it travel after making 10 full turns? (Use π = 3.14)',
        zhTranslation: '一个自行车车轮的半径是 0.5 米。它完整转动 10 圈后，前进了多少米？（π 取 3.14）',
        answer: '31.4',
        acceptAnswers: ['31.4', '31.4米', '31.4m'],
        hints: [
          'One full turn equals the circumference C = 2πr.',
          'C = 2 × 3.14 × 0.5 = 3.14 m.',
          '10 turns = 3.14 × 10 = 31.4 m.'
        ],
        solution: '车轮转 1 圈前进一个周长：C = 2 × 3.14 × 0.5 = 3.14（米）；转 10 圈前进 3.14 × 10 = 31.4（米）。'
      }
    ]
  },

  {
    id: 'g6_percent',
    grade: 6,
    order: 21,
    title: '百分数与经济利润浓度',
    subtitle: '折扣利润、成数税率与浓度混合',
    pepUnit: '人教版六上/六下 · 百分数（一）（二）',
    olympiadTag: '浅奥 · 利润打折与浓度十字思想',
    coreIdea: '百分数本质上就是分母为 100 的分数！经济问题盯紧“成本 → 标价 → 售价 → 利润”一条链；浓度问题记住“溶质 ÷ 溶液 = 浓度”，加水或蒸发时溶质不变，两种溶液混合时用十字交叉法秒求质量比！',
    diagramSvg: `<svg viewBox="0 0 360 116" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="6" y="6" width="348" height="104" rx="12" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#1B997E">浓度十字交叉法：谁离目标更近，谁放得更多！</text>
      <text x="78" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">低浓度 a%</text>
      <text x="78" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">高浓度 b%</text>
      <rect x="148" y="56" width="64" height="28" rx="7" fill="#1B997E"/>
      <text x="180" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">目标 c%</text>
      <line x1="118" y1="49" x2="148" y2="65" stroke="#1B997E" stroke-width="1.5"/>
      <line x1="118" y1="88" x2="148" y2="74" stroke="#1B997E" stroke-width="1.5"/>
      <line x1="212" y1="65" x2="246" y2="49" stroke="#F45D22" stroke-width="1.5"/>
      <line x1="212" y1="74" x2="246" y2="88" stroke="#F45D22" stroke-width="1.5"/>
      <text x="292" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">份数 = b − c</text>
      <text x="292" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">份数 = c − a</text>
    </svg>`,
    vocab: [
      {
        en: 'percent',
        zh: '百分比、百分数',
        phonetic: '/pəˈsent/',
        example: 'Twenty percent of 80 is 16.',
        exampleZh: '80 的百分之二十是 16。'
      },
      {
        en: 'discount',
        zh: '折扣、打折',
        phonetic: '/ˈdɪs.kaʊnt/',
        example: 'The jacket is sold at a 20% discount.',
        exampleZh: '这件外套按八折（减价 20%）出售。'
      },
      {
        en: 'profit',
        zh: '利润',
        phonetic: '/ˈprɒf.ɪt/',
        example: 'Profit equals selling price minus cost price.',
        exampleZh: '利润等于售价减去成本价。'
      },
      {
        en: 'concentration',
        zh: '浓度',
        phonetic: '/ˌkɒn.sənˈtreɪ.ʃən/',
        example: 'Adding water lowers the salt concentration.',
        exampleZh: '加水会降低盐水的浓度。'
      }
    ],
    problems: [
      {
        id: 'g6_pct_1',
        tier: 'foundation',
        title: '打折求现价',
        prompt: '一件外套原价 240 元，商场促销打八五折出售。买这件外套需要多少元？',
        answer: '204',
        acceptAnswers: ['204', '204元'],
        hints: [
          '八五折就是原价的 85%（0.85）。',
          '列式：240 × 0.85。',
          '也可以拆成 240 × 0.8 + 240 × 0.05 = 192 + 12。'
        ],
        solution: '现价 = 240 × 85% = 240 × 0.85 = 204（元）。'
      },
      {
        id: 'g6_pct_2',
        tier: 'foundation',
        title: '成数增产应用',
        prompt: '果园去年收苹果 4000 千克，今年比去年增产了二成五（25%）。今年收苹果多少千克？',
        answer: '5000',
        acceptAnswers: ['5000', '5000千克', '5000kg'],
        hints: [
          '把去年的产量 4000 千克看作单位“1”。',
          '今年产量是去年的 1 + 25% = 125%。',
          '4000 × 1.25 = 5000。'
        ],
        solution: '今年产量 = 4000 × (1 + 25%) = 4000 × 1.25 = 5000（千克）。'
      },
      {
        id: 'g6_pct_3',
        tier: 'foundation',
        title: '基础浓度计算（防误除以水）',
        prompt: '把 20 克盐完全溶解在 80 克水中，所得盐水的含盐率（浓度）是多少？（填百分数，如 25%）',
        answer: '20%',
        acceptAnswers: ['20%', '20', '0.2'],
        hints: [
          '浓度 = 盐的质量 ÷ 盐水总质量！',
          '盐水总质量 = 盐 + 水 = 20 + 80 = 100 克。',
          '20 ÷ 100 = 20%。'
        ],
        solution: '盐水总质量 = 20 + 80 = 100（克），含盐率 = (20 ÷ 100) × 100% = 20%。'
      },
      {
        id: 'g6_pct_4',
        tier: 'olympiad',
        title: '先涨后降（单位“1”变化陷阱）',
        prompt: '一件商品先涨价 20%，后来又降价 20%。如果现在的价格是 192 元，这件商品的原价是多少元？',
        answer: '200',
        acceptAnswers: ['200', '200元'],
        hints: [
          '涨价 20% 后价格变为原价的 1.2 倍；再降价 20% 是按新价格降，变为 1.2 × 0.8 = 0.96 倍！',
          '现价 192 元只占原价的 96%，不是 100% 哦。',
          '原价 = 192 ÷ 0.96 = 200。'
        ],
        solution: '现价相当于原价的 (1 + 20%) × (1 − 20%) = 1.2 × 0.8 = 96%，因此原价 = 192 ÷ 96% = 200（元）。'
      },
      {
        id: 'g6_pct_5',
        tier: 'olympiad',
        title: '提价打折反求进价',
        prompt: '商店将一件商品按进价提高 40% 作为标价，然后按标价打八折出售，结果仍赚了 24 元。这件商品的进价是多少元？',
        diagramSvg: `<svg viewBox="0 0 360 80" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="68" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <rect x="20" y="25" width="76" height="30" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.4"/>
          <text x="58" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">进价 1</text>
          <path d="M 96 40 L 136 40" stroke="#1B997E" stroke-width="1.5"/>
          <polygon points="136,36 144,40 136,44" fill="#1B997E"/>
          <text x="118" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1B997E">×1.4</text>
          <rect x="144" y="25" width="76" height="30" rx="6" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.3"/>
          <text x="182" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">标价 ?</text>
          <path d="M 220 40 L 260 40" stroke="#F45D22" stroke-width="1.5"/>
          <polygon points="260,36 268,40 260,44" fill="#F45D22"/>
          <text x="242" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">×0.8</text>
          <rect x="268" y="25" width="72" height="30" rx="6" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.3"/>
          <text x="304" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">售价 ?</text>
        </svg>`,
        answer: '200',
        acceptAnswers: ['200', '200元'],
        hints: [
          '把进价看作单位“1”，标价就是进价的 1.4 倍。',
          '打八折后的实际售价是进价的 1.4 × 0.8 = 1.12 倍。',
          '多出来的 1.12 − 1 = 0.12（12%）正好是赚到的 24 元！'
        ],
        solution: '售价相当于进价的 (1 + 40%) × 80% = 112%，利润率 = 112% − 1 = 12%。进价 = 24 ÷ 12% = 200（元）。'
      },
      {
        id: 'g6_pct_6',
        tier: 'olympiad',
        title: '加水稀释（抓溶质不变）',
        prompt: '有浓度为 20% 的糖水 150 克，要把它稀释成浓度为 12% 的糖水，需要加入多少克水？',
        answer: '100',
        acceptAnswers: ['100', '100克', '100g'],
        hints: [
          '加水过程中什么没有改变？——纯糖的质量！',
          '纯糖 = 150 × 20% = 30 克。',
          '稀释后的糖水总质量 = 30 ÷ 12% = 250 克，减去原来的 150 克即可。'
        ],
        solution: '溶质（糖）不变：150 × 20% = 30（克）。稀释后糖水总质量 = 30 ÷ 12% = 250（克），需加水 = 250 − 150 = 100（克）。'
      },
      {
        id: 'g6_pct_7',
        tier: 'olympiad',
        title: '浓度十字交叉混合',
        prompt: '将浓度为 10% 的盐水和浓度为 30% 的盐水混合，配成浓度为 18% 的盐水 500 克。需要浓度为 30% 的盐水多少克？',
        diagramSvg: `<svg viewBox="0 0 360 96" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="84" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <text x="86" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">10% 盐水</text>
          <text x="86" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">30% 盐水</text>
          <rect x="150" y="36" width="60" height="26" rx="6" fill="#1B997E"/>
          <text x="180" y="53" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">18%</text>
          <line x1="122" y1="32" x2="150" y2="44" stroke="#1B997E" stroke-width="1.4"/>
          <line x1="122" y1="68" x2="150" y2="54" stroke="#1B997E" stroke-width="1.4"/>
          <line x1="210" y1="44" x2="244" y2="32" stroke="#F45D22" stroke-width="1.4"/>
          <line x1="210" y1="54" x2="244" y2="68" stroke="#F45D22" stroke-width="1.4"/>
          <text x="282" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">差 = ?%</text>
          <text x="282" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">差 = ?%</text>
        </svg>`,
        answer: '200',
        acceptAnswers: ['200', '200克', '200g'],
        hints: [
          '用十字交叉法求两者的质量比：30% − 18% = 12%，18% − 10% = 8%。',
          '所以 10% 盐水 : 30% 盐水 = 12% : 8% = 3 : 2。',
          '500 克按 3 : 2 分配，30% 盐水占 2/5。'
        ],
        solution: '十字交叉法：10% 盐水与 30% 盐水的质量比为 (30% − 18%) : (18% − 10%) = 12% : 8% = 3 : 2。需要 30% 盐水 = 500 × 2/(3+2) = 200（克）。'
      },
      {
        id: 'g6_pct_8',
        tier: 'olympiad',
        title: '分批定价销售总利润',
        prompt: '水果店购进 100 千克苹果，每千克成本 5 元。商店按 40% 的利润定价卖出了 80 千克，剩下的 20 千克打五折全部卖完。这批苹果一共赚了多少元？',
        answer: '130',
        acceptAnswers: ['130', '130元'],
        hints: [
          '先算总成本：100 × 5 = 500 元。',
          '定价 = 5 × (1 + 40%) = 7 元/千克，前 80 千克卖了 80 × 7 = 560 元。',
          '后 20 千克按五折卖：7 × 0.5 = 3.5 元/千克，算出总收入再减总成本。'
        ],
        solution: '总成本 = 100 × 5 = 500（元）；定价 = 5 × 1.4 = 7（元/千克）。总收入 = 80 × 7 + 20 × (7 × 0.5) = 560 + 70 = 630（元）。总利润 = 630 − 500 = 130（元）。'
      },
      {
        id: 'g6_pct_9',
        tier: 'competition',
        title: '名校压轴：双杯往返倒液浓度追踪',
        prompt: '【名校小升初压轴】A 杯中有浓度为 20% 的盐水 200 克，B 杯中有浓度为 50% 的盐水 100 克。先从 A 杯倒出 100 克盐水倒入 B 杯，充分搅拌均匀后，再从 B 杯倒出 100 克盐水倒回 A 杯。此时 A 杯中盐水的浓度是多少？（填百分数，如 25%）',
        diagramSvg: `<svg viewBox="0 0 360 98" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="86" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <!-- A 杯 -->
          <rect x="44" y="24" width="66" height="54" rx="5" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <rect x="46" y="42" width="62" height="34" rx="3" fill="#CBE3DC"/>
          <text x="77" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">200g·20%</text>
          <text x="77" y="19" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">A 杯</text>
          <!-- 箭头1 & 2 -->
          <path d="M 122 39 L 234 39" stroke="#1B997E" stroke-width="1.5"/>
          <polygon points="234,35 242,39 234,43" fill="#1B997E"/>
          <text x="180" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1B997E">① 倒出 100g → B</text>
          <path d="M 242 63 L 130 63" stroke="#F45D22" stroke-width="1.5"/>
          <polygon points="130,59 122,63 130,67" fill="#F45D22"/>
          <text x="180" y="77" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">② 混匀后倒回 100g ← B</text>
          <!-- B 杯 -->
          <rect x="250" y="24" width="66" height="54" rx="5" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.5"/>
          <rect x="252" y="54" width="62" height="22" rx="3" fill="#FDE8DF"/>
          <text x="283" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">100g·50%</text>
          <text x="283" y="19" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">B 杯</text>
        </svg>`,
        answer: '27.5%',
        acceptAnswers: ['27.5%', '27.5', '0.275'],
        hints: [
          '第 1 步（列初始盐量）：A 杯原有纯盐 200 × 20% = 40 克，B 杯原有纯盐 100 × 50% = 50 克。',
          '第 2 步（A→B 后）：从 A 倒走 100 克（正好一半），带走 20 克盐；A 剩 100 克盐水（含盐 20 克），B 变成 200 克盐水（含盐 50 + 20 = 70 克）。',
          '第 3 步（算此时 B 浓度）：B 搅匀后浓度 = 70 ÷ 200 = 35%。',
          '第 4 步（B→A 回流）：再从 B 倒出 100 克回 A，带回 35 克盐；A 杯现在共有 200 克盐水，含盐 20 + 35 = 55 克，浓度是多少？'
        ],
        solution: '跟踪每一步的“盐水质量”与“纯盐质量”：\n① 初始：A 杯 200g（盐 40g）；B 杯 100g（盐 50g）。\n② 从 A 倒 100g 到 B：倒出盐 100 × 20% = 20g。\n   此时 A 杯剩 100g（盐 20g）；B 杯有 200g（盐 50 + 20 = 70g），B 浓度 = 70 ÷ 200 = 35%。\n③ 从 B 倒 100g 回 A：倒回盐 100 × 35% = 35g。\n   此时 A 杯有 100 + 100 = 200g 盐水，含盐 20 + 35 = 55g。\n④ A 杯最终浓度 = 55 ÷ 200 = 27.5%。（检验总盐量：B 杯剩 35g，55 + 35 = 90g = 40 + 50g，完全守恒！）'
      },
      {
        id: 'g6_pct_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Discount & Final Price',
        prompt: 'A backpack originally costs 150 yuan. During a sale, the store offers a 20% discount. How much do you pay for the backpack?',
        zhTranslation: '一个书包原价 150 元。促销期间商店提供 20% 的折扣（即打八折）。买这个书包需要付多少元？',
        answer: '120',
        acceptAnswers: ['120', '120元', '120 yuan'],
        hints: [
          'A 20% discount means you pay 100% − 20% = 80% of the original price.',
          'Discount amount = 150 × 0.2 = 30 yuan.',
          'Final price = 150 − 30 = 120 yuan.'
        ],
        solution: '实付价格 = 150 × (1 − 20%) = 150 × 0.8 = 120（元）。'
      }
    ]
  },

  {
    id: 'g6_solid',
    grade: 6,
    order: 22,
    title: '圆柱圆锥体积与数形结合',
    subtitle: '等积转化、倒置求容积与图形规律',
    pepUnit: '人教版六上/六下 · 数学广角——数与形、圆柱与圆锥',
    olympiadTag: '浅奥 · 等积转化与规律推理',
    coreIdea: '圆柱体积 V = Sh，等底等高的圆锥体积永远是圆柱的 1/3（削去 2/3）。遇到不规则瓶子或物体浸没水中时，抓住“水的体积不变、上升水柱体积 = 物体体积”进行等积转化！数形结合则是把抽象算式画成点阵、正方形或六边形，规律一眼看穿。',
    diagramSvg: `<svg viewBox="0 0 360 116" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="6" y="6" width="348" height="104" rx="12" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="#1B997E">等底等高核心结论：V(圆柱) : V(圆锥) = 3 : 1</text>
      <!-- 圆柱 -->
      <ellipse cx="100" cy="40" rx="28" ry="8" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.5"/>
      <rect x="72" y="40" width="56" height="46" fill="#CBE3DC" stroke="none"/>
      <line x1="72" y1="40" x2="72" y2="86" stroke="#1B997E" stroke-width="1.5"/>
      <line x1="128" y1="40" x2="128" y2="86" stroke="#1B997E" stroke-width="1.5"/>
      <ellipse cx="100" cy="86" rx="28" ry="8" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.5"/>
      <text x="100" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">V = Sh</text>
      <text x="180" y="68" text-anchor="middle" font-size="15" font-weight="700" fill="#F45D22">=</text>
      <text x="180" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">3 ×</text>
      <!-- 圆锥 -->
      <polygon points="260,34 232,86 288,86" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.5"/>
      <ellipse cx="260" cy="86" rx="28" ry="8" fill="#FDE8DF" stroke="#F45D22" stroke-width="1.5"/>
      <text x="260" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">⅓ Sh</text>
      <text x="180" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#2C3A36">削成最大圆锥后，削去部分占圆柱体积的 2/3</text>
    </svg>`,
    vocab: [
      {
        en: 'cylinder',
        zh: '圆柱体',
        phonetic: '/ˈsɪl.ɪn.dər/',
        example: 'The volume of a cylinder is base area times height.',
        exampleZh: '圆柱的体积等于底面积乘高。'
      },
      {
        en: 'cone',
        zh: '圆锥体',
        phonetic: '/kəʊn/',
        example: 'A cone has one-third the volume of a cylinder with the same base and height.',
        exampleZh: '等底等高的圆锥体积是圆柱的三分之一。'
      },
      {
        en: 'volume',
        zh: '体积、容积',
        phonetic: '/ˈvɒl.juːm/',
        example: 'Find the volume of water inside the bottle.',
        exampleZh: '求出瓶子里水的体积。'
      },
      {
        en: 'pattern',
        zh: '规律、模式',
        phonetic: '/ˈpæt.ən/',
        example: 'Look at the dots to discover the number pattern.',
        exampleZh: '观察圆点排列，找出数的规律。'
      }
    ],
    problems: [
      {
        id: 'g6_sld_1',
        tier: 'foundation',
        title: '圆柱侧面积计算',
        prompt: '一个圆柱形罐头的底面半径是 5 厘米，高是 10 厘米。它的侧面积是多少平方厘米？（π 取 3.14）',
        answer: '314',
        acceptAnswers: ['314', '314平方厘米'],
        hints: [
          '圆柱侧面展开是一个长方形，长 = 底面周长，宽 = 高。',
          '底面周长 = 2πr = 2 × 3.14 × 5 = 31.4 厘米。',
          '侧面积 = 31.4 × 10 = 314。'
        ],
        solution: 'S侧 = 2πrh = 2 × 3.14 × 5 × 10 = 314（平方厘米）。'
      },
      {
        id: 'g6_sld_2',
        tier: 'foundation',
        title: '圆锥体积基础（别忘乘 1/3）',
        prompt: '一个圆锥形沙堆，底面半径是 3 米，高是 4 米。这个沙堆的体积是多少立方米？（π 取 3.14）',
        answer: '37.68',
        acceptAnswers: ['37.68', '37.68立方米'],
        hints: [
          '圆锥体积公式是 V = (1/3) × πr²h，千万别漏掉 1/3！',
          '先算 1/3 × 3² × 4 = 12。',
          '再算 3.14 × 12 = 37.68。'
        ],
        solution: 'V = (1/3) × 3.14 × 3² × 4 = 3.14 × 12 = 37.68（立方米）。'
      },
      {
        id: 'g6_sld_3',
        tier: 'foundation',
        title: '数与形：连续奇数求和',
        prompt: '观察规律：1 = 1²，1+3 = 2²，1+3+5 = 3²，1+3+5+7 = 4²……计算：1+3+5+7+…+19 = ？',
        answer: '100',
        acceptAnswers: ['100'],
        hints: [
          '从 1 开始连续 n 个奇数相加，结果正好等于 n²！',
          '先数一数 1, 3, 5, …, 19 一共有几个奇数：(19 + 1) ÷ 2 = 10 个。',
          '所以和 = 10² = 100。'
        ],
        solution: '1 到 19 共有 (19 + 1) ÷ 2 = 10 个连续奇数，根据“数与形”正方形点阵规律，和 = 10² = 100。'
      },
      {
        id: 'g6_sld_4',
        tier: 'olympiad',
        title: '等底等高圆柱削圆锥',
        prompt: '把一个圆柱形木块削成一个最大的圆锥，削去部分的体积是 24 立方分米。原来圆柱的体积是多少立方分米？',
        answer: '36',
        acceptAnswers: ['36', '36立方分米'],
        hints: [
          '削成的最大圆锥与圆柱等底等高，体积占圆柱的 1/3。',
          '所以削去部分占圆柱体积的 1 − 1/3 = 2/3。',
          '24 立方分米对应 2 份，先算 1 份，再算圆柱的 3 份！'
        ],
        solution: '等底等高圆锥占圆柱体积的 1/3，削去部分占 2/3，对应 24 立方分米。原来圆柱体积 = 24 ÷ (2/3) = 36（立方分米）。'
      },
      {
        id: 'g6_sld_5',
        tier: 'olympiad',
        title: '圆柱截段增加表面积',
        prompt: '一根长 2 米的圆柱形木料，平行于底面截成 3 段小圆柱后，表面积增加了 12.56 平方分米。原来这根木料的底面积是多少平方分米？',
        answer: '3.14',
        acceptAnswers: ['3.14', '3.14平方分米'],
        hints: [
          '截成 3 段只需要切几刀？—— 3 − 1 = 2 刀！',
          '每切 1 刀会多出 2 个圆形底面，2 刀一共多出 4 个底面。',
          '底面积 = 12.56 ÷ 4。'
        ],
        solution: '截成 3 段需切 2 刀，共增加 2 × 2 = 4 个底面积。因此原来底面积 = 12.56 ÷ 4 = 3.14（平方分米）。'
      },
      {
        id: 'g6_sld_6',
        tier: 'olympiad',
        title: '排水法求圆锥的高',
        prompt: '一个圆柱形玻璃容器的底面半径是 6 厘米，里面装有部分水。把一个底面半径是 3 厘米的圆锥形铁块完全浸没在水中后，水面上升了 2 厘米（水未溢出）。这个圆锥形铁块的高是多少厘米？（π 取 3.14）',
        diagramSvg: `<svg viewBox="0 0 360 98" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="86" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <!-- 容器 -->
          <rect x="44" y="22" width="76" height="62" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <rect x="46" y="48" width="72" height="34" fill="#CBE3DC"/>
          <rect x="46" y="34" width="72" height="14" fill="#FDE8DF"/>
          <line x1="44" y1="48" x2="120" y2="48" stroke="#1B997E" stroke-width="1.1" stroke-dasharray="3,2"/>
          <line x1="44" y1="34" x2="120" y2="34" stroke="#F45D22" stroke-width="1.3"/>
          <polygon points="82,56 66,82 98,82" fill="#2C3A36" opacity="0.8"/>
          <text x="132" y="44" font-size="9.5" font-weight="700" fill="#F45D22">上升 2 cm</text>
          <text x="242" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">等积转化：上升水柱体积 = 圆锥体积</text>
          <text x="242" y="64" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1B997E">容器 r = 6 cm　｜　圆锥 r = 3 cm</text>
        </svg>`,
        answer: '24',
        acceptAnswers: ['24', '24厘米', '24cm'],
        hints: [
          '上升那层圆柱形水柱的体积，就等于圆锥铁块的体积！',
          '上升水柱体积 = π × 6² × 2 = 72π。',
          '圆锥体积 = (1/3) × π × 3² × h = 3πh，两边同时约去 π！'
        ],
        solution: '上升水柱体积 = 3.14 × 6² × 2 = 226.08（cm³），圆锥底面积 = 3.14 × 3² = 28.26（cm²）。由 V = (1/3)Sh 得高 h = 3 × 226.08 ÷ 28.26 = 24（厘米）。（亦可直接约去 π：h = 3 × 6² × 2 ÷ 3² = 24。）'
      },
      {
        id: 'g6_sld_7',
        tier: 'olympiad',
        title: '数与形：等比分数极限规律',
        prompt: '观察数与形的规律：1/2 + 1/4 = 3/4，1/2 + 1/4 + 1/8 = 7/8，1/2 + 1/4 + 1/8 + 1/16 = 15/16……那么 1/2 + 1/4 + 1/8 + … + 1/128 = ？（填最简分数，如 a/b）',
        answer: '127/128',
        acceptAnswers: ['127/128'],
        hints: [
          '把正方形看作“1”，每次切掉剩下部分的一半：剩多少，加起来就是 1 减剩多少！',
          '加到 1/16 时还剩 1/16，和是 1 − 1/16 = 15/16。',
          '加到 1/128 时，和 = 1 − 1/128。'
        ],
        solution: '每次累加都等于“1 − 最后一个分数”。因此 1/2 + 1/4 + 1/8 + … + 1/128 = 1 − 1/128 = 127/128。'
      },
      {
        id: 'g6_sld_8',
        tier: 'olympiad',
        title: '火柴棒正六边形规律',
        prompt: '如图，用火柴棒按规律拼正六边形：拼 1 个正六边形用 6 根，拼 2 个共用 11 根，拼 3 个共用 16 根……照这样拼下去，拼 10 个正六边形一共需要多少根火柴棒？',
        diagramSvg: `<svg viewBox="0 0 360 84" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="72" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.2"/>
          <!-- 3 个连着的正六边形 -->
          <polygon points="88,42 100,22 124,22 136,42 124,62 100,62" fill="#FFFFFF" stroke="#1B997E" stroke-width="2"/>
          <polygon points="136,42 148,22 172,22 184,42 172,62 148,62" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.8" stroke-dasharray="5,2"/>
          <polygon points="184,42 196,22 220,22 232,42 220,62 196,62" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.8" stroke-dasharray="5,2"/>
          <text x="112" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#1B997E">6根</text>
          <text x="160" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">+5</text>
          <text x="208" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">+5</text>
          <text x="278" y="46" font-size="11" font-weight="700" fill="#2C3A36">… 拼 10 个</text>
        </svg>`,
        answer: '51',
        acceptAnswers: ['51', '51根'],
        hints: [
          '第 1 个正六边形用 6 根，往后每多拼 1 个都共用 1 条边，所以只增加 5 根。',
          '第 n 个图形所需火柴棒根数 = 6 + 5(n − 1) = 5n + 1。',
          '把 n = 10 代入 5n + 1。'
        ],
        solution: '第 1 个用 6 根，之后每增加 1 个正六边形多用 5 根，规律公式为 5n + 1。拼 10 个共需要 5 × 10 + 1 = 51（根）。'
      },
      {
        id: 'g6_sld_9',
        tier: 'competition',
        title: '小升初压轴：瓶子倒置等积与比例',
        prompt: '【小升初压轴好题】如图，一个瓶子的总容积是 600 毫升，瓶身下半部分是圆柱形。正放时，水面高度是 16 厘米；拧紧瓶盖倒置放平后，空余部分的高度是 8 厘米。现在瓶子里有多少毫升水？',
        diagramSvg: `<svg viewBox="0 0 360 118" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="6" y="6" width="348" height="106" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.3"/>
          <!-- 正放瓶子 -->
          <path d="M 88 20 L 104 20 L 104 30 L 118 42 L 118 96 L 74 96 L 74 42 L 88 30 Z" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <rect x="75" y="52" width="42" height="43" fill="#CBE3DC"/>
          <line x1="74" y1="52" x2="118" y2="52" stroke="#1B997E" stroke-width="1.2"/>
          <text x="96" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">水 16cm</text>
          <text x="96" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2C3A36">正放</text>
          <!-- 等于号 -->
          <text x="180" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">水量不变</text>
          <text x="180" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">空气不变</text>
          <!-- 倒置瓶子 -->
          <path d="M 244 20 L 288 20 L 288 74 L 274 86 L 274 96 L 258 96 L 258 86 L 244 74 Z" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.5"/>
          <rect x="245" y="21" width="42" height="24" fill="#FDE8DF"/>
          <line x1="244" y1="45" x2="288" y2="45" stroke="#F45D22" stroke-width="1.2"/>
          <text x="266" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">空 8cm</text>
          <text x="266" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2C3A36">倒置</text>
        </svg>`,
        answer: '400',
        acceptAnswers: ['400', '400毫升', '400ml', '400mL', '400立方厘米'],
        hints: [
          '第 1 步（看水的形状）：正放时，瓶子下半部分是圆柱形，水的体积 = 底面积 S × 16。',
          '第 2 步（看空气形状）：倒置后，空气跑到圆柱形瓶底那一端，空气体积 = 底面积 S × 8。',
          '第 3 步（等底求比）：水的体积与空气体积的底面积完全相同，所以 V(水) : V(空) = 16 : 8 = 2 : 1！',
          '第 4 步（按比分配）：总容积 = V(水) + V(空) = 600 毫升，按 2 : 1 分给水 2 份即可。'
        ],
        solution: '设圆柱形瓶身的底面积为 S：\n① 正放时，水的体积 V(水) = S × 16；\n② 倒置时，瓶中空气体积不变且位于圆柱形瓶底端，V(空) = S × 8；\n③ 因为水的体积 + 空气体积 = 瓶子总容积 = 600 毫升，且 V(水) : V(空) = (S × 16) : (S × 8) = 2 : 1；\n④ 所以水的体积 = 600 × 2/(2 + 1) = 400（毫升）。'
      },
      {
        id: 'g6_sld_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Cylinder Volume',
        prompt: 'A cylindrical cup has a base radius of 4 cm and a height of 10 cm. What is the volume of the cup in cubic centimeters? (Use π = 3.14)',
        zhTranslation: '一个圆柱形杯子的底面半径是 4 厘米，高是 10 厘米。这个杯子的容积是多少立方厘米？（π 取 3.14）',
        answer: '502.4',
        acceptAnswers: ['502.4', '502.4立方厘米', '502.4cm³', '502.4cm3'],
        hints: [
          'Volume of a cylinder: V = π × r² × h.',
          'r² = 4² = 16.',
          'V = 3.14 × 16 × 10 = 502.4 cm³.'
        ],
        solution: '圆柱容积 = πr²h = 3.14 × 4² × 10 = 3.14 × 160 = 502.4（立方厘米）。'
      }
    ]
  }
];
