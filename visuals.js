// 零外部依赖 · 纯原生 SVG 交互式数学图解实验室（覆盖 3–6 年级全部 22 个专题）
// 护眼翡翠绿统一配色体系 · 含「动手操作指南」与「原理慢慢讲」
(function () {
  // ===== 统一护眼翡翠绿参考色板（严禁刺眼荧光色） =====
  const C = {
    bg: '#F2F7F5',
    canvas: '#F7FBF9',
    mintSoft: '#E6F5F1',
    mintTint: '#CBE3DC',
    mintMid: '#8EC9B9',
    mintStrong: '#4EA993',
    emerald: '#1B997E',
    emeraldDark: '#147A64',
    emeraldDeep: '#0F5E4D',
    coral: '#F45D22',
    coralDark: '#C94312',
    coralSoft: '#FFF1EB',
    coralBorder: '#FBCBB8',
    ink: '#1F2E2A',
    sub: '#4B635C',
    muted: '#94A8A2',
    border: '#DCEAE4',
    white: '#FFFFFF'
  };

  let activeCleanup = null;

  function unmount() {
    if (typeof activeCleanup === 'function') {
      try {
        activeCleanup();
      } catch {
        // ignore cleanup errors
      }
    }
    activeCleanup = null;
  }

  function registerCleanup(fn) {
    activeCleanup = fn;
  }

  function esc(val) {
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgFrame(height, innerSvg) {
    return `<svg viewBox="0 0 460 ${height}" xmlns="http://www.w3.org/2000/svg" class="math-svg">
      <rect x="4" y="4" width="452" height="${height - 8}" rx="12" fill="${C.canvas}" stroke="${C.mintTint}" stroke-width="1.5"/>
      ${innerSvg}
    </svg>`;
  }

  // ===== 统一实验室外壳：操作指南 + 控件 + 画布 + 公式条 + 原理讲解 =====
  function renderLabShell(container, opts) {
    const guides = Array.isArray(opts.guides) ? opts.guides : [];
    const explains = Array.isArray(opts.explains) ? opts.explains : [];

    const guideHtml = guides.length
      ? `<div class="lab-guide-box">
          <div class="lab-guide-title">👆 小朋友这样动手做实验</div>
          <ol class="lab-guide-list">
            ${guides.map((g) => `<li>${g}</li>`).join('')}
          </ol>
        </div>`
      : '';

    const explainHtml = explains.length
      ? `<div class="lab-explain-box">
          <div class="lab-explain-title">📖 原理慢慢讲（一看就懂）</div>
          <ol class="lab-explain-list">
            ${explains.map((e) => `<li>${e}</li>`).join('')}
          </ol>
        </div>`
      : '';

    container.innerHTML = `
      ${guideHtml}
      ${opts.controlsHtml || ''}
      <div class="visual-svg-wrap" data-slot="svg">${opts.bodyHtml || ''}</div>
      <div class="visual-formula-bar" data-slot="formula">${opts.formulaHtml || ''}</div>
      ${opts.extraHtml || ''}
      ${explainHtml}
    `;
  }

  // 辅助：创建分步小数/分数渲染（分子-横线-分母）
  function svgFrac(cx, cy, num, den, color, numSize) {
    const fs = numSize || 11.5;
    const w = Math.max(16, Math.max(String(num).length, String(den).length) * (fs * 0.72) + 8);
    return `<g fill="${color}" font-weight="700" text-anchor="middle">
      <text x="${cx}" y="${cy - 4}" font-size="${fs}">${esc(num)}</text>
      <line x1="${cx - w / 2}" y1="${cy}" x2="${cx + w / 2}" y2="${cy}" stroke="${color}" stroke-width="1.6"/>
      <text x="${cx}" y="${cy + fs + 2}" font-size="${fs}">${esc(den)}</text>
    </g>`;
  }

  // ===== 1. 三年级 · 混合运算与巧算速算：基准数 100 柱状图 + 一键削峰填谷 =====
  function renderG3Calc(container) {
    const scores = [98, 103, 101, 97, 101];
    const names = ['甲', '乙', '丙', '丁', '戊'];
    const base = 100;
    let leveled = false;

    const draw = () => {
      const topY = 28;
      const chartH = 108;
      const zeroY = topY + chartH;
      const scale = 3.0;
      const minVal = 72;
      const yOf = (val) => zeroY - (val - minVal) * scale;
      const baseLineY = yOf(base);

      const bars = scores.map((v, i) => {
        const diff = v - base;
        const cx = 66 + i * 76;
        const bw = 44;
        const x = cx - bw / 2;

        let overlay = '';
        if (!leveled) {
          if (diff > 0) {
            const extraH = diff * scale;
            overlay = `<rect x="${x}" y="${yOf(v)}" width="${bw}" height="${extraH}" rx="4" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1"/>
                       <text x="${cx}" y="${yOf(v) - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.emeraldDark}">+${diff}</text>`;
          } else if (diff < 0) {
            const gapH = Math.abs(diff) * scale;
            overlay = `<rect x="${x}" y="${baseLineY}" width="${bw}" height="${gapH}" rx="3" fill="${C.coralSoft}" stroke="${C.coral}" stroke-width="1.5" stroke-dasharray="4 3"/>
                       <text x="${cx}" y="${baseLineY - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.coral}">${diff}</text>`;
          }
        } else {
          overlay = `<text x="${cx}" y="${baseLineY - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.emeraldDark}">100 ✓</text>`;
        }

        const fillMain = leveled ? C.emerald : (diff < 0 ? C.mintMid : C.mintSoft);
        const mainTop = leveled ? baseLineY : (diff > 0 ? baseLineY : yOf(v));
        const mainH = zeroY - mainTop;

        return `
          <rect x="${x}" y="${mainTop}" width="${bw}" height="${mainH}" rx="4" fill="${fillMain}" stroke="${C.emeraldDark}" stroke-width="1.15" opacity="${leveled ? 0.92 : 1}"/>
          ${overlay}
          <text x="${cx}" y="${zeroY + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">${names[i]}</text>
          <text x="${cx}" y="${zeroY + 33}" text-anchor="middle" font-size="11" fill="${C.sub}">${leveled ? 100 : v}下</text>
        `;
      }).join('');

      renderLabShell(container, {
        guides: [
          '第 1 步：先点<strong>「原始成绩」</strong>，观察谁比橙色虚线（基准线 100）高（深绿块），谁比 100 矮（暖橙虚线缺口）。',
          '第 2 步：再点<strong>「一键削峰填谷」</strong>，看看多出的小绿块能不能刚好把缺口填平。',
          '第 3 步：记一记下面 3 张「凑整好朋友小卡」，做计算题时先找好朋友牵手！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${leveled ? '' : 'active'}" id="g3c-raw">原始成绩</button>
            <button type="button" class="visual-btn primary ${leveled ? 'active' : ''}" id="g3c-level">✨ 一键削峰填谷（移多补少）</button>
          </div>
        `,
        bodyHtml: svgFrame(186, `
          <line x1="28" y1="${zeroY}" x2="432" y2="${zeroY}" stroke="${C.muted}" stroke-width="1.5"/>
          <line x1="28" y1="${baseLineY}" x2="432" y2="${baseLineY}" stroke="${C.coral}" stroke-width="1.8" stroke-dasharray="6 4"/>
          <text x="430" y="${baseLineY - 22}" text-anchor="end" font-size="10.5" font-weight="800" fill="${C.coral}">基准线 = 100</text>
          ${bars}
        `),
        formulaHtml: leveled
          ? '多出总和：<strong>(+3 + 1 + 1) = +5</strong>　正好填满缺口：<strong>(−2 − 3) = −5</strong>　→　5 人齐平：<strong>100 × 5 = 500</strong>（下）！'
          : '比基准线 100 多的（深绿 <strong>+5</strong>）和少的（暖橙虚线 <strong>−5</strong>）正等着你点「一键削峰填谷」！',
        extraHtml: `
          <div class="visual-mini-cards">
            <div class="visual-mini-card"><span>好朋友①</span><strong>25 × 4 = 100</strong></div>
            <div class="visual-mini-card"><span>好朋友②</span><strong>125 × 8 = 1000</strong></div>
            <div class="visual-mini-card"><span>凑整拆数</span><strong>199 + 1 = 200</strong></div>
          </div>
        `,
        explains: [
          '<strong>为什么能这样做？</strong>总和不会因为“把高出来的借给矮的”而改变。先按每人 100 算，再只算“多了几、少了几”，数字一下子变小，口算又快又准。',
          '<strong>生活小比喻：</strong>就像 5 个小朋友排队分积木，把高的上面多出的几块搬到矮的头上，最后大家一般高，直接乘人数就行。',
          '<strong>做题防踩坑口诀：</strong>「先找基准整十整百，多加少减别忘符号；搬完之后核对人数，最后乘几别漏掉！」'
        ]
      });

      container.querySelector('#g3c-raw').addEventListener('click', () => { leveled = false; draw(); });
      container.querySelector('#g3c-level').addEventListener('click', () => { leveled = true; draw(); });
    };

    draw();
  }

  // ===== 2. 三年级 · 乘除法与和差倍问题：新加坡线段图交互构建器 =====
  function renderG3SumDiff(container) {
    let mode = 'sum'; // 'sum' | 'diff'
    let k = 3;
    let unit = 12;

    const buildSvgAndFormula = () => {
      const totalVal = mode === 'sum' ? unit * (k + 1) : unit * (k - 1);
      const segW = Math.min(50, Math.floor(235 / k));
      const startX = 96;

      let broSegs = '';
      for (let i = 0; i < k; i++) {
        const isExtra = mode === 'diff' && i >= 1;
        const fill = isExtra ? C.coral : C.emerald;
        const stroke = isExtra ? C.coralDark : C.emeraldDark;
        broSegs += `<rect x="${startX + i * (segW + 4)}" y="68" width="${segW}" height="24" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
                    <text x="${startX + i * (segW + 4) + segW / 2}" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="${C.white}">${unit}</text>`;
      }

      const endX = startX + k * (segW + 4) - 4;
      let annotation = '';
      if (mode === 'sum') {
        const bx = Math.max(endX + 16, 290);
        annotation = `
          <path d="M ${bx} 28 L ${bx + 10} 28 L ${bx + 10} 92 L ${bx} 92" fill="none" stroke="${C.emeraldDark}" stroke-width="2"/>
          <text x="${bx + 18}" y="55" font-size="12" font-weight="700" fill="${C.emeraldDark}">共 ${k + 1} 份</text>
          <text x="${bx + 18}" y="74" font-size="13.5" font-weight="800" fill="${C.coral}">${totalVal} 张</text>
        `;
      } else {
        const extraStart = startX + segW + 4;
        annotation = `
          <path d="M ${extraStart} 100 L ${extraStart} 108 L ${endX} 108 L ${endX} 100" fill="none" stroke="${C.coral}" stroke-width="2"/>
          <text x="${(extraStart + endX) / 2}" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="${C.coralDark}">多出 ${k - 1} 份 = 差 ${totalVal} 张</text>
        `;
      }

      const svg = svgFrame(144, `
        <text x="86" y="44" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.ink}">弟弟 (1份)</text>
        <rect x="${startX}" y="28" width="${segW}" height="24" rx="5" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1.2"/>
        <text x="${startX + segW / 2}" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="${C.white}">${unit}</text>
        <text x="86" y="84" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.ink}">哥哥 (${k}份)</text>
        ${broSegs}
        ${annotation}
      `);

      const formula = mode === 'sum'
        ? `和倍公式：1 份（弟弟）= 总和 ÷ (倍数 + 1) = <strong>${totalVal} ÷ (${k} + 1) = ${unit}</strong>　→　哥哥 = <strong>${unit} × ${k} = ${unit * k}</strong>`
        : `差倍公式：1 份（弟弟）= 差 ÷ (倍数 − 1) = <strong>${totalVal} ÷ (${k} − 1) = ${unit}</strong>　→　哥哥 = <strong>${unit} × ${k} = ${unit * k}</strong>`;

      return { svg, formula };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g3sd-k-val').textContent = `${k} 倍`;
      container.querySelector('#g3sd-u-val').textContent = `${unit} 张`;
    };

    const draw = () => {
      const { svg, formula } = buildSvgAndFormula();
      renderLabShell(container, {
        guides: [
          '第 1 步：点<strong>「和倍模型」</strong>或<strong>「差倍模型」</strong>，看清题目给的是「总数」还是「多出多少」。',
          '第 2 步：拖动<strong>「倍数 k」</strong>滑块，数一数一共有几份（和倍）或橙色多出几份（差倍）。',
          '第 3 步：拖动<strong>「1 份数量」</strong>滑块，观察总和和差值如何跟着成倍变化。'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${mode === 'sum' ? 'active' : ''}" id="g3sd-sum">和倍模型（+1）</button>
            <button type="button" class="visual-btn ${mode === 'diff' ? 'active' : ''}" id="g3sd-diff">差倍模型（−1）</button>
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row">
              <span>倍数 k：<strong id="g3sd-k-val">${k} 倍</strong></span>
              <input type="range" id="g3sd-k" min="2" max="5" step="1" value="${k}" />
            </label>
            <label class="visual-slider-row">
              <span>1 份数量：<strong id="g3sd-u-val">${unit} 张</strong></span>
              <input type="range" id="g3sd-u" min="6" max="24" step="2" value="${unit}" />
            </label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么先求 1 份？</strong>只要画成同样长度的小线段，总数就是「所有份数加起来」，差就是「多出来的几份」，用除法就能一眼算出 1 份是多少。',
          '<strong>生活小比喻：</strong>把哥哥的糖按弟弟一样的大小装进袋子里，弟弟 1 袋，哥哥 3 袋。合起来是 4 袋（和倍），多出来的是 2 袋（差倍）。',
          '<strong>做题防踩坑口诀：</strong>「和倍除以倍数加 1，差倍除以倍数减 1；算出 1 份是小数，别忘乘倍数求大数！」'
        ]
      });

      container.querySelector('#g3sd-sum').addEventListener('click', () => { mode = 'sum'; draw(); });
      container.querySelector('#g3sd-diff').addEventListener('click', () => { mode = 'diff'; draw(); });
      container.querySelector('#g3sd-k').addEventListener('input', (e) => { k = Number(e.target.value); update(); });
      container.querySelector('#g3sd-u').addEventListener('input', (e) => { unit = Number(e.target.value); update(); });
    };

    draw();
  }

  // ===== 3. 三年级 · 周期规律与年月日推算：彩珠周期分组与余数定位器 =====
  function renderG3Cycle(container) {
    let targetN = 15;
    const colors = [
      { name: '深翠', fill: C.emeraldDark },
      { name: '柔荷', fill: C.mintStrong },
      { name: '暖橙', fill: C.coral },
      { name: '青灰', fill: C.sub }
    ];

    const buildSvgAndFormula = () => {
      const totalShow = Math.max(24, Math.ceil(targetN / 4) * 4);
      const rows = Math.ceil(totalShow / 12);
      const q = Math.floor(targetN / 4);
      const rem = targetN % 4;
      const hitIdx = rem === 0 ? 3 : rem - 1;
      const hitColor = colors[hitIdx];

      const svgH = 38 + rows * 54;
      let items = '';
      for (let idx = 0; idx < totalShow; idx++) {
        const num = idx + 1;
        const gIdx = Math.floor(idx / 4);
        const posInGroup = idx % 4;
        const row = Math.floor(gIdx / 3);
        const colGroup = gIdx % 3;
        const gx = 22 + colGroup * 142;
        const gy = 26 + row * 54;

        if (posInGroup === 0) {
          items += `<rect x="${gx}" y="${gy}" width="132" height="36" rx="18" fill="${C.white}" stroke="${C.mintTint}" stroke-dasharray="4 3" stroke-width="1.3"/>
                    <text x="${gx + 66}" y="${gy - 5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.sub}">第 ${gIdx + 1} 组</text>`;
        }

        const cx = gx + 19 + posInGroup * 31;
        const cy = gy + 18;
        const c = colors[posInGroup];
        const isHit = num === targetN;

        items += `
          ${isHit ? `<circle cx="${cx}" cy="${cy}" r="15.5" fill="none" stroke="${C.coral}" stroke-width="2.6"/>` : ''}
          <circle cx="${cx}" cy="${cy}" r="11.5" fill="${c.fill}" opacity="${num <= targetN ? 1 : 0.28}"/>
          <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="${C.white}">${num}</text>
        `;
      }

      const formula = `<strong>${targetN} ÷ 4 = ${q}（完整组）…… 余数 ${rem}</strong> → ` + (
        rem === 0
          ? `<strong style="color:${C.coral}">余数为 0，刚好排完，取每组最后一个</strong> → <strong>${hitColor.name}珠</strong>`
          : `取下一组的第 <strong>${rem}</strong> 颗 → <strong>${hitColor.name}珠</strong>`
      );

      return { svg: svgFrame(svgH, items), formula };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g3cy-n-val').textContent = `第 ${targetN} 颗彩珠`;
    };

    const { svg, formula } = buildSvgAndFormula();
    renderLabShell(container, {
      guides: [
        '第 1 步：观察虚线框，每 <strong>4 颗</strong>（深翠、柔荷、暖橙、青灰）重复排成 1 组。',
        '第 2 步：拖动滑块把目标移到 <strong>12、16、20</strong>，看一看「余数是 0」时橙圈落在哪一颗。',
        '第 3 步：再拖到 <strong>15</strong> 或 <strong>23</strong>，用「总数 ÷ 4」心算余数，验证是否和图上一致！'
      ],
      controlsHtml: `
        <div class="visual-controls">
          <label class="visual-slider-row" style="width:100%;">
            <span>定位目标：<strong id="g3cy-n-val">第 ${targetN} 颗彩珠</strong>（周期 = 深翠 → 柔荷 → 暖橙 → 青灰，共 4 颗）</span>
            <input type="range" id="g3cy-n" min="1" max="36" step="1" value="${targetN}" />
          </label>
        </div>
      `,
      bodyHtml: svg,
      formulaHtml: formula,
      explains: [
        '<strong>为什么看余数就够了？</strong>前面完整的好几组长得一模一样，不管有 3 组还是 100 组都不影响顺序；决定颜色的只有最后“没凑满一组”的那几颗。',
        '<strong>生活小比喻：</strong>就像星期一到星期日 7 天一个轮回，过 70 天还是今天，只看多出来的零头几天。',
        '<strong>做题防踩坑口诀：</strong>「先数清 1 组有几个，总数除以每组数；余 1 就是第 1 个，没有余数看末尾！」'
      ]
    });

    container.querySelector('#g3cy-n').addEventListener('input', (e) => {
      targetN = Number(e.target.value);
      update();
    });
  }

  // ===== 4. 三年级 · 周长与面积的巧算：魔法平移周长演示 =====
  function renderG3Geo(container) {
    let shape = 'stair'; // 'stair' | 'notch'
    let progress = 0;
    let timer = null;

    const stopAnim = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    registerCleanup(stopAnim);

    const buildSvgAndFormula = () => {
      const t = progress / 100;
      let inner = '';
      let formula = '';

      if (shape === 'stair') {
        const shiftRight = (220 - 130) * t;
        const shiftUp = (72 - 24) * t;
        inner = `
          <path d="M 40 124 L 40 24 L 130 24 L 130 72 L 220 72 L 220 124 Z" fill="${C.mintSoft}" stroke="${C.emerald}" stroke-width="2"/>
          <rect x="40" y="24" width="180" height="100" fill="none" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="5 4"/>
          <line x1="${130 + shiftRight}" y1="24" x2="${130 + shiftRight}" y2="72" stroke="${C.coral}" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="130" y1="${72 - shiftUp}" x2="220" y2="${72 - shiftUp}" stroke="${C.emeraldDark}" stroke-width="3.6" stroke-linecap="round"/>
          <text x="248" y="52" font-size="13" font-weight="800" fill="${C.ink}">楼梯形：周长完全不变</text>
          <text x="248" y="76" font-size="12" fill="${C.coralDark}">橙竖边向右移，补齐右边</text>
          <text x="248" y="97" font-size="12" fill="${C.emeraldDark}">绿横边向上移，补齐上边</text>
          <text x="248" y="119" font-size="11.5" font-weight="700" fill="${C.sub}">结果 = 完整大长方形周长</text>
        `;
        formula = `楼梯形平移进度 <strong>${progress}%</strong>：内侧折线平移后刚好拼成大长方形外框，<strong>周长一厘米也没变</strong>！`;
      } else {
        const bottomShift = (66 - 26) * t;
        inner = `
          <path d="M 40 126 L 40 26 L 106 26 L 106 66 L 154 66 L 154 26 L 220 26 L 220 126 Z" fill="${C.mintSoft}" stroke="${C.emerald}" stroke-width="2"/>
          <line x1="106" y1="26" x2="154" y2="26" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="106" y1="${66 - bottomShift}" x2="154" y2="${66 - bottomShift}" stroke="${C.emeraldDark}" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="106" y1="26" x2="106" y2="66" stroke="${C.coral}" stroke-width="3.6"/>
          <line x1="154" y1="26" x2="154" y2="66" stroke="${C.coral}" stroke-width="3.6"/>
          <text x="248" y="52" font-size="13" font-weight="800" fill="${C.ink}">凹字形：周长会变长！</text>
          <text x="248" y="76" font-size="12" fill="${C.emeraldDark}">绿底边上移，补齐顶部缺口</text>
          <text x="248" y="97" font-size="12" font-weight="700" fill="${C.coral}">多出左右 2 条橙竖边</text>
          <text x="248" y="119" font-size="11.5" font-weight="700" fill="${C.sub}">周长 = 原周长 + 2 × 凹深</text>
        `;
        formula = `凹字形平移进度 <strong>${progress}%</strong>：绿边补回缺口后，左右仍<strong>多出 2 条橙色竖边</strong>！新周长 = 原长方形周长 + 2 × 凹槽深度。`;
      }

      return { svg: svgFrame(150, inner), formula };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g3g-p-val').textContent = `${progress}%`;
      const btn = container.querySelector('#g3g-anim');
      if (btn) btn.textContent = progress >= 100 ? '↺ 还原位置' : '🪄 一键平移演示';
      const range = container.querySelector('#g3g-range');
      if (range && Number(range.value) !== progress) range.value = String(progress);
    };

    const draw = () => {
      const { svg, formula } = buildSvgAndFormula();
      renderLabShell(container, {
        guides: [
          '第 1 步：在<strong>「楼梯形」</strong>下点<strong>「一键平移演示」</strong>，看橙竖边和绿横边怎么拼回完整大长方形。',
          '第 2 步：切换到<strong>「凹字形」</strong>，再慢慢拖动进度滑块到 100%。',
          '第 3 步：数一数凹字形补齐顶边后，还有哪几条<strong>暖橙色边</strong>没有被消掉？'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${shape === 'stair' ? 'active' : ''}" id="g3g-stair">楼梯形（不变）</button>
            <button type="button" class="visual-btn ${shape === 'notch' ? 'active' : ''}" id="g3g-notch">凹字形（多两边）</button>
            <button type="button" class="visual-btn primary" id="g3g-anim">${progress >= 100 ? '↺ 还原位置' : '🪄 一键平移演示'}</button>
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row" style="width:100%;">
              <span>平移进度：<strong id="g3g-p-val">${progress}%</strong></span>
              <input type="range" id="g3g-range" min="0" max="100" step="2" value="${progress}" />
            </label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么能平移？</strong>周长只关心“绕一圈一共多长”，把一段线段平行推到另一处，它的长度一点没变。',
          '<strong>生活小比喻：</strong>楼梯形就像把长方形纸的右上角往里“压折”下去，折进去的边长度没丢；凹字形则是往里“挖了个坑”，坑的左右两面壁是多出来的路。',
          '<strong>做题防踩坑口诀：</strong>「角上挖掉周长不变，中间挖凹多加两边；面积一定会变小，周长千万别混淆！」'
        ]
      });

      container.querySelector('#g3g-stair').addEventListener('click', () => { stopAnim(); shape = 'stair'; progress = 0; draw(); });
      container.querySelector('#g3g-notch').addEventListener('click', () => { stopAnim(); shape = 'notch'; progress = 0; draw(); });
      container.querySelector('#g3g-range').addEventListener('input', (e) => { stopAnim(); progress = Number(e.target.value); update(); });
      container.querySelector('#g3g-anim').addEventListener('click', () => {
        stopAnim();
        if (progress >= 100) {
          progress = 0;
          update();
          return;
        }
        timer = setInterval(() => {
          progress = Math.min(100, progress + 5);
          update();
          if (progress >= 100) stopAnim();
        }, 30);
      });
    };

    draw();
  }

  // ===== 5. 三年级 · 植树间隔与重叠（容斥）：双标签实验室 =====
  function renderG3IntervalVenn(container) {
    let tab = 'venn';
    let countA = 22;
    let countB = 18;
    let both = 6;
    let treeMode = 'both';

    const buildVenn = () => {
      const maxBoth = Math.min(countA, countB);
      if (both > maxBoth) both = maxBoth;
      const onlyA = countA - both;
      const onlyB = countB - both;
      const total = countA + countB - both;
      const sep = both === 0 ? 112 : Math.max(48, 86 - (both / Math.max(1, maxBoth)) * 32);
      const cxA = 136 - sep / 2 + 24;
      const cxB = cxA + sep;

      const svg = svgFrame(152, `
        <circle cx="${cxA}" cy="76" r="50" fill="${C.emerald}" fill-opacity="0.26" stroke="${C.emerald}" stroke-width="2"/>
        <circle cx="${cxB}" cy="76" r="50" fill="${C.sub}" fill-opacity="0.22" stroke="${C.sub}" stroke-width="2"/>
        <text x="${cxA - 28}" y="70" text-anchor="middle" font-size="10.5" fill="${C.emeraldDeep}" font-weight="700">只报A</text>
        <text x="${cxA - 28}" y="89" text-anchor="middle" font-size="15" fill="${C.emeraldDeep}" font-weight="800">${onlyA}</text>
        <text x="${(cxA + cxB) / 2}" y="70" text-anchor="middle" font-size="10" fill="${C.coralDark}" font-weight="700">重叠</text>
        <text x="${(cxA + cxB) / 2}" y="89" text-anchor="middle" font-size="15" fill="${C.coral}" font-weight="800">${both}</text>
        <text x="${cxB + 28}" y="70" text-anchor="middle" font-size="10.5" fill="${C.ink}" font-weight="700">只报B</text>
        <text x="${cxB + 28}" y="89" text-anchor="middle" font-size="15" fill="${C.ink}" font-weight="800">${onlyB}</text>
        <text x="364" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="${C.ink}">容斥原理核心</text>
        <text x="364" y="78" text-anchor="middle" font-size="11.5" fill="${C.sub}">中间重叠的人数了 2 次</text>
        <text x="364" y="102" text-anchor="middle" font-size="12.5" font-weight="800" fill="${C.coral}">所以必须减掉 1 次！</text>
      `);
      const formula = `总数 = A + B − 重叠 = <strong>${countA} + ${countB} − ${both} = ${total} 人</strong>（也可三块相加：${onlyA} + ${both} + ${onlyB} = ${total}）`;
      return { svg, formula };
    };

    const updateVenn = () => {
      const maxBoth = Math.min(countA, countB);
      const bothInput = container.querySelector('#g3iv-both');
      if (bothInput) {
        bothInput.max = String(maxBoth);
        if (both > maxBoth) {
          both = maxBoth;
          bothInput.value = String(both);
        }
      }
      const { svg, formula } = buildVenn();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g3iv-a-val').textContent = `${countA} 人`;
      container.querySelector('#g3iv-b-val').textContent = `${countB} 人`;
      container.querySelector('#g3iv-both-val').textContent = `${both} 人`;
    };

    const draw = () => {
      if (tab === 'venn') {
        const maxBoth = Math.min(countA, countB);
        const { svg, formula } = buildVenn();
        renderLabShell(container, {
          guides: [
            '第 1 步：拖动<strong>「A 组」</strong>和<strong>「B 组」</strong>人数滑块，观察两个圈的大小关系。',
            '第 2 步：把<strong>「重叠人数」</strong>滑块拉到 0，再拉大，看两个圈怎样越靠越近、重叠区越来越大。',
            '第 3 步：验证公式：<code>只A + 重叠 + 只B</code> 和 <code>A + B − 重叠</code> 是不是永远一样！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn active" id="g3iv-t1">韦恩图容斥实验室</button>
              <button type="button" class="visual-btn" id="g3iv-t2">植树与锯木头模型</button>
            </div>
            <div class="visual-controls">
              <label class="visual-slider-row"><span>A 组人数：<strong id="g3iv-a-val">${countA} 人</strong></span><input type="range" id="g3iv-a" min="8" max="30" value="${countA}" /></label>
              <label class="visual-slider-row"><span>B 组人数：<strong id="g3iv-b-val">${countB} 人</strong></span><input type="range" id="g3iv-b" min="8" max="30" value="${countB}" /></label>
              <label class="visual-slider-row"><span>重叠人数：<strong id="g3iv-both-val">${both} 人</strong></span><input type="range" id="g3iv-both" min="0" max="${maxBoth}" value="${both}" /></label>
            </div>
          `,
          bodyHtml: svg,
          formulaHtml: formula,
          explains: [
            '<strong>为什么不能直接 A + B？</strong>既参加 A 又参加 B 的同学，在 A 队里报了一次名，在 B 队里又报了一次名，直接相加就把他们算了两遍！',
            '<strong>生活小比喻：</strong>把两把短尺子叠着接在一起测量，总长度一定比两把尺子之和短，短掉的正好是中间叠起来的那一截。',
            '<strong>做题防踩坑口诀：</strong>「两队合并先相加，重复部分减一次；既不也不单独算，画两个圈最清楚！」'
          ]
        });
        container.querySelector('#g3iv-t2').addEventListener('click', () => { tab = 'tree'; draw(); });
        container.querySelector('#g3iv-a').addEventListener('input', (e) => { countA = Number(e.target.value); updateVenn(); });
        container.querySelector('#g3iv-b').addEventListener('input', (e) => { countB = Number(e.target.value); updateVenn(); });
        container.querySelector('#g3iv-both').addEventListener('input', (e) => { both = Number(e.target.value); updateVenn(); });
      } else {
        let scene = '';
        let formula = '';
        if (treeMode === 'both') {
          const xs = [64, 147, 230, 313, 396];
          const trees = xs.map((x, i) => `
            <rect x="${x - 4}" y="70" width="8" height="24" rx="2" fill="${C.sub}"/>
            <circle cx="${x}" cy="57" r="18" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1.5"/>
            <text x="${x}" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.white}">树${i + 1}</text>
          `).join('');
          const gaps = [0, 1, 2, 3].map((i) => {
            const mx = (xs[i] + xs[i + 1]) / 2;
            return `<path d="M ${xs[i] + 6} 102 L ${xs[i] + 6} 110 L ${xs[i + 1] - 6} 110 L ${xs[i + 1] - 6} 102" fill="none" stroke="${C.coral}" stroke-width="1.8"/>
                    <text x="${mx}" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="${C.coralDark}">间隔 ${i + 1}</text>`;
          }).join('');
          scene = `<line x1="40" y1="94" x2="420" y2="94" stroke="${C.muted}" stroke-width="2.5"/>${trees}${gaps}`;
          formula = '两端都栽（像 5 根手指 4 个空）：<strong>棵数 = 间隔数 + 1</strong>（5 棵树，4 个间隔）。';
        } else if (treeMode === 'saw') {
          scene = `
            <rect x="46" y="64" width="368" height="30" rx="8" fill="${C.mintSoft}" stroke="${C.emeraldDark}" stroke-width="2"/>
            ${[138, 230, 322].map((x, i) => `
              <line x1="${x}" y1="42" x2="${x}" y2="112" stroke="${C.coral}" stroke-width="3" stroke-dasharray="5 3"/>
              <text x="${x}" y="35" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.coral}">第${i + 1}刀</text>
            `).join('')}
            ${[92, 184, 276, 368].map((x, i) => `
              <text x="${x}" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">第 ${i + 1} 段</text>
            `).join('')}
            <text x="230" y="130" text-anchor="middle" font-size="11.5" fill="${C.sub}" font-weight="600">锯 3 刀就能得到 4 段（两头本来就是断开的，不用锯！）</text>
          `;
          formula = '锯木头 / 爬楼梯：<strong>次数 = 段数 − 1</strong>（锯成 4 段只需锯 3 刀；从 1 楼到 4 楼只爬 3 层楼梯！）。';
        } else {
          const pts = [0, 1, 2, 3, 4].map((i) => {
            const ang = (i * 2 * Math.PI) / 5 - Math.PI / 2;
            return { x: 162 + 48 * Math.cos(ang), y: 78 + 48 * Math.sin(ang) };
          });
          scene = `
            <circle cx="162" cy="78" r="48" fill="${C.mintSoft}" stroke="${C.emerald}" stroke-width="3" stroke-dasharray="6 4"/>
            ${pts.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="11" fill="${C.emeraldDark}"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.white}">${i + 1}</text>`).join('')}
            <text x="252" y="62" font-size="13" font-weight="800" fill="${C.ink}">封闭环形（池塘一圈）</text>
            <text x="252" y="86" font-size="12" fill="${C.sub}">首尾相连：5 棵树正好把圈</text>
            <text x="252" y="108" font-size="12.5" font-weight="800" fill="${C.coral}">分成 5 个间隔（棵数 = 段数）</text>
          `;
          formula = '封闭环形（池塘 / 花坛四周）：<strong>棵数 = 间隔数</strong>（不用 +1 也不用 −1！）。';
        }

        renderLabShell(container, {
          guides: [
            '第 1 步：依次点击<strong>「两端都栽」「锯木头」「封闭环形」</strong>三种经典场景。',
            '第 2 步：每次都先数<strong>点（树 / 刀）</strong>有几个，再数<strong>空（间隔 / 段）</strong>有几个。',
            '第 3 步：记住它们的差别：只有「两端都栽」+1，「锯木头/爬楼梯」−1，「围成圈」刚刚好相等！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn" id="g3iv-t1">韦恩图容斥实验室</button>
              <button type="button" class="visual-btn active" id="g3iv-t2">植树与锯木头模型</button>
            </div>
            <div class="visual-toolbar">
              <button type="button" class="visual-btn ${treeMode === 'both' ? 'active' : ''}" id="g3tr-both">两端都栽（+1）</button>
              <button type="button" class="visual-btn ${treeMode === 'saw' ? 'active' : ''}" id="g3tr-saw">锯木头（−1）</button>
              <button type="button" class="visual-btn ${treeMode === 'ring' ? 'active' : ''}" id="g3tr-ring">封闭环形（=）</button>
            </div>
          `,
          bodyHtml: svgFrame(148, scene),
          formulaHtml: formula,
          explains: [
            '<strong>为什么会有 +1、−1 和相等？</strong>全看“起点和终点”有没有放东西！两头都放就多 1；两头都不放就少 1；首尾连成圈，一棵树对应一段空，不多也不少。',
            '<strong>生活小比喻：</strong>伸出你的 1 只手：5 根手指（两端都栽）之间只有 4 个指缝。',
            '<strong>做题防踩坑口诀：</strong>「先求间隔总长度，再看两头种不种；爬楼减 1 别忘掉，绕圈不加也不减！」'
          ]
        });
        container.querySelector('#g3iv-t1').addEventListener('click', () => { tab = 'venn'; draw(); });
        container.querySelector('#g3tr-both').addEventListener('click', () => { treeMode = 'both'; draw(); });
        container.querySelector('#g3tr-saw').addEventListener('click', () => { treeMode = 'saw'; draw(); });
        container.querySelector('#g3tr-ring').addEventListener('click', () => { treeMode = 'ring'; draw(); });
      }
    };

    draw();
  }

  // ===== 6. 三年级 · 分数初步与等量代换推理：魔法天平 & 24 块巧克力 =====
  function renderG3FracLogic(container) {
    let tab = 'scale';
    let step = 0;
    let fracFilter = 'all';

    const draw = () => {
      if (tab === 'scale') {
        let rightContent = '';
        let formula = '';
        if (step === 0) {
          rightContent = `<text x="325" y="74" text-anchor="middle" font-size="14" font-weight="800" fill="${C.coral}">？克</text>`;
          formula = '已知：<strong>1 西瓜 = 2 哈密瓜</strong>，<strong>1 哈密瓜 = 4 苹果</strong>，1 苹果 = 200 克。点步骤按钮把右边逐步换成苹果！';
        } else if (step === 1) {
          rightContent = `
            <circle cx="300" cy="68" r="19" fill="${C.mintTint}" stroke="${C.emeraldDark}" stroke-width="1.8"/>
            <text x="300" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.ink}">哈密瓜</text>
            <circle cx="350" cy="68" r="19" fill="${C.mintTint}" stroke="${C.emeraldDark}" stroke-width="1.8"/>
            <text x="350" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.ink}">哈密瓜</text>
          `;
          formula = '第 1 步代换：<strong>1 个西瓜 = 2 个哈密瓜</strong>（天平依然稳稳平衡！）。';
        } else {
          rightContent = Array.from({ length: 8 }).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const ax = 279 + col * 30;
            const ay = row === 0 ? 52 : 76;
            return `<circle cx="${ax}" cy="${ay}" r="11.5" fill="${C.coral}" stroke="${C.coralDark}" stroke-width="1.2"/>
                    <text x="${ax}" y="${ay + 3.5}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${C.white}">200</text>`;
          }).join('');
          formula = '第 2 步代换：<strong>2 个哈密瓜 = 2 × 4 = 8 个苹果</strong> → 西瓜重量 = <strong>8 × 200 = 1600 克</strong>！';
        }

        renderLabShell(container, {
          guides: [
            '第 1 步：先看左盘放着 1 个大西瓜，点<strong>「第 1 步：换 2 哈密瓜」</strong>看看天平平不平。',
            '第 2 步：再点<strong>「第 2 步：换 8 苹果」</strong>，把每个哈密瓜再拆成 4 个小苹果。',
            '第 3 步：数一数右盘一共几个苹果，乘上 200 克就是西瓜的重量！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn active" id="g3fl-t1">魔法天平代换</button>
              <button type="button" class="visual-btn" id="g3fl-t2">24 块巧克力分数图</button>
            </div>
            <div class="visual-toolbar">
              <button type="button" class="visual-btn ${step === 0 ? 'active' : ''}" id="g3sc-0">原状态：1 西瓜</button>
              <button type="button" class="visual-btn ${step === 1 ? 'active' : ''}" id="g3sc-1">第 1 步：换 2 哈密瓜</button>
              <button type="button" class="visual-btn ${step === 2 ? 'active' : ''}" id="g3sc-2">第 2 步：换 8 苹果</button>
            </div>
          `,
          bodyHtml: svgFrame(148, `
            <polygon points="230,98 212,130 248,130" fill="${C.muted}"/>
            <line x1="80" y1="96" x2="380" y2="96" stroke="${C.sub}" stroke-width="5" stroke-linecap="round"/>
            <line x1="90" y1="92" x2="180" y2="92" stroke="${C.ink}" stroke-width="2.6"/>
            <circle cx="135" cy="66" r="26" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="2"/>
            <text x="135" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="${C.white}">西瓜</text>
            <line x1="262" y1="92" x2="388" y2="92" stroke="${C.ink}" stroke-width="2.6"/>
            ${rightContent}
            <text x="230" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="${C.ink}">等量代换天平（左右重量相等）</text>
          `),
          formulaHtml: formula,
          explains: [
            '<strong>为什么可以一步步换？</strong>只要换上去的东西和原来的东西“一样重”，天平就永远不会歪，这就是大名鼎鼎的<strong>等量代换</strong>。',
            '<strong>生活小比喻：</strong>就像拿 1 张 10 元纸币换 2 张 5 元，再换成 10 个 1 元硬币，钱的总数一点也没变！',
            '<strong>做题防踩坑口诀：</strong>「找准中间搭桥量，从大往小依次换；乘几倍别漏算，最后验证看平衡！」'
          ]
        });
        container.querySelector('#g3fl-t2').addEventListener('click', () => { tab = 'choc'; draw(); });
        container.querySelector('#g3sc-0').addEventListener('click', () => { step = 0; draw(); });
        container.querySelector('#g3sc-1').addEventListener('click', () => { step = 1; draw(); });
        container.querySelector('#g3sc-2').addEventListener('click', () => { step = 2; draw(); });
      } else {
        let cells = '';
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 6; c++) {
            const idx = r * 6 + c;
            const grp = idx < 8 ? 'bro' : (idx < 14 ? 'sis' : 'left');
            const colorMap = {
              bro: C.emerald,
              sis: C.coral,
              left: C.sub
            };
            const dimmed = fracFilter !== 'all' && fracFilter !== grp;
            const x = 104 + c * 42;
            const y = 26 + r * 26;
            cells += `<rect x="${x}" y="${y}" width="38" height="22" rx="4" fill="${colorMap[grp]}" opacity="${dimmed ? 0.16 : 0.94}"/>
                      <text x="${x + 19}" y="${y + 15}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.white}">${idx + 1}</text>`;
          }
        }
        renderLabShell(container, {
          guides: [
            '第 1 步：把整盒 24 块巧克力看作一个整体。',
            '第 2 步：依次点击<strong>「哥哥 1/3」「妹妹 1/4」「剩余」</strong>，看看每一份分别亮出几块。',
            '第 3 步：心里验证 <code>8 + 6 + 10</code> 是不是正好等于 24 块！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn" id="g3fl-t1">魔法天平代换</button>
              <button type="button" class="visual-btn active" id="g3fl-t2">24 块巧克力分数图</button>
            </div>
            <div class="visual-toolbar">
              <button type="button" class="visual-btn ${fracFilter === 'all' ? 'active' : ''}" id="g3ch-all">全部 24 块</button>
              <button type="button" class="visual-btn ${fracFilter === 'bro' ? 'active' : ''}" id="g3ch-bro">哥哥 1/3（8块）</button>
              <button type="button" class="visual-btn ${fracFilter === 'sis' ? 'active' : ''}" id="g3ch-sis">妹妹 1/4（6块）</button>
              <button type="button" class="visual-btn ${fracFilter === 'left' ? 'active' : ''}" id="g3ch-left">剩余（10块）</button>
            </div>
          `,
          bodyHtml: svgFrame(144, cells),
          formulaHtml: '24 的 1/3 = <strong>24 ÷ 3 = 8 块</strong>　|　24 的 1/4 = <strong>24 ÷ 4 = 6 块</strong>　|　剩下 = <strong>24 − 8 − 6 = 10 块</strong>',
          explains: [
            '<strong>分数其实就是“先平均分，再拿几份”！</strong>分母是 3 就平均分成 3 堆（每堆 8 块），分子是 1 就拿走其中 1 堆。',
            '<strong>生活小比喻：</strong>切披萨时，分母就是一共切几刀分成几块，分子就是你盘子里拿了几块。',
            '<strong>做题防踩坑口诀：</strong>「求一个数的几分之一，直接除以分母；注意题里问的是“吃了几块”还是“剩下几块”！」'
          ]
        });
        container.querySelector('#g3fl-t1').addEventListener('click', () => { tab = 'scale'; draw(); });
        container.querySelector('#g3ch-all').addEventListener('click', () => { fracFilter = 'all'; draw(); });
        container.querySelector('#g3ch-bro').addEventListener('click', () => { fracFilter = 'bro'; draw(); });
        container.querySelector('#g3ch-sis').addEventListener('click', () => { fracFilter = 'sis'; draw(); });
        container.querySelector('#g3ch-left').addEventListener('click', () => { fracFilter = 'left'; draw(); });
      }
    };

    draw();
  }

  // ===== 7. 四年级 · 运算定律与高斯等差数列：阶梯倒扣拼矩形 =====
  function renderG4Laws(container) {
    let n = 6;
    let combined = false;

    const buildSvgAndFormula = () => {
      const cell = Math.min(20, Math.floor(204 / (n + 1)));
      const ox = combined ? (460 - (n + 1) * cell) / 2 : (460 - n * cell) / 2 - 42;
      const oy = 32;
      let blocks = '';

      for (let r = 0; r < n; r++) {
        const blueCount = r + 1;
        for (let c = 0; c < blueCount; c++) {
          blocks += `<rect x="${ox + c * cell}" y="${oy + r * cell}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="${C.emerald}"/>`;
        }
        const orangeCount = n - r;
        const startC = combined ? blueCount : blueCount + 1.25;
        for (let c = 0; c < orangeCount; c++) {
          blocks += `<rect x="${ox + (startC + c) * cell}" y="${oy + r * cell}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="${C.coral}" opacity="${combined ? 0.92 : 0.72}"/>`;
        }
      }

      const rectH = n * cell;
      const rectW = (n + 1) * cell;
      const dimLabels = combined ? `
        <text x="${ox + rectW / 2}" y="${oy - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="${C.emeraldDeep}">底 = 首项 + 末项 = 1 + ${n} = ${n + 1}</text>
        <text x="${ox - 12}" y="${oy + rectH / 2 + 4}" text-anchor="end" font-size="12" font-weight="800" fill="${C.emeraldDeep}">高 = ${n}</text>
      ` : `<text x="230" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.sub}">两座一模一样的阶梯（绿 + 橙），点「倒扣拼成长方形」试试！</text>`;

      const sum = (n * (n + 1)) / 2;
      return {
        svg: svgFrame(Math.max(150, oy + rectH + 22), dimLabels + blocks),
        formula: `大长方形面积 = <strong>(1 + ${n}) × ${n} = ${n * (n + 1)}</strong>　→　一座绿阶梯 = 一半：<strong>${n * (n + 1)} ÷ 2 = ${sum}</strong>`
      };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g4l-n-val').textContent = `n = ${n}（求 1 + 2 + … + ${n}）`;
    };

    const draw = () => {
      const { svg, formula } = buildSvgAndFormula();
      renderLabShell(container, {
        guides: [
          '第 1 步：先点<strong>「倒扣拼成长方形」</strong>，把橙色阶梯反扣到绿色阶梯身上。',
          '第 2 步：数一数拼好后的大长方形，每一行有几个小方块？一共有几行？',
          '第 3 步：拖动<strong>「项数 n」</strong>滑块（4 到 10），观察这个拼法是不是永远都成立！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn primary" id="g4l-toggle">${combined ? '↺ 拆开成两座阶梯' : '🔄 倒扣拼成长方形'}</button>
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row" style="width:100%;">
              <span>项数 n：<strong id="g4l-n-val">n = ${n}（求 1 + 2 + … + ${n}）</strong></span>
              <input type="range" id="g4l-n" min="4" max="10" step="1" value="${n}" />
            </label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么公式里要除以 2？</strong>因为我们为了拼出整齐的长方形，偷偷复制了一座一模一样的橙色阶梯。算完长方形面积后，必须还掉一半！',
          '<strong>生活小比喻：</strong>小高斯 7 岁时就是这样把 1+100、2+99、3+98 配成 50 对，每对都是 101，秒算 5050。',
          '<strong>做题防踩坑口诀：</strong>「首项加末项，乘以项数再除 2；数清到底有几项，别把公差看花眼！」'
        ]
      });

      container.querySelector('#g4l-toggle').addEventListener('click', () => { combined = !combined; draw(); });
      container.querySelector('#g4l-n').addEventListener('input', (e) => { n = Number(e.target.value); update(); });
    };

    draw();
  }

  // ===== 8. 四年级 · 三位数乘法与行程入门：动态相遇与追及跑道 =====
  function renderG4Motion(container) {
    let mode = 'meet';
    let t = 1.6;
    let timer = null;

    const stopAnim = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    registerCleanup(stopAnim);

    const buildSvgAndFormula = () => {
      const trackStart = 46;
      const trackEnd = 414;
      const trackW = trackEnd - trackStart;
      const maxT = mode === 'meet' ? 4 : 3;
      if (t > maxT) t = maxT;

      if (mode === 'meet') {
        const distA = 60 * t;
        const distB = 70 * t;
        const rem = Math.max(0, 520 - distA - distB);
        const xA = trackStart + (distA / 520) * trackW;
        const xB = trackEnd - (distB / 520) * trackW;
        const met = t >= 4;

        const inner = `
          <line x1="${trackStart}" y1="78" x2="${trackEnd}" y2="78" stroke="${C.mintTint}" stroke-width="7" stroke-linecap="round"/>
          <line x1="${trackStart}" y1="78" x2="${xA}" y2="78" stroke="${C.emerald}" stroke-width="7" stroke-linecap="round"/>
          <line x1="${xB}" y1="78" x2="${trackEnd}" y2="78" stroke="${C.coral}" stroke-width="7" stroke-linecap="round"/>
          <circle cx="${xA}" cy="60" r="11.5" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="1.3"/><text x="${xA}" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.white}">甲</text>
          <circle cx="${xB}" cy="60" r="11.5" fill="${C.coral}" stroke="${C.coralDark}" stroke-width="1.3"/><text x="${xB}" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.white}">乙</text>
          <text x="${trackStart}" y="102" font-size="10.5" fill="${C.sub}">0 km</text>
          <text x="${trackEnd}" y="102" text-anchor="end" font-size="10.5" fill="${C.sub}">520 km</text>
          <text x="${(trackStart + xA) / 2}" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.emeraldDark}">${distA.toFixed(0)}km</text>
          <text x="${(xB + trackEnd) / 2}" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.coralDark}">${distB.toFixed(0)}km</text>
          ${met ? `<text x="${(xA + xB) / 2}" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="${C.coral}">★ 相遇啦！</text>`
                : `<text x="${(xA + xB) / 2}" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.coral}">相距 ${rem.toFixed(0)} km</text>`}
          <text x="230" y="135" text-anchor="middle" font-size="11" fill="${C.sub}">甲 60 km/h →　　← 乙 70 km/h（速度和 = 130 km/h）</text>
        `;
        return {
          svg: svgFrame(150, inner),
          formula: `相遇公式：已走总路程 = (60 + 70) × ${t.toFixed(1)} = <strong>${(distA + distB).toFixed(0)} km</strong>，还差 <strong>${rem.toFixed(0)} km</strong>（4 小时正好相遇！）。`
        };
      } else {
        const maxDist = 520;
        const broD = 160 * t;
        const kidD = 300 + 60 * t;
        const gap = Math.max(0, kidD - broD);
        const xBro = trackStart + (broD / maxDist) * trackW;
        const xKid = trackStart + (kidD / maxDist) * trackW;
        const caught = t >= 3;

        const inner = `
          <line x1="${trackStart}" y1="78" x2="${trackEnd}" y2="78" stroke="${C.mintTint}" stroke-width="7" stroke-linecap="round"/>
          <line x1="${trackStart}" y1="78" x2="${xBro}" y2="78" stroke="${C.emerald}" stroke-width="7" stroke-linecap="round"/>
          <circle cx="${xBro}" cy="60" r="11.5" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="1.3"/><text x="${xBro}" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.white}">哥</text>
          <circle cx="${xKid}" cy="60" r="11.5" fill="${C.mintStrong}" stroke="${C.emeraldDark}" stroke-width="1.3"/><text x="${xKid}" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.white}">弟</text>
          <text x="${xBro}" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.emeraldDark}">${broD.toFixed(0)}m</text>
          <text x="${xKid}" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.sub}">${kidD.toFixed(0)}m</text>
          ${caught ? `<text x="${xBro}" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="${C.coral}">★ 追上啦！</text>`
                   : `<text x="${(xBro + xKid) / 2}" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.coral}">仍差 ${gap.toFixed(0)} m</text>`}
          <text x="230" y="135" text-anchor="middle" font-size="11" fill="${C.sub}">哥 160 m/分 →　弟 60 m/分 →（速度差 = 100 m/分，初距 300 m）</text>
        `;
        return {
          svg: svgFrame(150, inner),
          formula: `追及公式：剩余差距 = 300 − (160 − 60) × ${t.toFixed(1)} = <strong>${gap.toFixed(0)} m</strong>（3 分钟正好追上！）。`
        };
      }
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g4m-t-val').textContent = `${t.toFixed(1)} ${mode === 'meet' ? '小时' : '分钟'}`;
      const range = container.querySelector('#g4m-t');
      if (range && Number(range.value) !== t) range.value = String(t);
      const playBtn = container.querySelector('#g4m-play');
      if (playBtn) playBtn.textContent = timer ? '⏸ 暂停' : '▶ 播放';
    };

    const draw = () => {
      const maxT = mode === 'meet' ? 4 : 3;
      const { svg, formula } = buildSvgAndFormula();
      renderLabShell(container, {
        guides: [
          '第 1 步：点<strong>「▶ 播放」</strong>，看甲乙两人在相向跑道上每小时靠近 130 km。',
          '第 2 步：切换到<strong>「同向追及」</strong>，看哥哥每分钟只比弟弟多走 100 m，几分钟能追上。',
          '第 3 步：拖动<strong>时间滑块 t</strong>，随时暂停检查当前路程与剩余距离！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${mode === 'meet' ? 'active' : ''}" id="g4m-meet">相向相遇</button>
            <button type="button" class="visual-btn ${mode === 'chase' ? 'active' : ''}" id="g4m-chase">同向追及</button>
            <button type="button" class="visual-btn primary" id="g4m-play">${timer ? '⏸ 暂停' : '▶ 播放'}</button>
            <button type="button" class="visual-btn" id="g4m-reset">↺ 重置</button>
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row" style="width:100%;">
              <span>时间 t：<strong id="g4m-t-val">${t.toFixed(1)} ${mode === 'meet' ? '小时' : '分钟'}</strong></span>
              <input type="range" id="g4m-t" min="0" max="${maxT}" step="0.1" value="${t}" />
            </label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么相遇用加、追及用减？</strong>面对面跑时，你走你的我走我的，都在帮彼此缩短距离，所以速度相加；一前一后追时，前面的人也在逃跑，只有“多出来的那点速度”才能缩小差距！',
          '<strong>生活小比喻：</strong>两只蚂蚁对着爬，距离缩得飞快；在自动扶梯上顺着追朋友，得看你比他快多少。',
          '<strong>做题防踩坑口诀：</strong>「相向相遇速度和，同向追及速度差；时间路程要对表，单位统一别出错！」'
        ]
      });

      container.querySelector('#g4m-meet').addEventListener('click', () => { stopAnim(); mode = 'meet'; t = 0; draw(); });
      container.querySelector('#g4m-chase').addEventListener('click', () => { stopAnim(); mode = 'chase'; t = 0; draw(); });
      container.querySelector('#g4m-reset').addEventListener('click', () => { stopAnim(); t = 0; update(); });
      container.querySelector('#g4m-t').addEventListener('input', (e) => { stopAnim(); t = Number(e.target.value); update(); });
      container.querySelector('#g4m-play').addEventListener('click', () => {
        if (timer) {
          stopAnim();
          update();
          return;
        }
        if (t >= maxT) t = 0;
        timer = setInterval(() => {
          t = Math.min(maxT, Number((t + 0.1).toFixed(1)));
          if (t >= maxT) stopAnim();
          update();
        }, 120);
        update();
      });
    };

    draw();
  }

  // ===== 9. 四年级 · 角、三角形与多边形拓展：多边形切分三角形演示器 =====
  function renderG4Triangle(container) {
    let sides = 5;
    const triPalette = [C.mintSoft, C.mintTint, C.coralSoft, '#DCEEE9', '#EBF7F3', '#FBE8DF'];
    const names = { 3: '三角形', 4: '四边形', 5: '五边形', 6: '六边形', 7: '七边形', 8: '八边形' };

    const buildSvgAndFormula = () => {
      const cx = 128;
      const cy = 82;
      const r = 56;
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const ang = (i * 2 * Math.PI) / sides - Math.PI / 2;
        pts.push({ x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) });
      }

      let tris = '';
      for (let i = 1; i < sides - 1; i++) {
        const p0 = pts[0];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const tx = (p0.x + p1.x + p2.x) / 3;
        const ty = (p0.y + p1.y + p2.y) / 3;
        tris += `<polygon points="${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y}" fill="${triPalette[(i - 1) % triPalette.length]}" stroke="${C.emeraldDark}" stroke-width="1.5"/>
                 <text x="${tx}" y="${ty + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ink}">${i}</text>`;
      }

      const triCount = sides - 2;
      const totalDeg = triCount * 180;
      const svg = svgFrame(162, `
        ${tris}
        <circle cx="${pts[0].x}" cy="${pts[0].y}" r="5.5" fill="${C.coral}"/>
        <text x="236" y="46" font-size="14" font-weight="800" fill="${C.ink}">${names[sides]}（n = ${sides}）</text>
        <text x="236" y="72" font-size="12" fill="${C.sub}">从橙色顶点出发画对角线</text>
        <text x="236" y="96" font-size="12.5" fill="${C.ink}">共切成 <tspan font-weight="800" fill="${C.coral}">${triCount}</tspan> 个三角形（${sides} − 2）</text>
        <text x="236" y="124" font-size="13.5" font-weight="800" fill="${C.emeraldDark}">内角和 = ${triCount} × 180° = ${totalDeg}°</text>
      `);
      return {
        svg,
        formula: `通式：<strong>n 边形内角和 = (n − 2) × 180°</strong>　|　当前 ${sides} 边形：<strong>(${sides} − 2) × 180° = ${totalDeg}°</strong>`
      };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g4t-n-val').textContent = `${sides} 边形（${names[sides]}）`;
    };

    const { svg, formula } = buildSvgAndFormula();
    renderLabShell(container, {
      guides: [
        '第 1 步：把滑块拖到 <strong>3 边形</strong>，记住最基础的三角形内角和是 180°。',
        '第 2 步：一格一格向右拖到 <strong>4、5、6、8 边形</strong>，数一数图里被切出几个三角形。',
        '第 3 步：发现规律：每增加 1 条边，就正好<strong>多出 1 个三角形（+180°）</strong>！'
      ],
      controlsHtml: `
        <div class="visual-controls">
          <label class="visual-slider-row" style="width:100%;">
            <span>多边形边数：<strong id="g4t-n-val">${sides} 边形（${names[sides]}）</strong></span>
            <input type="range" id="g4t-n" min="3" max="8" step="1" value="${sides}" />
          </label>
        </div>
      `,
      bodyHtml: svg,
      formulaHtml: formula,
      explains: [
        '<strong>为什么一定是 (n − 2) 个三角形？</strong>因为从 1 个顶点出发，它自己和左右两个相邻顶点不能连对角线，只能连向剩下的顶点，切出来正好少 2 个。',
        '<strong>生活小比喻：</strong>就像切一块多边形披萨，全都从橙色顶点一刀一刀切下去，每切出来一块三角形角和都是 180°。',
        '<strong>做题防踩坑口诀：</strong>「先数几条边是 n，减去 2 再乘 180；三角形本身是 180，切记别把 n−2 写成 n−1！」'
      ]
    });

    container.querySelector('#g4t-n').addEventListener('input', (e) => { sides = Number(e.target.value); update(); });
  }

  // ===== 10. 四年级 · 图形变换与阴影面积割补：十字小路平移拼草坪 =====
  function renderG4QuadArea(container) {
    let progress = 0;
    let timer = null;

    const stopAnim = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    registerCleanup(stopAnim);

    const buildSvgAndFormula = () => {
      const t = progress / 100;
      const sx = 34;
      const sy = 30;
      const totalW = 220;
      const totalH = 110;
      const pathW = 20;
      const pathH = 18;
      const leftW = 90;
      const rightW = totalW - pathW - leftW;
      const topH = 44;
      const botH = totalH - pathH - topH;
      const shiftX = pathW * t;
      const shiftY = pathH * t;

      const inner = `
        <rect x="${sx}" y="${sy}" width="${totalW}" height="${totalH}" fill="${C.border}" stroke="${C.sub}" stroke-width="1.5"/>
        <rect x="${sx}" y="${sy}" width="${leftW}" height="${topH}" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1"/>
        <rect x="${sx + leftW + pathW - shiftX}" y="${sy}" width="${rightW}" height="${topH}" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1"/>
        <rect x="${sx}" y="${sy + topH + pathH - shiftY}" width="${leftW}" height="${botH}" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1"/>
        <rect x="${sx + leftW + pathW - shiftX}" y="${sy + topH + pathH - shiftY}" width="${rightW}" height="${botH}" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1"/>
        <text x="${sx + totalW / 2}" y="${sy - 9}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">总长 22m（路宽 2m）</text>
        <text x="${sx - 8}" y="${sy + totalH / 2 + 4}" text-anchor="end" font-size="11" font-weight="700" fill="${C.ink}">12m</text>
        <text x="276" y="54" font-size="13" font-weight="800" fill="${C.ink}">平移拼整法</text>
        <text x="276" y="78" font-size="12" fill="${C.sub}">新长 = 22 − 2 = 20 m</text>
        <text x="276" y="99" font-size="12" fill="${C.sub}">新宽 = 12 − 2 = 10 m</text>
        <text x="276" y="123" font-size="13" font-weight="800" fill="${C.coral}">草坪 = 20 × 10 = 200 m²</text>
      `;

      const formula = progress >= 100
        ? '拼合完成！两条 2m 小路已挤到右边缘和下边缘，4 块绿草坪严丝合缝变成 <strong>20m × 10m = 200m²</strong>！'
        : '点上方按钮或拖动滑块，把十字形小路挤到边缘，再也不用担心交叉重叠处多算或少算了！';
      return { svg: svgFrame(162, inner), formula };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g4q-p-val').textContent = `${progress}%`;
      const btn = container.querySelector('#g4q-anim');
      if (btn) btn.textContent = progress >= 100 ? '↺ 还原十字小路' : '🪄 把十字小路挤到边缘';
      const range = container.querySelector('#g4q-range');
      if (range && Number(range.value) !== progress) range.value = String(progress);
    };

    const { svg, formula } = buildSvgAndFormula();
    renderLabShell(container, {
      guides: [
        '第 1 步：观察初始的十字小路，想一想如果直接减去两条小路，中间交叉的小方块会被减掉几次？',
        '第 2 步：点击<strong>「把十字小路挤到边缘」</strong>或拖动滑块到 100%。',
        '第 3 步：直接算左上角拼好的大绿长方形面积 <code>(22−2) × (12−2)</code>！'
      ],
      controlsHtml: `
        <div class="visual-toolbar">
          <button type="button" class="visual-btn primary" id="g4q-anim">${progress >= 100 ? '↺ 还原十字小路' : '🪄 把十字小路挤到边缘'}</button>
        </div>
        <div class="visual-controls">
          <label class="visual-slider-row" style="width:100%;">
            <span>小路平移进度：<strong id="g4q-p-val">${progress}%</strong></span>
            <input type="range" id="g4q-range" min="0" max="100" step="2" value="${progress}" />
          </label>
        </div>
      `,
      bodyHtml: svg,
      formulaHtml: formula,
      explains: [
        '<strong>为什么平移拼整最聪明？</strong>原来小路中间有个十字交叉口，直接减很容易多减一次 2×2；把四块草坪往左上角一靠，草坪的面积一点没变，交叉口也被自动藏到右下角啦！',
        '<strong>生活小比喻：</strong>就像桌上有块切了十字缝的方形蛋糕，把四小块推拢在一起，吃掉的面积当然一模一样。',
        '<strong>做题防踩坑口诀：</strong>「遇十字小路别硬减，往边一挤变整块；新长减竖路宽，新宽减横路宽！」'
      ]
    });

    container.querySelector('#g4q-range').addEventListener('input', (e) => { stopAnim(); progress = Number(e.target.value); update(); });
    container.querySelector('#g4q-anim').addEventListener('click', () => {
      stopAnim();
      if (progress >= 100) {
        progress = 0;
        update();
        return;
      }
      timer = setInterval(() => {
        progress = Math.min(100, progress + 5);
        update();
        if (progress >= 100) stopAnim();
      }, 30);
    });
  }

  // ===== 11. 四年级 · 鸡兔同笼与假设法：农场逐只换兔实验室 =====
  function renderG4Chicken(container) {
    const totalHeads = 10;
    const targetLegs = 28;
    let rabbits = 0;

    const draw = () => {
      const chickens = totalHeads - rabbits;
      const curLegs = chickens * 2 + rabbits * 4;
      const diff = targetLegs - curLegs;
      const matched = diff === 0;

      const cards = Array.from({ length: totalHeads }).map((_, i) => {
        const isRab = i < rabbits;
        return `
          <div class="animal-chip ${isRab ? 'rab' : 'chk'}">
            <span class="animal-emoji">${isRab ? '🐰' : '🐥'}</span>
            <span class="animal-legs">${isRab ? '4腿' : '2腿'}</span>
          </div>
        `;
      }).join('');

      const barPct = Math.min(100, Math.round((curLegs / 40) * 100));
      const targetPct = Math.round((targetLegs / 40) * 100);

      renderLabShell(container, {
        guides: [
          '第 1 步：先全假设成 10 只小鸡，看当前腿数只有 <strong>20 条</strong>，比目标 28 条少了几条？',
          '第 2 步：每点一次<strong>「＋ 把 1 只鸡换成兔」</strong>，注意观察总腿数每次多几条！',
          '第 3 步：换到橙色标线 <strong>28</strong> 刚好齐平，数数你一共换了几只兔子？'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn primary" id="g4ch-swap" ${rabbits >= totalHeads ? 'disabled' : ''}>＋ 鸡换兔（+2腿）</button>
            <button type="button" class="visual-btn" id="g4ch-back" ${rabbits <= 0 ? 'disabled' : ''}>－ 兔换鸡（−2腿）</button>
            <button type="button" class="visual-btn" id="g4ch-auto">✨ 自动换到 28 腿</button>
            <button type="button" class="visual-btn" id="g4ch-reset">↺ 全假设成鸡</button>
          </div>
        `,
        bodyHtml: `
          <div class="animal-grid">${cards}</div>
          <div class="legs-meter">
            <div class="legs-meter-labels">
              <span>当前总腿数：<strong>${curLegs} 条</strong>（${chickens} 只鸡 + ${rabbits} 只兔）</span>
              <span style="color:${matched ? C.emeraldDark : C.coral};font-weight:800;">
                ${matched ? '🎉 刚好凑齐 28 条腿！' : `与目标 28 条腿差：${diff > 0 ? '少 ' + diff : '多 ' + Math.abs(diff)} 条`}
              </span>
            </div>
            <div class="legs-bar-bg">
              <div class="legs-bar-fill ${matched ? 'ok' : ''}" style="width:${barPct}%"></div>
              <div class="legs-target-line" style="left:${targetPct}%"><span>28</span></div>
            </div>
          </div>
        `,
        formulaHtml: `假设法推导：全鸡 <strong>10 × 2 = 20</strong> 条腿 → 总差 <strong>28 − 20 = 8</strong> 条 → 单差 <strong>4 − 2 = 2</strong> → 兔子 = <strong>8 ÷ 2 = 4 只</strong>！`,
        explains: [
          '<strong>为什么用「总差 ÷ 2」就能算出兔子？</strong>因为头总数不变，每把 1 只 2 条腿的鸡换成 4 条腿的兔，只多出 <strong>2 条腿</strong>。缺 8 条腿，正好需要换 4 次！',
          '<strong>生活小比喻：</strong>就像“抬脚法”——吹一声口哨让每只动物都抬起 2 只脚，鸡坐到地上了，剩下还站着的脚全是兔子后腿，除以 2 就是兔子数量！',
          '<strong>做题防踩坑口诀：</strong>「假设全是鸡，算出来的是兔！假设全是兔，算出来的是鸡！千万别把鸡兔写反！」'
        ]
      });

      container.querySelector('#g4ch-swap').addEventListener('click', () => { if (rabbits < totalHeads) { rabbits += 1; draw(); } });
      container.querySelector('#g4ch-back').addEventListener('click', () => { if (rabbits > 0) { rabbits -= 1; draw(); } });
      container.querySelector('#g4ch-auto').addEventListener('click', () => { rabbits = (targetLegs - totalHeads * 2) / 2; draw(); });
      container.querySelector('#g4ch-reset').addEventListener('click', () => { rabbits = 0; draw(); });
    };

    draw();
  }

  // ===== 12. 四年级 · 统筹优化、平均数与抽屉原理：双标签实验室 =====
  function renderG4OptAvg(container) {
    let tab = 'cake';
    let round = 0;
    let avgLeveled = false;

    const draw = () => {
      if (tab === 'cake') {
        const hl = (r) => (round === 0 || round === r ? 1 : 0.25);
        renderLabShell(container, {
          guides: [
            '第 1 步：对比上下两行甘特图，看看上面的「普通烙法」在哪里浪费了半个锅（暖橙虚线框）。',
            '第 2 步：依次点击<strong>「第 1 轮」「第 2 轮」「第 3 轮」</strong>，跟读每一轮锅里躺着哪两面饼。',
            '第 3 步：记住：每轮都要让平底锅<strong>满载运行</strong>，就能省下整整 3 分钟！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn active" id="g4oa-t1">烙 3 张饼甘特时间轴</button>
              <button type="button" class="visual-btn" id="g4oa-t2">平均数移多补少柱状图</button>
            </div>
            <div class="visual-toolbar">
              <button type="button" class="visual-btn ${round === 0 ? 'active' : ''}" id="g4ck-0">全部时间轴</button>
              <button type="button" class="visual-btn ${round === 1 ? 'active' : ''}" id="g4ck-1">第 1 轮 (0–3分)</button>
              <button type="button" class="visual-btn ${round === 2 ? 'active' : ''}" id="g4ck-2">第 2 轮 (3–6分)</button>
              <button type="button" class="visual-btn ${round === 3 ? 'active' : ''}" id="g4ck-3">第 3 轮 (6–9分)</button>
            </div>
          `,
          bodyHtml: svgFrame(156, `
            <text x="16" y="34" font-size="11.5" font-weight="800" fill="${C.coralDark}">普通烙法（12 分 · 有空锅浪费）</text>
            <rect x="16" y="42" width="102" height="24" rx="4" fill="${C.coralSoft}" stroke="${C.coralBorder}"/><text x="67" y="58" text-anchor="middle" font-size="10.5" fill="${C.ink}">A正 + B正</text>
            <rect x="122" y="42" width="102" height="24" rx="4" fill="${C.coralSoft}" stroke="${C.coralBorder}"/><text x="173" y="58" text-anchor="middle" font-size="10.5" fill="${C.ink}">A反 + B反</text>
            <rect x="228" y="42" width="102" height="24" rx="4" fill="${C.white}" stroke="${C.coral}" stroke-dasharray="4 3"/><text x="279" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="${C.coral}">C正 + 空锅!</text>
            <rect x="334" y="42" width="102" height="24" rx="4" fill="${C.white}" stroke="${C.coral}" stroke-dasharray="4 3"/><text x="385" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="${C.coral}">C反 + 空锅!</text>

            <text x="16" y="92" font-size="11.5" font-weight="800" fill="${C.emeraldDark}">交替最优法（9 分 · 全程满锅省 3 分钟！）</text>
            <g opacity="${hl(1)}"><rect x="16" y="100" width="102" height="28" rx="5" fill="${C.emerald}"/><text x="67" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="${C.white}">A正 + B正</text></g>
            <g opacity="${hl(2)}"><rect x="122" y="100" width="102" height="28" rx="5" fill="${C.emeraldDark}"/><text x="173" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="${C.white}">A反 + C正</text></g>
            <g opacity="${hl(3)}"><rect x="228" y="100" width="102" height="28" rx="5" fill="${C.mintStrong}"/><text x="279" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="${C.white}">B反 + C反</text></g>
            <text x="342" y="118" font-size="11.5" font-weight="800" fill="${C.emeraldDark}">✓ 省 3 分钟</text>
            <text x="16" y="143" font-size="10" fill="${C.sub}">0 min　　　　　　　3 min　　　　　　　6 min　　　　　　　9 min　　　　　　　12 min</text>
          `),
          formulaHtml: '交替烙 3 张饼秘诀：<strong>锅里每轮都不留空位</strong> → 共 6 面 ÷ 每次 2 面 × 3 分钟 = <strong>9 分钟</strong>！',
          explains: [
            '<strong>为什么第 2 轮先取出 B？</strong>如果等 A、B 全烙熟，最后一张 C 只能自己占半口锅，浪费时间。半路把熟了一面的 B 换下来放 C 正，锅就永远是满的！',
            '<strong>生活小比喻：</strong>就像公交车每趟尽量坐满人再开，总趟数一定最少、最省油。',
            '<strong>做题防踩坑口诀：</strong>「张数 ≥ 2 时，最少次数 = ⌈总面数 ÷ 每次面数⌉；千万记得算“总面数 = 张数 × 2”！」'
          ]
        });
        container.querySelector('#g4oa-t2').addEventListener('click', () => { tab = 'avg'; draw(); });
        [0, 1, 2, 3].forEach((r) => container.querySelector(`#g4ck-${r}`).addEventListener('click', () => { round = r; draw(); }));
      } else {
        const scores = [88, 88, 88, 88, 98];
        const minVal = 75;
        const scale = 4.2;
        const zeroY = 136;
        const yOf = (v) => zeroY - (v - minVal) * scale;
        const targetY = yOf(90);

        const bars = scores.map((v, i) => {
          const cx = 68 + i * 80;
          const bw = 44;
          const x = cx - bw / 2;
          const curV = avgLeveled ? 90 : v;
          const topY = yOf(curV);
          let extra = '';
          if (!avgLeveled && i < 4) {
            extra = `<rect x="${x}" y="${targetY}" width="${bw}" height="${yOf(88) - targetY}" rx="3" fill="${C.coralSoft}" stroke="${C.coral}" stroke-dasharray="3 2" stroke-width="1.3"/>
                     <text x="${cx}" y="${targetY - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.coral}">缺2</text>`;
          } else if (!avgLeveled && i === 4) {
            extra = `<rect x="${x}" y="${yOf(98)}" width="${bw}" height="${targetY - yOf(98)}" rx="3" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1"/>
                     <text x="${cx}" y="${yOf(98) - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.emeraldDark}">多8 (+2×4)</text>`;
          } else {
            extra = `<text x="${cx}" y="${targetY - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.emeraldDark}">90 ✓</text>`;
          }

          const baseTop = avgLeveled ? targetY : (i === 4 ? targetY : topY);
          const baseH = zeroY - baseTop;

          return `
            <rect x="${x}" y="${baseTop}" width="${bw}" height="${baseH}" rx="4" fill="${avgLeveled ? C.emerald : C.mintTint}" stroke="${C.emeraldDark}" stroke-width="1.2"/>
            ${extra}
            <text x="${cx}" y="152" text-anchor="middle" font-size="11" font-weight="600" fill="${C.sub}">第${i + 1}次 (${avgLeveled ? 90 : v})</text>
          `;
        }).join('');

        renderLabShell(container, {
          guides: [
            '第 1 步：观察前 4 次都考 88 分，比橙色目标线 90 分每次各差了 <strong>2 分</strong>（共缺 8 分）。',
            '第 2 步：点击<strong>「✨ 移多补少拉平到 90」</strong>，看第 5 次多出来的 8 分绿块怎么平均补给前面 4 次。',
            '第 3 步：理解第 5 次为什么不是考 90 分，而必须考 <code>90 + 8 = 98 分</code>！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn" id="g4oa-t1">烙 3 张饼甘特时间轴</button>
              <button type="button" class="visual-btn active" id="g4oa-t2">平均数移多补少柱状图</button>
              <button type="button" class="visual-btn primary" id="g4avg-btn">${avgLeveled ? '↺ 还原分数' : '✨ 移多补少拉平到 90'}</button>
            </div>
          `,
          bodyHtml: svgFrame(166, `
            <line x1="28" y1="${zeroY}" x2="432" y2="${zeroY}" stroke="${C.muted}" stroke-width="1.5"/>
            <line x1="28" y1="${targetY}" x2="432" y2="${targetY}" stroke="${C.coral}" stroke-width="1.8" stroke-dasharray="6 4"/>
            <text x="32" y="${targetY - 7}" font-size="10.5" font-weight="800" fill="${C.coral}">目标 90</text>
            ${bars}
          `),
          formulaHtml: '前 4 次每次少 2 分（共缺 <strong>8 分</strong>）→ 第 5 次要考够自己 <strong>90 分</strong>，再多考 <strong>8 分</strong>补给前面：<strong>90 + 8 = 98 分</strong>！',
          explains: [
            '<strong>为什么移多补少比硬算更快？</strong>把所有成绩和目标线比，多出多少就必须正好补平缺少多少；不用算 90×5−88×4 这么大数，一眼就出答案！',
            '<strong>生活小比喻：</strong>就像 5 个水杯想倒得一样高，最高的那杯既要保住自己的水位，还要分出多余的水灌满前面 4 个浅水杯。',
            '<strong>做题防踩坑口诀：</strong>「求平均数先定线，多加少减配对消；最后一次拉平均，别忘给自己留底分！」'
          ]
        });
        container.querySelector('#g4oa-t1').addEventListener('click', () => { tab = 'cake'; draw(); });
        container.querySelector('#g4avg-btn').addEventListener('click', () => { avgLeveled = !avgLeveled; draw(); });
      }
    };

    draw();
  }

  // ===== 13. 五年级 · 小数点搬家与循环节定位器（双标签） =====
  function renderG5Decimal(container) {
    let tab = 'move'; // 'move' | 'cycle'
    let shiftIdx = 2; // 0:÷100, 1:÷10, 2:×1, 3:×10, 4:×100
    let cyclePos = 14;

    const shifts = [
      { label: '÷ 100', shift: -2, result: '0.036', digits: ['0', '0', '3', '6'], dotAfter: 0, padIdx: [0, 1], desc: '向左跳 2 位，补 2 个 0，缩小到 1/100' },
      { label: '÷ 10', shift: -1, result: '0.36', digits: ['0', '3', '6'], dotAfter: 0, padIdx: [0], desc: '向左跳 1 位，补 1 个 0，缩小到 1/10' },
      { label: '× 1（原数）', shift: 0, result: '3.6', digits: ['3', '6'], dotAfter: 0, padIdx: [], desc: '小数点待在原位不动' },
      { label: '× 10', shift: 1, result: '36', digits: ['3', '6'], dotAfter: 1, padIdx: [], desc: '向右跳 1 位，变成整数 36，扩大 10 倍' },
      { label: '× 100', shift: 2, result: '360', digits: ['3', '6', '0'], dotAfter: 2, padIdx: [2], desc: '向右跳 2 位，末尾补 1 个 0，扩大 100 倍' }
    ];

    const buildMove = () => {
      // 固定展示槽位：0 0 3 6 0 （共 5 个槽，下标 0..4；原始小数点在槽 2「3」后面，即 gap 2）
      const slots = ['0', '0', '3', '6', '0'];
      const sObj = shifts[shiftIdx];
      // 计算每个槽是否激活 / 是否是补0
      const boxW = 48;
      const gap = 16;
      const startX = 76;
      const y = 58;
      const activeRange = {
        '-2': [0, 3],
        '-1': [1, 3],
        '0': [2, 3],
        '1': [2, 3],
        '2': [2, 4]
      }[String(sObj.shift)];

      const origDotX = startX + 2 * (boxW + gap) + boxW + gap / 2;
      const newDotSlot = 2 + sObj.shift;
      const newDotX = startX + newDotSlot * (boxW + gap) + boxW + gap / 2;

      const boxesHtml = slots.map((ch, i) => {
        const x = startX + i * (boxW + gap);
        const isOrig = i === 2 || i === 3;
        const isActive = i >= activeRange[0] && i <= activeRange[1];
        const isPad = isActive && !isOrig;
        const fill = isPad ? C.coralSoft : (isActive ? C.emerald : C.white);
        const stroke = isPad ? C.coral : (isActive ? C.emeraldDark : C.border);
        const dash = isPad ? 'stroke-dasharray="4 3"' : '';
        const textFill = isPad ? C.coral : (isActive ? C.white : C.muted);
        const subLabel = isPad ? '补0' : (isOrig ? (i === 2 ? '原个位' : '原十分位') : '');
        return `
          <rect x="${x}" y="${y}" width="${boxW}" height="46" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.8" ${dash} opacity="${isActive ? 1 : 0.45}"/>
          <text x="${x + boxW / 2}" y="${y + 30}" text-anchor="middle" font-size="22" font-weight="800" fill="${textFill}">${ch}</text>
          ${subLabel ? `<text x="${x + boxW / 2}" y="${y + 62}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${isPad ? C.coral : C.sub}">${subLabel}</text>` : ''}
        `;
      }).join('');

      let arrowHtml = '';
      if (sObj.shift !== 0) {
        const midX = (origDotX + newDotX) / 2;
        arrowHtml = `
          <path d="M ${origDotX} ${y - 6} Q ${midX} ${y - 34} ${newDotX} ${y - 6}" fill="none" stroke="${C.coral}" stroke-width="2.2" stroke-dasharray="5 3"/>
          <circle cx="${origDotX}" cy="${y + 42}" r="4" fill="${C.muted}" opacity="0.55"/>
          <text x="${midX}" y="${y - 26}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.coral}">${sObj.shift > 0 ? `向右跳 ${sObj.shift} 位 →` : `← 向左跳 ${Math.abs(sObj.shift)} 位`}</text>
        `;
      }

      const svg = svgFrame(156, `
        ${arrowHtml}
        ${boxesHtml}
        <circle cx="${newDotX}" cy="${y + 42}" r="6.5" fill="${C.coral}" stroke="${C.white}" stroke-width="1.8"/>
        <text x="${newDotX}" y="${y + 62}" text-anchor="middle" font-size="10" font-weight="800" fill="${C.coral}">小数点</text>
        <text x="230" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}">结果：${sObj.result}</text>
      `);

      const formula = `<strong>3.6 ${sObj.label.replace('（原数）', '')} = ${sObj.result}</strong>　→　${sObj.desc}！`;
      return { svg, formula };
    };

    const buildCycle = () => {
      const seq = ['1', '4', '2', '8', '5', '7'];
      const totalShow = 30; // 5 组 × 6 位，放 2 行（第 1 行 3 组，第 2 行 2 组）
      const q = Math.floor(cyclePos / 6);
      const rem = cyclePos % 6;
      const hitDigit = seq[rem === 0 ? 5 : rem - 1];

      let inner = `<text x="230" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}">1 ÷ 7 = 0.<tspan fill="${C.coral}">142857</tspan> 142857…（每 6 位一循环）</text>`;

      for (let i = 0; i < totalShow; i++) {
        const pos = i + 1;
        const gIdx = Math.floor(i / 6);
        const inG = i % 6;
        const row = gIdx < 3 ? 0 : 1;
        const colG = row === 0 ? gIdx : gIdx - 3;
        const rowOffset = row === 0 ? 22 : 90;
        const gx = rowOffset + colG * 142;
        const gy = 40 + row * 56;

        if (inG === 0) {
          inner += `<rect x="${gx}" y="${gy}" width="132" height="36" rx="9" fill="${C.white}" stroke="${C.mintTint}" stroke-dasharray="4 3" stroke-width="1.3"/>
                    <text x="${gx + 66}" y="${gy - 4}" text-anchor="middle" font-size="9" font-weight="700" fill="${C.sub}">第 ${gIdx + 1} 组</text>`;
        }

        const cx = gx + 14 + inG * 20.8;
        const cy = gy + 18;
        const isHit = pos === cyclePos;
        const d = seq[inG];

        inner += `
          ${isHit ? `<rect x="${cx - 9.5}" y="${cy - 13}" width="19" height="26" rx="5" fill="${C.coral}"/>` : ''}
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${isHit ? C.white : (pos < cyclePos ? C.emeraldDark : C.muted)}">${d}</text>
          <text x="${cx}" y="${gy + 46}" text-anchor="middle" font-size="7.5" fill="${isHit ? C.coral : C.muted}" font-weight="${isHit ? '800' : '400'}">${pos}</text>
        `;
      }

      const formula = `<strong>${cyclePos} ÷ 6 = ${q}（完整组）…… 余数 ${rem}</strong> → ` + (
        rem === 0
          ? `<strong style="color:${C.coral}">余数为 0，取循环节最后 1 位</strong> → 第 ${cyclePos} 位是 <strong>${hitDigit}</strong>！`
          : `取循环节 <code>142857</code> 的第 <strong>${rem}</strong> 位 → 第 ${cyclePos} 位是 <strong>${hitDigit}</strong>！`
      );
      return { svg: svgFrame(162, inner), formula };
    };

    const updateMove = () => {
      const { svg, formula } = buildMove();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g5d-s-val').textContent = shifts[shiftIdx].label;
      container.querySelectorAll('[data-g5ds]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.g5ds) === shiftIdx);
      });
      const r = container.querySelector('#g5d-s');
      if (r && Number(r.value) !== shiftIdx) r.value = String(shiftIdx);
    };

    const updateCycle = () => {
      const { svg, formula } = buildCycle();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g5d-c-val').textContent = `小数点后第 ${cyclePos} 位`;
    };

    const draw = () => {
      if (tab === 'move') {
        const { svg, formula } = buildMove();
        renderLabShell(container, {
          guides: [
            '第 1 步：把滑块往右拉到 <strong>× 10</strong> 和 <strong>× 100</strong>，盯紧橙色小数点往哪边跳、什么时候会出现虚线「补 0」格！',
            '第 2 步：再往左拉到 <strong>÷ 10</strong> 和 <strong>÷ 100</strong>，看小数点向左移动时，前面怎么补 0。',
            '第 3 步：记住：每多乘一个 10，数字就<strong>变大 10 倍</strong>，小数点就向右跳 1 位！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn active" id="g5d-t1">小数点搬家</button>
              <button type="button" class="visual-btn" id="g5d-t2">循环节定位器 (1÷7)</button>
            </div>
            <div class="visual-toolbar">
              ${shifts.map((s, idx) => `<button type="button" class="visual-btn ${shiftIdx === idx ? 'active' : ''}" data-g5ds="${idx}">${s.label}</button>`).join('')}
            </div>
            <div class="visual-controls">
              <label class="visual-slider-row" style="width:100%;">
                <span>当前倍数操作：<strong id="g5d-s-val">${shifts[shiftIdx].label}</strong></span>
                <input type="range" id="g5d-s" min="0" max="4" step="1" value="${shiftIdx}" />
              </label>
            </div>
          `,
          bodyHtml: svg,
          formulaHtml: formula,
          explains: [
            '<strong>为什么不是移动数字，而是看小数点？</strong>十进制里每往左一格就大 10 倍，让数字固定不动、只让小数点反向跑，眼睛一下子就能定位清楚！',
            '<strong>生活小比喻：</strong>小数点就像个蹦床小精灵，乘 10 往右蹦 1 格变大，除 10 往左蹦 1 格变小，遇到空格子就赶紧放一个 0 占位！',
            '<strong>做题防踩坑口诀：</strong>「右移扩大，左移缩小；移几格就乘除几个 10，空位别忘用 0 补齐！」'
          ]
        });
        container.querySelector('#g5d-t2').addEventListener('click', () => { tab = 'cycle'; draw(); });
        container.querySelector('#g5d-s').addEventListener('input', (e) => { shiftIdx = Number(e.target.value); updateMove(); });
        container.querySelectorAll('[data-g5ds]').forEach((b) => {
          b.addEventListener('click', () => { shiftIdx = Number(b.dataset.g5ds); updateMove(); });
        });
      } else {
        const { svg, formula } = buildCycle();
        renderLabShell(container, {
          guides: [
            '第 1 步：观察 <code>1 ÷ 7</code> 神奇的 6 位循环节 <strong>142857</strong>（人称“走马灯数”）。',
            '第 2 步：拖动滑块把定位移到 <strong>第 6、12、18 位</strong>，看余数为 0 时橙块落在哪个数？',
            '第 3 步：再试着口算 <strong>第 100 位</strong>（提示：<code>100 ÷ 6 = 16 …… 4</code>，对应第 4 个数字 8）！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn" id="g5d-t1">小数点搬家</button>
              <button type="button" class="visual-btn active" id="g5d-t2">循环节定位器 (1÷7)</button>
            </div>
            <div class="visual-controls">
              <label class="visual-slider-row" style="width:100%;">
                <span>查看位置：<strong id="g5d-c-val">小数点后第 ${cyclePos} 位</strong></span>
                <input type="range" id="g5d-c" min="1" max="30" step="1" value="${cyclePos}" />
              </label>
            </div>
          `,
          bodyHtml: svg,
          formulaHtml: formula,
          explains: [
            '<strong>为什么第 N 位只看余数？</strong>和彩珠排队一模一样！只要数清“循环节里有几位”，完整循环的组全部跳过，剩下余几就数循环节的第几位。',
            '<strong>生活小比喻：</strong>就像歌单里单曲循环 6 句歌词，第 14 句唱的其实就是第 2 句（14 ÷ 6 余 2）。',
            '<strong>做题防踩坑口诀：</strong>「先看循环节有没有“不循环的开头”！如果有，先减去开头几位，再用剩下的除以循环节长度！」'
          ]
        });
        container.querySelector('#g5d-t1').addEventListener('click', () => { tab = 'move'; draw(); });
        container.querySelector('#g5d-c').addEventListener('input', (e) => { cyclePos = Number(e.target.value); updateCycle(); });
      }
    };

    draw();
  }

  // ===== 14. 五年级 · 等式天平解方程实验室 (2x + 4 = 12) =====
  function renderG5Equation(container) {
    let step = 0; // 0: 原方程, 1: 两边-4, 2: 两边÷2, 3: x=4

    const drawOnesGrid = (ox, oy, count, cols, fadedCount, groupSplit) => {
      let s = '';
      for (let i = 0; i < count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = ox + col * 20;
        const cy = oy + row * 20;
        const isFaded = i >= count - fadedCount;
        const grpTint = groupSplit && row >= 1 ? C.mintStrong : C.coral;
        s += `<circle cx="${cx}" cy="${cy}" r="7.5" fill="${isFaded ? C.coralSoft : (groupSplit ? grpTint : C.coral)}" stroke="${isFaded ? C.coral : C.coralDark}" stroke-width="1.2" ${isFaded ? 'stroke-dasharray="2 2" opacity="0.55"' : ''}/>
              <text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${isFaded ? C.coral : C.white}">1</text>`;
        if (isFaded) {
          s += `<line x1="${cx - 6}" y1="${cy - 6}" x2="${cx + 6}" y2="${cy + 6}" stroke="${C.coral}" stroke-width="1.4"/>`;
        }
      }
      return s;
    };

    const draw = () => {
      let leftHtml = '';
      let rightHtml = '';
      let badge = '';
      let formula = '';

      if (step === 0) {
        badge = '原方程：2x + 4 = 12';
        leftHtml = `
          <rect x="76" y="68" width="28" height="28" rx="6" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="1.5"/>
          <text x="90" y="87" text-anchor="middle" font-size="14" font-weight="800" fill="${C.white}">x</text>
          <rect x="110" y="68" width="28" height="28" rx="6" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="1.5"/>
          <text x="124" y="87" text-anchor="middle" font-size="14" font-weight="800" fill="${C.white}">x</text>
          ${drawOnesGrid(156, 72, 4, 2, 0, false)}
          <text x="135" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">2x + 4</text>
        `;
        rightHtml = `
          ${drawOnesGrid(294, 52, 12, 4, 0, false)}
          <text x="325" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">12</text>
        `;
        formula = '天平现在左右平衡！左盘是 <strong>2 个未知数 x 和 4 个 1</strong>，右盘是 <strong>12 个 1</strong>。点击第 1 步开始解方程！';
      } else if (step === 1) {
        badge = '第 1 步：两边同时 − 4 → 天平仍平！';
        leftHtml = `
          <rect x="76" y="68" width="28" height="28" rx="6" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="1.5"/>
          <text x="90" y="87" text-anchor="middle" font-size="14" font-weight="800" fill="${C.white}">x</text>
          <rect x="110" y="68" width="28" height="28" rx="6" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="1.5"/>
          <text x="124" y="87" text-anchor="middle" font-size="14" font-weight="800" fill="${C.white}">x</text>
          ${drawOnesGrid(156, 72, 4, 2, 4, false)}
          <text x="135" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.emeraldDark}">2x（拿走 4）</text>
        `;
        rightHtml = `
          ${drawOnesGrid(294, 52, 12, 4, 4, false)}
          <text x="325" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.emeraldDark}">12 − 4 = 8</text>
        `;
        formula = '等式性质①：左右盘<strong>同时拿走 4 个 1</strong>，天平纹丝不动 → 得到 <strong>2x = 8</strong>！';
      } else if (step === 2) {
        badge = '第 2 步：两边同时 ÷ 2（平均分成 2 份）';
        leftHtml = `
          <rect x="86" y="64" width="38" height="36" rx="8" fill="${C.mintSoft}" stroke="${C.emerald}" stroke-dasharray="4 3"/>
          <rect x="91" y="68" width="28" height="28" rx="6" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="1.5"/>
          <text x="105" y="87" text-anchor="middle" font-size="14" font-weight="800" fill="${C.white}">x</text>
          <line x1="135" y1="54" x2="135" y2="104" stroke="${C.coral}" stroke-width="1.8" stroke-dasharray="4 3"/>
          <rect x="146" y="64" width="38" height="36" rx="8" fill="${C.mintSoft}" stroke="${C.emerald}" stroke-dasharray="4 3"/>
          <rect x="151" y="68" width="28" height="28" rx="6" fill="${C.emerald}" opacity="0.45"/>
          <text x="165" y="87" text-anchor="middle" font-size="14" font-weight="800" fill="${C.white}">x</text>
          <text x="135" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.emeraldDark}">2x ÷ 2 = x</text>
        `;
        rightHtml = `
          <line x1="280" y1="77" x2="368" y2="77" stroke="${C.coral}" stroke-width="1.8" stroke-dasharray="4 3"/>
          ${drawOnesGrid(294, 62, 8, 4, 0, true)}
          <text x="325" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.emeraldDark}">8 ÷ 2 = 4</text>
        `;
        formula = '等式性质②：左右盘<strong>同时平均分成 2 份</strong>，每份还是相等 → <strong>1 个 x 正好配 4 个 1</strong>！';
      } else {
        badge = '解出啦！x = 4 ✓（已平衡检验）';
        leftHtml = `
          <rect x="113" y="58" width="44" height="40" rx="9" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="2"/>
          <text x="135" y="85" text-anchor="middle" font-size="18" font-weight="800" fill="${C.white}">x</text>
          <text x="135" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="${C.emeraldDark}">左边：x</text>
        `;
        rightHtml = `
          ${drawOnesGrid(296, 70, 4, 4, 0, false)}
          <text x="325" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="${C.emeraldDark}">右边：4</text>
        `;
        formula = '最终答案：<strong>x = 4</strong>！快代回原方程检验：<strong>2 × 4 + 4 = 8 + 4 = 12 ✓</strong> 左右完全相等！';
      }

      renderLabShell(container, {
        guides: [
          '第 1 步：观察<strong>原方程</strong>，想一想怎么让左盘只剩下绿色方块 <code>x</code>？',
          '第 2 步：点击<strong>「两边同时 −4」</strong>，再点<strong>「两边同时 ÷2」</strong>，盯住横梁是否始终水平。',
          '第 3 步：点击<strong>「得出 x = 4」</strong>，学会养成每次解完都代回检验的好习惯！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${step === 0 ? 'active' : ''}" id="g5e-0">0. 原方程</button>
            <button type="button" class="visual-btn ${step === 1 ? 'active' : ''}" id="g5e-1">1. 两边 −4</button>
            <button type="button" class="visual-btn ${step === 2 ? 'active' : ''}" id="g5e-2">2. 两边 ÷2</button>
            <button type="button" class="visual-btn primary ${step === 3 ? 'active' : ''}" id="g5e-3">3. 得出 x = 4</button>
          </div>
        `,
        bodyHtml: svgFrame(160, `
          <text x="230" y="27" text-anchor="middle" font-size="12.5" font-weight="800" fill="${step === 3 ? C.emeraldDark : C.ink}">${badge}</text>
          <polygon points="230,106 212,138 248,138" fill="${C.muted}"/>
          <line x1="68" y1="104" x2="392" y2="104" stroke="${C.sub}" stroke-width="5" stroke-linecap="round"/>
          <line x1="72" y1="100" x2="198" y2="100" stroke="${C.ink}" stroke-width="2.5"/>
          <line x1="262" y1="100" x2="388" y2="100" stroke="${C.ink}" stroke-width="2.5"/>
          ${leftHtml}
          ${rightHtml}
        `),
        formulaHtml: formula,
        explains: [
          '<strong>为什么解方程必须“两边同时操作”？</strong>因为等号就像天平，你只从左边拿走 4，天平就会歪；两边做<strong>完全一样的动作</strong>，天平才永远保持平衡！',
          '<strong>生活小比喻：</strong>就像两个人手里攥着一样多的弹珠，每人同时丢掉 4 颗、再每人分一半，剩下的一定还一样多。',
          '<strong>做题防踩坑口诀：</strong>「先消加减再消乘除，两边同时记牢记；解完代回原式验，等号两边一样大！」'
        ]
      });

      [0, 1, 2, 3].forEach((s) => container.querySelector(`#g5e-${s}`).addEventListener('click', () => { step = s; draw(); }));
    };

    draw();
  }

  // ===== 15. 五年级 · “拉窗帘”等积变形 & 一半模型 =====
  function renderG5Area(container) {
    let tab = 'curtain'; // 'curtain' | 'half'
    let px = 190;

    const buildCurtain = () => {
      const bx1 = 100;
      const bx2 = 260;
      const by = 132;
      const ty = 44;
      const outLeft = px < bx1;
      const outRight = px > bx2;
      const extLine = outLeft
        ? `<line x1="${px}" y1="${by}" x2="${bx1}" y2="${by}" stroke="${C.muted}" stroke-width="1.6" stroke-dasharray="4 3"/>`
        : (outRight ? `<line x1="${bx2}" y1="${by}" x2="${px}" y2="${by}" stroke="${C.muted}" stroke-width="1.6" stroke-dasharray="4 3"/>` : '');

      const svg = svgFrame(166, `
        <line x1="26" y1="${ty}" x2="434" y2="${ty}" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="34" y="${ty - 8}" font-size="10.5" font-weight="800" fill="${C.coral}">顶部滑轨（平行线 · 高度永远 = 5 cm）</text>
        ${extLine}
        <polygon points="${bx1},${by} ${bx2},${by} ${px},${ty}" fill="${C.emerald}" fill-opacity="0.28" stroke="${C.emeraldDark}" stroke-width="2.2"/>
        <line x1="${bx1}" y1="${by}" x2="${bx2}" y2="${by}" stroke="${C.emeraldDeep}" stroke-width="4" stroke-linecap="round"/>
        <line x1="${px}" y1="${ty}" x2="${px}" y2="${by}" stroke="${C.coral}" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="${px}" y="${by - 8}" width="8" height="8" fill="none" stroke="${C.coral}" stroke-width="1.4"/>
        <circle cx="${px}" cy="${ty}" r="7" fill="${C.coral}" stroke="${C.white}" stroke-width="2"/>
        <text x="${px}" y="${ty - 12}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ink}">P</text>
        <text x="${px + 10}" y="${(ty + by) / 2 + 4}" font-size="10.5" font-weight="800" fill="${C.coral}">h=5</text>
        <text x="${(bx1 + bx2) / 2}" y="${by + 18}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.emeraldDeep}">底 AB = 8 cm（固定不动）</text>
      `);

      const shapeType = (outLeft || outRight) ? '钝角三角形（高在底边延长线上）' : (px === bx1 || px === bx2 ? '直角三角形' : '锐角三角形');
      const formula = `当前形状：<strong>${shapeType}</strong>　|　面积 = 底 × 高 ÷ 2 = <strong>8 × 5 ÷ 2 = 20 cm²</strong>（永远不变！）`;
      return { svg, formula };
    };

    const buildHalf = () => {
      const rx1 = 70;
      const rx2 = 330;
      const ty = 34;
      const by = 132;
      const clampedX = Math.max(rx1, Math.min(rx2, px));
      const pctLeft = Math.round(((clampedX - rx1) / (rx2 - rx1)) * 100);

      const svg = svgFrame(166, `
        <rect x="${rx1}" y="${ty}" width="${rx2 - rx1}" height="${by - ty}" fill="${C.coralSoft}" stroke="${C.sub}" stroke-width="2"/>
        <polygon points="${rx1},${by} ${rx2},${by} ${clampedX},${ty}" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="2"/>
        <circle cx="${clampedX}" cy="${ty}" r="7" fill="${C.coral}" stroke="${C.white}" stroke-width="2"/>
        <text x="${clampedX}" y="${ty - 11}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ink}">顶点 P</text>
        <text x="${(rx1 + rx2) / 2}" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="${C.white}">阴影 = 一半 = 30 cm²</text>
        <text x="352" y="64" font-size="11.5" font-weight="700" fill="${C.ink}">大长方形 = 60 cm²</text>
        <text x="352" y="88" font-size="11.5" font-weight="800" fill="${C.emeraldDark}">绿三角形 = 30 cm²</text>
        <text x="352" y="112" font-size="11.5" font-weight="700" fill="${C.coralDark}">橙色空白 = 30 cm²</text>
        <text x="200" y="150" text-anchor="middle" font-size="11" fill="${C.sub}">长 10 cm × 宽 6 cm（顶点在顶边 ${pctLeft}% 处）</text>
      `);
      const formula = '一半模型：三角形与长方形<strong>同底等高</strong> → 不管顶点 P 移到哪里，阴影面积永远 = <strong>长方形 ÷ 2 = 30 cm²</strong>！';
      return { svg, formula };
    };

    const update = () => {
      const { svg, formula } = tab === 'curtain' ? buildCurtain() : buildHalf();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      const lbl = container.querySelector('#g5a-px-val');
      if (lbl) lbl.textContent = `x = ${px}`;
    };

    const draw = () => {
      const minX = tab === 'curtain' ? 38 : 70;
      const maxX = tab === 'curtain' ? 422 : 330;
      px = Math.max(minX, Math.min(maxX, px));
      const { svg, formula } = tab === 'curtain' ? buildCurtain() : buildHalf();

      renderLabShell(container, {
        guides: tab === 'curtain'
          ? [
            '第 1 步：把滑块慢慢往最左边和最右边拖，把三角形拉成“歪歪的”钝角三角形。',
            '第 2 步：盯紧底边 <strong>AB = 8</strong> 和橙色虚线高度 <strong>h = 5</strong> 有没有变！',
            '第 3 步：哪怕图形看起来拉得很长，底和高没变，面积永远锁定 <strong>20 cm²</strong>！'
          ]
          : [
            '第 1 步：拖动滑块左右滑动长方形顶边上的顶点 P。',
            '第 2 步：观察两边淡橙色空白虽然一个变大、一个变小，但它们合起来的面积变了吗？',
            '第 3 步：记住：只要底占满一条边、顶点落在对面边上，阴影一定是<strong>整块长方形的一半</strong>！'
          ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${tab === 'curtain' ? 'active' : ''}" id="g5a-t1">拉窗帘（等积变形）</button>
            <button type="button" class="visual-btn ${tab === 'half' ? 'active' : ''}" id="g5a-t2">长方形一半模型</button>
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row" style="width:100%;">
              <span>拖动顶点 P 左右滑动：<strong id="g5a-px-val">x = ${px}</strong></span>
              <input type="range" id="g5a-px" min="${minX}" max="${maxX}" step="2" value="${px}" />
            </label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么叫“拉窗帘”？</strong>顶部那条平行线就像窗帘滑轨，把三角形的顶点像窗帘环一样沿着滑轨左右拉，底边没动、两条平行线之间的距离（高）也没动，所以面积一丁点没变！',
          '<strong>生活小比喻：</strong>把一叠卡片推成歪的，虽然侧面斜了，但每张纸没少、总高度没变，占的面积一样大。',
          '<strong>做题防踩坑口诀：</strong>「遇复杂三角形阴影，先找平行线轨拉顶点；只要同底又等高，变形之后秒求积！」'
        ]
      });

      container.querySelector('#g5a-t1').addEventListener('click', () => { tab = 'curtain'; px = 190; draw(); });
      container.querySelector('#g5a-t2').addEventListener('click', () => { tab = 'half'; px = 200; draw(); });
      container.querySelector('#g5a-px').addEventListener('input', (e) => { px = Number(e.target.value); update(); });
    };

    draw();
  }

  // ===== 16. 五年级 · 1–30 质数筛法 & 整除特征体检器（双标签） =====
  function renderG5Number(container) {
    let tab = 'sieve'; // 'sieve' | 'div'
    let sieve2 = false;
    let sieve3 = false;
    let sieve5 = false;
    let checkNum = 126;

    const isCrossed = (n) => (sieve2 && n > 2 && n % 2 === 0)
      || (sieve3 && n > 3 && n % 3 === 0)
      || (sieve5 && n > 5 && n % 5 === 0);

    const drawSieve = () => {
      const doneAll = sieve2 && sieve3 && sieve5;
      let primeCount = 0;
      const cells = Array.from({ length: 30 }).map((_, i) => {
        const n = i + 1;
        let cls = '';
        if (n === 1) {
          cls = 'one';
        } else if (isCrossed(n)) {
          cls = 'crossed';
        } else if (doneAll || (sieve2 && n === 2) || (sieve3 && n === 3) || (sieve5 && n === 5)) {
          cls = 'prime';
          primeCount += 1;
        }
        return `<div class="sieve-cell ${cls}">${n}</div>`;
      }).join('');

      const remaining = Array.from({ length: 29 }, (_, i) => i + 2).filter((n) => !isCrossed(n));

      renderLabShell(container, {
        guides: [
          '第 1 步：先点<strong>「筛去 2 的倍数」</strong>，把除了 2 以外的偶数全部划掉。',
          '第 2 步：再依次点<strong>「筛去 3 的倍数」</strong>和<strong>「筛去 5 的倍数」</strong>（保留 3 和 5 自己）。',
          '第 3 步：数一数最后剩下的翡翠绿格子，正好是 <strong>1–30 的全部 10 个质数</strong>！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn active" id="g5n-t1">1–30 质数筛法</button>
            <button type="button" class="visual-btn" id="g5n-t2">整除特征体检器</button>
          </div>
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${sieve2 ? 'active' : ''}" id="g5s-2">筛去 2 的倍数</button>
            <button type="button" class="visual-btn ${sieve3 ? 'active' : ''}" id="g5s-3">筛去 3 的倍数</button>
            <button type="button" class="visual-btn ${sieve5 ? 'active' : ''}" id="g5s-5">筛去 5 的倍数</button>
            <button type="button" class="visual-btn primary" id="g5s-all">✨ 一键筛完</button>
            <button type="button" class="visual-btn" id="g5s-reset">↺ 重置</button>
          </div>
        `,
        bodyHtml: `<div class="sieve-grid">${cells}</div>`,
        formulaHtml: doneAll
          ? `筛选完成！1–30 内共有 <strong>10 个质数</strong>：<strong>2, 3, 5, 7, 11, 13, 17, 19, 23, 29</strong>（注意 1 既不是质数也不是合数！）。`
          : `当前未划掉（除 1 外）还有 <strong>${remaining.length} 个数</strong>；继续点击上方筛子把合数全筛出去吧！`,
        explains: [
          '<strong>为什么只筛 2、3、5 就足够了？</strong>因为 6×6 = 36 已经超过 30 啦！30 以内的合数至少有一个因数 ≤ 5（也就是 2、3 或 5），筛完这三轮剩下的全是质数！',
          '<strong>生活小比喻：</strong>就像拿 3 把不同孔径的筛子筛豆子，大孔筛走偶数，中孔筛走 3 的倍数，小孔筛走 5 的倍数，留下的全是金灿灿的质数。',
          '<strong>做题防踩坑口诀：</strong>「1 既非质也非合，2 是唯一偶质数；100 以内背牢记，2、3、5、7 起头筛！」'
        ]
      });

      container.querySelector('#g5n-t2').addEventListener('click', () => { tab = 'div'; draw(); });
      container.querySelector('#g5s-2').addEventListener('click', () => { sieve2 = !sieve2; draw(); });
      container.querySelector('#g5s-3').addEventListener('click', () => { sieve3 = !sieve3; draw(); });
      container.querySelector('#g5s-5').addEventListener('click', () => { sieve5 = !sieve5; draw(); });
      container.querySelector('#g5s-all').addEventListener('click', () => { sieve2 = true; sieve3 = true; sieve5 = true; draw(); });
      container.querySelector('#g5s-reset').addEventListener('click', () => { sieve2 = false; sieve3 = false; sieve5 = false; draw(); });
    };

    const buildDivSvgAndFormula = () => {
      const h = Math.floor(checkNum / 100);
      const t = Math.floor((checkNum % 100) / 10);
      const o = checkNum % 10;
      const sum = h + t + o;
      const last2 = checkNum % 100;

      const checks = [
        { d: 2, ok: checkNum % 2 === 0, reason: `末位是 ${o}` },
        { d: 3, ok: sum % 3 === 0, reason: `和=${sum}` },
        { d: 4, ok: last2 % 4 === 0, reason: `末2位=${String(last2).padStart(2, '0')}` },
        { d: 5, ok: o === 0 || o === 5, reason: `末位是 ${o}` },
        { d: 9, ok: sum % 9 === 0, reason: `和=${sum}` }
      ];

      const cards = checks.map((c, i) => {
        const cx = 18 + i * 86;
        const fill = c.ok ? C.emerald : C.white;
        const stroke = c.ok ? C.emeraldDark : C.border;
        const textMain = c.ok ? C.white : C.sub;
        const badgeText = c.ok ? '✓ 可整除' : '✗ 不行';
        return `
          <rect x="${cx}" y="96" width="78" height="60" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
          <text x="${cx + 39}" y="116" text-anchor="middle" font-size="13.5" font-weight="800" fill="${textMain}">÷ ${c.d}</text>
          <text x="${cx + 39}" y="133" text-anchor="middle" font-size="10.5" font-weight="700" fill="${c.ok ? C.white : C.coral}">${badgeText}</text>
          <text x="${cx + 39}" y="148" text-anchor="middle" font-size="9" fill="${c.ok ? C.mintSoft : C.muted}">${c.reason}</text>
        `;
      }).join('');

      const digitBox = (x, label, val, highlight) => `
        <rect x="${x}" y="22" width="44" height="44" rx="9" fill="${highlight ? C.coralSoft : C.mintSoft}" stroke="${highlight ? C.coral : C.emerald}" stroke-width="1.5"/>
        <text x="${x + 22}" y="51" text-anchor="middle" font-size="22" font-weight="800" fill="${highlight ? C.coral : C.emeraldDeep}">${val}</text>
        <text x="${x + 22}" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.sub}">${label}</text>
      `;

      const svg = svgFrame(172, `
        ${digitBox(42, '百位', h, false)}
        ${digitBox(96, '十位', t, false)}
        ${digitBox(150, '个位', o, true)}
        <text x="220" y="48" font-size="12.5" font-weight="800" fill="${C.ink}">各位数字之和：</text>
        <text x="316" y="48" font-size="13.5" font-weight="800" fill="${C.coral}">${h} + ${t} + ${o} = ${sum}</text>
        <text x="220" y="72" font-size="11.5" font-weight="600" fill="${C.sub}">末两位数字：<tspan font-weight="800" fill="${C.emeraldDark}">${String(last2).padStart(2, '0')}</tspan>（专门检查 ÷4）</text>
        ${cards}
      `);

      const passed = checks.filter((c) => c.ok).map((c) => c.d);
      const formula = `<strong>${checkNum}</strong> 体检结果：` + (
        passed.length
          ? `可被 <strong>${passed.join('、')}</strong> 整除！`
          : '不能被 2、3、4、5、9 中的任何一个整除（可以猜猜它是不是质数或 7/11 的倍数？）。'
      );
      return { svg, formula };
    };

    const updateDiv = () => {
      const { svg, formula } = buildDivSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g5d-num-val').textContent = String(checkNum);
    };

    const drawDiv = () => {
      const { svg, formula } = buildDivSvgAndFormula();
      renderLabShell(container, {
        guides: [
          '第 1 步：点几个经典示例数（<strong>126、240、375、504、137</strong>）看看各自亮起哪些翡翠绿体检卡。',
          '第 2 步：拖动滑块随便换一个三位数，先自己看「末位」和「数字之和」猜结论，再核对卡片！',
          '第 3 步：发现规律：查 2、5 只看<strong>个位</strong>，查 4 看<strong>末两位</strong>，查 3、9 看<strong>各位数字之和</strong>！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn" id="g5n-t1">1–30 质数筛法</button>
            <button type="button" class="visual-btn active" id="g5n-t2">整除特征体检器</button>
          </div>
          <div class="visual-toolbar">
            ${[126, 240, 375, 504, 137].map((v) => `<button type="button" class="visual-btn ${checkNum === v ? 'active' : ''}" data-g5num="${v}">${v}</button>`).join('')}
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row" style="width:100%;">
              <span>体检三位数：<strong id="g5d-num-val">${checkNum}</strong></span>
              <input type="range" id="g5d-num" min="100" max="999" step="1" value="${checkNum}" />
            </label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么 3 和 9 要看“各位数字之和”？</strong>因为 10 = 9 + 1、100 = 99 + 1，整百整十拿出来后剩下的余数正好就是百位、十位、个位数字本身相加！',
          '<strong>生活小比喻：</strong>就像给数字做“体检套餐”，不用真的做除法竖式，看尾号和总和就能 1 秒出报告！',
          '<strong>做题防踩坑口诀：</strong>「2、5 看尾巴，4 看末两家；3 和 9 一家人，数字相加来检查！」'
        ]
      });

      container.querySelector('#g5n-t1').addEventListener('click', () => { tab = 'sieve'; draw(); });
      container.querySelector('#g5d-num').addEventListener('input', (e) => { checkNum = Number(e.target.value); updateDiv(); });
      container.querySelectorAll('[data-g5num]').forEach((b) => {
        b.addEventListener('click', () => { checkNum = Number(b.dataset.g5num); drawDiv(); });
      });
    };

    const draw = () => {
      if (tab === 'sieve') drawSieve();
      else drawDiv();
    };
    draw();
  }

  // ===== 17. 五年级 · 长方体切一刀多几个面实验室 =====
  function renderG5Cube(container) {
    let cuts = 1; // 0..4

    const buildSvgAndFormula = () => {
      const segs = cuts + 1;
      const gap = cuts === 0 ? 0 : (cuts >= 3 ? 18 : 24);
      const totalBodyW = 290;
      const segW = Math.floor((totalBodyW - gap * cuts) / segs);
      const startX = Math.round((460 - (segW * segs + gap * cuts)) / 2);
      const y = 62;
      const h = 66;
      const dx = 18;
      const dy = -18;

      let prisms = '';
      for (let i = 0; i < segs; i++) {
        const x = startX + i * (segW + gap);
        const showLeftCut = i > 0;
        const showRightCut = i < segs - 1;

        // 左侧面（如果切开，用暖珊瑚色高亮标注新截面！）
        if (showLeftCut) {
          prisms += `<polygon points="${x},${y} ${x + dx},${y + dy} ${x + dx},${y + h + dy} ${x},${y + h}" fill="${C.coral}" fill-opacity="0.32" stroke="${C.coral}" stroke-width="2"/>
                     <text x="${x + 7}" y="${y + h / 2 - 4}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.coralDark}">+1</text>`;
        }
        // 正面
        prisms += `<rect x="${x}" y="${y}" width="${segW}" height="${h}" fill="${C.mintSoft}" stroke="${C.emeraldDark}" stroke-width="1.6"/>`;
        // 顶面
        prisms += `<polygon points="${x},${y} ${x + dx},${y + dy} ${x + segW + dx},${y + dy} ${x + segW},${y}" fill="${C.mintTint}" stroke="${C.emeraldDark}" stroke-width="1.6"/>`;
        // 右侧面
        if (showRightCut) {
          prisms += `<polygon points="${x + segW},${y} ${x + segW + dx},${y + dy} ${x + segW + dx},${y + h + dy} ${x + segW},${y + h}" fill="${C.coral}" fill-opacity="0.88" stroke="${C.coralDark}" stroke-width="1.8"/>
                     <text x="${x + segW + dx / 2}" y="${y + h / 2 - 2}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.white}">+1</text>`;
        } else {
          prisms += `<polygon points="${x + segW},${y} ${x + segW + dx},${y + dy} ${x + segW + dx},${y + h + dy} ${x + segW},${y + h}" fill="${C.mintMid}" stroke="${C.emeraldDark}" stroke-width="1.6"/>`;
        }
        prisms += `<text x="${x + segW / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ink}">${i + 1}</text>`;
      }

      // 在每个切口顶部标出“第 k 刀 (+2面)”
      let cutLabels = '';
      for (let c = 0; c < cuts; c++) {
        const cx = startX + (c + 1) * segW + c * gap + gap / 2 + dx / 2;
        cutLabels += `
          <line x1="${cx}" y1="26" x2="${cx}" y2="${y + h + 8}" stroke="${C.coral}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.65"/>
          <text x="${cx}" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="${C.coral}">第${c + 1}刀</text>
          <text x="${cx}" y="${y + h + 22}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.coralDark}">+2面</text>
        `;
      }

      const added = cuts * 2;
      const svg = svgFrame(166, `${prisms}${cutLabels}`);
      const formula = cuts === 0
        ? '还没动刀：完整长方体 <strong>1 段</strong>，新增表面积 = <strong>0 个面</strong>（还是原来的 6 个面）。'
        : `切 <strong>${cuts} 刀</strong> → 分成 <strong>${segs} 段</strong> → 新增暖珊瑚色截面 = <strong>${cuts} × 2 = ${added} 个面</strong>（每切 1 刀一定多出 2 个新面！）`;
      return { svg, formula };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g5cu-val').textContent = `${cuts} 刀（切成 ${cuts + 1} 段，多出 ${cuts * 2} 个面）`;
      container.querySelectorAll('[data-g5cut]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.g5cut) === cuts);
      });
      const r = container.querySelector('#g5cu-range');
      if (r && Number(r.value) !== cuts) r.value = String(cuts);
    };

    const { svg, formula } = buildSvgAndFormula();
    renderLabShell(container, {
      guides: [
        '第 1 步：点<strong>「切 1 刀」</strong>，盯着切缝两边同时露出来的<strong>两个暖珊瑚色截面</strong>。',
        '第 2 步：再点<strong>「切 2 刀」「切 3 刀」</strong>，数一数一共有几个 <code>+2面</code>。',
        '第 3 步：验证公式：<code>新增面数 = 刀数 × 2 = (段数 − 1) × 2</code>！'
      ],
      controlsHtml: `
        <div class="visual-toolbar">
          <button type="button" class="visual-btn ${cuts === 0 ? 'active' : ''}" data-g5cut="0">原木（0刀）</button>
          <button type="button" class="visual-btn ${cuts === 1 ? 'active' : ''}" data-g5cut="1">切 1 刀</button>
          <button type="button" class="visual-btn ${cuts === 2 ? 'active' : ''}" data-g5cut="2">切 2 刀</button>
          <button type="button" class="visual-btn ${cuts === 3 ? 'active' : ''}" data-g5cut="3">切 3 刀</button>
        </div>
        <div class="visual-controls">
          <label class="visual-slider-row" style="width:100%;">
            <span>切割状态：<strong id="g5cu-val">${cuts} 刀（切成 ${cuts + 1} 段，多出 ${cuts * 2} 个面）</strong></span>
            <input type="range" id="g5cu-range" min="0" max="4" step="1" value="${cuts}" />
          </label>
        </div>
      `,
      bodyHtml: svg,
      formulaHtml: formula,
      explains: [
        '<strong>为什么切 1 刀多出 2 个面而不是 1 个？</strong>因为原本藏在木头里面的“刀口”，分开后左边露出一张新脸、右边也露出一张新脸，正好成双成对多出 2 个截面！',
        '<strong>生活小比喻：</strong>切开一根火腿肠或一根面包，每切一刀都能看到两块切面面对面。',
        '<strong>做题防踩坑口诀：</strong>「切一刀多两面，段数减 1 是刀数；平行哪个面切下去，多出来的面积就和哪个面一样大！」'
      ]
    });

    container.querySelector('#g5cu-range').addEventListener('input', (e) => { cuts = Number(e.target.value); update(); });
    container.querySelectorAll('[data-g5cut]').forEach((b) => {
      b.addEventListener('click', () => { cuts = Number(b.dataset.g5cut); update(); });
    });
  }

  // ===== 18. 六年级 · 分数裂项“消消乐” & 量率对应条图（双标签） =====
  function renderG6Frac(container) {
    let tab = 'tele'; // 'tele' | 'bar'
    let step = 0; // 0: 原式, 1: 展开裂项, 2: 一一抵消
    let barIdx = 0;

    const barPresets = [
      { label: '看了 2/5 = 48 页', num: 2, den: 5, part: 48, total: 120 },
      { label: '修了 3/4 = 90 米', num: 3, den: 4, part: 90, total: 120 },
      { label: '用了 5/8 = 100 元', num: 5, den: 8, part: 100, total: 160 }
    ];

    const draw = () => {
      if (tab === 'tele') {
        let inner = '';
        let formula = '';

        if (step === 0) {
          const xs = [66, 166, 266, 366];
          xs.forEach((cx, i) => {
            inner += `
              <rect x="${cx - 32}" y="52" width="64" height="58" rx="10" fill="${C.mintSoft}" stroke="${C.emerald}" stroke-width="1.5"/>
              ${svgFrac(cx, 80, '1', `${i + 1}×${i + 2}`, C.emeraldDeep, 12.5)}
              ${i < 3 ? `<text x="${cx + 50}" y="86" text-anchor="middle" font-size="16" font-weight="800" fill="${C.sub}">+</text>` : ''}
            `;
          });
          inner += `<text x="230" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.sub}">通分太麻烦？点击「展开裂项」，把每一项拆成两个分数相减！</text>`;
          formula = '经典裂项公式：<strong>1 ÷ [n×(n+1)] = 1/n − 1/(n+1)</strong>。快点上方按钮看神奇变化！';
        } else {
          const cancelled = step === 2;
          // 展开 4 组：(1 - 1/2) + (1/2 - 1/3) + (1/3 - 1/4) + (1/4 - 1/5)
          const items = [
            { txt: '1', x: 34, type: 'keep', isInt: true },
            { txt: '−', x: 56, op: true },
            { n: '1', d: '2', x: 78, pair: 1 },
            { txt: '+', x: 104, op: true },
            { n: '1', d: '2', x: 128, pair: 1 },
            { txt: '−', x: 152, op: true },
            { n: '1', d: '3', x: 176, pair: 2 },
            { txt: '+', x: 202, op: true },
            { n: '1', d: '3', x: 226, pair: 2 },
            { txt: '−', x: 250, op: true },
            { n: '1', d: '4', x: 274, pair: 3 },
            { txt: '+', x: 300, op: true },
            { n: '1', d: '4', x: 324, pair: 3 },
            { txt: '−', x: 348, op: true },
            { n: '1', d: '5', x: 374, type: 'keep' }
          ];

          if (cancelled) {
            // 给三对抵消项画柔和背景框 + “= 0”
            [
              { x: 48, w: 94 },
              { x: 146, w: 94 },
              { x: 244, w: 94 }
            ].forEach((p) => {
              inner += `<rect x="${p.x}" y="42" width="${p.w}" height="68" rx="10" fill="${C.coralSoft}" stroke="${C.coralBorder}" stroke-dasharray="4 3"/>
                        <text x="${p.x + p.w / 2}" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="${C.coral}">抵消 = 0</text>`;
            });
            // 首尾高亮
            inner += `<rect x="14" y="48" width="31" height="54" rx="8" fill="${C.emerald}"/>`;
            inner += `<rect x="357" y="48" width="34" height="54" rx="8" fill="${C.emerald}"/>`;
          }

          items.forEach((it) => {
            if (it.op) {
              const col = cancelled && it.x >= 50 && it.x <= 340 ? C.muted : C.ink;
              inner += `<text x="${it.x}" y="81" text-anchor="middle" font-size="14" font-weight="800" fill="${col}">${it.txt}</text>`;
            } else if (it.isInt) {
              inner += `<text x="${it.x}" y="83" text-anchor="middle" font-size="18" font-weight="800" fill="${cancelled ? C.white : C.emeraldDeep}">${it.txt}</text>`;
            } else {
              const isCanc = cancelled && it.pair;
              const col = cancelled ? (it.type === 'keep' ? C.white : C.muted) : C.emeraldDeep;
              inner += svgFrac(it.x, 76, it.n, it.d, col, 11.5);
              if (isCanc) {
                inner += `<line x1="${it.x - 11}" y1="90" x2="${it.x + 11}" y2="62" stroke="${C.coral}" stroke-width="2.2" stroke-linecap="round"/>`;
              }
            }
          });

          if (cancelled) {
            inner += `<text x="406" y="81" text-anchor="middle" font-size="15" font-weight="800" fill="${C.ink}">=</text>`;
            inner += svgFrac(432, 76, '4', '5', C.emeraldDark, 14);
            inner += `<text x="230" y="150" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.emeraldDark}">中间全部成对划掉！只剩 头(1) − 尾(1/5) = 4/5！</text>`;
            formula = '消消乐大成功：<strong>1 − 1/5 = 4/5</strong>（就算有 99 项连加，也只要算 <strong>1 − 1/100 = 99/100</strong>！）。';
          } else {
            inner += `<text x="230" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.sub}">仔细看：−1/2 和 +1/2、−1/3 和 +1/3、−1/4 和 +1/4 是不是刚好相反？</text>`;
            formula = '已经拆开成 4 组减法啦！快点<strong>「一一抵消」</strong>把中间成对相反的分数划掉吧！';
          }
        }

        renderLabShell(container, {
          guides: [
            '第 1 步：先看原算式，体验一下如果要硬算通分 2×6×12×20 会多累人。',
            '第 2 步：点击<strong>「展开裂项」</strong>，核对 <code>1/(2×3)</code> 是不是真的等于 <code>1/2 − 1/3</code>。',
            '第 3 步：点击<strong>「一一抵消」</strong>，看中间 3 对分数怎样瞬间变 0，只剩下头和尾！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn active" id="g6f-t1">分数裂项“消消乐”</button>
              <button type="button" class="visual-btn" id="g6f-t2">量率对应求单位“1”</button>
            </div>
            <div class="visual-toolbar">
              <button type="button" class="visual-btn ${step === 0 ? 'active' : ''}" id="g6t-0">0. 原算式</button>
              <button type="button" class="visual-btn ${step === 1 ? 'active' : ''}" id="g6t-1">1. 展开裂项</button>
              <button type="button" class="visual-btn primary ${step === 2 ? 'active' : ''}" id="g6t-2">2. 一一抵消</button>
            </div>
          `,
          bodyHtml: svgFrame(162, inner),
          formulaHtml: formula,
          explains: [
            '<strong>为什么 1/[n×(n+1)] = 1/n − 1/(n+1)？</strong>反向通分验证就懂了：<code>(n+1 − n) ÷ [n(n+1)] = 1 ÷ [n(n+1)]</code>，分子相减刚好等于 1！',
            '<strong>生活小比喻：</strong>就像玩消消乐，左边减 1 个、右边加 1 个，碰在一起“砰”的一声双双抵消消失！',
            '<strong>做题防踩坑口诀：</strong>「母积子差直接裂，中间对消留首尾；如果分母差 2 不是 1，别忘最后乘 1/2！」'
          ]
        });

        container.querySelector('#g6f-t2').addEventListener('click', () => { tab = 'bar'; draw(); });
        [0, 1, 2].forEach((s) => container.querySelector(`#g6t-${s}`).addEventListener('click', () => { step = s; draw(); }));
      } else {
        const p = barPresets[barIdx];
        const barX = 46;
        const barW = 368;
        const partW = Math.round((p.num / p.den) * barW);
        const segW = barW / p.den;
        const ticks = Array.from({ length: p.den - 1 }).map((_, i) => {
          const tx = barX + (i + 1) * segW;
          return `<line x1="${tx}" y1="68" x2="${tx}" y2="104" stroke="${C.white}" stroke-width="1.6" stroke-dasharray="3 2"/>`;
        }).join('');

        renderLabShell(container, {
          guides: [
            '第 1 步：切换 3 个经典例子，认清哪个是<strong>“部分量”</strong>、哪个是它对应的<strong>“分率”</strong>。',
            '第 2 步：盯着条形图：整条未知的叫<strong>单位“1”</strong>，涂绿的这一段正好有 <code>${p.num}</code> 份。',
            '第 3 步：先用 <code>部分量 ÷ 份数</code> 算出 1 小格，再乘总格数，体会为什么“求单位 1 用除法”！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn" id="g6f-t1">分数裂项“消消乐”</button>
              <button type="button" class="visual-btn active" id="g6f-t2">量率对应求单位“1”</button>
            </div>
            <div class="visual-toolbar">
              ${barPresets.map((bp, idx) => `<button type="button" class="visual-btn ${barIdx === idx ? 'active' : ''}" data-g6b="${idx}">${bp.label}</button>`).join('')}
            </div>
          `,
          bodyHtml: svgFrame(152, `
            <path d="M ${barX} 56 L ${barX} 44 L ${barX + barW} 44 L ${barX + barW} 56" fill="none" stroke="${C.coral}" stroke-width="2"/>
            <text x="${barX + barW / 2}" y="35" text-anchor="middle" font-size="12.5" font-weight="800" fill="${C.coral}">单位“1”（总量）= ${p.total}</text>
            <rect x="${barX}" y="68" width="${barW}" height="36" rx="7" fill="${C.mintSoft}" stroke="${C.mintTint}" stroke-width="1.5"/>
            <rect x="${barX}" y="68" width="${partW}" height="36" rx="7" fill="${C.emerald}" stroke="${C.emeraldDark}" stroke-width="1.5"/>
            ${ticks}
            <text x="${barX + partW / 2}" y="91" text-anchor="middle" font-size="12" font-weight="800" fill="${C.white}">${p.num}/${p.den}（对应 ${p.part}）</text>
            <text x="${barX + partW + (barW - partW) / 2}" y="91" text-anchor="middle" font-size="11" font-weight="700" fill="${C.sub}">还剩 ${p.den - p.num}/${p.den}</text>
            <text x="${barX + partW / 2}" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="${C.emeraldDark}">1 小格 = ${p.part} ÷ ${p.num} = ${p.part / p.num}</text>
          `),
          formulaHtml: `量率对应公式：单位“1” = 部分量 ÷ 对应分率 = <strong>${p.part} ÷ (${p.num}/${p.den}) = ${p.part} × (${p.den}/${p.num}) = ${p.total}</strong>！`,
          explains: [
            '<strong>为什么求单位“1”要用除法？</strong>因为已知的是“整条的几分之几”反推整条！先除以分子算 1 份，再乘分母算全部，合起来恰好就是“除以这个分数”。',
            '<strong>生活小比喻：</strong>买了整盒糖的 2/5 正好有 48 颗，那么每 1/5 就是 24 颗，整盒 5 份一共 120 颗！',
            '<strong>做题防踩坑口诀：</strong>「“是、占、比”后面找单位 1；单位 1 已知用乘法，单位 1 未知用除法，量率一定要对应！」'
          ]
        });

        container.querySelector('#g6f-t1').addEventListener('click', () => { tab = 'tele'; draw(); });
        container.querySelectorAll('[data-g6b]').forEach((b) => {
          b.addEventListener('click', () => { barIdx = Number(b.dataset.g6b); draw(); });
        });
      }
    };

    draw();
  }

  // ===== 19. 六年级 · 双队合作修路工程进度模拟 =====
  function renderG6Ratio(container) {
    let a = 6; // 甲队单做天数
    let b = 12; // 乙队单做天数
    let t = 1.5;
    let timer = null;

    const stopAnim = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    registerCleanup(stopAnim);

    const buildSvgAndFormula = () => {
      const rateA = 1 / a;
      const rateB = 1 / b;
      const tMeet = (a * b) / (a + b);
      if (t > tMeet) t = tMeet;

      const doneA = Math.min(1, t * rateA);
      const doneB = Math.min(1, t * rateB);
      const rem = Math.max(0, 1 - doneA - doneB);
      const roadX = 42;
      const roadW = 376;
      const wA = doneA * roadW;
      const wB = doneB * roadW;
      const finished = rem <= 0.001;

      const svg = svgFrame(160, `
        <text x="230" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}">把整条公路看作工程总量“<tspan fill="${C.coral}">1</tspan>”</text>
        <rect x="${roadX}" y="64" width="${roadW}" height="34" rx="10" fill="${C.border}" stroke="${C.sub}" stroke-width="1.5"/>
        <rect x="${roadX}" y="64" width="${wA}" height="34" rx="8" fill="${C.emerald}"/>
        <rect x="${roadX + roadW - wB}" y="64" width="${wB}" height="34" rx="8" fill="${C.mintStrong}"/>
        ${wA > 42 ? `<text x="${roadX + wA / 2}" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.white}">${Math.round(doneA * 100)}%</text>` : ''}
        ${wB > 42 ? `<text x="${roadX + roadW - wB / 2}" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.white}">${Math.round(doneB * 100)}%</text>` : ''}
        <text x="${roadX}" y="54" font-size="11" font-weight="800" fill="${C.emeraldDark}">甲队 →（每天 1/${a}）</text>
        <text x="${roadX + roadW}" y="54" text-anchor="end" font-size="11" font-weight="800" fill="${C.sub}">← 乙队（每天 1/${b}）</text>
        ${finished
          ? `<text x="${Math.max(132, Math.min(328, roadX + wA))}" y="122" text-anchor="middle" font-size="13" font-weight="800" fill="${C.coral}">★ 完工相遇！合做总用时 = ${tMeet.toFixed(2)} 天</text>`
          : `<text x="${roadX + wA + (roadW - wA - wB) / 2}" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.coral}">还剩 ${Math.round(rem * 100)}% 未修</text>`}
        <text x="230" y="143" text-anchor="middle" font-size="10.5" fill="${C.sub}">合做效率 = 1/${a} + 1/${b} = ${a + b}/${a * b}（每天修整条路的 ${Math.round((rateA + rateB) * 100)}%）</text>
      `);

      const formula = `合做完工天数 = 1 ÷ (1/${a} + 1/${b}) = <strong>${a * b} ÷ ${a + b} ≈ ${tMeet.toFixed(2)} 天</strong>（当前已修 <strong>${t.toFixed(1)} 天</strong>，进度 <strong>${Math.round((doneA + doneB) * 100)}%</strong>）`;
      return { svg, formula, tMeet };
    };

    const update = () => {
      const { svg, formula, tMeet } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g6r-a-val').textContent = `${a} 天`;
      container.querySelector('#g6r-b-val').textContent = `${b} 天`;
      container.querySelector('#g6r-t-val').textContent = `${t.toFixed(1)} 天`;
      const tr = container.querySelector('#g6r-t');
      if (tr) {
        tr.max = tMeet.toFixed(2);
        if (Number(tr.value) !== t) tr.value = String(t);
      }
      const playBtn = container.querySelector('#g6r-play');
      if (playBtn) playBtn.textContent = timer ? '⏸ 暂停' : '▶ 播放';
    };

    const { svg, formula, tMeet } = buildSvgAndFormula();
    renderLabShell(container, {
      guides: [
        '第 1 步：点<strong>「▶ 播放」</strong>，看甲队从左、乙队从右一起推进修路！',
        '第 2 步：拖动滑块改变甲队单做天数 <code>a</code> 和乙队单做天数 <code>b</code>，猜猜合做天数会比甲单做更长还是更短？',
        '第 3 步：记住：千万不能把天数直接相加或取平均！<strong>合做效率 = 1/a + 1/b</strong>。'
      ],
      controlsHtml: `
        <div class="visual-toolbar">
          <button type="button" class="visual-btn primary" id="g6r-play">▶ 播放</button>
          <button type="button" class="visual-btn" id="g6r-reset">↺ 重置</button>
        </div>
        <div class="visual-controls">
          <label class="visual-slider-row"><span>甲队单做：<strong id="g6r-a-val">${a} 天</strong></span><input type="range" id="g6r-a" min="4" max="12" step="1" value="${a}" /></label>
          <label class="visual-slider-row"><span>乙队单做：<strong id="g6r-b-val">${b} 天</strong></span><input type="range" id="g6r-b" min="4" max="12" step="1" value="${b}" /></label>
          <label class="visual-slider-row"><span>已修天数 t：<strong id="g6r-t-val">${t.toFixed(1)} 天</strong></span><input type="range" id="g6r-t" min="0" max="${tMeet.toFixed(2)}" step="0.1" value="${t}" /></label>
        </div>
      `,
      bodyHtml: svg,
      formulaHtml: formula,
      explains: [
        '<strong>为什么把整条路设成“1”？</strong>因为题目常常不告诉你公路到底有多长，设成“1”后，甲 6 天修完就是每天修 1/6，两个分数相加就是合做速度！',
        '<strong>生活小比喻：</strong>就像“相遇问题”！总路程是 1，甲速度是 1/a，乙速度是 1/b，相遇时间当然 = <code>1 ÷ (1/a + 1/b)</code>！',
        '<strong>做题防踩坑口诀：</strong>「合做天数一定比单做最快的还短！千万别用 (a+b)÷2 蒙人，先算效率和再倒过来！」'
      ]
    });

    container.querySelector('#g6r-a').addEventListener('input', (e) => { stopAnim(); a = Number(e.target.value); update(); });
    container.querySelector('#g6r-b').addEventListener('input', (e) => { stopAnim(); b = Number(e.target.value); update(); });
    container.querySelector('#g6r-t').addEventListener('input', (e) => { stopAnim(); t = Number(e.target.value); update(); });
    container.querySelector('#g6r-reset').addEventListener('click', () => { stopAnim(); t = 0; update(); });
    container.querySelector('#g6r-play').addEventListener('click', () => {
      if (timer) {
        stopAnim();
        update();
        return;
      }
      const curMeet = (a * b) / (a + b);
      if (t >= curMeet - 0.05) t = 0;
      timer = setInterval(() => {
        const lim = (a * b) / (a + b);
        t = Math.min(lim, Number((t + 0.1).toFixed(2)));
        if (t >= lim) stopAnim();
        update();
      }, 90);
      update();
    });
  }

  // ===== 20. 六年级 · 方中圆与“叶子阴影”容斥割补（双标签） =====
  function renderG6Circle(container) {
    let tab = 'inscribe'; // 'inscribe' | 'leaf'
    let mode = 'sq_out'; // 'sq_out' (方中圆) | 'cir_out' (圆中方)
    let r = 5;
    let leafStep = 0; // 0: 叶子, 1: 拆两个1/4圆, 2: 重叠减正方形

    const buildInscribe = () => {
      const cx = 118;
      const cy = 82;
      const pxR = 52;
      const sqSide = 2 * r;
      const cirArea = 3.14 * r * r;
      let shapeSvg = '';
      let formula = '';

      if (mode === 'sq_out') {
        const sqArea = sqSide * sqSide;
        shapeSvg = `
          <rect x="${cx - pxR}" y="${cy - pxR}" width="${pxR * 2}" height="${pxR * 2}" fill="${C.coralSoft}" stroke="${C.coral}" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy}" r="${pxR}" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="2"/>
          <line x1="${cx}" y1="${cy}" x2="${cx + pxR}" y2="${cy}" stroke="${C.white}" stroke-width="2"/>
          <text x="${cx + pxR / 2}" y="${cy - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.white}">r=${r}</text>
          <text x="220" y="50" font-size="13.5" font-weight="800" fill="${C.ink}">方中圆（圆内切正方形）</text>
          <text x="220" y="76" font-size="12" fill="${C.sub}">正方形边长 = 2r = ${sqSide} → 面积 = ${sqArea.toFixed(0)}</text>
          <text x="220" y="99" font-size="12" fill="${C.emeraldDark}" font-weight="700">圆面积 = πr² ≈ ${cirArea.toFixed(2)}</text>
          <text x="220" y="124" font-size="13" font-weight="800" fill="${C.coral}">面积比：正方形 : 圆 = 4 : π</text>
        `;
        formula = `方中圆固定比例：<strong>S正 : S圆 = 4 : π</strong>（不管半径 r 是多少，阴影四小角面积 = <strong>0.86 r²</strong>！）。`;
      } else {
        const half = pxR / Math.SQRT2;
        const sqArea = 2 * r * r;
        shapeSvg = `
          <circle cx="${cx}" cy="${cy}" r="${pxR}" fill="${C.coralSoft}" stroke="${C.coral}" stroke-width="2"/>
          <rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="2"/>
          <line x1="${cx - pxR}" y1="${cy}" x2="${cx + pxR}" y2="${cy}" stroke="${C.white}" stroke-width="1.8" stroke-dasharray="4 3"/>
          <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="${C.white}">d=2r=${sqSide}</text>
          <text x="220" y="50" font-size="13.5" font-weight="800" fill="${C.ink}">圆中方（正方形内接圆）</text>
          <text x="220" y="76" font-size="12" fill="${C.sub}">正方形对角线 = 2r → 面积 = 2r² = ${sqArea}</text>
          <text x="220" y="99" font-size="12" fill="${C.emeraldDark}" font-weight="700">圆面积 = πr² ≈ ${cirArea.toFixed(2)}</text>
          <text x="220" y="124" font-size="13" font-weight="800" fill="${C.coral}">面积比：圆 : 正方形 = π : 2</text>
        `;
        formula = `圆中方固定比例：<strong>S圆 : S正 = π : 2</strong>（四个弓形空白面积 = <strong>1.14 r²</strong>，记住 2r² 算正方形超快！）。`;
      }

      return { svg: svgFrame(162, shapeSvg), formula };
    };

    const drawLeaf = () => {
      const a = 10;
      const qArea = (3.14 * a * a) / 4; // 78.5
      const leafArea = 2 * qArea - a * a; // 57
      const s = 96;
      const sx = 54;
      const sy = 34;

      let inner = '';
      if (leafStep === 0) {
        // 纯叶子阴影
        inner = `
          <rect x="${sx}" y="${sy}" width="${s}" height="${s}" fill="${C.white}" stroke="${C.sub}" stroke-width="1.8"/>
          <path d="M ${sx} ${sy} A ${s} ${s} 0 0 1 ${sx + s} ${sy + s} A ${s} ${s} 0 0 1 ${sx} ${sy} Z" fill="${C.emerald}" stroke="${C.emeraldDeep}" stroke-width="2"/>
          <text x="${sx + s / 2}" y="${sy + s + 18}" text-anchor="middle" font-size="11" font-weight="700" fill="${C.sub}">边长 = 10 cm</text>
          <text x="196" y="64" font-size="13" font-weight="800" fill="${C.ink}">神秘“叶子”阴影怎么求？</text>
          <text x="196" y="88" font-size="12" fill="${C.sub}">它既不是圆也不是三角形，</text>
          <text x="196" y="108" font-size="12" fill="${C.emeraldDark}" font-weight="700">点「拆成两个 1/4 圆」看魔法！</text>
        `;
      } else if (leafStep === 1) {
        const ms = 66;
        inner = `
          <path d="M 38 114 L 38 ${114 - ms} A ${ms} ${ms} 0 0 1 ${38 + ms} 114 Z" fill="${C.emerald}" fill-opacity="0.72" stroke="${C.emeraldDark}" stroke-width="1.8"/>
          <text x="${38 + ms / 2}" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.emeraldDark}">1/4 圆 = 78.5</text>
          <text x="128" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="${C.ink}">+</text>
          <path d="M ${154 + ms} ${114 - ms} L ${154 + ms} 114 A ${ms} ${ms} 0 0 1 154 ${114 - ms} Z" fill="${C.mintStrong}" fill-opacity="0.78" stroke="${C.emeraldDark}" stroke-width="1.8"/>
          <text x="${154 + ms / 2}" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="${C.emeraldDark}">1/4 圆 = 78.5</text>
          <text x="246" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="${C.coral}">=</text>
          <text x="348" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="${C.ink}">盖满整个正方形</text>
          <text x="348" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="${C.coral}">中间叶子被盖了 2 次！</text>
        `;
      } else {
        inner = `
          <rect x="${sx}" y="${sy}" width="${s}" height="${s}" fill="${C.mintSoft}" stroke="${C.sub}" stroke-width="1.8"/>
          <path d="M ${sx} ${sy + s} L ${sx} ${sy} A ${s} ${s} 0 0 1 ${sx + s} ${sy + s} Z" fill="${C.emerald}" fill-opacity="0.32"/>
          <path d="M ${sx + s} ${sy} L ${sx + s} ${sy + s} A ${s} ${s} 0 0 1 ${sx} ${sy} Z" fill="${C.emerald}" fill-opacity="0.32"/>
          <path d="M ${sx} ${sy} A ${s} ${s} 0 0 1 ${sx + s} ${sy + s} A ${s} ${s} 0 0 1 ${sx} ${sy} Z" fill="${C.coral}" fill-opacity="0.82" stroke="${C.coralDark}" stroke-width="2"/>
          <text x="192" y="54" font-size="13" font-weight="800" fill="${C.ink}">容斥公式一招秒杀：</text>
          <text x="192" y="80" font-size="12" fill="${C.sub}">两个 1/4 圆 = 2 × 78.5 = 157</text>
          <text x="192" y="102" font-size="12" fill="${C.sub}">减去正方形面积 = 10 × 10 = 100</text>
          <text x="192" y="128" font-size="13.5" font-weight="800" fill="${C.coral}">叶子阴影 = 157 − 100 = 57 cm²</text>
        `;
      }

      renderLabShell(container, {
        guides: [
          '第 1 步：看清楚<strong>「叶子」</strong>刚好是两个 1/4 圆扇形交叠在一起的地方。',
          '第 2 步：依次点击<strong>「拆成两个 1/4 圆」</strong>和<strong>「重叠减正方形」</strong>。',
          '第 3 步：记住黄金口诀：<code>叶子 = 2 × (1/4圆) − 正方形 = 0.57 r²</code>！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn" id="g6c-t1">方中圆 vs 圆中方</button>
            <button type="button" class="visual-btn active" id="g6c-t2">“叶子阴影”容斥割补</button>
          </div>
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${leafStep === 0 ? 'active' : ''}" id="g6l-0">0. 看到叶子</button>
            <button type="button" class="visual-btn ${leafStep === 1 ? 'active' : ''}" id="g6l-1">1. 拆两个 1/4 圆</button>
            <button type="button" class="visual-btn primary ${leafStep === 2 ? 'active' : ''}" id="g6l-2">2. 重叠减正方形</button>
          </div>
        `,
        bodyHtml: svgFrame(162, inner),
        formulaHtml: `<strong>叶子阴影 = 2 × (1/4 圆) − 正方形 = 2 × ${qArea} − ${a * a} = ${leafArea} cm²</strong>（π ≈ 3.14）！`,
        explains: [
          '<strong>为什么减一次正方形正好就是叶子？</strong>把两个扇形铺进正方形，空白角各铺了 1 层，唯独中间叶子铺了 2 层！减去 1 个整正方形（每处减 1 层），剩下的就刚好是那片叶子！',
          '<strong>生活小比喻：</strong>就像小学的韦恩图容斥原理搬到了图形里：<code>A + B − 总面积 = 重叠部分</code>！',
          '<strong>做题防踩坑口诀：</strong>「遇叶子阴影先找扇形，2 个 1/4 圆拼半圆；减掉正方形面积，0.57 倍 r 方快验算！」'
        ]
      });

      container.querySelector('#g6c-t1').addEventListener('click', () => { tab = 'inscribe'; draw(); });
      [0, 1, 2].forEach((s) => container.querySelector(`#g6l-${s}`).addEventListener('click', () => { leafStep = s; draw(); }));
    };

    const updateInscribe = () => {
      const { svg, formula } = buildInscribe();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g6c-r-val').textContent = `r = ${r} cm`;
    };

    const draw = () => {
      if (tab === 'inscribe') {
        const { svg, formula } = buildInscribe();
        renderLabShell(container, {
          guides: [
            '第 1 步：对比切换<strong>「方中圆」</strong>与<strong>「圆中方」</strong>，看清谁在里面、谁在外面。',
            '第 2 步：拖动半径滑块 <code>r</code>，发现无论放大还是缩小，面积比 <strong>4 : π</strong> 和 <strong>π : 2</strong> 都纹丝不动！',
            '第 3 步：特别注意「圆中方」里，正方形的<strong>对角线</strong>等于圆的直径，面积 = <code>2r²</code>！'
          ],
          controlsHtml: `
            <div class="visual-toolbar">
              <button type="button" class="visual-btn active" id="g6c-t1">方中圆 vs 圆中方</button>
              <button type="button" class="visual-btn" id="g6c-t2">“叶子阴影”容斥割补</button>
            </div>
            <div class="visual-toolbar">
              <button type="button" class="visual-btn ${mode === 'sq_out' ? 'active' : ''}" id="g6m-sq">方中圆 (4 : π)</button>
              <button type="button" class="visual-btn ${mode === 'cir_out' ? 'active' : ''}" id="g6m-cir">圆中方 (π : 2)</button>
            </div>
            <div class="visual-controls">
              <label class="visual-slider-row" style="width:100%;">
                <span>圆的半径：<strong id="g6c-r-val">r = ${r} cm</strong></span>
                <input type="range" id="g6c-r" min="2" max="6" step="1" value="${r}" />
              </label>
            </div>
          `,
          bodyHtml: svg,
          formulaHtml: formula,
          explains: [
            '<strong>为什么比例永远不变？</strong>因为正方形和圆的面积里都带着 <code>r²</code>，写进比例里时 <code>r²</code> 上下约掉了，只剩下纯常数 <strong>4 : π</strong> 和 <strong>π : 2</strong>！',
            '<strong>生活小比喻：</strong>就像在正方形餐盘上放最大的圆披萨（方中圆），或者把圆饼切成最大的方形蛋糕（圆中方），比例固定不变。',
            '<strong>做题防踩坑口诀：</strong>「方中圆是 4 比 π，圆中方是 π 比 2；圆内正方形别找边长，用对角线 × 半径更简单！」'
          ]
        });

        container.querySelector('#g6c-t2').addEventListener('click', () => { tab = 'leaf'; draw(); });
        container.querySelector('#g6m-sq').addEventListener('click', () => { mode = 'sq_out'; draw(); });
        container.querySelector('#g6m-cir').addEventListener('click', () => { mode = 'cir_out'; draw(); });
        container.querySelector('#g6c-r').addEventListener('input', (e) => { r = Number(e.target.value); updateInscribe(); });
      } else {
        drawLeaf();
      }
    };

    draw();
  }

  // ===== 21. 六年级 · 商品利润“涨价打折”瀑布图 =====
  function renderG6Percent(container) {
    let cost = 100;
    let markup = 20; // %
    let discount = 8; // 折 (5..10)

    const buildSvgAndFormula = () => {
      const listPrice = Number((cost * (1 + markup / 100)).toFixed(2));
      const salePrice = Number((listPrice * (discount / 10)).toFixed(2));
      const profit = Number((salePrice - cost).toFixed(2));
      const isLoss = profit < 0;
      const isEven = Math.abs(profit) < 0.01;

      const maxVal = Math.max(cost, listPrice, salePrice) * 1.18;
      const baseY = 142;
      const maxH = 104;
      const hOf = (v) => (v / maxVal) * maxH;

      const cH = hOf(cost);
      const lH = hOf(listPrice);
      const sH = hOf(salePrice);
      const costLineY = baseY - cH;

      const svg = svgFrame(178, `
        <line x1="30" y1="${baseY}" x2="430" y2="${baseY}" stroke="${C.muted}" stroke-width="1.5"/>
        <line x1="30" y1="${costLineY}" x2="430" y2="${costLineY}" stroke="${C.coral}" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="428" y="${costLineY - 6}" text-anchor="end" font-size="9.5" font-weight="800" fill="${C.coral}">成本线 ${cost}元</text>

        <!-- 成本柱 -->
        <rect x="64" y="${baseY - cH}" width="64" height="${cH}" rx="6" fill="${C.sub}"/>
        <text x="96" y="${baseY - cH - 8}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.ink}">${cost}元</text>
        <text x="96" y="${baseY + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.sub}">① 成本</text>

        <!-- 连接线 -->
        <line x1="128" y1="${baseY - cH}" x2="196" y2="${baseY - cH}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
        <!-- 定价柱 -->
        <rect x="196" y="${baseY - lH}" width="64" height="${lH}" rx="6" fill="${C.emerald}"/>
        <text x="228" y="${baseY - lH - 8}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.emeraldDark}">${listPrice}元</text>
        <text x="228" y="${baseY + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.sub}">② 定价 (+${markup}%)</text>

        <!-- 连接线 -->
        <line x1="260" y1="${baseY - lH}" x2="328" y2="${baseY - lH}" stroke="${C.muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
        <!-- 售价柱 -->
        <rect x="328" y="${baseY - sH}" width="64" height="${sH}" rx="6" fill="${isLoss ? C.coral : C.emeraldDark}"/>
        <text x="360" y="${baseY - sH - 8}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isLoss ? C.coral : C.emeraldDeep}">${salePrice}元</text>
        <text x="360" y="${baseY + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.sub}">③ 售价 (${discount}折)</text>

        <!-- 盈亏标签 -->
        <rect x="308" y="14" width="128" height="26" rx="13" fill="${isLoss ? C.coralSoft : C.mintSoft}" stroke="${isLoss ? C.coralBorder : C.mintTint}"/>
        <text x="372" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isLoss ? C.coral : C.emeraldDark}">
          ${isEven ? '不赚不亏 (0 元)' : (isLoss ? `亏了 ${Math.abs(profit)} 元！` : `净赚 +${profit} 元`)}
        </text>
      `);

      const formula = `计算链：<strong>${cost} × (1 + ${markup}%) = ${listPrice} 元</strong>（定价）→ <strong>${listPrice} × ${discount / 10} = ${salePrice} 元</strong>（售价）→ `
        + (isEven ? '<strong>不赚不亏！</strong>' : (isLoss ? `<strong style="color:${C.coral}">亏了 ${Math.abs(profit)} 元（打折基数变大了！）</strong>` : `<strong style="color:${C.emeraldDark}">赚了 ${profit} 元！</strong>`));
      return { svg, formula };
    };

    const update = () => {
      const { svg, formula } = buildSvgAndFormula();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g6p-c-val').textContent = `${cost} 元`;
      container.querySelector('#g6p-m-val').textContent = `+${markup}%`;
      container.querySelector('#g6p-d-val').textContent = `${discount} 折`;
    };

    const draw = () => {
      const { svg, formula } = buildSvgAndFormula();
      renderLabShell(container, {
        guides: [
          '第 1 步：先点<strong>「🔥 经典陷阱：先涨20%再打8折」</strong>，你是不是以为刚好不赚不亏？',
          '第 2 步：盯紧第三根柱子和红色虚线「成本线」对比，竟然<strong>低于成本线，亏了 4 元！</strong>',
          '第 3 步：再试试调高加价率到 <code>+25%</code> 配 <code>8 折</code>，看看这时是不是正好打平？'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn primary" id="g6p-trap">🔥 经典陷阱：先涨20%再打8折</button>
            <button type="button" class="visual-btn" id="g6p-even">✓ 打平示例：+25%配8折</button>
            <button type="button" class="visual-btn" id="g6p-win">💰 盈利示例：+50%配8折</button>
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row"><span>成本：<strong id="g6p-c-val">${cost} 元</strong></span><input type="range" id="g6p-c" min="50" max="200" step="10" value="${cost}" /></label>
            <label class="visual-slider-row"><span>加价率：<strong id="g6p-m-val">+${markup}%</strong></span><input type="range" id="g6p-m" min="0" max="60" step="5" value="${markup}" /></label>
            <label class="visual-slider-row"><span>折扣：<strong id="g6p-d-val">${discount} 折</strong></span><input type="range" id="g6p-d" min="5" max="10" step="0.5" value="${discount}" /></label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么先涨 20% 再降 20%（打 8 折）反而亏钱？</strong>因为第一次涨 20% 是按 <strong>100 元</strong>算（+20 元）；第二次打 8 折却是从更高的 <strong>120 元</strong>里扣 20%（−24 元）！多扣了 4 元！',
          '<strong>生活小比喻：</strong>大西瓜切 20% 肯定比小西瓜切 20% 大得多！所以“先涨后降”基数变大，永远比原价低。',
          '<strong>做题防踩坑口诀：</strong>「涨价以成本作基数，打折以定价作基数；算利润别忘减回原成本，先后百分比不能直接抵消！」'
        ]
      });

      container.querySelector('#g6p-trap').addEventListener('click', () => { cost = 100; markup = 20; discount = 8; draw(); });
      container.querySelector('#g6p-even').addEventListener('click', () => { cost = 100; markup = 25; discount = 8; draw(); });
      container.querySelector('#g6p-win').addEventListener('click', () => { cost = 100; markup = 50; discount = 8; draw(); });
      container.querySelector('#g6p-c').addEventListener('input', (e) => { cost = Number(e.target.value); update(); });
      container.querySelector('#g6p-m').addEventListener('input', (e) => { markup = Number(e.target.value); update(); });
      container.querySelector('#g6p-d').addEventListener('input', (e) => { discount = Number(e.target.value); update(); });
    };

    draw();
  }

  // ===== 22. 六年级 · 圆锥倒水入圆柱 & 奇数和拼正方形（双标签） =====
  function renderG6Solid(container) {
    let tab = 'cone'; // 'cone' | 'odd'
    let pours = 1; // 0..3
    let oddN = 4; // 1..6

    const drawCone = () => {
      const cylX = 258;
      const cylW = 92;
      const topY = 42;
      const botY = 132;
      const cylH = botY - topY;
      const waterH = (pours / 3) * cylH;
      const waterTopY = botY - waterH;

      const svg = svgFrame(166, `
        <!-- 等高虚线对齐 -->
        <line x1="76" y1="${topY}" x2="${cylX + cylW + 10}" y2="${topY}" stroke="${C.coral}" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="76" y1="${botY}" x2="${cylX + cylW + 10}" y2="${botY}" stroke="${C.coral}" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="195" y="${topY - 8}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.coral}">严格等底等高！</text>

        <!-- 圆锥容器 -->
        <polygon points="122,${botY} 76,${topY} 168,${topY}" fill="${C.emerald}" fill-opacity="0.22" stroke="${C.emeraldDark}" stroke-width="2"/>
        <ellipse cx="122" cy="${topY}" rx="46" ry="10" fill="${C.mintSoft}" stroke="${C.emeraldDark}" stroke-width="1.8"/>
        <text x="122" y="${botY + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">圆锥容器 (1 份水)</text>

        <!-- 箭头提示 -->
        <text x="213" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="${C.emeraldDark}">倒水 →</text>

        <!-- 圆柱水体 -->
        ${pours > 0 ? `
          <rect x="${cylX}" y="${waterTopY}" width="${cylW}" height="${waterH}" fill="${C.emerald}" fill-opacity="0.72"/>
          <ellipse cx="${cylX + cylW / 2}" cy="${waterTopY}" rx="${cylW / 2}" ry="9" fill="${C.mintMid}" stroke="${C.emeraldDark}" stroke-width="1.2"/>
        ` : ''}
        <!-- 圆柱外壳 -->
        <line x1="${cylX}" y1="${topY}" x2="${cylX}" y2="${botY}" stroke="${C.ink}" stroke-width="2"/>
        <line x1="${cylX + cylW}" y1="${topY}" x2="${cylX + cylW}" y2="${botY}" stroke="${C.ink}" stroke-width="2"/>
        <ellipse cx="${cylX + cylW / 2}" cy="${topY}" rx="${cylW / 2}" ry="10" fill="none" stroke="${C.ink}" stroke-width="1.8"/>
        <ellipse cx="${cylX + cylW / 2}" cy="${botY}" rx="${cylW / 2}" ry="10" fill="none" stroke="${C.ink}" stroke-width="1.8"/>

        <!-- 1/3, 2/3, 3/3 刻度 -->
        <line x1="${cylX - 5}" y1="${botY - cylH / 3}" x2="${cylX + cylW + 5}" y2="${botY - cylH / 3}" stroke="${C.white}" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="${cylX - 5}" y1="${botY - (cylH * 2) / 3}" x2="${cylX + cylW + 5}" y2="${botY - (cylH * 2) / 3}" stroke="${C.white}" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="${cylX + cylW + 12}" y="${botY - cylH / 3 + 4}" font-size="10.5" font-weight="800" fill="${pours >= 1 ? C.emeraldDark : C.muted}">1/3</text>
        <text x="${cylX + cylW + 12}" y="${botY - (cylH * 2) / 3 + 4}" font-size="10.5" font-weight="800" fill="${pours >= 2 ? C.emeraldDark : C.muted}">2/3</text>
        <text x="${cylX + cylW + 12}" y="${topY + 4}" font-size="10.5" font-weight="800" fill="${pours >= 3 ? C.coral : C.muted}">3/3 满!</text>
        <text x="${cylX + cylW / 2}" y="${botY + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.ink}">圆柱（已倒 ${pours} 锥）</text>
      `);

      renderLabShell(container, {
        guides: [
          '第 1 步：先确认左边圆锥和右边圆柱被两条橙色虚线对齐——它们<strong>等底等高</strong>！',
          '第 2 步：依次点击<strong>「倒 1 锥」「倒 2 锥」「倒 3 锥」</strong>，盯着水位刻度一步步涨到哪里。',
          '第 3 步：整整倒满 <strong>3 次</strong>才灌满圆柱，所以圆锥体积只有圆柱的 <strong>1/3</strong>！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn active" id="g6s-t1">圆锥倒水入圆柱</button>
            <button type="button" class="visual-btn" id="g6s-t2">奇数和拼正方形</button>
          </div>
          <div class="visual-toolbar">
            <button type="button" class="visual-btn ${pours === 1 ? 'active' : ''}" id="g6cn-1">💧 倒 1 锥</button>
            <button type="button" class="visual-btn ${pours === 2 ? 'active' : ''}" id="g6cn-2">💧 倒 2 锥</button>
            <button type="button" class="visual-btn primary ${pours === 3 ? 'active' : ''}" id="g6cn-3">💧 倒 3 锥</button>
            <button type="button" class="visual-btn" id="g6cn-0">↺ 清空</button>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: pours === 3
          ? '🎉 刚好满杯！验证成功：<strong>等底等高时，V圆锥 = 1/3 × V圆柱 = 1/3 Sh</strong>！'
          : `当前已倒入 <strong>${pours} 锥</strong>（占圆柱的 <strong>${pours}/3</strong>），再倒 <strong>${3 - pours} 锥</strong>就满杯啦！`,
        explains: [
          '<strong>为什么圆锥体积公式前面有个“1/3”？</strong>因为圆锥从底到顶一路变尖，装沙子倒进同底同高的圆柱里，整整 3 满杯才刚好装满 1 个圆柱！',
          '<strong>生活小比喻：</strong>买甜筒冰淇淋（圆锥）和同高同粗的杯子冰淇淋（圆柱），三个甜筒的量才抵得上一整杯。',
          '<strong>做题防踩坑口诀：</strong>「算圆锥体积千万别忘乘 1/3！已知圆锥体积求高时，要先乘 3 再除底面积！」'
        ]
      });

      container.querySelector('#g6s-t2').addEventListener('click', () => { tab = 'odd'; draw(); });
      [0, 1, 2, 3].forEach((p) => container.querySelector(`#g6cn-${p}`).addEventListener('click', () => { pours = p; draw(); }));
    };

    const buildOdd = () => {
      const cell = Math.min(22, Math.floor(126 / oddN));
      const ox = 46;
      const oy = Math.round((162 - oddN * cell) / 2);
      const colors = [C.emerald, C.mintTint, C.coralSoft, C.emeraldDark, C.mintMid, C.coral];
      const textColors = [C.white, C.ink, C.coralDark, C.white, C.ink, C.white];

      let cells = '';
      for (let r = 0; r < oddN; r++) {
        for (let c = 0; c < oddN; c++) {
          const layer = Math.max(r, c); // 0..oddN-1
          const x = ox + c * cell;
          const y = oy + (oddN - 1 - r) * cell;
          const label = r === layer && c === layer ? String(2 * layer + 1) : '';
          cells += `<rect x="${x}" y="${y}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="${colors[layer % colors.length]}" stroke="${C.white}" stroke-width="1"/>`;
          if (label) {
            cells += `<text x="${x + cell / 2 - 1}" y="${y + cell / 2 + 3.5}" text-anchor="middle" font-size="10" font-weight="800" fill="${textColors[layer % textColors.length]}">${label}</text>`;
          }
        }
      }

      const terms = Array.from({ length: oddN }, (_, i) => 2 * i + 1);
      const sumStr = terms.join(' + ');
      const sq = oddN * oddN;

      const svg = svgFrame(164, `
        ${cells}
        <text x="216" y="48" font-size="13" font-weight="800" fill="${C.ink}">L 形色带拼出 ${oddN} × ${oddN} 大正方形</text>
        <text x="216" y="76" font-size="11.5" fill="${C.sub}">每多加一层 L 形色带，</text>
        <text x="216" y="97" font-size="11.5" fill="${C.sub}">正好就是下一个奇数（+${2 * oddN - 1}）！</text>
        <text x="216" y="119" font-size="${oddN >= 5 ? '11.5' : '13'}" font-weight="800" fill="${C.ink}">${sumStr}</text>
        <text x="216" y="140" font-size="14" font-weight="800" fill="${C.coral}">= ${oddN}² = ${sq}</text>
      `);
      return {
        svg,
        formula: `连续奇数求和：前 <strong>${oddN} 个奇数</strong>之和 = <strong>${sumStr} = ${oddN} × ${oddN} = ${sq}</strong>！`
      };
    };

    const updateOdd = () => {
      const { svg, formula } = buildOdd();
      container.querySelector('[data-slot="svg"]').innerHTML = svg;
      container.querySelector('[data-slot="formula"]').innerHTML = formula;
      container.querySelector('#g6o-n-val').textContent = `n = ${oddN}（前 ${oddN} 个奇数相加）`;
    };

    const drawOdd = () => {
      const { svg, formula } = buildOdd();
      renderLabShell(container, {
        guides: [
          '第 1 步：把滑块拉到 <strong>n = 1</strong>，看左下角只有 1 个深绿小方格。',
          '第 2 步：一格一格往右拉到 <strong>2、3、4、5、6</strong>，观察每次套在外面的一层 <strong>L 形色带</strong>正好有几个格子。',
          '第 3 步：数完发现：连续从 1 开始加奇数，永远能拼出完美的 <code>n × n</code> 正方形！'
        ],
        controlsHtml: `
          <div class="visual-toolbar">
            <button type="button" class="visual-btn" id="g6s-t1">圆锥倒水入圆柱</button>
            <button type="button" class="visual-btn active" id="g6s-t2">奇数和拼正方形</button>
          </div>
          <div class="visual-controls">
            <label class="visual-slider-row" style="width:100%;">
              <span>层数 n：<strong id="g6o-n-val">n = ${oddN}（前 ${oddN} 个奇数相加）</strong></span>
              <input type="range" id="g6o-n" min="1" max="6" step="1" value="${oddN}" />
            </label>
          </div>
        `,
        bodyHtml: svg,
        formulaHtml: formula,
        explains: [
          '<strong>为什么奇数连加正好等于平方数？</strong>因为把边长 n 的正方形扩大到 n+1，必须在右边补 n 格、上边补 n 格、再补右上角 1 格，合计正好多了 <code>2n + 1</code>（下一个奇数）！',
          '<strong>生活小比喻：</strong>就像铺方形地砖，每往外扩一圈“直角边”，都需要贴奇数块瓷砖。',
          '<strong>做题防踩坑口诀：</strong>「必须从 1 开始连续奇数！先数一共有几个奇数（末项+1再除2），答案直接平方！」'
        ]
      });

      container.querySelector('#g6s-t1').addEventListener('click', () => { tab = 'cone'; draw(); });
      container.querySelector('#g6o-n').addEventListener('input', (e) => { oddN = Number(e.target.value); updateOdd(); });
    };

    const draw = () => {
      if (tab === 'cone') drawCone();
      else drawOdd();
    };
    draw();
  }

  // ===== 全部 22 个专题 RENDERERS 注册表 =====
  const RENDERERS = {
    // 三年级（6 个）
    g3_calc: renderG3Calc,
    g3_sum_diff: renderG3SumDiff,
    g3_cycle: renderG3Cycle,
    g3_geo: renderG3Geo,
    g3_interval_venn: renderG3IntervalVenn,
    g3_frac_logic: renderG3FracLogic,
    // 四年级（6 个）
    g4_laws: renderG4Laws,
    g4_motion: renderG4Motion,
    g4_triangle: renderG4Triangle,
    g4_quad_area: renderG4QuadArea,
    g4_chicken: renderG4Chicken,
    g4_opt_avg: renderG4OptAvg,
    // 五年级（5 个）
    g5_decimal: renderG5Decimal,
    g5_equation: renderG5Equation,
    g5_area: renderG5Area,
    g5_number: renderG5Number,
    g5_cube: renderG5Cube,
    // 六年级（5 个）
    g6_frac: renderG6Frac,
    g6_ratio: renderG6Ratio,
    g6_circle: renderG6Circle,
    g6_percent: renderG6Percent,
    g6_solid: renderG6Solid
  };

  function mount(containerEl, moduleId, fallbackSvg) {
    unmount();
    if (!containerEl) return;
    const renderer = RENDERERS[moduleId];
    if (renderer) {
      renderer(containerEl);
    } else {
      containerEl.innerHTML = fallbackSvg || '';
    }
  }

  window.MATH_VISUALS = { mount, unmount };
})();
