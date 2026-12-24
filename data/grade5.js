// 人教版五年级（上/下）系统拔升 + 浅奥拓展 + 奥数实练 + 轻量双语题库
// 对齐人教版五年级核心知识（小数乘除、简易方程、多边形面积、因数倍数、长方体与正方体）
window.GRADE5_MODULES = [
  // =========================================================================
  // 专题 13：小数巧算与循环周期
  // =========================================================================
  {
    id: 'g5_decimal',
    grade: 5,
    order: 13,
    title: '小数巧算与循环周期',
    subtitle: '小数乘除凑整、积不变变身与循环节周期规律',
    pepUnit: '人教版五上 · 小数乘法与小数除法（含循环小数）',
    olympiadTag: '浅奥 · 小数巧算与循环节',
    coreIdea: '小数巧算的本质仍是“凑整”与“提取公因数”：看到 0.25 找 4，看到 1.25 找 8；若因数只差小数点位置，利用“积不变规律”（一个因数扩大 10 倍，另一个缩小到十分之一）就能对齐公因数！遇到循环小数第 N 位或前 N 位数字和，一定要先圈出“非循环头”与“循环节周期”。',
    diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="96" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="31" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B997E">小数巧算与循环节 · 核心模型</text>
      <rect x="24" y="42" width="144" height="48" rx="8" fill="#FFFFFF" stroke="#CBE3DC" stroke-width="1.2"/>
      <text x="96" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">积不变对齐公因数</text>
      <text x="96" y="79" text-anchor="middle" font-size="10.5" fill="#1B997E">0.36 × 575 = 3.6 × 57.5</text>
      <rect x="184" y="42" width="152" height="48" rx="8" fill="#FFFFFF" stroke="#CBE3DC" stroke-width="1.2"/>
      <text x="260" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">循环周期定位公式</text>
      <text x="260" y="79" text-anchor="middle" font-size="10.5" fill="#F45D22">(位次 − 头) ÷ 周期看余数</text>
    </svg>`,
    vocab: [
      {
        en: 'decimal',
        zh: '小数',
        phonetic: '/ˈdes.ɪ.məl/',
        example: 'Multiply 0.25 by 4 to turn a decimal into a whole number.',
        exampleZh: '把 0.25 乘以 4，就能把小数变成整数。'
      },
      {
        en: 'quotient',
        zh: '商（除法结果）',
        phonetic: '/ˈkwəʊ.ʃənt/',
        example: 'The quotient of 7.2 and 0.9 is 8.',
        exampleZh: '7.2 除以 0.9 的商是 8。'
      },
      {
        en: 'repeating',
        zh: '循环的、重复的',
        phonetic: '/rɪˈpiː.tɪŋ/',
        example: 'One-third gives a repeating decimal: 0.333...',
        exampleZh: '三分之一化成小数是循环小数 0.333…'
      },
      {
        en: 'period',
        zh: '周期、循环节',
        phonetic: '/ˈpɪə.ri.əd/',
        example: 'Find the length of the repeating period.',
        exampleZh: '先找出循环节的长度（周期）。'
      }
    ],
    problems: [
      {
        id: 'g5_dec_1',
        tier: 'foundation',
        title: '小数乘法拆数凑整',
        prompt: '用简便方法计算：0.25 × 3.2 × 12.5 = ？',
        answer: '10',
        acceptAnswers: ['10', '10.0'],
        hints: [
          '看到 0.25 就想找 4，看到 12.5 就想找 8。',
          '把中间的 3.2 拆成 0.4 × 8。',
          '重新结合：(0.25 × 0.4) × (8 × 12.5) = 0.1 × 100 = 10。'
        ],
        solution: '将 3.2 拆为 0.4 × 8，利用乘法结合律：原式 = (0.25 × 0.4) × (8 × 12.5) = 0.1 × 100 = 10。'
      },
      {
        id: 'g5_dec_2',
        tier: 'foundation',
        title: '商不变性质除小数',
        prompt: '利用商不变的性质计算：7.2 ÷ 0.18 = ？',
        answer: '40',
        acceptAnswers: ['40', '40.0'],
        hints: [
          '除数 0.18 有两位小数，要想变成整数 18，需要乘 100。',
          '被除数 7.2 也要同时乘 100，商才不会变：7.2 × 100 = 720。',
          '计算 720 ÷ 18 即可得出结果。'
        ],
        solution: '被除数和除数同时扩大 100 倍：7.2 ÷ 0.18 = 720 ÷ 18 = 40。'
      },
      {
        id: 'g5_dec_3',
        tier: 'foundation',
        title: '纯循环小数第 N 位定位',
        prompt: '循环小数 0.285714285714…（循环节是“285714”）小数点后第 20 位上的数字是几？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="26" y="48" font-size="14" font-weight="700" fill="#2C3A36">0.</text>
          <rect x="46" y="26" width="168" height="32" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.6"/>
          <text x="130" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#1B997E" letter-spacing="4">2 8 5 7 1 4</text>
          <rect x="220" y="26" width="96" height="32" rx="6" fill="#FFFFFF" stroke="#CBE3DC" stroke-dasharray="4 3"/>
          <text x="268" y="47" text-anchor="middle" font-size="12.5" font-weight="600" fill="#2C3A36">2 8 5 …</text>
          <text x="130" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">1 个循环节（共 6 位）</text>
          <text x="268" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">求第 20 位数字</text>
        </svg>`,
        answer: '8',
        acceptAnswers: ['8'],
        hints: [
          '循环节“285714”一共有 6 位，每 6 位重复一次。',
          '算一算 20 ÷ 6：商是几，余数是几？',
          '20 ÷ 6 = 3……2，余数是 2，就看循环节的第 2 个数字。'
        ],
        solution: '循环节长度为 6，20 ÷ 6 = 3（组）……2（位）。余数为 2，说明第 20 位与循环节的第 2 位相同，是 8。'
      },
      {
        id: 'g5_dec_4',
        tier: 'olympiad',
        title: '积不变变形提取公因数',
        prompt: '巧算：3.6 × 42.5 + 0.36 × 575 = ？',
        answer: '360',
        acceptAnswers: ['360', '360.0'],
        hints: [
          '观察 3.6 和 0.36：它们只差了一个小数点（10 倍关系）！',
          '把 0.36 扩大 10 倍变成 3.6，为了保持积不变，575 要缩小到十分之一变成 57.5。',
          '提取公因数 3.6：3.6 × (42.5 + 57.5) = 3.6 × 100。'
        ],
        solution: '利用积不变规律把 0.36 × 575 转化为 3.6 × 57.5，原式 = 3.6 × (42.5 + 57.5) = 3.6 × 100 = 360。'
      },
      {
        id: 'g5_dec_5',
        tier: 'olympiad',
        title: '混循环小数第 N 位（先去头）',
        prompt: '混循环小数 0.4272727…（小数点后第 1 位是 4，从第 2 位起循环节是“27”），它小数点后第 50 位上的数字是几？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="28" y="48" font-size="14" font-weight="700" fill="#2C3A36">0.</text>
          <rect x="48" y="26" width="36" height="32" rx="6" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.6"/>
          <text x="66" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#F45D22">4</text>
          <rect x="92" y="26" width="60" height="32" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.6"/>
          <text x="122" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#1B997E" letter-spacing="3">2 7</text>
          <rect x="160" y="26" width="60" height="32" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="190" y="47" text-anchor="middle" font-size="14" font-weight="600" fill="#1B997E" letter-spacing="3">2 7</text>
          <text x="242" y="47" font-size="13" font-weight="700" fill="#2C3A36">…（第 50 位？）</text>
          <text x="66" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">不循环 1 位</text>
          <text x="156" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#1B997E">每 2 位一循环</text>
        </svg>`,
        answer: '2',
        acceptAnswers: ['2'],
        hints: [
          '小数点后第 1 位的“4”不参加循环，必须先把它单独去掉！',
          '剩下参加循环的位数：50 - 1 = 49 位。',
          '循环节“27”长度为 2，计算 49 ÷ 2 = 24……1，余数 1 对应循环节第 1 个数字。'
        ],
        solution: '去掉不循环的 1 位数字“4”，循环部分共有 50 - 1 = 49（位）。49 ÷ 2 = 24（组）……1（位），所以第 50 位是循环节“27”的第 1 位数字 2。'
      },
      {
        id: 'g5_dec_6',
        tier: 'olympiad',
        title: '小数点右移差倍问题',
        prompt: '一个小数的小数点向右移动一位后，比原来的数增加了 21.6。原来的小数是多少？',
        answer: '2.4',
        acceptAnswers: ['2.4'],
        hints: [
          '小数点向右移动一位，相当于把这个小数扩大到原来的 10 倍。',
          '新数是原数的 10 倍，所以比原数多出了 10 - 1 = 9 倍！',
          '这 9 倍正好对应增加的 21.6，用 21.6 ÷ 9 就能求原数。'
        ],
        solution: '小数点右移一位后是原数的 10 倍，增加的部分相当于原数的 10 - 1 = 9 倍。原数 = 21.6 ÷ 9 = 2.4。检验：24 - 2.4 = 21.6。'
      },
      {
        id: 'g5_dec_7',
        tier: 'olympiad',
        title: '三项变身提取公因数',
        prompt: '巧算：2.4 × 7.6 + 6.5 × 2.4 + 0.24 × 59 = ？',
        answer: '48',
        acceptAnswers: ['48', '48.0'],
        hints: [
          '前两项都已经含有公因数 2.4 了，只需要把第三项 0.24 × 59 变形。',
          '0.24 × 59 = 2.4 × 5.9（0.24 扩大 10 倍，59 缩小到十分之一）。',
          '提取 2.4 后算括号里的和：7.6 + 6.5 + 5.9 = 20，再乘 2.4。'
        ],
        solution: '原式 = 2.4 × 7.6 + 2.4 × 6.5 + 2.4 × 5.9 = 2.4 × (7.6 + 6.5 + 5.9) = 2.4 × 20 = 48。'
      },
      {
        id: 'g5_dec_8',
        tier: 'olympiad',
        title: '循环小数前 N 位数字之和',
        prompt: '循环小数 0.31453145…（循环节是“3145”）小数点后前 23 位数字的总和是多少？',
        answer: '73',
        acceptAnswers: ['73'],
        hints: [
          '先算一个完整循环节“3145”的 4 个数字之和：3 + 1 + 4 + 5 = 13。',
          '23 位里包含几个完整循环节？23 ÷ 4 = 5（组）……3（位）。',
          '总和 = 5 组完整和 + 剩下前 3 位数字（3 + 1 + 4）之和。'
        ],
        solution: '每组数字和 = 3 + 1 + 4 + 5 = 13。23 ÷ 4 = 5（组）……3（位），总和 = 5 × 13 + (3 + 1 + 4) = 65 + 8 = 73。'
      },
      {
        id: 'g5_dec_9',
        tier: 'competition',
        title: '【奥数实练】1/7 走马灯循环节逆求位数',
        prompt: '已知 1 ÷ 7 = 0.142857142857…（循环节“142857”共 6 位）。把小数点后面的数字从第 1 位起依次相加，直到总和恰好等于 2013 为止。这时一共加了多少个数字？',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="180" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">把 0.142857142857… 的各位数字逐个累加</text>
          <rect x="24" y="34" width="128" height="28" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <text x="88" y="53" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B997E">1+4+2+8+5+7</text>
          <rect x="160" y="34" width="128" height="28" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="224" y="53" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1B997E">1+4+2+8+5+7</text>
          <text x="314" y="53" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F45D22">+ …</text>
          <text x="180" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">目标总和 = 2013　→　求一共加了几个数字？</text>
        </svg>`,
        answer: '448',
        acceptAnswers: ['448', '448个'],
        hints: [
          '第 1 步：先计算 1 个完整循环节“142857”的数字之和：1 + 4 + 2 + 8 + 5 + 7 = 27。',
          '第 2 步：看 2013 里面包含多少个完整的 27？计算 2013 ÷ 27，得到商和余数。',
          '第 3 步：2013 ÷ 27 = 74……15。检查从“142857”开头依次相加，前几位数字的和恰好等于 15？',
          '第 4 步：1 + 4 + 2 + 8 = 15（恰好 4 位！）。把 74 个完整周期的位数与这 4 位相加：74 × 6 + 4 = 448。'
        ],
        solution: '① 一个循环节“142857”有 6 位，数字和为 1 + 4 + 2 + 8 + 5 + 7 = 27。\n② 2013 ÷ 27 = 74（组）……15（因为 27 × 70 = 1890，2013 - 1890 = 123，27 × 4 = 108，123 - 108 = 15）。\n③ 从循环节第 1 位开始累加：1 = 1，1 + 4 = 5，1 + 4 + 2 = 7，1 + 4 + 2 + 8 = 15，恰好用掉前 4 位。\n④ 因为每位数字均为正数，总和严格递增，所以唯一答案是 n = 74 × 6 + 4 = 444 + 4 = 448（个）。'
      },
      {
        id: 'g5_dec_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Repeating Period',
        prompt: 'In the repeating decimal 0.48154815... (the repeating period is "4815"), what is the 35th digit after the decimal point?',
        zhTranslation: '在循环小数 0.48154815… 中（循环节是“4815”），小数点后第 35 位上的数字是几？',
        answer: '1',
        acceptAnswers: ['1'],
        hints: [
          'The length of the repeating period "4815" is 4 digits.',
          'Divide 35 by 4: 35 ÷ 4 = 8 remainder 3.',
          'Look at the 3rd digit of "4815": it is 1.'
        ],
        solution: '循环节“4815”长度为 4。35 ÷ 4 = 8（组）……3（位），余数是 3，对应循环节第 3 个数字，即 1。'
      }
    ]
  },

  // =========================================================================
  // 专题 14：简易方程与列方程解应用题
  // =========================================================================
  {
    id: 'g5_equation',
    grade: 5,
    order: 14,
    title: '简易方程与列方程解应用题',
    subtitle: '等式天平性质、逆向思考顺推与盈亏/年龄建模',
    pepUnit: '人教版五上 · 简易方程',
    olympiadTag: '浅奥 · 等量关系建模',
    coreIdea: '方程的核心魅力是“把逆向绕弯题变成顺向填空题”！解题三步走：① 找一倍量或直接问什么就设 x；② 抓住题目里“同样多、总数不变、恰好相等”画出等量关系式；③ 用天平性质移项求解，最后务必把 x 代回原题检验！',
    diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="96" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <polygon points="180,68 164,92 196,92" fill="#1B997E"/>
      <line x1="76" y1="68" x2="284" y2="68" stroke="#2C3A36" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="92" y="38" width="36" height="28" rx="5" fill="#1B997E"/>
      <text x="110" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">x</text>
      <rect x="134" y="42" width="32" height="24" rx="5" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.4"/>
      <text x="150" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#1B997E">+a</text>
      <rect x="218" y="40" width="44" height="26" rx="5" fill="#F45D22"/>
      <text x="240" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">b</text>
      <text x="180" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#2C3A36">天平平衡原理：两边同加同减，等式依然成立</text>
    </svg>`,
    vocab: [
      {
        en: 'equation',
        zh: '方程、等式',
        phonetic: '/ɪˈkweɪ.ʒən/',
        example: 'Write an equation to find the unknown number.',
        exampleZh: '列出一个方程来求出未知数。'
      },
      {
        en: 'variable',
        zh: '变量、未知数',
        phonetic: '/ˈveə.ri.ə.bəl/',
        example: "Let x be the variable for Tom's age.",
        exampleZh: '设 x 作为代表汤姆年龄的未知数。'
      },
      {
        en: 'solution',
        zh: '解、解答',
        phonetic: '/səˈluː.ʃən/',
        example: 'Check your solution by plugging x back in.',
        exampleZh: '把 x 代回原方程，检验你的解是否正确。'
      },
      {
        en: 'balance',
        zh: '天平、平衡',
        phonetic: '/ˈbæl.əns/',
        example: 'Keep both sides of the equation in balance.',
        exampleZh: '保持方程左右两边始终像天平一样平衡。'
      }
    ],
    problems: [
      {
        id: 'g5_eq_1',
        tier: 'foundation',
        title: '解两步基础方程',
        prompt: '解方程：3x − 14 = 40，求 x 的值。',
        answer: '18',
        acceptAnswers: ['18', 'x=18'],
        hints: [
          '先把 3x 看作一个整体，两边同时加上 14。',
          '得到 3x = 40 + 14 = 54。',
          '两边再同时除以 3：x = 54 ÷ 3 = 18。'
        ],
        solution: '3x − 14 = 40 ⇒ 3x = 54 ⇒ x = 18。检验：3 × 18 − 14 = 54 − 14 = 40。'
      },
      {
        id: 'g5_eq_2',
        tier: 'foundation',
        title: '解带括号的方程',
        prompt: '解方程：4(x + 3) = 52，求 x 的值。',
        answer: '10',
        acceptAnswers: ['10', 'x=10'],
        hints: [
          '把括号 (x + 3) 看作一个整体，方程两边同时除以 4。',
          '得到 x + 3 = 52 ÷ 4 = 13。',
          '两边同时减去 3，算出 x。'
        ],
        solution: '两边同除以 4 得 x + 3 = 13，再同减 3 得 x = 10。检验：4 × (10 + 3) = 52。'
      },
      {
        id: 'g5_eq_3',
        tier: 'foundation',
        title: '天平平衡列方程',
        prompt: '天平左边放着 2 袋同样重的面粉和 1 个 500 克的砝码，右边放着 1 袋同样的面粉和 1 个 1800 克的砝码，天平正好平衡。每袋面粉重多少克？',
        diagramSvg: `<svg viewBox="0 0 360 96" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="88" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <polygon points="180,68 168,84 192,84" fill="#1B997E"/>
          <line x1="60" y1="68" x2="300" y2="68" stroke="#2C3A36" stroke-width="2.5"/>
          <rect x="74" y="38" width="28" height="28" rx="4" fill="#1B997E"/><text x="88" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">x</text>
          <rect x="106" y="38" width="28" height="28" rx="4" fill="#1B997E"/><text x="120" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">x</text>
          <rect x="138" y="44" width="34" height="22" rx="4" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.4"/><text x="155" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">500g</text>
          <rect x="202" y="38" width="28" height="28" rx="4" fill="#1B997E"/><text x="216" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF">x</text>
          <rect x="235" y="42" width="48" height="24" rx="4" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.4"/><text x="259" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">1800g</text>
          <text x="180" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">左右两边同时拿走 1 袋面粉，天平仍平衡！</text>
        </svg>`,
        answer: '1300',
        acceptAnswers: ['1300', '1300克', '1300g'],
        hints: [
          '设每袋面粉重 x 克，可列方程：2x + 500 = x + 1800。',
          '两边同时减去 1 袋面粉（x）：x + 500 = 1800。',
          '两边再同时减去 500 即可求出 x。'
        ],
        solution: '设每袋面粉重 x 克。2x + 500 = x + 1800 ⇒ x + 500 = 1800 ⇒ x = 1300（克）。'
      },
      {
        id: 'g5_eq_4',
        tier: 'olympiad',
        title: '两边都有未知数（移项消元）',
        prompt: '解方程：5x − 18 = 2x + 24，求 x 的值。',
        answer: '14',
        acceptAnswers: ['14', 'x=14'],
        hints: [
          '先消去右边较小的未知数项：方程两边同时减去 2x。',
          '得到 3x − 18 = 24。',
          '两边同时加 18 得 3x = 42，最后除以 3。'
        ],
        solution: '5x − 18 = 2x + 24 ⇒ 3x − 18 = 24 ⇒ 3x = 42 ⇒ x = 14。检验：左 = 70 − 18 = 52，右 = 28 + 24 = 52。'
      },
      {
        id: 'g5_eq_5',
        tier: 'olympiad',
        title: '盈亏问题方程建模',
        prompt: '老师把一袋糖分给小朋友。每人分 5 颗，还剩 14 颗；每人分 7 颗，还少 6 颗。一共有多少个小朋友？',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="18" y="34" font-size="11" font-weight="700" fill="#2C3A36">分法①</text>
          <rect x="64" y="20" width="160" height="22" rx="4" fill="#1B997E"/>
          <text x="144" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">5x 颗</text>
          <rect x="226" y="20" width="58" height="22" rx="4" fill="#F45D22"/>
          <text x="255" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">剩 14</text>
          <text x="18" y="68" font-size="11" font-weight="700" fill="#2C3A36">分法②</text>
          <rect x="64" y="54" width="220" height="22" rx="4" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <text x="174" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#1B997E">这袋糖总颗数相等</text>
          <rect x="286" y="54" width="50" height="22" rx="4" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.4" stroke-dasharray="3 2"/>
          <text x="311" y="69" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">少 6</text>
          <text x="305" y="35" font-size="9.5" font-weight="700" fill="#2C3A36">总长 = 7x</text>
        </svg>`,
        answer: '10',
        acceptAnswers: ['10', '10个', '10人'],
        hints: [
          '抓住不变量：“这袋糖的总颗数”在两种分法下完全相等！',
          '设共有 x 个小朋友，分法①总糖数 = 5x + 14，分法②总糖数 = 7x − 6。',
          '列方程 5x + 14 = 7x − 6，整理得 2x = 20。'
        ],
        solution: '设共有 x 个小朋友。根据糖的总数不变列方程：5x + 14 = 7x − 6 ⇒ 2x = 20 ⇒ x = 10（个）。检验：5×10+14=64，7×10−6=64。'
      },
      {
        id: 'g5_eq_6',
        tier: 'olympiad',
        title: '年龄问题方程建模',
        prompt: '今年爸爸 38 岁，女儿 10 岁。多少年后，爸爸的年龄正好是女儿的 3 倍？',
        answer: '4',
        acceptAnswers: ['4', '4年', '4年后'],
        hints: [
          '设 x 年后满足条件，别忘了：x 年后爸爸和女儿都同时长了 x 岁！',
          'x 年后爸爸是 (38 + x) 岁，女儿是 (10 + x) 岁。',
          '列方程 38 + x = 3(10 + x)，展开得 38 + x = 30 + 3x。'
        ],
        solution: '设 x 年后爸爸年龄是女儿的 3 倍：38 + x = 3(10 + x) ⇒ 38 + x = 30 + 3x ⇒ 2x = 8 ⇒ x = 4（年）。检验：42 ÷ 14 = 3。'
      },
      {
        id: 'g5_eq_7',
        tier: 'olympiad',
        title: '和倍变式（设一倍量）',
        prompt: '书架上共有 126 本书，下层的本数比上层的 2 倍多 12 本。上层有多少本书？',
        answer: '38',
        acceptAnswers: ['38', '38本'],
        hints: [
          '把较少的“上层本数”设为 x 本，则下层本数就是 (2x + 12) 本。',
          '上下两层加起来一共 126 本：x + (2x + 12) = 126。',
          '合并同类项得 3x + 12 = 126，先减 12 再除以 3。'
        ],
        solution: '设上层有 x 本书，则下层有 (2x + 12) 本。x + 2x + 12 = 126 ⇒ 3x = 114 ⇒ x = 38（本）。检验：上层 38，下层 88，合计 126。'
      },
      {
        id: 'g5_eq_8',
        tier: 'olympiad',
        title: '相遇行程方程建模',
        prompt: '甲、乙两车同时从相距 450 千米的两地相对开出，甲车速度是乙车的 1.5 倍，经过 3 小时两车相遇。乙车每小时行多少千米？',
        answer: '60',
        acceptAnswers: ['60', '60千米', '60km/h'],
        hints: [
          '设乙车每小时行 x 千米，那么甲车每小时行 1.5x 千米。',
          '两车相对开出 3 小时相遇，等量关系：速度和 × 相遇时间 = 总路程。',
          '列方程 3(x + 1.5x) = 450，化简得 7.5x = 450。'
        ],
        solution: '设乙车速度为 x 千米/时，则甲车速度为 1.5x 千米/时。3(x + 1.5x) = 450 ⇒ 2.5x = 150 ⇒ x = 60（千米/时）。检验：(90 + 60) × 3 = 450。'
      },
      {
        id: 'g5_eq_9',
        tier: 'competition',
        title: '【奥数实练】内部调动与反超建模',
        prompt: '甲、乙两个书架原来放着不同数量的书，其中甲书架的书是乙书架的 3 倍。如果从甲书架搬出 28 本放到乙书架，这时甲书架反而比乙书架少 8 本。原来甲书架上有多少本书？',
        diagramSvg: `<svg viewBox="0 0 360 96" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="88" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="18" y="31" font-size="11" font-weight="700" fill="#2C3A36">原来甲</text>
          <rect x="64" y="17" width="66" height="20" rx="3" fill="#1B997E"/>
          <rect x="132" y="17" width="66" height="20" rx="3" fill="#1B997E"/>
          <rect x="200" y="17" width="66" height="20" rx="3" fill="#1B997E"/>
          <text x="274" y="31" font-size="10.5" font-weight="700" fill="#1B997E">3x 本</text>
          <text x="18" y="61" font-size="11" font-weight="700" fill="#2C3A36">原来乙</text>
          <rect x="64" y="47" width="66" height="20" rx="3" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.5"/>
          <text x="138" y="61" font-size="10.5" font-weight="700" fill="#2C3A36">x 本</text>
          <path d="M 232 39 Q 220 58 175 58" fill="none" stroke="#F45D22" stroke-width="1.8"/>
          <polygon points="175,54 167,58 175,62" fill="#F45D22"/>
          <text x="242" y="59" font-size="10.5" font-weight="700" fill="#F45D22">甲给乙 28 本 → 甲比乙少 8 本</text>
          <text x="180" y="83" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">注意陷阱：最后求的是“原来甲书架”的数量！</text>
        </svg>`,
        answer: '72',
        acceptAnswers: ['72', '72本'],
        hints: [
          '第 1 步：设原来乙书架有 x 本书，则原来甲书架有 3x 本书。',
          '第 2 步：搬书后，甲书架还剩 (3x − 28) 本，乙书架变为 (x + 28) 本。',
          '第 3 步：“甲反而比乙少 8 本”说明“甲 + 8 = 乙”，列方程：3x − 28 = (x + 28) − 8。',
          '第 4 步：解出 x 后先别急着填答案！题目问的是“原来甲书架”的本数，记得算 3x。'
        ],
        solution: '设原来乙书架有 x 本书，则原来甲书架有 3x 本书。\n搬书后：甲为 (3x − 28) 本，乙为 (x + 28) 本。\n根据“此时甲比乙少 8 本”列方程：\n3x − 28 = (x + 28) − 8\n3x − 28 = x + 20\n2x = 48 ⇒ x = 24。\n原来甲书架有：3 × 24 = 72（本）。\n检验：72 − 28 = 44，24 + 28 = 52，52 − 44 = 8，完全符合！'
      },
      {
        id: 'g5_eq_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Write an Equation',
        prompt: 'Three times a number plus 7 equals 34. Let x be the number, write an equation, and find the value of x.',
        zhTranslation: '一个数的 3 倍加上 7 等于 34。设这个数为 x，列出方程并求出 x 的值。',
        answer: '9',
        acceptAnswers: ['9', 'x=9'],
        hints: [
          'Translate step by step: "Three times a number plus 7 equals 34" → 3x + 7 = 34.',
          'Subtract 7 from both sides: 3x = 27.',
          'Divide by 3 to find x.'
        ],
        solution: '列方程：3x + 7 = 34 ⇒ 3x = 27 ⇒ x = 9。'
      }
    ]
  },

  // =========================================================================
  // 专题 15：多边形面积与“一半模型”
  // =========================================================================
  {
    id: 'g5_area',
    grade: 5,
    order: 15,
    title: '多边形面积与“一半模型”',
    subtitle: '平行四边形/梯形/三角形联动、等积变形与一半模型',
    pepUnit: '人教版五上 · 多边形的面积',
    olympiadTag: '浅奥 · 等积变形与一半模型',
    coreIdea: '多边形面积的奥数精髓只有 8 个字：“等底等高，拉动不变”。在长方形或平行四边形里，只要底边占满一条边、顶点在它的对边上，三角形面积永远等于它的一半！若是内部任意一点 P，上下（或左右）两个相对三角形的面积之和，也恰好等于一半！',
    diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="96" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <rect x="34" y="24" width="122" height="66" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.8"/>
      <polygon points="34,90 156,90 112,24" fill="#1B997E" fill-opacity="0.22" stroke="#1B997E" stroke-width="1.6"/>
      <circle cx="112" cy="24" r="3.5" fill="#F45D22"/>
      <text x="95" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">顶点在对边上 = 一半</text>
      <rect x="204" y="24" width="122" height="66" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.8"/>
      <polygon points="204,24 326,24 252,60" fill="#F45D22" fill-opacity="0.22" stroke="#F45D22" stroke-width="1.4"/>
      <polygon points="204,90 326,90 252,60" fill="#F45D22" fill-opacity="0.22" stroke="#F45D22" stroke-width="1.4"/>
      <circle cx="252" cy="60" r="3.5" fill="#2C3A36"/>
      <text x="265" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">内点上下之和 = 一半</text>
    </svg>`,
    vocab: [
      {
        en: 'base',
        zh: '底（底边）',
        phonetic: '/beɪs/',
        example: 'Multiply the base by the height to find the area.',
        exampleZh: '用底乘以高，就可以求出平行四边形的面积。'
      },
      {
        en: 'height',
        zh: '高',
        phonetic: '/haɪt/',
        example: 'The height must be perpendicular to the base.',
        exampleZh: '高必须与底边互相垂直。'
      },
      {
        en: 'parallelogram',
        zh: '平行四边形',
        phonetic: '/ˌpær.əˈlel.ə.ɡræm/',
        example: 'A triangle shares the same base and height with the parallelogram.',
        exampleZh: '这个三角形与平行四边形等底等高。'
      },
      {
        en: 'half',
        zh: '一半',
        phonetic: '/hɑːf/',
        example: 'The shaded triangle takes up half of the rectangle.',
        exampleZh: '阴影三角形的面积恰好占长方形的一半。'
      }
    ],
    problems: [
      {
        id: 'g5_area_1',
        tier: 'foundation',
        title: '平行四边形找对应的底和高',
        prompt: '一个平行四边形的两条邻边分别是 10 厘米和 8 厘米，其中 10 厘米这条底边上的高是 6 厘米。这个平行四边形的面积是多少平方厘米？',
        answer: '60',
        acceptAnswers: ['60', '60平方厘米'],
        hints: [
          '计算平行四边形面积必须用“底 × 这条底上对应的高”。',
          '题目说高 6 厘米是 10 厘米底边上的高，不要错用 8 厘米！',
          '直接计算 10 × 6。'
        ],
        solution: '底 10 厘米对应的高是 6 厘米（且 6 < 8 符合斜边大于直角边），所以面积 = 10 × 6 = 60（平方厘米）。'
      },
      {
        id: 'g5_area_2',
        tier: 'foundation',
        title: '梯形面积公式逆用求高',
        prompt: '一个梯形的上底是 6 米，下底是 10 米，面积是 56 平方米。它的高是多少米？',
        answer: '7',
        acceptAnswers: ['7', '7米'],
        hints: [
          '梯形面积 = (上底 + 下底) × 高 ÷ 2。',
          '逆推求高时，千万别忘了先给面积乘 2！',
          '高 = 56 × 2 ÷ (6 + 10)。'
        ],
        solution: '高 = 面积 × 2 ÷ (上底 + 下底) = 56 × 2 ÷ (6 + 10) = 112 ÷ 16 = 7（米）。'
      },
      {
        id: 'g5_area_3',
        tier: 'foundation',
        title: '等底等高基础关系',
        prompt: '一个平行四边形和一个三角形等底等高。已知平行四边形的面积是 48 平方厘米，这个三角形的面积是多少平方厘米？',
        answer: '24',
        acceptAnswers: ['24', '24平方厘米'],
        hints: [
          '平行四边形面积 = 底 × 高，三角形面积 = 底 × 高 ÷ 2。',
          '等底等高时，三角形面积正好是平行四边形的一半。'
        ],
        solution: '等底等高的三角形面积等于平行四边形面积的一半：48 ÷ 2 = 24（平方厘米）。'
      },
      {
        id: 'g5_area_4',
        tier: 'olympiad',
        title: '长方形里的“一半模型”',
        prompt: '如图所示，长方形 ABCD 的长是 14 厘米、宽是 8 厘米，E 是边 AB 上任意一点。阴影三角形 DEC 的面积是多少平方厘米？',
        diagramSvg: `<svg viewBox="0 0 360 108" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="100" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="96" y="20" width="168" height="68" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.8"/>
          <polygon points="96,88 264,88 206,20" fill="#F45D22" fill-opacity="0.22" stroke="#F45D22" stroke-width="1.6"/>
          <circle cx="206" cy="20" r="3.5" fill="#F45D22"/>
          <text x="86" y="22" font-size="11" font-weight="700" fill="#2C3A36">A</text>
          <text x="270" y="22" font-size="11" font-weight="700" fill="#2C3A36">B</text>
          <text x="270" y="92" font-size="11" font-weight="700" fill="#2C3A36">C</text>
          <text x="86" y="92" font-size="11" font-weight="700" fill="#2C3A36">D</text>
          <text x="206" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">E（任意点）</text>
          <text x="180" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">底 DC = 14 cm，宽 = 8 cm</text>
        </svg>`,
        answer: '56',
        acceptAnswers: ['56', '56平方厘米'],
        hints: [
          '不管点 E 在 AB 边上的哪个位置，三角形 DEC 的底都是 DC（14 厘米）。',
          '它的高总是等于长方形的宽（8 厘米）！',
          '所以它的面积永远等于长方形面积的一半：14 × 8 ÷ 2。'
        ],
        solution: '三角形 DEC 与长方形 ABCD 等底等高，面积 = 14 × 8 ÷ 2 = 56（平方厘米）。'
      },
      {
        id: 'g5_area_5',
        tier: 'olympiad',
        title: '双正方形“拉窗帘”等积变形',
        prompt: '如图，大小两个正方形并排放在同一条水平线上，大正方形 ABCD 的边长是 10 厘米，小正方形 DFEG 的边长是 6 厘米。阴影三角形 ACE 的面积是多少平方厘米？',
        diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="104" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="92" y="20" width="76" height="76" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.6"/>
          <rect x="168" y="50" width="46" height="46" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.6"/>
          <polygon points="92,96 168,20 214,50" fill="#1B997E" fill-opacity="0.28" stroke="#1B997E" stroke-width="1.8"/>
          <text x="84" y="100" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">A</text>
          <text x="84" y="23" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">B</text>
          <text x="168" y="15" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">C</text>
          <text x="168" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">D</text>
          <text x="220" y="52" font-size="10.5" font-weight="700" fill="#2C3A36">E</text>
          <text x="220" y="100" font-size="10.5" font-weight="700" fill="#2C3A36">F</text>
          <text x="130" y="15" text-anchor="middle" font-size="9.5" fill="#1B997E" font-weight="700">10 cm</text>
          <text x="191" y="106" text-anchor="middle" font-size="9.5" fill="#1B997E" font-weight="700">6 cm</text>
        </svg>`,
        answer: '50',
        acceptAnswers: ['50', '50平方厘米'],
        hints: [
          '试着在心里连接小正方形的对角线 DE，观察它和大正方形的对角线 AC 有什么位置关系？',
          '两条都是正方形的对角线，倾角都是 45°，所以 AC ∥ DE（互相平行）！',
          '把顶点 E 沿着平行线 DE “拉窗帘”拉到 D 点，三角形 ACE 的面积就等于三角形 ACD 的面积！'
        ],
        solution: '连接小正方形对角线 DE。因为对角线 AC 和 DE 与水平底边夹角都是 45°，所以 AC ∥ DE。由等积变形（同底等高），S△ACE = S△ACD = 大正方形面积的一半 = 10 × 10 ÷ 2 = 50（平方厘米）。'
      },
      {
        id: 'g5_area_6',
        tier: 'olympiad',
        title: '平行四边形内点“一半模型”',
        prompt: '平行四边形 ABCD 的面积是 80 平方厘米，P 是平行四边形内部任意一点。已知三角形 PAB 的面积是 18 平方厘米，那么三角形 PCD 的面积是多少平方厘米？',
        diagramSvg: `<svg viewBox="0 0 360 104" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="96" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <polygon points="108,20 282,20 250,86 76,86" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.8"/>
          <polygon points="108,20 282,20 198,58" fill="#1B997E" fill-opacity="0.22" stroke="#1B997E" stroke-width="1.5"/>
          <polygon points="76,86 250,86 198,58" fill="#F45D22" fill-opacity="0.20" stroke="#F45D22" stroke-width="1.5"/>
          <circle cx="198" cy="58" r="3.5" fill="#2C3A36"/>
          <text x="100" y="20" text-anchor="end" font-size="11" font-weight="700" fill="#2C3A36">A</text>
          <text x="288" y="20" font-size="11" font-weight="700" fill="#2C3A36">B</text>
          <text x="256" y="90" font-size="11" font-weight="700" fill="#2C3A36">C</text>
          <text x="68" y="90" text-anchor="end" font-size="11" font-weight="700" fill="#2C3A36">D</text>
          <text x="196" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">18 cm²</text>
          <text x="176" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">？</text>
          <text x="208" y="59" font-size="10" font-weight="700" fill="#2C3A36">P</text>
        </svg>`,
        answer: '22',
        acceptAnswers: ['22', '22平方厘米'],
        hints: [
          '记住“内点一半模型”：上下两个三角形的高加起来，刚好等于平行四边形的总高！',
          '所以 S△PAB + S△PCD = 平行四边形面积的一半 = 80 ÷ 2 = 40。',
          '用 40 减去 18 即可求出 S△PCD。'
        ],
        solution: '过 P 作 AB 的垂线，上下两高之和等于平行四边形的高，故 S△PAB + S△PCD = 80 ÷ 2 = 40（平方厘米）。所以 S△PCD = 40 − 18 = 22（平方厘米）。'
      },
      {
        id: 'g5_area_7',
        tier: 'olympiad',
        title: '等高三角形面积比',
        prompt: '在三角形 ABC 中，点 D 在边 BC 上，并且 BD 的长度是 DC 的 2 倍。已知三角形 ABC 的总面积是 54 平方厘米，三角形 ABD 的面积是多少平方厘米？',
        answer: '36',
        acceptAnswers: ['36', '36平方厘米'],
        hints: [
          '三角形 ABD 和三角形 ADC 共用同一个顶点 A，它们的高完全相同！',
          '等高时，面积之比等于底边之比：BD : DC = 2 : 1，共分成 3 份。',
          '先算 1 份的面积：54 ÷ 3 = 18，再求 2 份是多少。'
        ],
        solution: '△ABD 与 △ADC 等高，底边比 BD : DC = 2 : 1，因此面积按 2 : 1 分配。S△ABD = 54 ÷ (2 + 1) × 2 = 36（平方厘米）。'
      },
      {
        id: 'g5_area_8',
        tier: 'olympiad',
        title: '平移重叠转化求阴影面积',
        prompt: '把一个直角三角形向右平移 4 厘米后，得到一个与它完全相同的直角三角形。原三角形的一条竖直直角边长 12 厘米，重叠后左侧未重叠的直角梯形较短的竖直边是 9 厘米。右侧阴影部分的面积是多少平方厘米？',
        answer: '42',
        acceptAnswers: ['42', '42平方厘米'],
        hints: [
          '两个直角三角形完全相同，它们的面积一模一样！',
          '同时减去中间那块重叠的小三角形，说明“右侧阴影面积 = 左侧未重叠的直角梯形面积”。',
          '左侧直角梯形上底 9 厘米、下底 12 厘米、高 4 厘米，套梯形公式计算！'
        ],
        solution: '两完全相同的大三角形同时减去重叠部分，得到右侧阴影面积等于左侧直角梯形面积：(9 + 12) × 4 ÷ 2 = 21 × 2 = 42（平方厘米）。'
      },
      {
        id: 'g5_area_9',
        tier: 'competition',
        title: '【奥数实练】长方形双“一半模型”容斥',
        prompt: '如图，长方形 ABCD 中，点 E 在边 AD 上，点 F 在边 BC 上。连接 EB、EC、FA、FD，两条线段在上方交于 M，在下方交于 N。已知三角形 AMB 的面积是 9 平方厘米，三角形 DNC 的面积是 16 平方厘米。求中间阴影四边形 EMFN 的面积是多少平方厘米？',
        diagramSvg: `<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="112" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="96" y="18" width="168" height="84" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.8"/>
          <polygon points="96,18 264,18 222,30.6" fill="#F45D22" fill-opacity="0.22"/>
          <polygon points="96,102 264,102 152,79.6" fill="#F45D22" fill-opacity="0.22"/>
          <polygon points="96,68.4 152,79.6 264,34.8 222,30.6" fill="#1B997E" fill-opacity="0.30" stroke="#1B997E" stroke-width="1.4"/>
          <line x1="96" y1="68.4" x2="264" y2="18" stroke="#2C3A36" stroke-width="1.3"/>
          <line x1="96" y1="68.4" x2="264" y2="102" stroke="#2C3A36" stroke-width="1.3"/>
          <line x1="96" y1="18" x2="264" y2="34.8" stroke="#2C3A36" stroke-width="1.3"/>
          <line x1="96" y1="102" x2="264" y2="34.8" stroke="#2C3A36" stroke-width="1.3"/>
          <text x="88" y="21" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">A</text>
          <text x="270" y="21" font-size="10.5" font-weight="700" fill="#2C3A36">B</text>
          <text x="270" y="106" font-size="10.5" font-weight="700" fill="#2C3A36">C</text>
          <text x="88" y="106" text-anchor="end" font-size="10.5" font-weight="700" fill="#2C3A36">D</text>
          <text x="88" y="72" text-anchor="end" font-size="10.5" font-weight="700" fill="#1B997E">E</text>
          <text x="270" y="38" font-size="10.5" font-weight="700" fill="#1B997E">F</text>
          <text x="218" y="26" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">9</text>
          <text x="156" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">16</text>
          <text x="188" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">？</text>
          <text x="214" y="42" font-size="8.5" font-weight="700" fill="#2C3A36">M</text>
          <text x="148" y="73" font-size="8.5" font-weight="700" fill="#2C3A36">N</text>
        </svg>`,
        answer: '25',
        acceptAnswers: ['25', '25平方厘米'],
        hints: [
          '第 1 步：观察大三角形 EBC（以 BC 为底，E 在对边 AD 上），它的面积占整个长方形的几分之几？',
          '第 2 步：再观察大三角形 AFD（以 AD 为底，F 在对边 BC 上），它的面积也是整个长方形的一半！',
          '第 3 步：因此 S△EBC + S△AFD = 整个长方形 ABCD 的面积。把这两块面积加起来覆盖长方形时，中间四边形 EMFN 被【算了两次】，而上下两个橙色三角形 AMB、DNC 【一次都没算到】！',
          '第 4 步：所以“多算一次的面积 = 没算到的面积”，即 S(EMFN) = S△AMB + S△DNC。'
        ],
        solution: '① 由一半模型可知：S△EBC = 1/2 × S(ABCD)，S△AFD = 1/2 × S(ABCD)。\n② 两式相加得：S△EBC + S△AFD = S(ABCD)。\n③ 由容斥原理，△EBC 与 △AFD 合并后覆盖了长方形中除 △AMB、△DNC 以外的所有部分，且重叠部分恰为阴影四边形 EMFN：\n   S△EBC + S△AFD − S(EMFN) = S(ABCD) − S△AMB − S△DNC。\n④ 两边消去相等的 S(ABCD)，立即得到：S(EMFN) = S△AMB + S△DNC = 9 + 16 = 25（平方厘米）。'
      },
      {
        id: 'g5_area_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Triangle Area',
        prompt: 'A triangle and a parallelogram share the same base of 12 cm and the same height of 7 cm. What is the area of the triangle (in cm²)?',
        zhTranslation: '一个三角形和一个平行四边形等底等高，底是 12 厘米，高是 7 厘米。这个三角形的面积是多少平方厘米？',
        answer: '42',
        acceptAnswers: ['42', '42平方厘米'],
        hints: [
          'Area of a triangle = base × height ÷ 2.',
          'Multiply 12 × 7 = 84, then divide by 2.'
        ],
        solution: '三角形面积 = 底 × 高 ÷ 2 = 12 × 7 ÷ 2 = 42（平方厘米）。'
      }
    ]
  },

  // =========================================================================
  // 专题 16：因数倍数、质数与整除特征
  // =========================================================================
  {
    id: 'g5_number',
    grade: 5,
    order: 16,
    title: '因数倍数、质数与整除特征',
    subtitle: '最大公因数/最小公倍数、整除判别、奇偶性与完全平方数',
    pepUnit: '人教版五下 · 因数与倍数',
    olympiadTag: '浅奥 · 整除判别与奇偶性',
    coreIdea: '五年级数论三大法宝：① 判别整除（看末位：2/5；看数字和：3/9；看奇偶位差：11）；② 质数里的“孤勇者”——2 是唯一的偶质数，遇到“两个质数之和为奇数”必有一个是 2；③ 因数通常成对出现，只有完全平方数的因数个数是奇数！',
    diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="96" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B997E">整除判别速查口诀</text>
      <rect x="20" y="42" width="100" height="48" rx="8" fill="#FFFFFF" stroke="#CBE3DC"/>
      <text x="70" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">看末位</text>
      <text x="70" y="79" text-anchor="middle" font-size="10.5" fill="#1B997E">2 / 5 / 4 / 25</text>
      <rect x="130" y="42" width="100" height="48" rx="8" fill="#FFFFFF" stroke="#CBE3DC"/>
      <text x="180" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">看数字和</text>
      <text x="180" y="79" text-anchor="middle" font-size="10.5" fill="#1B997E">3 / 9 的倍数</text>
      <rect x="240" y="42" width="100" height="48" rx="8" fill="#FFFFFF" stroke="#CBE3DC"/>
      <text x="290" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">奇偶位之差</text>
      <text x="290" y="79" text-anchor="middle" font-size="10.5" fill="#F45D22">被 11 整除</text>
    </svg>`,
    vocab: [
      {
        en: 'prime',
        zh: '质数（素数）',
        phonetic: '/praɪm/',
        example: '2 is the only even prime number.',
        exampleZh: '2 是唯一的偶质数。'
      },
      {
        en: 'composite',
        zh: '合数',
        phonetic: '/ˈkɒm.pə.zɪt/',
        example: '9 is a composite number because 9 = 3 × 3.',
        exampleZh: '9 是合数，因为 9 可以写成 3 × 3。'
      },
      {
        en: 'divisible',
        zh: '可整除的',
        phonetic: '/dɪˈvɪz.ə.bəl/',
        example: 'A number is divisible by 9 if its digit sum is a multiple of 9.',
        exampleZh: '如果一个数各位数字之和是 9 的倍数，它就能被 9 整除。'
      },
      {
        en: 'multiple',
        zh: '倍数',
        phonetic: '/ˈmʌl.tɪ.pəl/',
        example: 'Find the least common multiple of 12 and 18.',
        exampleZh: '求 12 和 18 的最小公倍数。'
      }
    ],
    problems: [
      {
        id: 'g5_num_1',
        tier: 'foundation',
        title: '质数、合数与 1',
        prompt: '最小的质数、最小的合数、既不是质数也不是合数的非零自然数，这三个数加起来的和是多少？',
        answer: '7',
        acceptAnswers: ['7'],
        hints: [
          '最小的质数是 2（不是 1！）。',
          '最小的合数是 4（2×2）。',
          '既不是质数也不是合数的非零自然数是 1，把三个数相加。'
        ],
        solution: '最小的质数是 2，最小的合数是 4，既不是质数也不是合数的非零自然数是 1。和 = 2 + 4 + 1 = 7。'
      },
      {
        id: 'g5_num_2',
        tier: 'foundation',
        title: '最大公因数（剪最大正方形）',
        prompt: '把一张长 48 厘米、宽 36 厘米的长方形彩纸，剪成同样大小、没有剩余且面积最大的正方形。每个正方形的边长是多少厘米？',
        answer: '12',
        acceptAnswers: ['12', '12厘米'],
        hints: [
          '正方形的边长必须同时能整除 48 和 36。',
          '要求面积最大，就是求 48 和 36 的最大公因数！',
          '48 = 12 × 4，36 = 12 × 3，4 和 3 互质。'
        ],
        solution: '正方形最大边长 = 48 和 36 的最大公因数 = 12（厘米）。'
      },
      {
        id: 'g5_num_3',
        tier: 'foundation',
        title: '最小公倍数（公交同时发车）',
        prompt: '1 路公交车每 12 分钟发一班，2 路公交车每 15 分钟发一班。早上 7:00 两路车同时发车，至少再过多少分钟两路车又会同时发车？',
        answer: '60',
        acceptAnswers: ['60', '60分钟'],
        hints: [
          '再次同时发车的间隔时间，必须是 12 和 15 的公倍数。',
          '要求“至少”，就是求 12 和 15 的最小公倍数。',
          '12 = 3 × 4，15 = 3 × 5，最小公倍数 = 3 × 4 × 5。'
        ],
        solution: '[12, 15] = 3 × 4 × 5 = 60（分钟）。早上 8:00 再次同时发车。'
      },
      {
        id: 'g5_num_4',
        tier: 'olympiad',
        title: '同时是 2、3、5 的倍数',
        prompt: '一个三位数同时是 2、3、5 的倍数，并且这个三位数尽可能大，但要小于 200。这个三位数是多少？',
        answer: '180',
        acceptAnswers: ['180'],
        hints: [
          '同时是 2、3、5 的倍数，一定是 2 × 3 × 5 = 30 的倍数！',
          '列举小于 200 的 30 的三位数倍数：120、150、180……',
          '其中最大的是 180。'
        ],
        solution: '同时被 2、3、5 整除即被 30 整除。小于 200 的 30 的最大倍数是 180。'
      },
      {
        id: 'g5_num_5',
        tier: 'olympiad',
        title: '被 5 和 9 整除的缺位数',
        prompt: '五位数 4□72□ 能同时被 5 和 9 整除。如果这个五位数尽可能大，那么它千位数字与个位数字的和是多少？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <g transform="translate(76, 18)">
            <rect x="0" y="0" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.5"/>
            <text x="18" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#2C3A36">4</text>
            <rect x="42" y="0" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.8" stroke-dasharray="4 2"/>
            <text x="60" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#1B997E">□</text>
            <rect x="84" y="0" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.5"/>
            <text x="102" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#2C3A36">7</text>
            <rect x="126" y="0" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.5"/>
            <text x="144" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#2C3A36">2</text>
            <rect x="168" y="0" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.8" stroke-dasharray="4 2"/>
            <text x="186" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#F45D22">□</text>
          </g>
          <text x="136" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">数字和是 9 的倍数</text>
          <text x="262" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">末位是 0 或 5</text>
        </svg>`,
        answer: '14',
        acceptAnswers: ['14'],
        hints: [
          '先看 5 的整除特征：个位只能是 0 或 5，分成两种情况讨论！',
          '若个位是 0：4 + □ + 7 + 2 + 0 = 13 + □，要被 9 整除，□ 只能是 5（得 45720）。',
          '若个位是 5：4 + □ + 7 + 2 + 5 = 18 + □，要被 9 整除且最大，□ 可以取 9（得 49725）。比较两数大小后再求千位与个位之和！'
        ],
        solution: '个位为 0 时最大为 45720；个位为 5 时 4+□+7+2+5 = 18+□，最大取 □=9 得 49725。故最大五位数是 49725，千位数字 9 + 个位数字 5 = 14。'
      },
      {
        id: 'g5_num_6',
        tier: 'olympiad',
        title: '奇偶性与唯一偶质数',
        prompt: '两个质数的和是 39，这两个质数的乘积是多少？',
        answer: '74',
        acceptAnswers: ['74'],
        hints: [
          '39 是奇数！奇数只能写成“奇数 + 偶数”。',
          '所有的质数里，只有一个偶数——就是 2！',
          '另一个质数是 39 − 2 = 37（检查一下，37 是质数吗？），再把它们相乘。'
        ],
        solution: '两质数之和 39 为奇数，必为一奇一偶。唯一的偶质数是 2，另一个质数是 39 − 2 = 37（确为质数）。乘积 = 2 × 37 = 74。'
      },
      {
        id: 'g5_num_7',
        tier: 'olympiad',
        title: '分解质因数求连续自然数',
        prompt: '三个连续自然数的乘积是 210，这三个连续自然数中最大的一个是多少？',
        answer: '7',
        acceptAnswers: ['7'],
        hints: [
          '把 210 分解质因数：210 = 2 × 3 × 5 × 7。',
          '把这 4 个质因数重新组合，凑成 3 个连续的自然数！',
          '试着把 2 和 3 乘起来，看看剩下哪两个数。'
        ],
        solution: '分解质因数：210 = 2 × 3 × 5 × 7 = 5 × 6 × 7。三个连续自然数是 5、6、7，最大的是 7。'
      },
      {
        id: 'g5_num_8',
        tier: 'olympiad',
        title: '被 11 整除的特征判别',
        prompt: '一个五位数 52□84 能被 11 整除，那么“□”里应该填几？',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <g transform="translate(76, 22)">
            <rect x="0" y="0" width="36" height="34" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.6"/>
            <text x="18" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="#1B997E">5</text>
            <rect x="42" y="0" width="36" height="34" rx="6" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.6"/>
            <text x="60" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="#F45D22">2</text>
            <rect x="84" y="0" width="36" height="34" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.8" stroke-dasharray="4 2"/>
            <text x="102" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="#1B997E">□</text>
            <rect x="126" y="0" width="36" height="34" rx="6" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.6"/>
            <text x="144" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="#F45D22">8</text>
            <rect x="168" y="0" width="36" height="34" rx="6" fill="#FFFFFF" stroke="#1B997E" stroke-width="1.6"/>
            <text x="186" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="#1B997E">4</text>
          </g>
          <path d="M 94 22 Q 136 7 178 22" fill="none" stroke="#1B997E" stroke-width="1.5"/>
          <path d="M 178 22 Q 220 7 262 22" fill="none" stroke="#1B997E" stroke-width="1.5"/>
          <path d="M 136 56 Q 178 70 220 56" fill="none" stroke="#F45D22" stroke-width="1.5"/>
          <text x="180" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">奇数位之和与偶数位之和的差，是 11 的倍数</text>
        </svg>`,
        answer: '1',
        acceptAnswers: ['1'],
        hints: [
          '一个数能被 11 整除的条件是：奇数位数字之和 − 偶数位数字之和 = 11 的倍数（含 0）。',
          '奇数位（绿框）之和 = 5 + □ + 4 = 9 + □；偶数位（橙框）之和 = 2 + 8 = 10。',
          '要使 (9 + □) 与 10 的差是 0 或 11，□ 只能是 1。'
        ],
        solution: '奇数位和 = 5 + □ + 4 = 9 + □，偶数位和 = 2 + 8 = 10。差为 |□ − 1|，要被 11 整除只能为 0，故 □ = 1。检验：52184 ÷ 11 = 4744。'
      },
      {
        id: 'g5_num_9',
        tier: 'competition',
        title: '【奥数实练】200 盏灯的开关奇偶与平方数',
        prompt: '走廊里有 200 盏电灯，编号 1～200，起初全部关着。第 1 个人把编号是 1 的倍数的灯拉一次开关，第 2 个人把编号是 2 的倍数的灯拉一次开关……一直到第 200 个人把编号是 200 的倍数的灯拉一次开关。全部操作完成后，有多少盏灯是亮着的？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <g transform="translate(22, 20)">
            <circle cx="22" cy="18" r="14" fill="#F45D22" fill-opacity="0.25" stroke="#F45D22" stroke-width="1.5"/>
            <text x="22" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">1</text>
            <text x="22" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#F45D22">1次(亮)</text>
            <circle cx="86" cy="18" r="14" fill="#FFFFFF" stroke="#CBE3DC" stroke-width="1.5"/>
            <text x="86" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">2</text>
            <text x="86" y="48" text-anchor="middle" font-size="9" font-weight="600" fill="#2C3A36">2次(灭)</text>
            <circle cx="150" cy="18" r="14" fill="#FFFFFF" stroke="#CBE3DC" stroke-width="1.5"/>
            <text x="150" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">3</text>
            <text x="150" y="48" text-anchor="middle" font-size="9" font-weight="600" fill="#2C3A36">2次(灭)</text>
            <circle cx="214" cy="18" r="14" fill="#F45D22" fill-opacity="0.25" stroke="#F45D22" stroke-width="1.5"/>
            <text x="214" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">4</text>
            <text x="214" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#F45D22">3次(亮)</text>
            <text x="278" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#1B997E">… 200</text>
            <text x="278" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#1B997E">找规律！</text>
          </g>
        </svg>`,
        answer: '14',
        acceptAnswers: ['14', '14盏'],
        hints: [
          '第 1 步：一盏灯最初是关着的，被拉“奇数次”最终才会亮，拉“偶数次”最终仍关着。',
          '第 2 步：编号为 k 的灯会被哪些人拉？正好是 k 的所有【因数】！所以被拉次数 = k 的因数个数。',
          '第 3 步：普通数的因数都是成对出现的（比如 6 = 1×6 = 2×3，共 4 个因数）。什么样的数因数个数会是奇数？只有【完全平方数】（例如 4 = 2×2，只算一次）！',
          '第 4 步：数一数 1～200 之间一共有多少个完全平方数（1², 2², 3², … 一直算到不超过 200 的最大平方数）。'
        ],
        solution: '① 最初灯全灭，只有被拉【奇数次】的灯最后亮着。\n② 编号 k 的灯被拉的次数，等于 k 的因数个数。\n③ 因数通常成对出现（a × b = k），只有当存在 a = b（即 k 是完全平方数）时，因数个数才是奇数。\n④ 找出 1～200 内的所有完全平方数：14² = 196 ≤ 200，而 15² = 225 > 200。\n⑤ 因此亮着的灯是 1², 2², …, 14² 号，共 14 盏。'
      },
      {
        id: 'g5_num_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Least Common Multiple',
        prompt: 'Two bells ring together at noon. Bell A rings every 18 minutes, and Bell B rings every 24 minutes. How many minutes later will they ring together again?',
        zhTranslation: '两口钟在中午同时敲响。A 钟每 18 分钟响一次，B 钟每 24 分钟响一次。至少再过多少分钟它们会再次同时响起？',
        answer: '72',
        acceptAnswers: ['72', '72分钟'],
        hints: [
          'Find the least common multiple (LCM) of 18 and 24.',
          '18 = 6 × 3, 24 = 6 × 4.',
          'LCM(18, 24) = 6 × 3 × 4 = 72.'
        ],
        solution: '求 18 和 24 的最小公倍数：18 = 6 × 3，24 = 6 × 4，[18, 24] = 6 × 3 × 4 = 72（分钟）。'
      }
    ]
  },

  // =========================================================================
  // 专题 17：长方体、正方体表面积与体积切拼
  // =========================================================================
  {
    id: 'g5_cube',
    grade: 5,
    order: 17,
    title: '长方体、正方体表面积与体积切拼',
    subtitle: '切一刀多两面、表面涂色计数、挖角不变与排水法',
    pepUnit: '人教版五下 · 长方体和正方体',
    olympiadTag: '浅奥 · 立体切拼与排水法',
    coreIdea: '立体几何三大思维：① 切拼抓“面”的变化——每切 1 刀多出 2 个截面，每粘 1 次减少 2 个面；② 涂色抓“位置”——顶点 3 面涂色、棱上（不含顶点）2 面涂色、面心（不含棱）1 面涂色；③ 排水法——物体完全浸没时，V物 = 底面积 × 水面上升高度！',
    diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="96" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <polygon points="56,42 126,42 126,86 56,86" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.5"/>
      <polygon points="56,42 84,24 154,24 126,42" fill="#E6F5F1" stroke="#2C3A36" stroke-width="1.5"/>
      <polygon points="126,42 154,24 154,68 126,86" fill="#CBE3DC" stroke="#2C3A36" stroke-width="1.5"/>
      <polygon points="90,42 118,24 118,68 90,86" fill="#F45D22" fill-opacity="0.28" stroke="#F45D22" stroke-width="1.6" stroke-dasharray="3 2"/>
      <text x="190" y="45" font-size="12" font-weight="700" fill="#1B997E">切 1 刀 → 多出 2 个截面</text>
      <text x="190" y="65" font-size="11" fill="#2C3A36">切成 n 段 = 切 (n−1) 刀</text>
      <text x="190" y="83" font-size="11" font-weight="700" fill="#F45D22">共增加 2(n−1) 个横截面</text>
    </svg>`,
    vocab: [
      {
        en: 'volume',
        zh: '体积',
        phonetic: '/ˈvɒl.juːm/',
        example: 'The volume of a cube equals edge × edge × edge.',
        exampleZh: '正方体的体积等于棱长 × 棱长 × 棱长。'
      },
      {
        en: 'surface area',
        zh: '表面积',
        phonetic: '/ˈsɜː.fɪs ˈeə.ri.ə/',
        example: 'Cutting a cube increases its total surface area.',
        exampleZh: '把正方体切开后，它的总表面积会增加。'
      },
      {
        en: 'edge',
        zh: '棱（边）',
        phonetic: '/edʒ/',
        example: 'A cube has 12 edges of equal length.',
        exampleZh: '正方体有 12 条长度相等的棱。'
      },
      {
        en: 'displace',
        zh: '排开（排水法）',
        phonetic: '/dɪsˈpleɪs/',
        example: 'The stone displaces water equal to its own volume.',
        exampleZh: '石块排开的水的体积，等于石块本身的体积。'
      }
    ],
    problems: [
      {
        id: 'g5_cube_1',
        tier: 'foundation',
        title: '棱长总和求正方体体积',
        prompt: '用一根长 60 厘米的铁丝正好焊成一个正方体框架（没有剩余）。这个正方体框架围成的体积是多少立方厘米？',
        answer: '125',
        acceptAnswers: ['125', '125立方厘米'],
        hints: [
          '正方体一共有 12 条长度相等的棱。',
          '先算一条棱的长度：60 ÷ 12 = 5 厘米。',
          '体积 = 5 × 5 × 5。'
        ],
        solution: '棱长 = 60 ÷ 12 = 5（厘米），体积 = 5 × 5 × 5 = 125（立方厘米）。'
      },
      {
        id: 'g5_cube_2',
        tier: 'foundation',
        title: '无盖鱼缸的表面积',
        prompt: '做一个无盖的长方体玻璃鱼缸，长 8 分米、宽 5 分米、高 4 分米。至少需要多少平方分米的玻璃？',
        answer: '144',
        acceptAnswers: ['144', '144平方分米'],
        hints: [
          '“无盖”意味着少了一个顶面，只算 5 个面的面积！',
          '底面 = 8 × 5 = 40；前后两面 = 2 × (8 × 4) = 64。',
          '左右两面 = 2 × (5 × 4) = 40，把 5 个面全部相加。'
        ],
        solution: '表面积 = 8×5 + 2×(8×4 + 5×4) = 40 + 2×52 = 40 + 104 = 144（平方分米）。'
      },
      {
        id: 'g5_cube_3',
        tier: 'foundation',
        title: '水箱容积与升的换算',
        prompt: '一个长方体水箱从里面量长 50 厘米、宽 40 厘米、高 30 厘米。这个水箱最多能装多少升水？（提示：1 升 = 1 立方分米 = 1000 立方厘米）',
        answer: '60',
        acceptAnswers: ['60', '60升', '60L'],
        hints: [
          '先算立方厘米：50 × 40 × 30 = 60000 立方厘米。',
          '1 升 = 1000 立方厘米，去掉末尾 3 个 0！'
        ],
        solution: '容积 = 50 × 40 × 30 = 60000（立方厘米）= 60（升）。'
      },
      {
        id: 'g5_cube_4',
        tier: 'olympiad',
        title: '切木料反推横截面与体积',
        prompt: '一根长 200 厘米的长方体木料，横截面是一个正方形。把它锯成 3 段小长方体后，表面积比原来增加了 36 平方厘米。这根木料原来的体积是多少立方厘米？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="80" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <polygon points="48,38 286,38 286,66 48,66" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.5"/>
          <polygon points="48,38 66,24 304,24 286,38" fill="#E6F5F1" stroke="#2C3A36" stroke-width="1.5"/>
          <polygon points="286,38 304,24 304,52 286,66" fill="#CBE3DC" stroke="#2C3A36" stroke-width="1.5"/>
          <polygon points="126,38 144,24 144,52 126,66" fill="#F45D22" fill-opacity="0.28" stroke="#F45D22" stroke-width="1.5" stroke-dasharray="3 2"/>
          <polygon points="206,38 224,24 224,52 206,66" fill="#F45D22" fill-opacity="0.28" stroke="#F45D22" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="135" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">第 1 刀</text>
          <text x="215" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">第 2 刀</text>
          <text x="176" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B997E">总长 200 cm · 锯成 3 段共多出几个截面？</text>
        </svg>`,
        answer: '1800',
        acceptAnswers: ['1800', '1800立方厘米'],
        hints: [
          '锯成 3 段只需要锯 2 刀！每锯 1 刀多出 2 个横截面。',
          '所以 2 刀一共多出了 4 个横截面，增加了 36 平方厘米。',
          '1 个横截面 = 36 ÷ 4 = 9 平方厘米，体积 = 横截面积 × 长。'
        ],
        solution: '锯成 3 段需切 2 刀，增加 2 × 2 = 4 个横截面。横截面积 = 36 ÷ 4 = 9（平方厘米），体积 = 9 × 200 = 1800（立方厘米）。'
      },
      {
        id: 'g5_cube_5',
        tier: 'olympiad',
        title: '正方体表面涂色（2 面涂色）',
        prompt: '一个棱长 4 厘米的大正方体，表面全部涂上红色，然后切成棱长 1 厘米的小正方体。这些小正方体中，恰好只有 2 面涂色的一共有多少块？',
        diagramSvg: `<svg viewBox="0 0 360 108" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="100" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <g transform="translate(88, 22)">
            <rect x="0" y="16" width="64" height="64" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.4"/>
            <line x1="16" y1="16" x2="16" y2="80" stroke="#2C3A36" stroke-width="0.9"/>
            <line x1="32" y1="16" x2="32" y2="80" stroke="#2C3A36" stroke-width="0.9"/>
            <line x1="48" y1="16" x2="48" y2="80" stroke="#2C3A36" stroke-width="0.9"/>
            <line x1="0" y1="32" x2="64" y2="32" stroke="#2C3A36" stroke-width="0.9"/>
            <line x1="0" y1="48" x2="64" y2="48" stroke="#2C3A36" stroke-width="0.9"/>
            <line x1="0" y1="64" x2="64" y2="64" stroke="#2C3A36" stroke-width="0.9"/>
            <rect x="0" y="16" width="16" height="16" fill="#F45D22" fill-opacity="0.55"/>
            <rect x="48" y="16" width="16" height="16" fill="#F45D22" fill-opacity="0.55"/>
            <rect x="0" y="64" width="16" height="16" fill="#F45D22" fill-opacity="0.55"/>
            <rect x="48" y="64" width="16" height="16" fill="#F45D22" fill-opacity="0.55"/>
            <rect x="16" y="16" width="32" height="16" fill="#1B997E" fill-opacity="0.45"/>
            <rect x="16" y="64" width="32" height="16" fill="#1B997E" fill-opacity="0.45"/>
            <rect x="0" y="32" width="16" height="32" fill="#1B997E" fill-opacity="0.45"/>
            <rect x="48" y="32" width="16" height="32" fill="#1B997E" fill-opacity="0.45"/>
            <text x="32" y="9" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2C3A36">单个面示意（4×4）</text>
          </g>
          <rect x="180" y="28" width="12" height="12" rx="2" fill="#F45D22" fill-opacity="0.55"/>
          <text x="198" y="38" font-size="11" font-weight="700" fill="#2C3A36">角上（3 面涂色）</text>
          <rect x="180" y="50" width="12" height="12" rx="2" fill="#1B997E" fill-opacity="0.45"/>
          <text x="198" y="60" font-size="11" font-weight="700" fill="#1B997E">棱上（2 面涂色）</text>
          <rect x="180" y="72" width="12" height="12" rx="2" fill="#FFFFFF" stroke="#2C3A36"/>
          <text x="198" y="82" font-size="11" font-weight="600" fill="#2C3A36">面心（1 面涂色）</text>
        </svg>`,
        answer: '24',
        acceptAnswers: ['24', '24块'],
        hints: [
          '恰好 2 面涂色的小正方体，一定都在大正方体的【棱上】，并且要去掉两端的顶点！',
          '每条棱长 4 厘米，去掉两端各 1 块，每条棱中间剩下 4 − 2 = 2 块。',
          '正方体一共有 12 条棱，12 × 2 = 24 块。'
        ],
        solution: '2 面涂色的小正方体位于每条棱中间（不含两端顶点）：每条棱有 4 − 2 = 2（块），正方体共 12 条棱，合计 12 × 2 = 24（块）。'
      },
      {
        id: 'g5_cube_6',
        tier: 'olympiad',
        title: '排水法求不规则石块体积',
        prompt: '一个长方体玻璃容器从里面量长 20 厘米、宽 15 厘米，水深 10 厘米。把一块石头完全浸没在水中后，水面上升到了 14 厘米（水没有溢出）。这块石头的体积是多少立方厘米？',
        diagramSvg: `<svg viewBox="0 0 360 96" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="4" y="4" width="352" height="88" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="52" y="20" width="90" height="58" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.6"/>
          <rect x="53" y="42" width="88" height="35" fill="#1B997E" fill-opacity="0.28"/>
          <text x="97" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">原来水深 10 cm</text>
          <text x="178" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="#1B997E">→</text>
          <rect x="212" y="20" width="90" height="58" fill="#FFFFFF" stroke="#2C3A36" stroke-width="1.6"/>
          <rect x="213" y="28" width="88" height="49" fill="#1B997E" fill-opacity="0.28"/>
          <rect x="213" y="28" width="88" height="14" fill="#F45D22" fill-opacity="0.28" stroke="#F45D22" stroke-width="1" stroke-dasharray="3 2"/>
          <ellipse cx="257" cy="64" rx="18" ry="11" fill="#2C3A36" fill-opacity="0.65"/>
          <text x="257" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#F45D22">上升到 14 cm</text>
          <text x="308" y="38" font-size="9.5" font-weight="700" fill="#F45D22">Δh = 4</text>
        </svg>`,
        answer: '1200',
        acceptAnswers: ['1200', '1200立方厘米'],
        hints: [
          '石头完全浸没且水没溢出，石头的体积 = 上升的那一层水的体积！',
          '水面升高了 14 − 10 = 4 厘米。',
          '计算 V = 长 × 宽 × 水面升高高度 = 20 × 15 × 4。'
        ],
        solution: '水面上升高度 = 14 − 10 = 4（厘米）。石头体积 = 20 × 15 × 4 = 1200（立方厘米）。'
      },
      {
        id: 'g5_cube_7',
        tier: 'olympiad',
        title: '竖直插铁棒求新水深',
        prompt: '一个底面积为 100 平方厘米的长方体水箱中水深 12 厘米。现把一根底面积为 20 平方厘米、长 30 厘米的长方体铁棒竖直插入水中，一直插到水箱底部（水没有溢出）。此时水面高度是多少厘米？',
        answer: '15',
        acceptAnswers: ['15', '15厘米'],
        hints: [
          '铁棒竖直插到底，水只能待在铁棒【周围】！',
          '先算水的总体积：100 × 12 = 1200 立方厘米（水的体积没变！）。',
          '水现在所占的底面积缩小为 100 − 20 = 80 平方厘米，用水的体积除以新底面积即可。'
        ],
        solution: '水的体积 = 100 × 12 = 1200（立方厘米）。插入铁棒后，水占的底面积 = 100 − 20 = 80（平方厘米）。新水深 = 1200 ÷ 80 = 15（厘米）。检验：15 < 30，铁棒确实未被淹没。'
      },
      {
        id: 'g5_cube_8',
        tier: 'olympiad',
        title: '角上挖小正方体求表面积',
        prompt: '在一个棱长 5 厘米的大正方体的一个顶点（角）处，挖去一个棱长 1 厘米的小正方体。剩下的立体图形的表面积是多少平方厘米？',
        answer: '150',
        acceptAnswers: ['150', '150平方厘米'],
        hints: [
          '从顶点角上挖掉一个小正方体，原本外面少了 3 个 1×1 的小正方形面。',
          '仔细看挖出来的凹槽里，是不是又露出了 3 个一模一样的 1×1 的新面？',
          '少了 3 个又补回 3 个，所以表面积根本没变！只需算原大正方体表面积 6 × 5 × 5。'
        ],
        solution: '角上挖去小正方体后，减少的 3 个外表面恰好被凹槽内新露出的 3 个内表面一一补齐，总表面积不变：6 × 5 × 5 = 150（平方厘米）。'
      },
      {
        id: 'g5_cube_9',
        tier: 'competition',
        title: '【奥数实练】长方体涂色切割（恰好 1 面涂色）',
        prompt: '一个长、宽、高分别是 6 厘米、5 厘米、4 厘米的长方体木块，六个面都涂上蓝色，然后切成棱长 1 厘米的小正方体。请问：恰好只有 1 面涂色的小正方体有多少块？',
        answer: '52',
        acceptAnswers: ['52', '52块'],
        hints: [
          '第 1 步：恰好 1 面涂色的小正方体，一定位于每个大面的【中间】（不能碰任何一条棱）！',
          '第 2 步：把长和宽各减去 2（去掉四周边缘），算出每个大面中间那块小矩形的面积。',
          '第 3 步：长方体有 3 组不同的对面：上下面（6×5）、前后面（6×4）、左右面（5×4），分别算出中间块数。',
          '第 4 步：把 3 组结果相加后别忘了乘 2（每组有相对的两个面！）。'
        ],
        solution: '去掉每个大面四周一圈（即长、宽各减 2）：\n① 上、下两个面（6×5）：每面有 (6−2)×(5−2) = 4×3 = 12（块），两面共 24 块。\n② 前、后两个面（6×4）：每面有 (6−2)×(4−2) = 4×2 = 8（块），两面共 16 块。\n③ 左、右两个面（5×4）：每面有 (5−2)×(4−2) = 3×2 = 6（块），两面共 12 块。\n④ 合计：24 + 16 + 12 = 52（块）。\n检验全部 120 块小正方体：3面涂色 8 + 2面涂色 4×(4+3+2)=36 + 1面涂色 52 + 0面涂色 4×3×2=24 = 120，严丝合缝！'
      },
      {
        id: 'g5_cube_10',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Glued Cubes',
        prompt: 'Two identical cubes, each with an edge of 3 cm, are glued together face-to-face to make a rectangular prism. What is the total surface area (in cm²) of the new solid?',
        zhTranslation: '把两个完全相同的正方体（每个棱长 3 厘米）面对面粘在一起拼成一个长方体。新立体图形的总表面积是多少平方厘米？',
        answer: '90',
        acceptAnswers: ['90', '90平方厘米'],
        hints: [
          'Two separate cubes have 6 + 6 = 12 square faces in total.',
          'Gluing them face-to-face hides 2 faces inside, leaving 12 − 2 = 10 faces outside.',
          'Each face has area 3 × 3 = 9 cm². Multiply 10 × 9!'
        ],
        solution: '粘合后少了 2 个面，外面还剩 6 × 2 − 2 = 10 个面。每个面面积 = 3 × 3 = 9（cm²），总表面积 = 10 × 9 = 90（cm²）。'
      }
    ]
  }
];
