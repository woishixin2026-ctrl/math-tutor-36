// 人教版四年级（上/下）系统拔升 + 浅奥拓展 + 竞赛实练 + 轻量双语题库
// 课内骨架对齐开源项目 xiaowen-pm/pep-primary-math-taxonomy (4-up & 4-down)
window.GRADE4_MODULES = [
  {
    id: 'g4_laws',
    grade: 4,
    order: 7,
    title: '运算定律与高斯等差数列',
    subtitle: '乘法分配律提取公因数 + 经典等差数列与数阵巧算',
    pepUnit: '人教版四下 · 第二单元：运算定律',
    olympiadTag: '浅奥 · 巧算与数列',
    coreIdea: '四年级乘法分配律 a×c + b×c = (a+b)×c 是整个小学计算的“万能钥匙”。拓展到等差数列（相邻两数差相等）：和 = (首项 + 末项) × 项数 ÷ 2，首尾配对就能秒算！',
    diagramSvg: `<svg viewBox="0 0 360 115" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="98" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2C3A36">高斯首尾配对法：1 + 2 + 3 + ... + 10</text>
      <text x="180" y="54" text-anchor="middle" font-size="13" font-weight="600" fill="#2C3A36">1   +   2   +   3   + ... +   9   +   10</text>
      <path d="M 65 61 Q 180 88 295 61" fill="none" stroke="#1B997E" stroke-width="1.8"/>
      <path d="M 105 61 Q 180 79 255 61" fill="none" stroke="#F45D22" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="180" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B997E">每对都是 11，共 5 对 → 11 × 5 = 55</text>
    </svg>`,
    vocab: [
      {
        en: 'distributive',
        zh: '分配的（分配律）',
        phonetic: '/dɪˈstrɪb.jə.tɪv/',
        example: 'Use the distributive property.',
        exampleZh: '运用乘法分配律。'
      },
      {
        en: 'factor',
        zh: '因数',
        phonetic: '/ˈfæk.tər/',
        example: 'Pull out the common factor 37.',
        exampleZh: '提取公因数 37。'
      },
      {
        en: 'sequence',
        zh: '数列',
        phonetic: '/ˈsiː.kwəns/',
        example: 'Find the sum of the sequence.',
        exampleZh: '求这个数列的和。'
      },
      {
        en: 'pair',
        zh: '一对、配对',
        phonetic: '/peər/',
        example: 'Pair the first and last numbers.',
        exampleZh: '把首项和末项两两配对。'
      }
    ],
    problems: [
      {
        id: 'g4_law_f1',
        tier: 'foundation',
        title: '乘法分配律逆用（含隐形“×1”）',
        prompt: '用简便方法计算：78 × 99 + 78 = ？',
        answer: '7800',
        acceptAnswers: ['7800'],
        hints: [
          '把后面的 78 看成 78 × 1，两项就都有公因数 78 了！',
          '提取公因数 78：78 × (99 + 1)。',
          '78 × 100 = 7800。'
        ],
        solution: '原式 = 78 × 99 + 78 × 1 = 78 × (99 + 1) = 78 × 100 = 7800。'
      },
      {
        id: 'g4_law_f2',
        tier: 'foundation',
        title: '乘法结合律凑整巧算',
        prompt: '用简便方法计算：25 × 32 × 125 = ？',
        answer: '100000',
        acceptAnswers: ['100000', '10万'],
        hints: [
          '看到 25 想好朋友 4，看到 125 想好朋友 8。',
          '把 32 拆成 4 × 8，重新组合：(25 × 4) × (8 × 125)。',
          '100 × 1000 = 100000。'
        ],
        solution: '将 32 拆成 4 × 8，原式 = (25 × 4) × (8 × 125) = 100 × 1000 = 100000。'
      },
      {
        id: 'g4_law_f3',
        tier: 'foundation',
        title: '拆分法巧用乘法分配律',
        prompt: '用简便方法计算：102 × 45 = ？',
        answer: '4590',
        acceptAnswers: ['4590'],
        hints: [
          '102 离整百数 100 很近，可以拆成 100 + 2。',
          '运用乘法分配律：(100 + 2) × 45 = 100 × 45 + 2 × 45。',
          '4500 + 90 = 4590。'
        ],
        solution: '原式 = (100 + 2) × 45 = 100 × 45 + 2 × 45 = 4500 + 90 = 4590。'
      },
      {
        id: 'g4_law_o1',
        tier: 'olympiad',
        title: '二次变身提取公因数',
        prompt: '巧算：36 × 45 + 72 × 27 + 36 = ？',
        answer: '3600',
        acceptAnswers: ['3600'],
        hints: [
          '观察 36 和 72：72 正好是 36 × 2！',
          '把 72 × 27 改写成 36 × (2 × 27) = 36 × 54，最后一个 36 看成 36 × 1。',
          '提取公因数 36：36 × (45 + 54 + 1) = 36 × 100 = 3600！'
        ],
        solution: '将 72 × 27 变形为 36 × 54，原式 = 36 × (45 + 54 + 1) = 36 × 100 = 3600。'
      },
      {
        id: 'g4_law_o2',
        tier: 'olympiad',
        title: '等差数列求和',
        prompt: '计算等差数列的和：2 + 4 + 6 + 8 + … + 40 = ？',
        diagramSvg: `<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="68" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="180" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="#2C3A36">2  +  4  +  6  +  ……  +  38  +  40</text>
          <path d="M 86 34 Q 180 60 274 34" fill="none" stroke="#1B997E" stroke-width="1.6"/>
          <path d="M 116 34 Q 180 51 244 34" fill="none" stroke="#F45D22" stroke-width="1.3" stroke-dasharray="3 2"/>
          <text x="180" y="61" text-anchor="middle" font-size="10" fill="#1B997E" font-weight="700">先找项数，再首尾配对试试！</text>
        </svg>`,
        answer: '420',
        acceptAnswers: ['420'],
        hints: [
          '先数一共有多少个数（项数）：2×1, 2×2, …, 2×20，一共 20 个数。',
          '首尾配对：2 + 40 = 42，4 + 38 = 42……',
          '20 个数可以配成 10 对：42 × 10 = 420！'
        ],
        solution: '首项 2，末项 40，项数 = 40 ÷ 2 = 20。和 = (2 + 40) × 20 ÷ 2 = 42 × 10 = 420。'
      },
      {
        id: 'g4_law_o3',
        tier: 'olympiad',
        title: '“111”倍数变形巧算',
        prompt: '巧算：37 × 28 + 111 × 24 = ？',
        answer: '3700',
        acceptAnswers: ['3700'],
        hints: [
          '记住经典好朋友：37 × 3 = 111！',
          '把 111 × 24 拆写成 37 × (3 × 24) = 37 × 72。',
          '提取公因数 37：37 × (28 + 72) = 37 × 100 = 3700。'
        ],
        solution: '因为 111 = 37 × 3，所以原式 = 37 × 28 + 37 × 72 = 37 × (28 + 72) = 37 × 100 = 3700。'
      },
      {
        id: 'g4_law_o4',
        tier: 'olympiad',
        title: '求公差为 4 的等差数列之和',
        prompt: '计算：3 + 7 + 11 + 15 + … + 79 = ？',
        answer: '820',
        acceptAnswers: ['820'],
        hints: [
          '先确定公差：相邻两数相差 7 - 3 = 4。',
          '套用项数公式：项数 = (末项 - 首项) ÷ 公差 + 1 = (79 - 3) ÷ 4 + 1 = 20。',
          '再用求和公式：(3 + 79) × 20 ÷ 2 = 82 × 10 = 820。'
        ],
        solution: '首项 3，末项 79，公差 4。项数 = (79 - 3) ÷ 4 + 1 = 20；和 = (3 + 79) × 20 ÷ 2 = 820。'
      },
      {
        id: 'g4_law_o5',
        tier: 'olympiad',
        title: '奇数加减交替配对',
        prompt: '计算：99 - 97 + 95 - 93 + … + 7 - 5 + 3 - 1 = ？',
        answer: '50',
        acceptAnswers: ['50'],
        hints: [
          '先数从 1 到 99 一共有多少个奇数：(99 - 1) ÷ 2 + 1 = 50 个。',
          '相邻两两分组：(99 - 97) + (95 - 93) + … + (3 - 1)，每组结果都是 2！',
          '50 个数分成 50 ÷ 2 = 25 组，所以总和 = 25 × 2 = 50。'
        ],
        solution: '1 到 99 共 50 个奇数，每两个一组共 25 组，每组差均为 2，原式 = 25 × 2 = 50。'
      },
      {
        id: 'g4_law_c1',
        tier: 'competition',
        title: '奥数压轴 · 奇数分组数列求和',
        prompt: '连续的奇数按如下规律分组：第 1 组是 (1)；第 2 组是 (3 + 5)；第 3 组是 (7 + 9 + 11)；第 4 组是 (13 + 15 + 17 + 19)；…… 照这样排下去，第 10 组括号里的所有数之和是多少？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="180" y="22" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">第 1 组：1</text>
          <text x="180" y="39" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2C3A36">第 2 组：3  +  5</text>
          <text x="180" y="56" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2C3A36">第 3 组：7  +  9  +  11</text>
          <text x="180" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#F45D22">第 10 组共 10 个奇数，先找前面共用了多少个？</text>
        </svg>`,
        answer: '1000',
        acceptAnswers: ['1000'],
        hints: [
          '观察每组有几个数：第 1 组 1 个，第 2 组 2 个，…，第 9 组 9 个。',
          '先算前 9 组一共用了多少个奇数：1 + 2 + … + 9 = (1 + 9) × 9 ÷ 2 = 45 个。',
          '所以第 10 组从第 46 个奇数开始（第 n 个奇数 = 2n - 1）：首项 = 2 × 46 - 1 = 91，末项 = 2 × 55 - 1 = 109。',
          '第 10 组共 10 个奇数，求和：(91 + 109) × 10 ÷ 2 = 200 × 5 = 1000！'
        ],
        solution: '前 9 组共有 1 + 2 + … + 9 = 45 个奇数。第 10 组有 10 个奇数，分别是第 46 个到第 55 个奇数：首项 2×46 - 1 = 91，末项 2×55 - 1 = 109。因此第 10 组之和 = (91 + 109) × 10 ÷ 2 = 1000。（有趣规律：第 1、2、3、4 组的和分别是 1=1³、8=2³、27=3³、64=4³，所以第 10 组正是 10³ = 1000！）'
      },
      {
        id: 'g4_law_b1',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Common Factor',
        prompt: 'Use the distributive property (pull out the common factor) to find: 45 × 63 + 45 × 37 = ?',
        zhTranslation: '运用乘法分配律（提取公因数 common factor）计算：45 × 63 + 45 × 37 = ？',
        answer: '4500',
        acceptAnswers: ['4500'],
        hints: [
          'The common factor is 45.',
          '45 × (63 + 37) = 45 × 100.',
          '45 × 100 = 4500.'
        ],
        solution: '提取公因数 45：45 × (63 + 37) = 45 × 100 = 4500。'
      }
    ]
  },
  {
    id: 'g4_motion',
    grade: 4,
    order: 8,
    title: '三位数乘法与行程入门',
    subtitle: '从“速度×时间=路程”拓展到相遇、追及与两次相遇',
    pepUnit: '人教版四上 · 第四单元：三位数乘两位数（速度、时间、路程）',
    olympiadTag: '浅奥 · 行程问题',
    coreIdea: '行程问题核心是“合体看速度”：两人相向而行（相遇）用【速度和 × 相遇时间 = 总路程】；同向追赶（追及）用【速度差 × 追及时间 = 路程差】。',
    diagramSvg: `<svg viewBox="0 0 360 115" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="98" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <line x1="36" y1="64" x2="324" y2="64" stroke="#1B997E" stroke-width="2.5"/>
      <circle cx="36" cy="64" r="6" fill="#2C3A36"/>
      <circle cx="324" cy="64" r="6" fill="#2C3A36"/>
      <circle cx="192" cy="64" r="5.5" fill="#F45D22"/>
      <path d="M 52 50 L 154 50" stroke="#1B997E" stroke-width="2"/>
      <polygon points="154,46 162,50 154,54" fill="#1B997E"/>
      <path d="M 308 50 L 210 50" stroke="#F45D22" stroke-width="2"/>
      <polygon points="210,46 202,50 210,54" fill="#F45D22"/>
      <text x="108" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">甲 → (v₁)</text>
      <text x="260" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2C3A36">(v₂) ← 乙</text>
      <text x="180" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F45D22">相遇点：总路程 = (v₁ + v₂) × 相遇时间</text>
    </svg>`,
    vocab: [
      {
        en: 'speed',
        zh: '速度',
        phonetic: '/spiːd/',
        example: 'The train moves at a speed of 80 km/h.',
        exampleZh: '这列火车以每小时 80 千米的速度行驶。'
      },
      {
        en: 'distance',
        zh: '路程、距离',
        phonetic: '/ˈdɪs.təns/',
        example: 'Distance equals speed times time.',
        exampleZh: '路程等于速度乘时间。'
      },
      {
        en: 'meet',
        zh: '相遇',
        phonetic: '/miːt/',
        example: 'When will the two cars meet?',
        exampleZh: '两辆车什么时候相遇？'
      },
      {
        en: 'catch up',
        zh: '追上（追及）',
        phonetic: '/kætʃ ʌp/',
        example: 'How long to catch up with Tom?',
        exampleZh: '追上汤姆需要多长时间？'
      }
    ],
    problems: [
      {
        id: 'g4_mot_f1',
        tier: 'foundation',
        title: '往返行程求速度',
        prompt: '一辆汽车从甲地去乙地，每小时行 60 千米，用了 4 小时。原路返回时只用了 3 小时，返回时平均每小时行多少千米？',
        answer: '80',
        acceptAnswers: ['80', '80千米', '80千米/时'],
        hints: [
          '去和回的路程是一样的，先算出总路程。',
          '总路程 = 60 × 4 = 240 千米。',
          '返回速度 = 240 ÷ 3 = 80 千米/时。'
        ],
        solution: '总路程 = 60 × 4 = 240（千米），返回速度 = 240 ÷ 3 = 80（千米/时）。'
      },
      {
        id: 'g4_mot_f2',
        tier: 'foundation',
        title: '三位数乘一位数求路程',
        prompt: '一列高铁平均每小时行驶 265 千米，从 A 城到 B 城匀速行驶了 4 小时。A、B 两城相距多少千米？',
        answer: '1060',
        acceptAnswers: ['1060', '1060千米'],
        hints: [
          '路程 = 速度 × 时间，列式 265 × 4。',
          '拆位算更快：200×4 = 800，60×4 = 240，5×4 = 20。',
          '加起来：800 + 240 + 20 = 1060 千米。'
        ],
        solution: '路程 = 265 × 4 = (200 + 60 + 5) × 4 = 800 + 240 + 20 = 1060（千米）。'
      },
      {
        id: 'g4_mot_f3',
        tier: 'foundation',
        title: '积的变化规律（行程应用）',
        prompt: '爸爸开车匀速行驶，3 小时行了 210 千米。如果速度不变，行驶 12 小时一共能行多少千米？',
        answer: '840',
        acceptAnswers: ['840', '840千米'],
        hints: [
          '方法一：先看时间扩大了几倍：12 ÷ 3 = 4 倍。',
          '速度不变时，路程也扩大 4 倍：210 × 4 = 840 千米！',
          '方法二检验：速度 = 210 ÷ 3 = 70 千米/时，70 × 12 = 840 千米。'
        ],
        solution: '时间从 3 小时变为 12 小时扩大到原来的 4 倍，路程也扩大到原来的 4 倍：210 × (12 ÷ 3) = 840（千米）。'
      },
      {
        id: 'g4_mot_o1',
        tier: 'olympiad',
        title: '经典相遇问题',
        prompt: '甲、乙两车同时从相距 520 千米的两地相对开出，甲车每小时行 60 千米，乙车每小时行 70 千米。经过几小时两车相遇？',
        diagramSvg: `<svg viewBox="0 0 360 74" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="70" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="36" y1="42" x2="324" y2="42" stroke="#1B997E" stroke-width="2.5"/>
          <circle cx="36" cy="42" r="6" fill="#1B997E"/><circle cx="324" cy="42" r="6" fill="#F45D22"/>
          <text x="90" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">甲 60km/h →</text>
          <text x="270" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">← 乙 70km/h</text>
          <text x="180" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">总路程 520 km</text>
        </svg>`,
        answer: '4',
        acceptAnswers: ['4', '4小时'],
        hints: [
          '相对开出，每过 1 小时两车一共靠近多少千米（速度和）？',
          '速度和 = 60 + 70 = 130 千米/时。',
          '相遇时间 = 总路程 ÷ 速度和 = 520 ÷ 130 = 4 小时。'
        ],
        solution: '速度和 = 60 + 70 = 130（千米/时），相遇时间 = 520 ÷ 130 = 4（小时）。'
      },
      {
        id: 'g4_mot_o2',
        tier: 'olympiad',
        title: '同向追及问题入门',
        prompt: '弟弟先从家出发去公园，每分钟走 60 米。走了 5 分钟后，哥哥骑车从家出发去追弟弟，哥哥每分钟骑 160 米。哥哥几分钟能追上弟弟？',
        diagramSvg: `<svg viewBox="0 0 360 76" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="72" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="36" y1="44" x2="324" y2="44" stroke="#2C3A36" stroke-width="2" stroke-opacity="0.45"/>
          <circle cx="36" cy="44" r="6" fill="#1B997E"/><circle cx="152" cy="44" r="6" fill="#F45D22"/>
          <text x="40" y="28" font-size="10.5" font-weight="700" fill="#1B997E">哥 160m/分 →</text>
          <text x="150" y="28" font-size="10.5" font-weight="700" fill="#F45D22">弟 60m/分 →</text>
          <path d="M 36 52 L 36 58 L 152 58 L 152 52" fill="none" stroke="#F45D22" stroke-width="1.5"/>
          <text x="94" y="69" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">先走 5 分钟</text>
        </svg>`,
        answer: '3',
        acceptAnswers: ['3', '3分钟'],
        hints: [
          '先算哥哥出发时，弟弟已经领先了多少米（路程差）：60 × 5 = 300 米。',
          '哥哥每分钟比弟弟多走多少米（速度差）：160 - 60 = 100 米/分。',
          '追及时间 = 路程差 ÷ 速度差 = 300 ÷ 100 = 3 分钟！'
        ],
        solution: '路程差 = 60 × 5 = 300（米），速度差 = 160 - 60 = 100（米/分），追及时间 = 300 ÷ 100 = 3（分钟）。'
      },
      {
        id: 'g4_mot_o3',
        tier: 'olympiad',
        title: '距中点相遇（易漏“×2”）',
        prompt: '甲、乙两车同时从 A、B 两地相对开出，甲车每小时行 65 千米，乙车每小时行 55 千米。两车在距中点 20 千米处相遇。A、B 两地相距多少千米？',
        diagramSvg: `<svg viewBox="0 0 360 76" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="72" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="36" y1="42" x2="324" y2="42" stroke="#1B997E" stroke-width="2.4"/>
          <line x1="180" y1="30" x2="180" y2="54" stroke="#2C3A36" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="180" y="24" text-anchor="middle" font-size="9.5" fill="#2C3A36" font-weight="600">中点</text>
          <circle cx="36" cy="42" r="5.5" fill="#1B997E"/>
          <circle cx="324" cy="42" r="5.5" fill="#2C3A36"/>
          <circle cx="216" cy="42" r="5.5" fill="#F45D22"/>
          <text x="198" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">20 km</text>
          <text x="80" y="31" text-anchor="middle" font-size="10" fill="#1B997E" font-weight="700">甲 65km/h →</text>
          <text x="278" y="31" text-anchor="middle" font-size="10" fill="#2C3A36" font-weight="700">← 乙 55km/h</text>
        </svg>`,
        answer: '480',
        acceptAnswers: ['480', '480千米'],
        hints: [
          '关键画图：甲比乙快，所以相遇点越过中点 20 千米——甲比半程多走 20，乙比半程少走 20！',
          '因此甲一共比乙多走了 20 × 2 = 40 千米！',
          '速度差 = 65 - 55 = 10 千米/时，相遇时间 = 40 ÷ 10 = 4 小时，总路程 = (65 + 55) × 4 = 480 千米。'
        ],
        solution: '路程差 = 20 × 2 = 40（千米），速度差 = 65 - 55 = 10（千米/时），相遇时间 = 40 ÷ 10 = 4（小时）。总路程 = (65 + 55) × 4 = 480（千米）。'
      },
      {
        id: 'g4_mot_o4',
        tier: 'olympiad',
        title: '火车过桥（车长加桥长）',
        prompt: '一列长 180 米的火车，以每秒 20 米的速度完全通过一座长 420 米的大桥。从车头上桥到车尾离桥，一共需要多少秒？',
        answer: '30',
        acceptAnswers: ['30', '30秒'],
        hints: [
          '盯住“车头”来看：车头上桥时算起点，一直到“车尾离桥”，车头其实多走了一个车身长！',
          '总路程 = 桥长 + 车长 = 420 + 180 = 600 米。',
          '过桥时间 = 600 ÷ 20 = 30 秒。'
        ],
        solution: '完全通过的总路程 = 桥长 + 车长 = 420 + 180 = 600（米），时间 = 600 ÷ 20 = 30（秒）。'
      },
      {
        id: 'g4_mot_o5',
        tier: 'olympiad',
        title: '错时出发的相遇问题',
        prompt: '甲、乙两城相距 460 千米。一辆货车从甲城出发，每小时行 50 千米。行了 2 小时后，一辆客车从乙城相对开出，每小时行 70 千米。客车出发后几小时与货车相遇？',
        answer: '3',
        acceptAnswers: ['3', '3小时'],
        hints: [
          '先把货车“单独先走”的那段路程算出来：50 × 2 = 100 千米。',
          '客车出发时，两车还相距 460 - 100 = 360 千米。',
          '剩下的路程两车一起相向走：360 ÷ (50 + 70) = 3 小时！'
        ],
        solution: '货车先行 50 × 2 = 100（千米），剩余 460 - 100 = 360（千米），相遇时间 = 360 ÷ (50 + 70) = 3（小时）。'
      },
      {
        id: 'g4_mot_c1',
        tier: 'competition',
        title: '奥数压轴 · 往返两次相遇',
        prompt: '甲、乙两人同时从 A、B 两地相向出发，不断在 A、B 两地之间往返行走。第一次相遇地点距 A 地 600 米；两人到达对方出发点后立即原路返回，在各自返回途中第二次相遇，相遇地点距 B 地 400 米。请问 A、B 两地相距多少米？',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="36" y1="38" x2="324" y2="38" stroke="#1B997E" stroke-width="2.2"/>
          <circle cx="36" cy="38" r="5" fill="#2C3A36"/><text x="36" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">A</text>
          <circle cx="324" cy="38" r="5" fill="#2C3A36"/><text x="324" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">B</text>
          <circle cx="152" cy="38" r="5" fill="#1B997E"/><text x="152" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1B997E">第1次相遇</text>
          <text x="94" y="54" text-anchor="middle" font-size="9.5" fill="#1B997E" font-weight="700">600 m</text>
          <circle cx="242" cy="38" r="5" fill="#F45D22"/><text x="242" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">第2次相遇</text>
          <text x="283" y="54" text-anchor="middle" font-size="9.5" fill="#F45D22" font-weight="700">400 m</text>
          <text x="180" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">提示：第 2 次相遇时，两人合走了几个全程？</text>
        </svg>`,
        answer: '1400',
        acceptAnswers: ['1400', '1400米'],
        hints: [
          '第一次相遇时，甲、乙两人合走了 1 个全程，其中甲走了 600 米。',
          '从出发到第二次相遇，两人合走了 3 个全程（先各走完到终点合计 2 个全程，再相向相遇合计第 3 个全程）！',
          '总时间是第一次相遇的 3 倍，所以甲一共走了 600 × 3 = 1800 米！',
          '看图：甲从 A 走到 B（1 个全程）后又折返了 400 米，所以 1 个全程 = 1800 - 400 = 1400 米！'
        ],
        solution: '第一次相遇合走 1 个全程，甲走 600 米；第二次相遇共合走 3 个全程，耗时为 3 倍，故甲共走 600 × 3 = 1800（米）。因甲返回途中距 B 地 400 米相遇，即甲走了“1 个全程 + 400 米”。所以全程 = 1800 - 400 = 1400（米）。（检验：乙走了 800×3 = 2400 米 = 1400 + 1000 米，距 B 地也是 400 米，完全吻合！）'
      },
      {
        id: 'g4_mot_b1',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Meeting Problem',
        prompt: 'Two bikes start 30 km apart and ride toward each other. One rides at 8 km/h and the other at 7 km/h. After how many hours will they meet?',
        zhTranslation: '两辆自行车相距 30 千米相向而行，一辆速度 8 千米/时，另一辆 7 千米/时。几小时后相遇（meet）？',
        answer: '2',
        acceptAnswers: ['2', '2小时', '2 hours'],
        hints: [
          'Combined speed (速度和) = 8 + 7 = 15 km/h.',
          'Time = Distance ÷ Combined speed = 30 ÷ 15.',
          '30 ÷ 15 = 2 hours.'
        ],
        solution: '速度和 = 8 + 7 = 15（km/h），相遇时间 = 30 ÷ 15 = 2（小时）。'
      }
    ]
  },
  {
    id: 'g4_triangle',
    grade: 4,
    order: 9,
    title: '角、三角形与多边形拓展',
    subtitle: '三角形三边关系、折叠角度、钟面夹角与多边形内角和',
    pepUnit: '人教版四上/四下 · 角的度量、三角形与四边形内角和',
    olympiadTag: '浅奥 · 几何推理',
    coreIdea: '三角形三大铁律：① 两边之和大于第三边；② 内角和 = 180°；③ n 边形可分成 (n-2) 个三角形，内角和 = (n-2)×180°。等腰三角形题目一定要警惕“分类讨论”（给的角是顶角还是底角？给的边是腰还是底？）。',
    diagramSvg: `<svg viewBox="0 0 360 118" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="102" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <polygon points="80,24 135,50 116,96 44,96 25,50" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
      <line x1="80" y1="24" x2="44" y2="96" stroke="#F45D22" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="80" y1="24" x2="116" y2="96" stroke="#F45D22" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="158" y="46" font-size="12.5" font-weight="700" fill="#2C3A36">五边形切分成 3 个三角形</text>
      <text x="158" y="68" font-size="12" fill="#2C3A36">内角和 = (5 − 2) × 180° = 540°</text>
      <text x="158" y="90" font-size="11.5" font-weight="700" fill="#1B997E">通式：n 边形内角和 = (n−2) × 180°</text>
    </svg>`,
    vocab: [
      {
        en: 'angle',
        zh: '角',
        phonetic: '/ˈæŋ.ɡəl/',
        example: 'A right angle is 90 degrees.',
        exampleZh: '直角是 90 度。'
      },
      {
        en: 'triangle',
        zh: '三角形',
        phonetic: '/ˈtraɪ.æŋ.ɡəl/',
        example: 'The angles of a triangle add up to 180°.',
        exampleZh: '三角形的内角和等于 180°。'
      },
      {
        en: 'isosceles',
        zh: '等腰的',
        phonetic: '/aɪˈsɒs.əl.iːz/',
        example: 'An isosceles triangle has two equal sides.',
        exampleZh: '等腰三角形有两条相等的边。'
      },
      {
        en: 'polygon',
        zh: '多边形',
        phonetic: '/ˈpɒl.i.ɡɒn/',
        example: 'A hexagon is a 6-sided polygon.',
        exampleZh: '六边形是有 6 条边的多边形。'
      }
    ],
    problems: [
      {
        id: 'g4_tri_f1',
        tier: 'foundation',
        title: '三角形三边关系（最值）',
        prompt: '一个三角形的两条边分别是 5 厘米和 9 厘米，第三条边长度是整厘米数，它最长可以是多少厘米？',
        answer: '13',
        acceptAnswers: ['13', '13厘米'],
        hints: [
          '三角形任意两边之和必须【大于】第三边。',
          '5 + 9 = 14，所以第三边必须严格小于 14。',
          '比 14 小的最大整数是 13！'
        ],
        solution: '第三边 < 5 + 9 = 14，且为整厘米数，故最长为 13 厘米。'
      },
      {
        id: 'g4_tri_f2',
        tier: 'foundation',
        title: '钟面上的整点夹角',
        prompt: '下午 4 时整，钟面上的时针和分针组成的较小角是多少度？（填数字即可）',
        answer: '120',
        acceptAnswers: ['120', '120°', '120度'],
        hints: [
          '钟面一圈是 360°，平均分成 12 大格，每 1 大格是多少度？',
          '360° ÷ 12 = 30°。',
          '下午 4 时整，分针指着 12，时针指着 4，隔了 4 大格：4 × 30° = 120°。'
        ],
        solution: '每大格 = 360° ÷ 12 = 30°，4 时整夹 4 大格，较小角 = 4 × 30° = 120°。'
      },
      {
        id: 'g4_tri_f3',
        tier: 'foundation',
        title: '直角三角形求锐角',
        prompt: '一个直角三角形中，一个锐角是 38°，另一个锐角是多少度？（填数字即可）',
        answer: '52',
        acceptAnswers: ['52', '52°', '52度'],
        hints: [
          '三角形内角和是 180°，其中直角占了 90°。',
          '所以两个锐角之和正好等于 90°（互余）。',
          '另一个锐角 = 90° - 38° = 52°。'
        ],
        solution: '直角三角形两个锐角之和为 90°，另一个锐角 = 90° - 38° = 52°。'
      },
      {
        id: 'g4_tri_o1',
        tier: 'olympiad',
        title: '六边形内角和推导',
        prompt: '利用把多边形分成三角形的方法，算一算一个六边形的内角和是多少度？（填数字即可）',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <polygon points="120,16 150,32 150,58 120,74 90,58 90,32" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
          <line x1="120" y1="16" x2="150" y2="58" stroke="#F45D22" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="120" y1="16" x2="120" y2="74" stroke="#F45D22" stroke-width="1.3" stroke-dasharray="3 2"/>
          <line x1="120" y1="16" x2="90" y2="58" stroke="#F45D22" stroke-width="1.3" stroke-dasharray="3 2"/>
          <circle cx="120" cy="16" r="3.5" fill="#F45D22"/>
          <text x="178" y="42" font-size="11.5" font-weight="700" fill="#2C3A36">从橙点画对角线</text>
          <text x="178" y="60" font-size="11" fill="#1B997E" font-weight="600">数一数切成几个三角形？</text>
        </svg>`,
        answer: '720',
        acceptAnswers: ['720', '720°', '720度'],
        hints: [
          '从六边形的一个顶点出发，向其他不相邻的顶点画对角线，可以分成几个三角形？',
          '六边形可以分成 6 - 2 = 4 个三角形。',
          '每个三角形内角和 180°，4 × 180° = 720°。'
        ],
        solution: '六边形可分成 6 - 2 = 4 个三角形，内角和 = 4 × 180° = 720°。'
      },
      {
        id: 'g4_tri_o2',
        tier: 'olympiad',
        title: '等腰三角形内角分类陷阱',
        prompt: '一个等腰三角形的一个内角是 70°，它的顶角最大可能是多少度？（填数字即可）',
        answer: '70',
        acceptAnswers: ['70', '70°', '70度'],
        hints: [
          '分类讨论两种情况：情况① 70° 就是顶角；情况② 70° 是底角。',
          '如果 70° 是底角，两个底角共 140°，顶角 = 180° - 140° = 40°。',
          '比较 70° 和 40°，所以顶角最大可能是 70°！'
        ],
        solution: '若 70° 为顶角，顶角是 70°；若 70° 为底角，顶角 = 180° - 70° × 2 = 40°。故顶角最大是 70°。'
      },
      {
        id: 'g4_tri_o3',
        tier: 'olympiad',
        title: '等腰三角形周长分类陷阱',
        prompt: '一个等腰三角形的两条边长分别是 4 厘米和 9 厘米。它的周长是多少厘米？',
        answer: '22',
        acceptAnswers: ['22', '22厘米'],
        hints: [
          '等腰三角形有两条相等的腰，分两种情况检验三边关系！',
          '情况① 三边为 4、4、9：算一下 4 + 4 = 8 < 9，两边之和小于第三边，围不成三角形！',
          '情况② 三边为 9、9、4：4 + 9 > 9 成立！周长 = 9 + 9 + 4 = 22 厘米。'
        ],
        solution: '若腰长为 4，则 4 + 4 < 9 不能构成三角形（舍去）；若腰长为 9，三边 9、9、4 满足三边关系，周长 = 9 + 9 + 4 = 22（厘米）。'
      },
      {
        id: 'g4_tri_o4',
        tier: 'olympiad',
        title: '钟面半点夹角（警惕时针移动）',
        prompt: '下午 3 时 30 分，钟面上的时针和分针组成的较小角是多少度？（填数字即可）',
        answer: '75',
        acceptAnswers: ['75', '75°', '75度'],
        hints: [
          '易错陷阱：3 时 30 分时，时针还停在 3 上吗？不是的！它走到了 3 和 4 的正中间！',
          '分针指着 6（位置 6 × 30° = 180°）；时针在 3.5 的位置（3.5 × 30° = 105°）。',
          '两针夹角 = 180° - 105° = 75°！（也可以数：2.5 大格 × 30° = 75°）'
        ],
        solution: '3 时 30 分时分针指向 6，时针指向 3 和 4 正中间，两针相隔 2.5 大格。夹角 = 2.5 × 30° = 75°。'
      },
      {
        id: 'g4_tri_o5',
        tier: 'olympiad',
        title: '折纸里的平角对称',
        prompt: '把一张长方形纸片的右下角沿虚线折起来（如图所示）。已知折叠后剩下的 ∠1 = 30°，求折痕处的 ∠2 是多少度？（填数字即可）',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="88" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="70" y1="74" x2="290" y2="74" stroke="#2C3A36" stroke-width="2"/>
          <line x1="190" y1="74" x2="288" y2="74" stroke="#1B997E" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="190,74 206,16 122,35" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.8"/>
          <line x1="190" y1="74" x2="206" y2="16" stroke="#F45D22" stroke-width="1.6" stroke-dasharray="4 2"/>
          <text x="148" y="67" font-size="10.5" font-weight="700" fill="#2C3A36">∠1=30°</text>
          <text x="180" y="45" font-size="10.5" font-weight="700" fill="#F45D22">∠2</text>
          <text x="216" y="64" font-size="10" fill="#1B997E" font-weight="600">(原∠2)</text>
        </svg>`,
        answer: '75',
        acceptAnswers: ['75', '75°', '75度'],
        hints: [
          '折纸的核心秘密：翻折上去的角和原来压在底下的角完全相等！',
          '沿着底边看，平角 180° 一共由 ∠1、∠2 和被折起来的那个 ∠2 组成。',
          '所以 2 × ∠2 + 30° = 180° → ∠2 = (180° - 30°) ÷ 2 = 75°！'
        ],
        solution: '折叠前后对应角相等，底边构成平角：∠1 + 2 × ∠2 = 180°。所以 ∠2 = (180° - 30°) ÷ 2 = 75°。'
      },
      {
        id: 'g4_tri_c1',
        tier: 'competition',
        title: '奥数压轴 · 漏算多边形内角',
        prompt: '小亮在计算一个凸多边形（每个内角都小于 180°）的内角和时，粗心漏算了其中一个内角，得到的结果是 1150°。请问：漏算的那个内角是多少度？（填数字即可）',
        answer: '110',
        acceptAnswers: ['110', '110°', '110度'],
        hints: [
          '多边形内角和公式是 (n - 2) × 180°，所以真正的内角和一定是 180° 的整倍数！',
          '用 1150° 除以 180° 看看商和余数：1150 ÷ 180 = 6 …… 70。',
          '因为每个内角在 0° 和 180° 之间，真正的内角和只能是比 1150° 大的下一个 180° 倍数：7 × 180° = 1260°（九边形）！',
          '漏算的那个内角 = 1260° - 1150° = 110°（满足小于 180°，唯一合法）！'
        ],
        solution: '凸多边形内角和必为 180° 的整数倍，且漏算角满足 0° < 角 < 180°。因为 6 × 180° = 1080° < 1150° < 1260° = 7 × 180°，而 8 × 180° - 1150° = 290° > 180° 不合题意。故原图形为九边形（内角和 1260°），漏算的内角 = 1260° - 1150° = 110°。'
      },
      {
        id: 'g4_tri_b1',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Isosceles Triangle',
        prompt: 'An isosceles triangle has two equal angles of 55° each. What is the measure of the third angle (in degrees)?',
        zhTranslation: '一个等腰三角形（isosceles triangle）有两个相等的角，每个都是 55°。第三个角是多少度？',
        answer: '70',
        acceptAnswers: ['70', '70°', '70度'],
        hints: [
          'The sum of angles in a triangle is 180°.',
          'Two angles together: 55° + 55° = 110°.',
          'Third angle = 180° - 110° = 70°.'
        ],
        solution: '180° - 55° × 2 = 70°。'
      }
    ]
  },
  {
    id: 'g4_quad_area',
    grade: 4,
    order: 10,
    title: '图形变换与阴影面积割补',
    subtitle: '平移拼整、容斥重叠、外框路径与弦图拼组',
    pepUnit: '人教版四上/四下 · 平行四边形和梯形、图形的运动（二）',
    olympiadTag: '浅奥 · 面积割补',
    coreIdea: '遇到不规则阴影面积，先想“能不能平移拼在一起”或“用大图形减去空白”。公顷换算记住：1 公顷 = 10000 平方米（边长 100 米的正方形），1 平方千米 = 100 公顷。',
    diagramSvg: `<svg viewBox="0 0 360 115" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="98" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <rect x="28" y="22" width="110" height="70" fill="#CBE3DC" stroke="#1B997E" stroke-width="2"/>
      <rect x="74" y="22" width="16" height="70" fill="#FFFFFF" stroke="#F45D22" stroke-dasharray="3 2"/>
      <text x="160" y="45" font-size="12.5" font-weight="700" fill="#2C3A36">草坪小路平移法</text>
      <text x="160" y="67" font-size="11.5" fill="#2C3A36">把小路挤到边上，草坪直接</text>
      <text x="160" y="85" font-size="11.5" font-weight="700" fill="#1B997E">拼成新长方形：(长 − 路宽) × 宽</text>
    </svg>`,
    vocab: [
      {
        en: 'parallel',
        zh: '平行的',
        phonetic: '/ˈpær.ə.lel/',
        example: 'Opposite sides are parallel.',
        exampleZh: '对边互相平行。'
      },
      {
        en: 'trapezoid',
        zh: '梯形',
        phonetic: '/ˈtræp.ɪ.zɔɪd/',
        example: 'A trapezoid has one pair of parallel sides.',
        exampleZh: '梯形有一组对边平行。'
      },
      {
        en: 'symmetry',
        zh: '对称',
        phonetic: '/ˈsɪm.ə.tri/',
        example: 'A square has 4 lines of symmetry.',
        exampleZh: '正方形有 4 条对称轴。'
      },
      {
        en: 'shift',
        zh: '平移',
        phonetic: '/ʃɪft/',
        example: 'Shift the shape to the left.',
        exampleZh: '将这个图形向左平移。'
      }
    ],
    problems: [
      {
        id: 'g4_qa_f1',
        tier: 'foundation',
        title: '公顷与平方米换算',
        prompt: '一个长方形果园长 500 米、宽 400 米，它的面积是多少公顷？',
        answer: '20',
        acceptAnswers: ['20', '20公顷'],
        hints: [
          '先算平方米：500 × 400 = 200000 平方米。',
          '记住进率：1 公顷 = 10000 平方米（去掉 4 个 0）。',
          '200000 ÷ 10000 = 20 公顷。'
        ],
        solution: '面积 = 500 × 400 = 200000（平方米）= 20（公顷）。'
      },
      {
        id: 'g4_qa_f2',
        tier: 'foundation',
        title: '平方千米与公顷换算',
        prompt: '一个正方形湿地公园的边长是 2 千米，这个湿地公园的面积是多少公顷？',
        answer: '400',
        acceptAnswers: ['400', '400公顷'],
        hints: [
          '先算平方千米：2 × 2 = 4 平方千米。',
          '记住进率：1 平方千米 = 100 公顷。',
          '4 × 100 = 400 公顷。'
        ],
        solution: '面积 = 2 × 2 = 4（平方千米）= 400（公顷）。'
      },
      {
        id: 'g4_qa_f3',
        tier: 'foundation',
        title: '等腰梯形周长求腰长',
        prompt: '一个等腰梯形的周长是 42 厘米，上底是 8 厘米，下底是 16 厘米。它的一条腰长多少厘米？',
        answer: '9',
        acceptAnswers: ['9', '9厘米'],
        hints: [
          '先从周长里减去上底和下底：42 - 8 - 16 = 18 厘米。',
          '等腰梯形的两条腰一样长！',
          '一条腰长 = 18 ÷ 2 = 9 厘米。'
        ],
        solution: '两腰之和 = 42 - 8 - 16 = 18（厘米），一条腰长 = 18 ÷ 2 = 9（厘米）。'
      },
      {
        id: 'g4_qa_o1',
        tier: 'olympiad',
        title: '十字小路平移求草坪面积',
        prompt: '一块长 22 米、宽 12 米的长方形草坪中，横竖各修了一条宽 2 米的十字形小路。剩下的草坪面积是多少平方米？',
        diagramSvg: `<svg viewBox="0 0 360 92" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="88" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="86" y="18" width="166" height="58" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.8"/>
          <rect x="160" y="18" width="16" height="58" fill="#FFFFFF" stroke="#2C3A36" stroke-width="0.8"/>
          <rect x="86" y="40" width="166" height="14" fill="#FFFFFF" stroke="#2C3A36" stroke-width="0.8"/>
          <text x="169" y="13" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">22 m（路宽 2 m）</text>
          <text x="78" y="50" text-anchor="end" font-size="10" font-weight="700" fill="#2C3A36">12 m</text>
          <text x="262" y="50" font-size="10" fill="#F45D22" font-weight="700">← 十字路 2m</text>
        </svg>`,
        answer: '200',
        acceptAnswers: ['200', '200平方米'],
        hints: [
          '不要把 4 块小草坪分开算，也不要忘了十字交叉处！用“平移法”最爽！',
          '把竖路移到最右边，横路移到最下边，剩下的草坪正好拼成一个完整的新长方形。',
          '新长 = 22 - 2 = 20 米，新宽 = 12 - 2 = 10 米，面积 = 20 × 10 = 200 平方米！'
        ],
        solution: '利用平移法将两条小路移到边缘，草坪拼成长 (22 - 2) = 20 米、宽 (12 - 2) = 10 米的长方形，面积 = 20 × 10 = 200（平方米）。'
      },
      {
        id: 'g4_qa_o2',
        tier: 'olympiad',
        title: '对称轴数量综合',
        prompt: '长方形有 2 条对称轴，正方形有 4 条对称轴，等边三角形有 3 条对称轴。把这三个数字加起来，再减去一般平行四边形的对称轴条数，结果是多少？',
        answer: '9',
        acceptAnswers: ['9'],
        hints: [
          '先算前三个之和：2 + 4 + 3 = 9。',
          '关键考点：一般的平行四边形是轴对称图形吗？',
          '不是！一般平行四边形有 0 条对称轴，所以 9 - 0 = 9。'
        ],
        solution: '一般平行四边形不是轴对称图形（0 条对称轴），故 2 + 4 + 3 - 0 = 9。'
      },
      {
        id: 'g4_qa_o3',
        tier: 'olympiad',
        title: '容斥重叠求覆盖面积',
        prompt: '两张完全一样的正方形纸片，边长都是 10 厘米。把它们部分重叠摆放在桌上，重叠部分是一个长 6 厘米、宽 4 厘米的长方形。桌面被盖住的总面积是多少平方厘米？',
        answer: '176',
        acceptAnswers: ['176', '176平方厘米'],
        hints: [
          '两张纸片各自的面积是 10 × 10 = 100 平方厘米，加起来是 200。',
          '重叠的部分被算了两遍，必须减去 1 次重叠面积！',
          '200 - 6 × 4 = 200 - 24 = 176 平方厘米。'
        ],
        solution: '容斥原理：覆盖总面积 = 10 × 10 × 2 - 6 × 4 = 200 - 24 = 176（平方厘米）。'
      },
      {
        id: 'g4_qa_o4',
        tier: 'olympiad',
        title: '四周小路面积（警惕双倍路宽）',
        prompt: '一个长 18 米、宽 12 米的长方形花坛，四周修了一条宽 1 米的石子路（路在花坛外围）。这条石子路的面积是多少平方米？',
        answer: '64',
        acceptAnswers: ['64', '64平方米'],
        hints: [
          '大长方形包含“花坛 + 一圈石子路”，注意左右各宽 1 米、上下各宽 1 米！',
          '外框长 = 18 + 1 × 2 = 20 米，外框宽 = 12 + 1 × 2 = 14 米。',
          '石子路面积 = 大长方形 - 花坛 = 20 × 14 - 18 × 12 = 280 - 216 = 64 平方米。'
        ],
        solution: '外框长 18 + 2 = 20（米），外框宽 12 + 2 = 14（米）。路面积 = 20 × 14 - 18 × 12 = 280 - 216 = 64（平方米）。'
      },
      {
        id: 'g4_qa_o5',
        tier: 'olympiad',
        title: '增边反求原面积',
        prompt: '一个长方形菜园，如果把长增加 4 米（宽不变），面积就增加 24 平方米；如果把宽增加 3 米（长不变），面积就增加 30 平方米。原来菜园的面积是多少平方米？',
        answer: '60',
        acceptAnswers: ['60', '60平方米'],
        hints: [
          '长增加 4 米多出来的小长方形，它的另一条边就是原来的【宽】！',
          '所以原宽 = 24 ÷ 4 = 6 米；同理原长 = 30 ÷ 3 = 10 米。',
          '原面积 = 10 × 6 = 60 平方米。'
        ],
        solution: '原宽 = 24 ÷ 4 = 6（米），原长 = 30 ÷ 3 = 10（米），原面积 = 10 × 6 = 60（平方米）。'
      },
      {
        id: 'g4_qa_c1',
        tier: 'competition',
        title: '奥数压轴 · 弦图拼组与和差',
        prompt: '用 4 个完全相同的小长方形围成一个大正方形（如图所示，中间留有一个小正方形空洞）。已知大正方形的周长是 48 厘米，中间小正方形的面积是 16 平方厘米。求每个小长方形的【长】是多少厘米？',
        diagramSvg: `<svg viewBox="0 0 360 112" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="108" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <!-- Outer square 90x90 centered at x=125 -->
          <rect x="80" y="11" width="60" height="30" fill="#1B997E" stroke="#2C3A36" stroke-width="1.2"/>
          <rect x="140" y="11" width="30" height="60" fill="#CBE3DC" stroke="#2C3A36" stroke-width="1.2"/>
          <rect x="110" y="71" width="60" height="30" fill="#1B997E" stroke="#2C3A36" stroke-width="1.2"/>
          <rect x="80" y="41" width="30" height="60" fill="#CBE3DC" stroke="#2C3A36" stroke-width="1.2"/>
          <rect x="110" y="41" width="30" height="30" fill="#FFFFFF" stroke="#F45D22" stroke-width="1.5"/>
          <text x="125" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#F45D22">16</text>
          <text x="190" y="40" font-size="11" font-weight="700" fill="#2C3A36">大正方形周长 = 48 cm</text>
          <text x="190" y="60" font-size="10.5" fill="#1B997E" font-weight="600">提示：观察大、小边长</text>
          <text x="190" y="78" font-size="10.5" fill="#F45D22" font-weight="600">与“长、宽”的和与差！</text>
        </svg>`,
        answer: '8',
        acceptAnswers: ['8', '8厘米'],
        hints: [
          '先求出大正方形的边长：48 ÷ 4 = 12 厘米。看图，大正方形的边长正好等于小长方形的【长 + 宽】！',
          '再看中间的小正方形，面积是 16 平方厘米（4 × 4），所以它的边长是 4 厘米。',
          '小正方形的边长正好等于小长方形的【长 - 宽】= 4 厘米！',
          '套用和差公式：长 = (和 + 差) ÷ 2 = (12 + 4) ÷ 2 = 8 厘米！'
        ],
        solution: '大正方形边长 = 48 ÷ 4 = 12（厘米），即为小长方形的“长 + 宽”；中间小正方形面积 16 = 4 × 4，边长 4 厘米，即为小长方形的“长 - 宽”。由和差公式得：长 = (12 + 4) ÷ 2 = 8（厘米），宽 = (12 - 4) ÷ 2 = 4（厘米）。检验：4 个长方形面积 4×32 = 128，加中间 16 等于 144 = 12²，完全正确！'
      },
      {
        id: 'g4_qa_b1',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Symmetry & Shift',
        prompt: 'A rectangular park is 30 m long and 15 m wide. A straight 3 m-wide path runs across the park parallel to the 15 m side. What is the remaining grass area (in m²)?',
        diagramSvg: `<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="84" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="78" y="18" width="200" height="54" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.8"/>
          <rect x="166" y="18" width="20" height="54" fill="#FFFFFF" stroke="#F45D22" stroke-dasharray="3 2"/>
          <text x="178" y="13" text-anchor="middle" font-size="10" font-weight="700" fill="#2C3A36">30 m（path 3 m）</text>
          <text x="70" y="48" text-anchor="end" font-size="10" font-weight="700" fill="#2C3A36">15 m</text>
        </svg>`,
        zhTranslation: '长 30 米、宽 15 米的公园，有一条宽 3 米的直路平行于（parallel to）15 米的宽边穿过。剩下草坪面积是多少平方米？',
        answer: '405',
        acceptAnswers: ['405', '405平方米'],
        hints: [
          'Shift the path to one side: new length = 30 - 3 = 27 m.',
          'Width stays 15 m.',
          'Area = 27 × 15 = 405 m².'
        ],
        solution: '平移小路后，新长 = 30 - 3 = 27（米），宽 15 米，面积 = 27 × 15 = 405（平方米）。'
      }
    ]
  },
  {
    id: 'g4_chicken',
    grade: 4,
    order: 11,
    title: '数学广角：鸡兔同笼与假设法',
    subtitle: '从经典鸡兔同笼，跃升到倒扣分、互换与三元消元',
    pepUnit: '人教版四下 · 第九单元：数学广角——鸡兔同笼',
    olympiadTag: '浅奥 · 假设法模型',
    coreIdea: '假设法三步走：① 假设全是同一种（如全鸡）；② 算“总差”（实际腿数与假设腿数之差）；③ 算“单差”（每换一只差几条腿）。特别注意“做对加分、做错扣分”时，单差是【加分 + 扣分】！遇到三种动物，先找“共同特征”打包降成二元！',
    diagramSvg: `<svg viewBox="0 0 360 110" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="94" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#2C3A36">假设法万能公式</text>
      <text x="180" y="61" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B997E">另一种数量 = 总差 ÷ 单差</text>
      <text x="180" y="85" text-anchor="middle" font-size="11.2" fill="#F45D22" font-weight="600">易错提醒：做对+5分、做错-2分 → 单差 = 5+2 = 7分！</text>
    </svg>`,
    vocab: [
      {
        en: 'assume',
        zh: '假设',
        phonetic: '/əˈsjuːm/',
        example: 'Assume all animals are chickens.',
        exampleZh: '假设所有动物都是鸡。'
      },
      {
        en: 'total',
        zh: '总计',
        phonetic: '/ˈtəʊ.təl/',
        example: 'There are 20 heads in total.',
        exampleZh: '一共有 20 个头。'
      },
      {
        en: 'score',
        zh: '得分',
        phonetic: '/skɔːr/',
        example: 'Her final score is 79 points.',
        exampleZh: '她的最终得分是 79 分。'
      },
      {
        en: 'coin',
        zh: '硬币',
        phonetic: '/kɔɪn/',
        example: 'He has 10 coins worth 38 yuan.',
        exampleZh: '他有 10 枚总值 38 元的硬币。'
      }
    ],
    problems: [
      {
        id: 'g4_chk_f1',
        tier: 'foundation',
        title: '经典鸡兔同笼',
        prompt: '笼子里有鸡和兔共 20 只，数一数一共有 56 条腿。笼子里有几只兔子？',
        diagramSvg: `<svg viewBox="0 0 360 66" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="62" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <text x="34" y="40" font-size="22">🐥</text><text x="64" y="38" font-size="11.5" font-weight="700" fill="#2C3A36">2条腿</text>
          <text x="114" y="38" font-size="14" font-weight="700" fill="#1B997E">+</text>
          <text x="136" y="40" font-size="22">🐰</text><text x="166" y="38" font-size="11.5" font-weight="700" fill="#2C3A36">4条腿</text>
          <line x1="216" y1="16" x2="216" y2="50" stroke="#CBE3DC" stroke-width="1.8"/>
          <text x="234" y="30" font-size="11" font-weight="700" fill="#2C3A36">总头数：20 个</text>
          <text x="234" y="48" font-size="11" font-weight="700" fill="#F45D22">总腿数：56 条</text>
        </svg>`,
        answer: '8',
        acceptAnswers: ['8', '8只'],
        hints: [
          '假设 20 只全是鸡，一共有 20 × 2 = 40 条腿。',
          '比实际少了 56 - 40 = 16 条腿（总差）。',
          '每把 1 只鸡换成 1 只兔，腿数增加 4 - 2 = 2 条（单差），所以兔子 = 16 ÷ 2 = 8 只。'
        ],
        solution: '假设全是鸡：20 × 2 = 40（条），总差 = 56 - 40 = 16（条），兔子 = 16 ÷ (4 - 2) = 8（只）。'
      },
      {
        id: 'g4_chk_f2',
        tier: 'foundation',
        title: '龟鹤同游（鸡兔古题）',
        prompt: '池塘边有鹤（2 条腿）和乌龟（4 条腿）共 15 只，数一数一共有 44 条腿。鹤有多少只？',
        answer: '8',
        acceptAnswers: ['8', '8只'],
        hints: [
          '求鹤，就先反着假设 15 只全是乌龟：15 × 4 = 60 条腿。',
          '比实际多了 60 - 44 = 16 条腿。',
          '每把 1 只龟换成 1 只鹤少 2 条腿，所以鹤 = 16 ÷ (4 - 2) = 8 只。'
        ],
        solution: '假设全是乌龟：15 × 4 = 60（条），总差 = 60 - 44 = 16（条），鹤 = 16 ÷ (4 - 2) = 8（只）。'
      },
      {
        id: 'g4_chk_f3',
        tier: 'foundation',
        title: '纸币面值配对',
        prompt: '储蓄罐里有 2 元和 5 元纸币共 12 张，总金额是 39 元。5 元纸币有多少张？',
        answer: '5',
        acceptAnswers: ['5', '5张'],
        hints: [
          '假设 12 张全是 2 元：12 × 2 = 24 元。',
          '比实际 39 元少了 39 - 24 = 15 元。',
          '每把 1 张 2 元换成 5 元多 3 元，所以 5 元纸币 = 15 ÷ (5 - 2) = 5 张。'
        ],
        solution: '假设全是 2 元得 24 元，差 39 - 24 = 15（元），5 元纸币 = 15 ÷ (5 - 2) = 5（张）。'
      },
      {
        id: 'g4_chk_o1',
        tier: 'olympiad',
        title: '倒扣分问题（假设法易错王）',
        prompt: '一次数学竞赛共有 20 道题。做对一题得 5 分，做错或不答倒扣 2 分。小明最终得了 79 分，他做对了多少道题？',
        answer: '17',
        acceptAnswers: ['17', '17道', '17题'],
        hints: [
          '假设小明 20 题全做对，应得 20 × 5 = 100 分，比实际多了 100 - 79 = 21 分。',
          '关键一步：做错 1 题不仅拿不到 5 分，还要倒扣 2 分，里外里差了 5 + 2 = 7 分！',
          '做错题数 = 21 ÷ 7 = 3 道，所以做对了 20 - 3 = 17 道！'
        ],
        solution: '假设全对得 100 分，总差 = 100 - 79 = 21（分）。每错 1 题单差 = 5 + 2 = 7（分），错题 = 21 ÷ 7 = 3（道），做对 20 - 3 = 17（道）。'
      },
      {
        id: 'g4_chk_o2',
        tier: 'olympiad',
        title: '大船小船全坐满',
        prompt: '全班 46 人去划船，一共租了 10 条船，每条船都正好坐满。已知大船每条坐 6 人，小船每条坐 4 人。租了几条大船？',
        answer: '3',
        acceptAnswers: ['3', '3条'],
        hints: [
          '假设 10 条全是小船，能坐 10 × 4 = 40 人。',
          '还有 46 - 40 = 6 人没座位。',
          '每把 1 条小船换成大船多坐 6 - 4 = 2 人，所以大船 = 6 ÷ 2 = 3 条。'
        ],
        solution: '假设全是小船坐 40 人，差 6 人；大船 = 6 ÷ (6 - 4) = 3（条）。'
      },
      {
        id: 'g4_chk_o3',
        tier: 'olympiad',
        title: '运花瓶破损倒赔',
        prompt: '搬运工负责运送 100 个花瓶，约定安全运到 1 个得运费 3 元，打碎 1 个不但不给运费还要倒赔 5 元。最后搬运工共得运费 260 元。他打碎了几个花瓶？',
        answer: '5',
        acceptAnswers: ['5', '5个'],
        hints: [
          '假设 100 个花瓶全部安全运到，应得 100 × 3 = 300 元。',
          '比实际少了 300 - 260 = 40 元。',
          '每打碎 1 个，单差是 3 + 5 = 8 元！所以打碎了 40 ÷ 8 = 5 个。'
        ],
        solution: '假设全安全得 300 元，总差 = 300 - 260 = 40（元）。每碎 1 个单差 = 3 + 5 = 8（元），打碎 40 ÷ 8 = 5（个）。'
      },
      {
        id: 'g4_chk_o4',
        tier: 'olympiad',
        title: '给出“腿数差”的鸡兔同笼',
        prompt: '鸡和兔共有 30 只，兔的脚数比鸡的脚数多 36 只。请问：兔有多少只？',
        answer: '16',
        acceptAnswers: ['16', '16只'],
        hints: [
          '试试“砍掉多出的脚”分组法：兔脚比鸡脚多 36 只，这 36 只脚对应 36 ÷ 4 = 9 只兔子！',
          '把这 9 只兔子先抱走，剩下的 30 - 9 = 21 只动物里，鸡脚数 = 兔脚数！',
          '每 1 只兔（4脚）配 2 只鸡（4脚）为一组（共 3 只），21 ÷ 3 = 7 组，所以兔子共有 9 + 7 = 16 只！'
        ],
        solution: '兔先拿出 36 ÷ 4 = 9（只），余下 30 - 9 = 21（只）中兔脚等于鸡脚，即 1 兔配 2 鸡（每组 3 只），共 21 ÷ 3 = 7 组。兔总数 = 9 + 7 = 16（只）。（检验：16×4 - 14×2 = 64 - 28 = 36！）'
      },
      {
        id: 'g4_chk_o5',
        tier: 'olympiad',
        title: '鸡兔数量对调',
        prompt: '农场里鸡和兔一共有 100 条腿。如果把鸡的只数和兔的只数对调一下，腿的总数就会变成 80 条。原来有几只兔子？',
        answer: '20',
        acceptAnswers: ['20', '20只'],
        hints: [
          '把两次的情况合并打包：原来和互换后加起来共有 100 + 80 = 180 条腿！',
          '合并后，每 1 只动物都贡献了 (2 + 4) = 6 条腿，所以总头数 = 180 ÷ 6 = 30 只！',
          '原来比互换后多 100 - 80 = 20 条腿，说明原来兔比鸡多 20 ÷ (4 - 2) = 10 只。和差得兔 = (30 + 10) ÷ 2 = 20 只！'
        ],
        solution: '两次相加得鸡兔共 (100 + 80) ÷ (2 + 4) = 30（只）；两次相减得兔比鸡多 (100 - 80) ÷ (4 - 2) = 10（只）。故兔 = (30 + 10) ÷ 2 = 20（只）。'
      },
      {
        id: 'g4_chk_c1',
        tier: 'competition',
        title: '奥数压轴 · 三元鸡兔同笼（打包降维）',
        prompt: '科学馆展柜里有蜘蛛（8 条腿，无翅）、蜻蜓（6 条腿，2 对翅）和蝉（6 条腿，1 对翅）三种昆虫标本共 18 只。数一数一共有 118 条腿和 20 对翅膀。请问：蜻蜓有多少只？',
        diagramSvg: `<svg viewBox="0 0 360 76" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="72" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="16" y="16" width="90" height="44" rx="6" fill="#FFFFFF" stroke="#CBE3DC"/>
          <text x="61" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#2C3A36">蜘蛛</text>
          <text x="61" y="51" text-anchor="middle" font-size="10" fill="#F45D22" font-weight="700">8 腿 · 0 翅</text>
          <rect x="122" y="14" width="222" height="48" rx="6" fill="#CBE3DC" stroke="#1B997E" stroke-width="1.4" stroke-dasharray="4 2"/>
          <text x="233" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1B997E">共同点：都是 6 条腿！先打包！</text>
          <text x="178" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">蜻蜓(6腿·2翅)</text>
          <text x="288" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">蝉(6腿·1翅)</text>
        </svg>`,
        answer: '7',
        acceptAnswers: ['7', '7只'],
        hints: [
          '三种动物别慌！观察共同点：蜻蜓和蝉都是【6 条腿】，先把它俩合并成“6 腿虫”！',
          '第 1 次假设：18 只全是 6 腿虫，共 18 × 6 = 108 条腿。蜘蛛 = (118 - 108) ÷ (8 - 6) = 5 只！',
          '所以蜻蜓和蝉一共有 18 - 5 = 13 只，且 20 对翅膀全在它俩身上（蜘蛛无翅）。',
          '第 2 次假设：13 只全是蝉（1 对翅），共 13 对翅。蜻蜓 = (20 - 13) ÷ (2 - 1) = 7 只！'
        ],
        solution: '打包降维，两次假设法：① 将蜻蜓与蝉并作“6 腿虫”，蜘蛛 = (118 - 18 × 6) ÷ (8 - 6) = 5（只）；② 剩下蜻蜓与蝉共 18 - 5 = 13（只），翅膀 20 对，蜻蜓 = (20 - 13 × 1) ÷ (2 - 1) = 7（只），蝉 = 6（只）。检验：5×8 + 7×6 + 6×6 = 118 腿，7×2 + 6×1 = 20 翅。'
      },
      {
        id: 'g4_chk_b1',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Bikes & Tricycles',
        prompt: 'A shop has 12 bicycles (2 wheels) and tricycles (3 wheels) in total. There are 29 wheels altogether. How many tricycles are there?',
        zhTranslation: '店里共有 12 辆两轮自行车和三轮车，一共（altogether）有 29 个轮子。三轮车（tricycles）有几辆？',
        answer: '5',
        acceptAnswers: ['5', '5辆'],
        hints: [
          'Assume all 12 are bicycles: 12 × 2 = 24 wheels.',
          'Difference: 29 - 24 = 5 wheels.',
          'Each tricycle adds 3 - 2 = 1 wheel, so there are 5 ÷ 1 = 5 tricycles!'
        ],
        solution: '假设全是两轮车：12 × 2 = 24 个轮子，多出 29 - 24 = 5 个轮子，三轮车 = 5 ÷ (3 - 2) = 5（辆）。'
      }
    ]
  },
  {
    id: 'g4_opt_avg',
    grade: 4,
    order: 12,
    title: '统筹优化、平均数与抽屉原理',
    subtitle: '烙饼沏茶、移多补少、最不利原则与夜行过桥压轴',
    pepUnit: '人教版四上/四下 · 数学广角（优化）与第八单元（平均数）',
    olympiadTag: '浅奥 · 优化与逻辑',
    coreIdea: '① 烙饼最优时间（一次烙2张，张数≥2）：总时间 = 张数 × 单面时间；② 平均数核心是“移多补少”与“总和 = 平均数 × 份数”（注意往返平均速度 ≠ 速度平均！）；③ 抽屉原理问“至少拿几个才能保证”，一定要用【最不利原则 + 1】！',
    diagramSvg: `<svg viewBox="0 0 360 110" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="8" y="8" width="344" height="94" rx="10" fill="#E6F5F1" stroke="#CBE3DC" stroke-width="1.5"/>
      <text x="180" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#2C3A36">三大思维工具箱</text>
      <text x="180" y="58" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1B997E">① 烙饼(n≥2)：时间 = 张数 × 单面时间（3张交替烙！）</text>
      <text x="180" y="80" text-anchor="middle" font-size="11.5" font-weight="600" fill="#F45D22">② 保证成功（最不利原则）：最倒霉情况 + 1</text>
    </svg>`,
    vocab: [
      {
        en: 'average',
        zh: '平均数',
        phonetic: '/ˈæv.ər.ɪdʒ/',
        example: 'The average of 4 scores is 90.',
        exampleZh: '4 次成绩的平均分是 90 分。'
      },
      {
        en: 'optimize',
        zh: '优化',
        phonetic: '/ˈɒp.tɪ.maɪz/',
        example: 'Optimize the cooking time.',
        exampleZh: '优化烹饪时间。'
      },
      {
        en: 'at least',
        zh: '至少',
        phonetic: '/æt liːst/',
        example: 'Pick at least 4 socks to make a pair.',
        exampleZh: '至少拿 4 只袜子才能凑成一双。'
      },
      {
        en: 'strategy',
        zh: '策略',
        phonetic: '/ˈstræt.ə.dʒi/',
        example: 'Find the winning strategy.',
        exampleZh: '找到必胜策略。'
      }
    ],
    problems: [
      {
        id: 'g4_oa_f1',
        tier: 'foundation',
        title: '烙饼统筹最优时间',
        prompt: '平底锅每次最多烙 2 张饼，两面都要烙，每面需要 3 分钟。烙 5 张饼最少需要多少分钟？',
        answer: '15',
        acceptAnswers: ['15', '15分钟'],
        hints: [
          '把 5 张饼分成“2 张 + 3 张”来烙。',
          '前 2 张一起烙，需 3 × 2 = 6 分钟；后 3 张交替烙，需 3 × 3 = 9 分钟。',
          '总计 6 + 9 = 15 分钟（即 5 × 3 = 15 分钟，锅里全程不空位）。'
        ],
        solution: '2 张需 6 分钟，3 张交替烙需 9 分钟，共 15 分钟（或直接用满锅法：5 × 3 = 15 分钟）。'
      },
      {
        id: 'g4_oa_f2',
        tier: 'foundation',
        title: '沏茶并行统筹',
        prompt: '小明要给客人沏茶：洗水壶 1 分钟，接水 1 分钟，烧开水 10 分钟，洗茶杯 2 分钟，拿茶叶 1 分钟，擦桌子 3 分钟，沏茶 1 分钟。从开始准备到沏好茶，最少需要多少分钟？',
        answer: '13',
        acceptAnswers: ['13', '13分钟'],
        hints: [
          '先找“必须排队”的主线步骤：洗水壶 → 接水 → 烧开水 → 沏茶。',
          '在烧开水的 10 分钟里，可以同时完成洗茶杯(2)+拿茶叶(1)+擦桌子(3)=6 分钟，完全不额外耗时！',
          '主线总时间 = 1 + 1 + 10 + 1 = 13 分钟。'
        ],
        solution: '烧开水（10 分钟）期间同步完成洗茶杯、拿茶叶、擦桌子（共 6 分钟）。最少需要：1 + 1 + 10 + 1 = 13（分钟）。'
      },
      {
        id: 'g4_oa_f3',
        tier: 'foundation',
        title: '求平均数基础',
        prompt: '四年级一班 4 个小组的跳绳总数分别是：84 下、92 下、88 下、96 下。这 4 个小组平均每组跳多少下？',
        answer: '90',
        acceptAnswers: ['90', '90下'],
        hints: [
          '总数量配对巧算：(84 + 96) + (92 + 88) = 180 + 180 = 360 下。',
          '平均数 = 总数量 ÷ 份数。',
          '360 ÷ 4 = 90 下。'
        ],
        solution: '(84 + 92 + 88 + 96) ÷ 4 = 360 ÷ 4 = 90（下）。'
      },
      {
        id: 'g4_oa_o1',
        tier: 'olympiad',
        title: '平均数逆推（移多补少）',
        prompt: '小华前 4 次数学测验的平均分是 88 分，他想让 5 次测验的平均分提高到 90 分，第 5 次测验必须考多少分？',
        diagramSvg: `<svg viewBox="0 0 360 82" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="78" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <line x1="24" y1="34" x2="336" y2="34" stroke="#F45D22" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="334" y="29" text-anchor="end" font-size="9.5" fill="#F45D22" font-weight="700">目标 90</text>
          <rect x="42" y="42" width="34" height="28" rx="3" fill="#1B997E" fill-opacity="0.78"/><text x="59" y="60" text-anchor="middle" font-size="10" fill="#FFFFFF" font-weight="700">88</text>
          <rect x="98" y="42" width="34" height="28" rx="3" fill="#1B997E" fill-opacity="0.78"/><text x="115" y="60" text-anchor="middle" font-size="10" fill="#FFFFFF" font-weight="700">88</text>
          <rect x="154" y="42" width="34" height="28" rx="3" fill="#1B997E" fill-opacity="0.78"/><text x="171" y="60" text-anchor="middle" font-size="10" fill="#FFFFFF" font-weight="700">88</text>
          <rect x="210" y="42" width="34" height="28" rx="3" fill="#1B997E" fill-opacity="0.78"/><text x="227" y="60" text-anchor="middle" font-size="10" fill="#FFFFFF" font-weight="700">88</text>
          <rect x="266" y="18" width="34" height="52" rx="3" fill="#CBE3DC" stroke="#1B997E" stroke-dasharray="3 2"/><text x="283" y="48" text-anchor="middle" font-size="11" fill="#2C3A36" font-weight="800">？</text>
        </svg>`,
        answer: '98',
        acceptAnswers: ['98', '98分'],
        hints: [
          '移多补少法：前 4 次每次都比 90 分少 2 分，一共少了 4 × 2 = 8 分。',
          '第 5 次自己要考够 90 分，还得额外多考 8 分去补给前面 4 次！',
          '90 + 8 = 98 分。（也可以用总分算：90×5 - 88×4 = 450 - 352 = 98）'
        ],
        solution: '方法一（移多补少）：90 + (90 - 88) × 4 = 98（分）；方法二（总分）：90 × 5 - 88 × 4 = 98（分）。'
      },
      {
        id: 'g4_oa_o2',
        tier: 'olympiad',
        title: '抽屉原理（最不利原则）',
        prompt: '盒子里有红、黄、蓝三种颜色的袜子各 10 只。闭着眼睛摸，至少要摸出多少只袜子，才能保证一定有 2 只颜色相同的袜子？',
        answer: '4',
        acceptAnswers: ['4', '4只'],
        hints: [
          '遇到“至少……才能保证”，先想最倒霉（最不利）的情况！',
          '最倒霉的是：前 3 只摸出来刚好红、黄、蓝各 1 只，凑不成一对。',
          '这时候再摸第 4 只，无论什么颜色，一定和前面某只同色！所以 3 + 1 = 4 只。'
        ],
        solution: '最不利情况是 3 种颜色各摸 1 只（共 3 只），再摸 1 只必有同色，故至少 3 + 1 = 4（只）。'
      },
      {
        id: 'g4_oa_o3',
        tier: 'olympiad',
        title: '排队接水统筹（短时优先）',
        prompt: '甲、乙、丙、丁四人同时到唯一的水龙头前接水，接满各自的水桶分别需要 2 分钟、5 分钟、1 分钟、3 分钟。合理安排接水顺序后，四人“等待与接水时间总和”最少是多少分钟？',
        answer: '21',
        acceptAnswers: ['21', '21分钟'],
        hints: [
          '要让总等待时间最少，必须让接水【最快】的人先接！顺序为：1 分钟 → 2 分钟 → 3 分钟 → 5 分钟。',
          '算每个人花的总时间（被耽误次数）：第 1 人的 1 分钟影响 4 人，第 2 人的 2 分钟影响 3 人……',
          '总和 = 1×4 + 2×3 + 3×2 + 5×1 = 4 + 6 + 6 + 5 = 21 分钟！'
        ],
        solution: '按“短时优先”顺序丙(1)、甲(2)、丁(3)、乙(5)接水，四人总时间 = 1 + (1+2) + (1+2+3) + (1+2+3+5) = 1 + 3 + 6 + 11 = 21（分钟）。'
      },
      {
        id: 'g4_oa_o4',
        tier: 'olympiad',
        title: '抽屉原理进阶（凑齐 4 只同色）',
        prompt: '暗盒里有红、黄、蓝三种颜色的手套（不区分左右手）各 6 只。闭着眼睛摸，至少要摸出多少只，才能保证一定有 4 只颜色相同的手套？',
        answer: '10',
        acceptAnswers: ['10', '10只'],
        hints: [
          '还是“最倒霉（最不利）原则”！最倒霉是每种颜色都刚好差 1 只凑满 4 只！',
          '红 3 只、黄 3 只、蓝 3 只，一共摸了 3 × 3 = 9 只还是没凑满 4 只。',
          '再摸第 10 只，无论什么颜色都会变成 4 只！所以 9 + 1 = 10 只。'
        ],
        solution: '最不利情况是三种颜色各摸出 3 只，共 3 × 3 = 9（只）。再摸 1 只必有一种颜色达到 4 只，故至少 9 + 1 = 10（只）。'
      },
      {
        id: 'g4_oa_o5',
        tier: 'olympiad',
        title: '上下山平均速度（经典陷阱）',
        prompt: '小明爬山，上山路程是 6 千米，每小时走 2 千米；沿原路下山，每小时走 3 千米。小明上、下山全程的平均速度是多少千米/时？',
        answer: '2.4',
        acceptAnswers: ['2.4', '2.4千米', '2.4千米/时'],
        hints: [
          '千万警惕陷阱！平均速度【不等于】 (2 + 3) ÷ 2 = 2.5！',
          '牢记公式：平均速度 = 总路程 ÷ 总时间。',
          '总路程 = 6 + 6 = 12 千米；上山 6÷2 = 3 小时，下山 6÷3 = 2 小时，总时间 = 5 小时。所以 12 ÷ 5 = 2.4 千米/时！'
        ],
        solution: '总路程 = 6 × 2 = 12（千米），总时间 = 6 ÷ 2 + 6 ÷ 3 = 3 + 2 = 5（小时），平均速度 = 12 ÷ 5 = 2.4（千米/时）。'
      },
      {
        id: 'g4_oa_c1',
        tier: 'competition',
        title: '奥数压轴 · 四人夜行过桥',
        prompt: '深夜里，甲、乙、丙、丁四人要过一座独木桥。桥每次最多只能走 2 个人，且天黑必须带着唯一的一盏手电筒。四人单独过桥分别需要 1 分钟、2 分钟、5 分钟、10 分钟；两人结伴过桥时，耗时以较慢的那个人为准。四人全部过桥最少需要多少分钟？',
        diagramSvg: `<svg viewBox="0 0 360 76" xmlns="http://www.w3.org/2000/svg" class="math-svg">
          <rect x="2" y="2" width="356" height="72" rx="8" fill="#E6F5F1" stroke="#CBE3DC"/>
          <rect x="18" y="16" width="96" height="44" rx="6" fill="#FFFFFF" stroke="#CBE3DC"/>
          <text x="66" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">甲 1分 · 乙 2分</text>
          <text x="66" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F45D22">丙 5分 · 丁 10分</text>
          <line x1="122" y1="38" x2="238" y2="38" stroke="#1B997E" stroke-width="5" stroke-linecap="round"/>
          <text x="180" y="27" text-anchor="middle" font-size="10" font-weight="700" fill="#1B997E">独木桥（最多 2 人）</text>
          <text x="180" y="57" text-anchor="middle" font-size="9.5" fill="#2C3A36" font-weight="600">怎么避免 5 分和 10 分拖慢两次？</text>
          <rect x="246" y="16" width="96" height="44" rx="6" fill="#CBE3DC" stroke="#1B997E" stroke-dasharray="3 2"/>
          <text x="294" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2C3A36">对岸目标</text>
        </svg>`,
        answer: '17',
        acceptAnswers: ['17', '17分钟'],
        hints: [
          '如果总派 1 分钟的甲当“跑腿”分别陪 10、5、2 过桥：10 + 1 + 5 + 1 + 2 = 19 分钟。还能更少！',
          '神级思路：让最慢的两个（丙 5 分和丁 10 分）【绑在一起同时过桥】，这样 5 分钟就被 10 分钟“藏起来”了！',
          '先让甲(1)和乙(2)过去（2 分），甲(1)带手电回来（1 分）；再让丙(5)和丁(10)过去（10 分）。',
          '此时乙(2)已经在对岸，让乙(2)送手电回来（2 分），最后甲(1)和乙(2)一起过去（2 分）。总计：2 + 1 + 10 + 2 + 2 = 17 分钟！'
        ],
        solution: '最优策略（慢者结伴同行）：① 甲乙过桥（2 分）；② 甲返回送灯（1 分）；③ 丙丁过桥（10 分）；④ 乙返回送灯（2 分）；⑤ 甲乙再次过桥（2 分）。总时间 = 2 + 1 + 10 + 2 + 2 = 17（分钟），比“甲一人全程跑腿”的 19 分钟省下 2 分钟！'
      },
      {
        id: 'g4_oa_b1',
        tier: 'bilingual',
        title: 'Bilingual Challenge · Average Score',
        prompt: 'The average of three numbers is 25. Two of the numbers are 20 and 24. What is the third number?',
        zhTranslation: '三个数的平均数（average）是 25，其中两个数是 20 和 24，第三个数是多少？',
        answer: '31',
        acceptAnswers: ['31'],
        hints: [
          'Total sum of the 3 numbers = 25 × 3 = 75.',
          'Sum of the first two numbers = 20 + 24 = 44.',
          'Third number = 75 - 44 = 31.'
        ],
        solution: '三数总和 = 25 × 3 = 75，第三个数 = 75 - 20 - 24 = 31。'
      }
    ]
  }
];
