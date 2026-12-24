(function () {
  const STORAGE_KEY = 'math_tutor_36_state_v2';
  const LEGACY_STORAGE_KEY = 'math_tutor_34_state_v1';

  const DEFAULT_STATE = {
    activeUser: 'u1',
    activeView: 'learn',
    gradeFilter: 'all',
    vocabGradeFilter: 'all',
    activeTier: 'all',
    geminiApiKey: '',
    prefs: {
      autoShowTrans: false,
      warmPaper: false
    },
    users: {
      u1: {
        name: '面窝',
        activeModuleId: 'g3_calc',
        solved: [],
        mistakes: []
      },
      u2: {
        name: '豆皮',
        activeModuleId: 'g4_laws',
        solved: [],
        mistakes: []
      }
    }
  };

  let storageUnavailableNotified = false;
  let toastTimer = null;
  let state = loadState();

  // 会话内草稿与展开状态（按 "userId:problemId" 隔离，双用户互不干扰！）
  const unlockedHints = {};
  const revealedSolutions = {};
  const revealedTrans = {};
  const draftAnswers = {};
  const draftAiInputs = {};
  const problemFeedback = {};
  const aiReplies = {};

  let cmdItems = [];
  let cmdActiveIndex = 0;

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function normalizeDefaultName(name, fallback, legacyDefault) {
    const trimmed = String(name || '').trim();
    if (!trimmed || trimmed === legacyDefault) return fallback;
    return trimmed;
  }

  function mergeState(parsed) {
    const base = cloneDefaultState();
    const users = parsed.users || {};
    const u1 = {
      ...base.users.u1,
      ...(users.u1 || {}),
      solved: Array.isArray(users.u1?.solved) ? users.u1.solved : [],
      mistakes: Array.isArray(users.u1?.mistakes) ? users.u1.mistakes : []
    };
    const u2 = {
      ...base.users.u2,
      ...(users.u2 || {}),
      solved: Array.isArray(users.u2?.solved) ? users.u2.solved : [],
      mistakes: Array.isArray(users.u2?.mistakes) ? users.u2.mistakes : []
    };
    u1.name = normalizeDefaultName(u1.name, '面窝', '小宝');
    u2.name = normalizeDefaultName(u2.name, '豆皮', '大宝');
    return {
      ...base,
      ...parsed,
      prefs: { ...DEFAULT_STATE.prefs, ...(parsed.prefs || {}) },
      users: { u1, u2 }
    };
  }

  function migrateFromLegacy() {
    try {
      if (!window.localStorage) return null;
      const oldRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!oldRaw) return null;
      const old = JSON.parse(oldRaw);
      const next = cloneDefaultState();
      if (old.names) {
        next.users.u1.name = normalizeDefaultName(old.names[3], '面窝', '小宝');
        next.users.u2.name = normalizeDefaultName(old.names[4], '豆皮', '大宝');
      }
      if (old.geminiApiKey) next.geminiApiKey = old.geminiApiKey;
      if (old.prefs) {
        next.prefs.autoShowTrans = Boolean(old.prefs.autoShowTrans);
        next.prefs.warmPaper = Boolean(old.prefs.warmPaper);
      }
      if (old.progress) {
        if (old.progress[3]) {
          next.users.u1.solved = Array.isArray(old.progress[3].solved) ? old.progress[3].solved : [];
          next.users.u1.mistakes = Array.isArray(old.progress[3].mistakes) ? old.progress[3].mistakes : [];
        }
        if (old.progress[4]) {
          next.users.u2.solved = Array.isArray(old.progress[4].solved) ? old.progress[4].solved : [];
          next.users.u2.mistakes = Array.isArray(old.progress[4].mistakes) ? old.progress[4].mistakes : [];
        }
      }
      if (old.activeModuleId) {
        if (old.activeModuleId[3]) next.users.u1.activeModuleId = old.activeModuleId[3];
        if (old.activeModuleId[4]) next.users.u2.activeModuleId = old.activeModuleId[4];
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    } catch {
      return null;
    }
  }

  function loadState() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) {
        return migrateFromLegacy() || cloneDefaultState();
      }
      return mergeState(JSON.parse(raw));
    } catch {
      return cloneDefaultState();
    }
  }

  function saveState() {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } else {
        throw new Error('localStorage unavailable');
      }
    } catch {
      if (!storageUnavailableNotified) {
        storageUnavailableNotified = true;
        showToast('当前打开方式限制了本地存储，已切换为临时模式（可点右上角「⚙️ → 导出进度 JSON」保存）', 4200);
      }
    }
  }

  function showToast(message, duration = 2600) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, duration);
  }

  function applyPrefs() {
    const prefs = state.prefs || DEFAULT_STATE.prefs;
    document.body.classList.toggle('warm-paper', Boolean(prefs.warmPaper));
    syncSwitchUI();
  }

  function syncSwitchUI() {
    const prefs = state.prefs || DEFAULT_STATE.prefs;
    const mapping = {
      'pref-auto-trans': Boolean(prefs.autoShowTrans),
      'pref-warm-paper': Boolean(prefs.warmPaper)
    };
    Object.entries(mapping).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('aria-checked', String(val));
    });
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function keyFor(problemId) {
    return `${state.activeUser}:${problemId}`;
  }

  function getCurrentUser() {
    return state.users[state.activeUser] || state.users.u1;
  }

  function getAllModules() {
    return [
      ...(window.GRADE3_MODULES || []),
      ...(window.GRADE4_MODULES || []),
      ...(window.GRADE5_MODULES || []),
      ...(window.GRADE6_MODULES || [])
    ];
  }

  function getCurrentModule() {
    const mods = getAllModules();
    if (!mods.length) return null;
    const user = getCurrentUser();
    return mods.find((m) => m.id === user.activeModuleId) || mods[0];
  }

  function getAllProblems() {
    const list = [];
    getAllModules().forEach((m) => {
      (m.problems || []).forEach((p) => {
        list.push({ ...p, moduleTitle: m.title, moduleId: m.id, moduleOrder: m.order, grade: m.grade });
      });
    });
    return list;
  }

  function gradeLabel(g) {
    return ({ 3: '三年级', 4: '四年级', 5: '五年级', 6: '六年级' })[g] || `${g}年级`;
  }

  function showVocabPreview(vocabItem, speechNote = '') {
    const preview = document.getElementById('vocab-preview');
    if (!preview || !vocabItem) return;
    preview.innerHTML = `
      <div class="vocab-preview-main">
        <strong>${vocabItem.en}</strong>
        <span class="vocab-preview-ph">${vocabItem.phonetic || ''}</span>
        <span class="vocab-preview-zh">${vocabItem.zh}</span>
        ${speechNote ? `<span class="vocab-preview-note">${speechNote}</span>` : ''}
      </div>
      <div class="vocab-preview-ex">例句：${vocabItem.example || ''}</div>
      ${vocabItem.exampleZh ? `<div class="vocab-preview-ex-zh">译文：${vocabItem.exampleZh}</div>` : ''}
    `;
    preview.classList.remove('hidden');
  }

  function speakEnglish(text, vocabItem = null, triggerEl = null) {
    if (triggerEl) {
      triggerEl.classList.remove('speaking');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('speaking');
      setTimeout(() => triggerEl.classList.remove('speaking'), 650);
    }

    let speechSupported = false;
    try {
      if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
        speechSupported = true;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.9;
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const enVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
        if (enVoice) u.voice = enVoice;
        window.speechSynthesis.speak(u);
      }
    } catch {
      speechSupported = false;
    }

    if (vocabItem) {
      showVocabPreview(vocabItem, speechSupported ? '🔊 正在尝试朗读…' : '当前浏览器不支持朗读，已显示译文与例句');
    } else if (speechSupported) {
      showToast('🔊 正在尝试朗读英文…', 1700);
    } else {
      showToast('当前环境不支持语音朗读，请用 Chrome / Edge 打开体验发音', 2800);
    }
  }

  function normalizeAns(str) {
    const halfWidth = String(str || '').replace(/[\uFF01-\uFF5E]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0xFEE0)
    );
    return halfWidth.trim().replace(/\s+/g, '').toLowerCase();
  }

  function checkAnswer(problem, userInput) {
    const norm = normalizeAns(userInput);
    if (!norm) return false;
    const accepted = (problem.acceptAnswers || [problem.answer]).map(normalizeAns);
    return accepted.includes(norm);
  }

  function tierLabel(tier) {
    if (tier === 'foundation') return { text: '① 课内夯实', cls: 'tag-pep' };
    if (tier === 'olympiad') return { text: '② 浅奥拔升', cls: 'tag-oly' };
    if (tier === 'competition') return { text: '③ 奥数实练', cls: 'tag-comp' };
    return { text: '④ 轻量双语', cls: 'tag-bi' };
  }

  // ===== 渲染 =====
  function render() {
    applyPrefs();
    const user = getCurrentUser();

    document.getElementById('label-u1').textContent = state.users.u1.name;
    document.getElementById('label-u2').textContent = state.users.u2.name;
    document.getElementById('btn-u1').classList.toggle('active', state.activeUser === 'u1');
    document.getElementById('btn-u2').classList.toggle('active', state.activeUser === 'u2');

    ['learn', 'mistakes', 'vocab'].forEach((v) => {
      document.getElementById(`btn-nav-${v}`).classList.toggle('active', state.activeView === v);
      document.getElementById(`view-${v}`).classList.toggle('hidden', state.activeView !== v);
    });

    const allProbs = getAllProblems();
    const solvedCount = user.solved.length;
    const pct = allProbs.length ? Math.round((solvedCount / allProbs.length) * 100) : 0;

    document.getElementById('progress-user-badge').textContent = `${user.name} · 独立学习档案`;
    document.getElementById('progress-pct').textContent = `${pct}%`;
    document.getElementById('progress-fill').style.width = `${pct}%`;
    document.getElementById('progress-done').textContent = `已掌握 ${solvedCount} / ${allProbs.length} 题`;
    document.getElementById('progress-stars').textContent = `⭐ ${solvedCount * 2} 星`;
    document.getElementById('mistake-badge').textContent = user.mistakes.length;

    document.querySelectorAll('.gf-pill').forEach((btn) => {
      if (btn.dataset.gf) btn.classList.toggle('active', btn.dataset.gf === state.gradeFilter);
      if (btn.dataset.vgf) btn.classList.toggle('active', btn.dataset.vgf === state.vocabGradeFilter);
    });

    renderSidebar();

    if (state.activeView === 'learn') {
      renderLearnView();
    } else if (state.activeView === 'mistakes') {
      if (window.MATH_VISUALS) window.MATH_VISUALS.unmount();
      renderMistakesView();
    } else {
      if (window.MATH_VISUALS) window.MATH_VISUALS.unmount();
      renderVocabView();
    }
  }

  function renderSidebar() {
    const container = document.getElementById('module-list');
    const allMods = getAllModules();
    const cur = getCurrentModule();
    if (!cur) {
      container.innerHTML = '<div class="empty-state">暂未加载到专题数据</div>';
      return;
    }

    const user = getCurrentUser();
    const solvedSet = new Set(user.solved);
    const filteredMods = state.gradeFilter === 'all'
      ? allMods
      : allMods.filter((m) => String(m.grade) === state.gradeFilter);

    let lastGrade = null;
    const html = [];
    filteredMods.forEach((m) => {
      if (m.grade !== lastGrade) {
        lastGrade = m.grade;
        html.push(`<div class="grade-group-head">${gradeLabel(m.grade)}</div>`);
      }
      const done = (m.problems || []).filter((p) => solvedSet.has(p.id)).length;
      const isActive = m.id === cur.id && state.activeView === 'learn';
      html.push(`
        <button type="button" class="module-item ${isActive ? 'active' : ''}" data-mod="${m.id}">
          <span class="module-index">${pad2(m.order)}</span>
          <div class="module-item-body">
            <div class="module-item-top">
              <span class="module-item-title">${m.title}</span>
              <span class="module-item-stat">${done}/${(m.problems || []).length}</span>
            </div>
            <div class="module-item-sub">${m.olympiadTag}</div>
          </div>
        </button>
      `);
    });

    container.innerHTML = html.join('');
    container.querySelectorAll('.module-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        getCurrentUser().activeModuleId = btn.dataset.mod;
        state.activeView = 'learn';
        saveState();
        render();
      });
    });
  }

  function renderLearnView() {
    const mod = getCurrentModule();
    if (!mod) {
      document.getElementById('module-header').innerHTML = '<div class="empty-state">未找到专题内容，请检查 data/grade3~6.js 是否完整。</div>';
      return;
    }

    document.getElementById('module-header').innerHTML = `
      <div class="module-tags">
        <span class="tag tag-grade">${gradeLabel(mod.grade)}</span>
        <span class="tag tag-pep">${mod.pepUnit}</span>
        <span class="tag tag-oly">${mod.olympiadTag}</span>
        <button type="button" class="tag tag-bi tag-btn" id="btn-jump-vocab">含 ${mod.vocab.length} 个英文数学词</button>
      </div>
      <div class="module-hero-row">
        <span class="hero-index-badge">${pad2(mod.order)}</span>
        <div>
          <h2>${mod.title}</h2>
          <p>${mod.subtitle}</p>
        </div>
      </div>
    `;

    const jumpVocabBtn = document.getElementById('btn-jump-vocab');
    if (jumpVocabBtn) {
      jumpVocabBtn.addEventListener('click', () => {
        const strip = document.querySelector('.vocab-strip');
        if (!strip) return;
        strip.scrollIntoView({ behavior: 'smooth', block: 'center' });
        strip.classList.remove('vocab-highlight');
        void strip.offsetWidth;
        strip.classList.add('vocab-highlight');
        setTimeout(() => strip.classList.remove('vocab-highlight'), 1000);
      });
    }

    document.getElementById('module-core-idea').textContent = mod.coreIdea;
    const diagramEl = document.getElementById('module-diagram');
    if (window.MATH_VISUALS) {
      window.MATH_VISUALS.mount(diagramEl, mod.id, mod.diagramSvg);
    } else {
      diagramEl.innerHTML = mod.diagramSvg || '';
    }

    const previewEl = document.getElementById('vocab-preview');
    if (previewEl) previewEl.classList.add('hidden');

    const vocabEl = document.getElementById('module-vocab');
    vocabEl.innerHTML = (mod.vocab || []).map((v, i) => `
      <button type="button" class="vocab-chip" data-vocab-idx="${i}" title="${v.exampleZh || v.example}">
        <span>🔊</span>
        <span class="vocab-en">${v.en}</span>
        <span class="vocab-zh">${v.zh}</span>
      </button>
    `).join('');
    vocabEl.querySelectorAll('.vocab-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = mod.vocab[Number(btn.dataset.vocabIdx)];
        if (item) speakEnglish(item.en, item, btn);
      });
    });

    const probs = mod.problems || [];
    const counts = {
      all: probs.length,
      foundation: probs.filter((p) => p.tier === 'foundation').length,
      olympiad: probs.filter((p) => p.tier === 'olympiad').length,
      competition: probs.filter((p) => p.tier === 'competition').length,
      bilingual: probs.filter((p) => p.tier === 'bilingual').length
    };
    const tierNames = {
      all: `全部题目 (${counts.all})`,
      foundation: `① 课内夯实 (${counts.foundation})`,
      olympiad: `② 浅奥拔升 (${counts.olympiad})`,
      competition: `③ 奥数实练 (${counts.competition})`,
      bilingual: `④ 轻量双语 (${counts.bilingual})`
    };
    document.querySelectorAll('.tier-tab').forEach((tab) => {
      const tier = tab.dataset.tier;
      if (tierNames[tier]) tab.textContent = tierNames[tier];
      tab.classList.toggle('active', tier === state.activeTier);
    });

    const filtered = state.activeTier === 'all'
      ? probs
      : probs.filter((p) => p.tier === state.activeTier);

    const listEl = document.getElementById('problem-list');
    listEl.innerHTML = '';
    if (!filtered.length) {
      listEl.innerHTML = '<div class="empty-state">当前难度暂无题目。</div>';
      return;
    }
    filtered.forEach((p, idx) => listEl.appendChild(createProblemCard(p, idx + 1, false)));
  }

  function isTransShown(k) {
    if (Object.prototype.hasOwnProperty.call(revealedTrans, k)) {
      return Boolean(revealedTrans[k]);
    }
    return Boolean(state.prefs && state.prefs.autoShowTrans);
  }

  function createProblemCard(p, num, isMistakeMode) {
    const user = getCurrentUser();
    const k = keyFor(p.id);
    const isSolved = user.solved.includes(p.id);
    const isMistake = user.mistakes.includes(p.id);
    const t = tierLabel(p.tier);
    const hints = p.hints || [];
    const hintCount = unlockedHints[k] || 0;
    const allHintsShown = hintCount >= hints.length;
    const fb = problemFeedback[k];
    const savedAiReply = aiReplies[k];
    const showTrans = isTransShown(k);

    const card = document.createElement('div');
    card.className = `problem-card ${isSolved ? 'solved' : ''} ${p.tier === 'competition' ? 'is-competition' : ''}`;

    const hintsHtml = hints.slice(0, hintCount).map((h, i) => `
      <div class="hint-item">
        <span class="hint-step-badge">${i + 1}/${hints.length}</span>
        <div><strong>引导第 ${i + 1} 步：</strong>${h}</div>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="problem-head">
        <div class="problem-title-row">
          <span class="tag ${t.cls}">${t.text}</span>
          <span class="problem-title">第 ${num} 题 · ${p.title}</span>
          ${isMistakeMode ? `<span class="tag tag-pep">${gradeLabel(p.grade)} · ${p.moduleTitle}</span>` : ''}
          ${isSolved ? '<span class="tag solved-pill">✓ 已掌握</span>' : ''}
        </div>
        <button type="button" class="btn-outline btn-toggle-mistake" style="padding:4px 11px;font-size:12px;">
          ${isMistake ? '已在错题本（移出）' : '＋ 加入错题本'}
        </button>
      </div>

      <p class="problem-prompt">${p.prompt}</p>
      ${p.diagramSvg ? `<div class="problem-diagram">${p.diagramSvg}</div>` : ''}

      ${p.zhTranslation ? `
        <div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-outline btn-speak-prompt" style="padding:4px 11px;font-size:12px;">🔊 朗读英文题目</button>
          <button type="button" class="btn-outline btn-toggle-trans" style="padding:4px 11px;font-size:12px;">
            ${showTrans ? '隐藏中文对照' : '显示中文对照'}
          </button>
        </div>
        <div class="zh-trans ${showTrans ? '' : 'hidden'}">中文对照：${p.zhTranslation}</div>
      ` : ''}

      <div class="answer-row">
        <input type="text" class="answer-input" placeholder="输入答案（如：36）" />
        <button type="button" class="btn-primary btn-check">提交检查</button>
        <button type="button" class="btn-outline btn-hint">
          ${allHintsShown ? '收起全部提示' : `苏格拉底提示 (${hintCount}/${hints.length})`}
        </button>
        <button type="button" class="btn-outline btn-solution">${revealedSolutions[k] ? '隐藏完整解析' : '查看完整解析'}</button>
      </div>

      <div class="feedback ${fb ? fb.cls : ''}">${fb ? fb.text : ''}</div>
      <div class="hint-stack">${hintsHtml}</div>
      <div class="solution-box ${revealedSolutions[k] ? '' : 'hidden'}">
        <strong>标准答案：${p.answer}</strong><br/>
        <strong>详细解析：</strong>${p.solution}
      </div>

      ${state.geminiApiKey ? `
        <div class="ai-tutor-box">
          <div class="answer-row" style="margin-top:0;">
            <input type="text" class="answer-input ai-input" style="max-width:420px;" placeholder="告诉 AI 你的想法或卡在哪一步（启发式引导，不直接给答案）" />
            <button type="button" class="btn-outline btn-ask-ai">问 AI 老师</button>
          </div>
          <div class="ai-reply ${savedAiReply ? '' : 'hidden'}">${savedAiReply || ''}</div>
        </div>
      ` : ''}
    `;

    const inputEl = card.querySelector('.answer-input');
    inputEl.value = draftAnswers[k] || '';
    inputEl.addEventListener('input', () => {
      draftAnswers[k] = inputEl.value;
    });

    const feedbackEl = card.querySelector('.feedback');

    const doCheck = () => {
      const val = inputEl.value;
      draftAnswers[k] = val;
      if (!val.trim()) {
        const msg = '请先输入你的答案哦！';
        problemFeedback[k] = { cls: 'err', text: msg };
        feedbackEl.className = 'feedback err';
        feedbackEl.textContent = msg;
        inputEl.focus();
        return;
      }
      if (checkAnswer(p, val)) {
        const msg = `太棒了！${user.name}回答正确，思维星 +2！`;
        problemFeedback[k] = { cls: 'ok', text: msg };
        feedbackEl.className = 'feedback ok';
        feedbackEl.textContent = msg;
        if (!user.solved.includes(p.id)) user.solved.push(p.id);
        if (isMistakeMode) {
          user.mistakes = user.mistakes.filter((id) => id !== p.id);
        }
        saveState();
        setTimeout(render, 620);
      } else {
        const msg = `还差一点点！已自动收录进${user.name}的错题本，先看看「苏格拉底提示」再想想吧。`;
        problemFeedback[k] = { cls: 'err', text: msg };
        feedbackEl.className = 'feedback err';
        feedbackEl.textContent = msg;
        if (!user.mistakes.includes(p.id)) {
          user.mistakes.push(p.id);
          saveState();
          document.getElementById('mistake-badge').textContent = user.mistakes.length;
        }
      }
    };

    card.querySelector('.btn-check').addEventListener('click', doCheck);
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') doCheck(); });

    card.querySelector('.btn-hint').addEventListener('click', () => {
      const cur = unlockedHints[k] || 0;
      unlockedHints[k] = cur < hints.length ? cur + 1 : 0;
      render();
    });

    card.querySelector('.btn-solution').addEventListener('click', () => {
      revealedSolutions[k] = !revealedSolutions[k];
      render();
    });

    card.querySelector('.btn-toggle-mistake').addEventListener('click', () => {
      if (user.mistakes.includes(p.id)) {
        user.mistakes = user.mistakes.filter((id) => id !== p.id);
        showToast(`已从${user.name}错题本移出`, 1600);
      } else {
        user.mistakes.push(p.id);
        showToast(`已加入${user.name}错题本`, 1600);
      }
      saveState();
      render();
    });

    const speakBtn = card.querySelector('.btn-speak-prompt');
    if (speakBtn) speakBtn.addEventListener('click', () => speakEnglish(p.prompt, null, speakBtn));

    const transBtn = card.querySelector('.btn-toggle-trans');
    if (transBtn) {
      transBtn.addEventListener('click', () => {
        revealedTrans[k] = !isTransShown(k);
        render();
      });
    }

    const aiBtn = card.querySelector('.btn-ask-ai');
    if (aiBtn) {
      const aiInput = card.querySelector('.ai-input');
      const aiReply = card.querySelector('.ai-reply');
      aiInput.value = draftAiInputs[k] || '';
      aiInput.addEventListener('input', () => {
        draftAiInputs[k] = aiInput.value;
      });
      aiBtn.addEventListener('click', async () => {
        const thought = aiInput.value.trim();
        if (!thought) {
          const tip = '请先在输入框写一句你的想法或卡在哪一步，再点击「问 AI 老师」哦！';
          aiReplies[k] = tip;
          aiReply.classList.remove('hidden');
          aiReply.textContent = tip;
          aiInput.focus();
          return;
        }
        aiReplies[k] = 'AI 老师正在思考如何启发你……';
        aiReply.classList.remove('hidden');
        aiReply.textContent = aiReplies[k];
        try {
          const reply = await askGeminiSocratic(p, thought);
          aiReplies[k] = reply;
          aiReply.textContent = reply;
        } catch (err) {
          const errMsg = `调用失败：${err.message}（请检查设置中的 Gemini API Key 或网络）`;
          aiReplies[k] = errMsg;
          aiReply.textContent = errMsg;
        }
      });
    }

    return card;
  }

  function renderMistakesView() {
    const user = getCurrentUser();
    document.getElementById('mistakes-title').textContent = `${user.name}的专属错题本`;
    const items = getAllProblems().filter((p) => user.mistakes.includes(p.id));
    const listEl = document.getElementById('mistake-list');

    if (!items.length) {
      listEl.innerHTML = `<div class="empty-state">${user.name}目前没有待消灭的错题，去挑战几道浅奥拔升或奥数实练吧！</div>`;
      return;
    }

    listEl.innerHTML = '';
    items.forEach((p, idx) => listEl.appendChild(createProblemCard(p, idx + 1, true)));
  }

  function renderVocabView() {
    const allMods = getAllModules();
    const mods = state.vocabGradeFilter === 'all'
      ? allMods
      : allMods.filter((m) => String(m.grade) === state.vocabGradeFilter);

    const grid = document.getElementById('all-vocab-grid');
    const cards = [];
    mods.forEach((m) => {
      (m.vocab || []).forEach((v) => {
        cards.push(`
          <div class="vocab-card" data-speak="${v.en}" role="button" tabindex="0" aria-label="朗读 ${v.en}，${v.zh}">
            <div>
              <div class="vocab-card-top">
                <span class="vocab-card-eyebrow">${gradeLabel(m.grade)} · ${pad2(m.order)} ${m.title}</span>
                <span class="vocab-speak-badge" aria-hidden="true">🔊</span>
              </div>
              <div class="vocab-card-en">${v.en}</div>
              <div class="vocab-card-meta">
                <span class="vocab-card-ph">${v.phonetic}</span>
                <span class="vocab-card-zh">${v.zh}</span>
              </div>
            </div>
            <div class="vocab-card-ex-wrap">
              <div class="vocab-card-ex">${v.example}</div>
              ${v.exampleZh ? `<div class="vocab-card-ex-zh">${v.exampleZh}</div>` : ''}
            </div>
          </div>
        `);
      });
    });
    grid.innerHTML = cards.join('');
    grid.querySelectorAll('.vocab-card').forEach((el) => {
      el.addEventListener('click', () => speakEnglish(el.dataset.speak, null, el));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          speakEnglish(el.dataset.speak, null, el);
        }
      });
    });
  }

  // ===== ⌘K 快速跳转命令面板 =====
  function buildCommandCatalog() {
    const list = [];
    getAllModules().forEach((m) => {
      const gl = gradeLabel(m.grade);
      list.push({
        badge: `${m.grade}年·${pad2(m.order)}`,
        title: m.title,
        sub: `${gl} · ${m.olympiadTag} · ${m.pepUnit}`,
        search: `${gl} g${m.grade} ${m.title} ${m.olympiadTag} ${m.pepUnit} ${m.subtitle}`,
        action: () => {
          getCurrentUser().activeModuleId = m.id;
          state.activeView = 'learn';
          saveState();
          render();
        }
      });
    });

    const otherKey = state.activeUser === 'u1' ? 'u2' : 'u1';
    list.push(
      {
        badge: 'USER',
        title: `切换到独立用户：${state.users[otherKey].name}`,
        sub: '查看对方的学习进度与错题本',
        search: `切换 用户 ${state.users[otherKey].name} switch`,
        action: () => {
          state.activeUser = otherKey;
          saveState();
          render();
        }
      },
      {
        badge: 'VIEW',
        title: `打开 ${getCurrentUser().name} 的错题本（${getCurrentUser().mistakes.length} 题）`,
        sub: '重做并消灭错题',
        search: '错题本 review mistakes',
        action: () => { state.activeView = 'mistakes'; saveState(); render(); }
      },
      {
        badge: 'VIEW',
        title: '打开 3–6 年级双语核心词卡',
        sub: '含音标、释义、英文例句与中文翻译',
        search: '双语词卡 单词 vocab english',
        action: () => { state.activeView = 'vocab'; saveState(); render(); }
      },
      {
        badge: 'PRINT',
        title: '生成 A4 护眼纸质练习卷',
        sub: '支持当前专题、进阶卷、全部奥数实练或错题卷',
        search: '打印 print a4 pdf 练习卷',
        action: () => openModal('modal-print')
      },
      {
        badge: 'SET',
        title: '打开设置与数据备份',
        sub: '自定义双用户昵称、偏好开关、AI 讲题与 JSON 备份',
        search: '设置 偏好 备份 settings ai gemini',
        action: () => openSettingsModal()
      }
    );

    getAllModules().forEach((m) => {
      (m.vocab || []).forEach((v) => {
        list.push({
          badge: 'VOCAB',
          title: `${v.en} — ${v.zh}`,
          sub: `${v.exampleZh || v.example}（${m.title}）`,
          search: `${v.en} ${v.zh} ${v.example} ${v.exampleZh || ''} ${m.title}`,
          action: () => {
            state.activeView = 'vocab';
            state.vocabGradeFilter = String(m.grade);
            saveState();
            render();
            speakEnglish(v.en);
          }
        });
      });
    });

    return list;
  }

  function renderCmdList() {
    const input = document.getElementById('cmd-input');
    const listEl = document.getElementById('cmd-list');
    const q = (input ? input.value : '').trim().toLowerCase();
    const catalog = buildCommandCatalog();

    cmdItems = q
      ? catalog.filter((item) => item.search.toLowerCase().includes(q) || item.title.toLowerCase().includes(q))
      : catalog.slice(0, 16);

    if (cmdActiveIndex >= cmdItems.length) cmdActiveIndex = 0;

    if (!cmdItems.length) {
      listEl.innerHTML = `<div class="cmd-empty">未找到与“${q}”匹配的专题、操作或词汇</div>`;
      return;
    }

    listEl.innerHTML = cmdItems.map((item, i) => `
      <button type="button" class="cmd-item ${i === cmdActiveIndex ? 'active' : ''}" data-cmd-idx="${i}" role="option" aria-selected="${i === cmdActiveIndex}">
        <span class="cmd-item-badge">${item.badge}</span>
        <div class="cmd-item-main">
          <div class="cmd-item-title">${item.title}</div>
          <div class="cmd-item-sub">${item.sub}</div>
        </div>
        <span class="cmd-item-enter" aria-hidden="true">↩</span>
      </button>
    `).join('');

    listEl.querySelectorAll('.cmd-item').forEach((btn) => {
      const idx = Number(btn.dataset.cmdIdx);
      btn.addEventListener('mouseenter', () => {
        cmdActiveIndex = idx;
        listEl.querySelectorAll('.cmd-item').forEach((el, j) => {
          el.classList.toggle('active', j === idx);
          el.setAttribute('aria-selected', String(j === idx));
        });
      });
      btn.addEventListener('click', () => executeCmd(idx));
    });
  }

  function openCmdPalette() {
    cmdActiveIndex = 0;
    const input = document.getElementById('cmd-input');
    if (input) input.value = '';
    openModal('modal-cmd');
    renderCmdList();
    setTimeout(() => { if (input) input.focus(); }, 20);
  }

  function executeCmd(index = cmdActiveIndex) {
    const item = cmdItems[index];
    if (!item) return;
    closeModal('modal-cmd');
    item.action();
  }

  // ===== A4 打印生成 =====
  function buildAndPrint() {
    const scope = document.getElementById('print-scope').value;
    const withVocab = document.getElementById('print-with-vocab').checked;
    const withAnswers = document.getElementById('print-with-answers').checked;
    const user = getCurrentUser();
    const curMod = getCurrentModule();

    let title = '';
    let questions = [];
    let vocabList = [];

    if (scope === 'current' && curMod) {
      title = `${gradeLabel(curMod.grade)}专题练习卷 · ${curMod.title}`;
      questions = curMod.problems || [];
      vocabList = curMod.vocab || [];
    } else if (scope === 'current_adv' && curMod) {
      title = `${gradeLabel(curMod.grade)}进阶拔升卷 · ${curMod.title}`;
      questions = (curMod.problems || []).filter((p) => p.tier === 'olympiad' || p.tier === 'competition');
      vocabList = curMod.vocab || [];
    } else if (scope === 'competition_all') {
      title = `3–6 年级「奥数实练」压轴精选卷（22 题）`;
      getAllModules().forEach((m) => {
        (m.problems || []).filter((p) => p.tier === 'competition').forEach((p) => questions.push(p));
      });
    } else {
      title = `${user.name}的专属错题巩固卷`;
      const mSet = new Set(user.mistakes);
      questions = getAllProblems().filter((p) => mSet.has(p.id));
    }

    if (!questions.length) {
      showToast('当前所选范围没有题目可打印哦！', 2600);
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const vocabHtml = (withVocab && vocabList.length)
      ? `<div class="sheet-vocab"><strong>双语数学小词典：</strong>${vocabList.map((v) => `${v.en}（${v.zh}）`).join('　|　')}</div>`
      : '';

    const qHtml = questions.map((q, i) => `
      <div class="sheet-q">
        <div class="sheet-q-title">${i + 1}. 【${tierLabel(q.tier).text}】${q.title}</div>
        <p class="sheet-q-body">${q.prompt}</p>
        ${q.zhTranslation ? `<p class="sheet-q-body" style="color:#444;font-size:9.5pt;">（中文提示：${q.zhTranslation}）</p>` : ''}
        ${q.diagramSvg ? `<div class="sheet-q-diagram">${q.diagramSvg}</div>` : ''}
        <div class="sheet-q-space"></div>
      </div>
    `).join('');

    const ansHtml = withAnswers ? `
      <div class="sheet-answers">
        <div class="sheet-header">
          <h2 class="sheet-title">${title} · 参考答案与解析</h2>
          <div class="sheet-meta">家长核对页</div>
        </div>
        ${questions.map((q, i) => `
          <div class="sheet-ans-item">
            <strong>第 ${i + 1} 题答案：${q.answer}</strong><br/>
            解析：${q.solution}
          </div>
        `).join('')}
      </div>
    ` : '';

    document.getElementById('print-sheet').innerHTML = `
      <div class="sheet-header">
        <h1 class="sheet-title">${title}</h1>
        <div class="sheet-meta">姓名：${user.name}　日期：${today}　用时：____分钟</div>
      </div>
      ${vocabHtml}
      ${qHtml}
      ${ansHtml}
    `;

    closeModal('modal-print');
    setTimeout(() => {
      try {
        window.print();
      } catch {
        showToast('当前窗口拦截了打印对话框，请按 Ctrl+P 手动打印或另存为 PDF', 3500);
      }
    }, 120);
  }

  // ===== 可选 Gemini AI 苏格拉底讲题 =====
  async function askGeminiSocratic(problem, studentThought) {
    const prompt = `你是一位亲切的小学数学奥数老师。
题目：${problem.prompt}
标准解析参考（绝不能直接告诉学生最终答案！）：${problem.solution}
学生的当前想法/卡点：${studentThought}

请用简体中文回复（100字以内）：
1. 先肯定学生思考中正确的部分；
2. 用1个温和的启发式问题引导他迈出下一步，绝不直接说出最终数字答案。`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(state.geminiApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || '老师暂时没听清，可以再说一遍你的想法吗？';
  }

  // ===== 弹窗与事件绑定 =====
  function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
  function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

  function openSettingsModal() {
    document.getElementById('input-name-u1').value = state.users.u1.name;
    document.getElementById('input-name-u2').value = state.users.u2.name;
    document.getElementById('input-gemini-key').value = state.geminiApiKey || '';
    syncSwitchUI();
    openModal('modal-settings');
  }

  document.getElementById('btn-u1').addEventListener('click', () => { state.activeUser = 'u1'; saveState(); render(); });
  document.getElementById('btn-u2').addEventListener('click', () => { state.activeUser = 'u2'; saveState(); render(); });

  ['learn', 'mistakes', 'vocab'].forEach((v) => {
    document.getElementById(`btn-nav-${v}`).addEventListener('click', () => {
      state.activeView = v;
      saveState();
      render();
    });
  });

  document.querySelectorAll('.gf-pill[data-gf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gradeFilter = btn.dataset.gf;
      saveState();
      render();
    });
  });

  document.querySelectorAll('.gf-pill[data-vgf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.vocabGradeFilter = btn.dataset.vgf;
      saveState();
      render();
    });
  });

  document.querySelectorAll('.tier-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeTier = tab.dataset.tier;
      render();
    });
  });

  document.getElementById('btn-open-cmd').addEventListener('click', openCmdPalette);
  document.getElementById('cmd-input').addEventListener('input', () => {
    cmdActiveIndex = 0;
    renderCmdList();
  });
  document.getElementById('cmd-input').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdItems.length) {
        cmdActiveIndex = (cmdActiveIndex + 1) % cmdItems.length;
        renderCmdList();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdItems.length) {
        cmdActiveIndex = (cmdActiveIndex - 1 + cmdItems.length) % cmdItems.length;
        renderCmdList();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeCmd(cmdActiveIndex);
    }
  });

  document.getElementById('btn-open-print').addEventListener('click', () => openModal('modal-print'));
  document.getElementById('btn-print-mistakes').addEventListener('click', () => {
    document.getElementById('print-scope').value = 'mistakes';
    openModal('modal-print');
  });
  document.getElementById('btn-do-print').addEventListener('click', buildAndPrint);

  document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);

  [
    { id: 'pref-auto-trans', key: 'autoShowTrans', rerender: true },
    { id: 'pref-warm-paper', key: 'warmPaper', rerender: false }
  ].forEach(({ id, key, rerender }) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', () => {
      state.prefs = state.prefs || { ...DEFAULT_STATE.prefs };
      state.prefs[key] = !state.prefs[key];
      applyPrefs();
      saveState();
      if (rerender) render();
    });
  });

  document.getElementById('btn-save-settings').addEventListener('click', () => {
    state.users.u1.name = document.getElementById('input-name-u1').value.trim() || '面窝';
    state.users.u2.name = document.getElementById('input-name-u2').value.trim() || '豆皮';
    state.geminiApiKey = document.getElementById('input-gemini-key').value.trim();
    saveState();
    closeModal('modal-settings');
    render();
    showToast('设置已保存！', 1800);
  });

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const cmdModal = document.getElementById('modal-cmd');
      if (cmdModal.classList.contains('hidden')) openCmdPalette();
      else closeModal('modal-cmd');
      return;
    }
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not(.hidden)').forEach((modal) => closeModal(modal.id));
    }
  });

  document.getElementById('btn-export-data').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `math-tutor-36-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('已开始导出双用户进度 JSON 文件', 2200);
  });

  document.getElementById('btn-import-data').addEventListener('click', () => {
    document.getElementById('file-import').click();
  });

  document.getElementById('file-import').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        state = mergeState(imported);
        saveState();
        render();
        showToast('进度导入成功！', 2200);
      } catch {
        showToast('文件格式有误，导入失败。', 3000);
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  });

  render();

  // ===== iPad 本机缓存优先 Service Worker + 后台静默更新 + 一键刷新 =====
  const APP_VERSION = 'v5';
  const canUseSW =
    'serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');

  let swRegistration = null;
  let waitingWorker = null;
  let refreshingForUpdate = false;

  const updateBanner = document.getElementById('update-banner');
  const applyUpdateBtn = document.getElementById('btn-apply-update');
  const dismissUpdateBtn = document.getElementById('btn-dismiss-update');
  const checkUpdateBtn = document.getElementById('btn-check-update');

  function showUpdateBanner(worker) {
    waitingWorker = worker || waitingWorker;
    if (updateBanner) updateBanner.classList.remove('hidden');
  }

  function applyPendingUpdate() {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
      window.location.reload();
    }
  }

  if (applyUpdateBtn) applyUpdateBtn.addEventListener('click', applyPendingUpdate);
  if (dismissUpdateBtn) dismissUpdateBtn.addEventListener('click', () => {
    if (updateBanner) updateBanner.classList.add('hidden');
  });

  if (checkUpdateBtn) {
    checkUpdateBtn.addEventListener('click', async () => {
      if (!canUseSW) {
        showToast('当前为本地文件模式，直接刷新浏览器即可获取最新版', 2600);
        return;
      }
      if (!swRegistration) {
        showToast('离线加速服务正在初始化，请稍后再试', 2400);
        return;
      }
      showToast('正在后台检查新版本…', 1800);
      try {
        await swRegistration.update();
        if (swRegistration.waiting) {
          showUpdateBanner(swRegistration.waiting);
          showToast('已发现新版本，点击底部「立即更新」即可切换！', 3200);
        } else if (swRegistration.installing) {
          showToast('正在下载新版本，完成后会提示一键刷新…', 3000);
        } else {
          showToast(`当前已是最新版本（${APP_VERSION}）！`, 2400);
        }
      } catch {
        showToast('检查更新失败（可能当前处于离线状态，不影响刷题）', 3000);
      }
    });
  }

  if (canUseSW) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshingForUpdate) return;
      refreshingForUpdate = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          swRegistration = reg;
          if (reg.waiting && navigator.serviceWorker.controller) {
            showUpdateBanner(reg.waiting);
          }
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdateBanner(newWorker);
              }
            });
          });
        })
        .catch(() => {});
    });

    // 切回前台时后台静默检查更新，绝不阻塞打开速度
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && swRegistration) {
        swRegistration.update().catch(() => {});
      }
    });
  }
})();
