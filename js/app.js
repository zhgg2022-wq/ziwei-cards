(() => {
  'use strict';

  const STORAGE_KEY = 'ziwei_cards_history_v1';
  const PREF_REVERSED_KEY = 'ziwei_cards_allow_reversed_v1';
  const MAX_HISTORY = 100;

  const DECK = window.ZIWEI_DECK || [];
  const SPREADS = window.ZIWEI_SPREADS || [];
  const ICONS = window.ZIWEI_ICONS || {};
  const BACK_SVG = window.ZIWEI_CARD_BACK_SVG || '';

  // ==================== Cryptographically Secure Randomness ====================
  function secureRandomInt(max) {
    if (max <= 1) return 0;
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const limit = Math.floor(0x100000000 / max) * max;
      const buf = new Uint32Array(1);
      let val;
      do { window.crypto.getRandomValues(buf); val = buf[0]; } while (val >= limit);
      return val % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      const tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy;
  }

  const flipOrientation = (allow) => allow && secureRandomInt(2) === 1;
  const genId = () => `${Date.now().toString(36)}-${secureRandomInt(0xffffff).toString(36)}`;

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function formatTime(iso) {
    try {
      const d = new Date(iso);
      const p = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
    } catch { return ''; }
  }

  // Render crisp bespoke SVG card face HTML
  function renderCardArt(card) {
    const iconSvg = ICONS[card.id] || '';
    return `
      <div class="zw-card-art group-${card.group}">
        <div class="zw-card-top">
          <span>${escapeHtml(card.groupLabel)}</span>
          ${card.element ? `<span>${escapeHtml(card.element)}</span>` : ''}
        </div>
        <div class="zw-emblem">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${iconSvg}</svg>
        </div>
        <div class="zw-card-foot">
          <span class="zw-name">${escapeHtml(card.name)}</span>
          <span class="zw-sub">${escapeHtml(card.py)}</span>
        </div>
      </div>
    `;
  }

  // ==================== State & DOM ====================
  const state = {
    view: 'spreads', filter: 'all', currentSpread: SPREADS[0] || null,
    phase: 'idle', shuffledDeck: [], drawn: [], pickedDeckIndices: new Set(),
    question: '', allowReversed: true, activeRecordId: null, isViewingHistory: false,
    clearArmed: false, lightboxIndex: -1, lightboxTempUpright: false, history: []
  };

  const el = {
    viewSpreads: document.getElementById('viewSpreads'),
    viewDraw: document.getElementById('viewDraw'),
    btnBackHome: document.getElementById('btnBackHome'),
    brandLogo: document.getElementById('brandLogo'),
    headerSpreadTitle: document.getElementById('headerSpreadTitle'),
    topSpreadName: document.getElementById('topSpreadName'),
    topSpreadCount: document.getElementById('topSpreadCount'),
    btnResetDraw: document.getElementById('btnResetDraw'),
    btnOpenHistory: document.getElementById('btnOpenHistory'),
    historyBadge: document.getElementById('historyBadge'),
    filterTabs: Array.from(document.querySelectorAll('.filter-tab')),
    spreadGrid: document.getElementById('spreadGrid'),
    questionInput: document.getElementById('questionInput'),
    btnClearQuestion: document.getElementById('btnClearQuestion'),
    btnSaveQuestion: document.getElementById('btnSaveQuestion'),
    toggleReversed: document.getElementById('toggleReversed'),
    modeIndicator: document.getElementById('modeIndicator'),
    sampleQuestions: document.getElementById('sampleQuestions'),
    drawStatusText: document.getElementById('drawStatusText'),
    drawProgressBadge: document.getElementById('drawProgressBadge'),
    spreadCanvas: document.getElementById('spreadCanvas'),
    controlsSetup: document.getElementById('controlsSetup'),
    btnQuickDraw: document.getElementById('btnQuickDraw'),
    btnManualMode: document.getElementById('btnManualMode'),
    controlsReveal: document.getElementById('controlsReveal'),
    btnFlipAll: document.getElementById('btnFlipAll'),
    manualDeckArea: document.getElementById('manualDeckArea'),
    manualDeckHint: document.getElementById('manualDeckHint'),
    btnCancelManual: document.getElementById('btnCancelManual'),
    manualDeckRow: document.getElementById('manualDeckRow'),
    scrollCue: document.getElementById('scrollCue'),
    readingSection: document.getElementById('readingSection'),
    readingSpreadTitle: document.getElementById('readingSpreadTitle'),
    readingQuestionDisplay: document.getElementById('readingQuestionDisplay'),
    readingSummaryStats: document.getElementById('readingSummaryStats'),
    readingCardsList: document.getElementById('readingCardsList'),
    readingNoteInput: document.getElementById('readingNoteInput'),
    noteSavedHint: document.getElementById('noteSavedHint'),
    btnSaveNote: document.getElementById('btnSaveNote'),
    btnCopySummary: document.getElementById('btnCopySummary'),
    btnDrawAgainBottom: document.getElementById('btnDrawAgainBottom'),
    historyBackdrop: document.getElementById('historyBackdrop'),
    historyDrawer: document.getElementById('historyDrawer'),
    btnCloseHistory: document.getElementById('btnCloseHistory'),
    historyList: document.getElementById('historyList'),
    historySubtitle: document.getElementById('historySubtitle'),
    btnClearHistory: document.getElementById('btnClearHistory'),
    cardLightbox: document.getElementById('cardLightbox'),
    lightboxBackdrop: document.getElementById('lightboxBackdrop'),
    lightboxStage: document.getElementById('lightboxStage'),
    lightboxPos: document.getElementById('lightboxPos'),
    lightboxTitle: document.getElementById('lightboxTitle'),
    lightboxOrient: document.getElementById('lightboxOrient'),
    lightboxCardWrap: document.getElementById('lightboxCardWrap'),
    lightboxSub: document.getElementById('lightboxSub'),
    lightboxCounter: document.getElementById('lightboxCounter'),
    btnCloseLightbox: document.getElementById('btnCloseLightbox'),
    btnLightboxPrev: document.getElementById('btnLightboxPrev'),
    btnLightboxNext: document.getElementById('btnLightboxNext'),
    btnToggleUprightView: document.getElementById('btnToggleUprightView'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  const getCardById = (id) => DECK.find((c) => c.id === id) || null;
  const getSpreadById = (id) => SPREADS.find((s) => s.id === id) || null;

  // ==================== History ====================
  function loadHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      state.history = Array.isArray(parsed) ? parsed : [];
    } catch { state.history = []; }
    updateHistoryBadge();
  }

  function persistHistory() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history.slice(0, MAX_HISTORY))); }
    catch { showToast('浏览器存储空间不足'); }
    updateHistoryBadge();
  }

  function updateHistoryBadge() {
    const n = state.history.length;
    el.historyBadge.textContent = String(n);
    el.historyBadge.classList.toggle('hidden', n === 0);
  }

  function saveCurrentReading() {
    if (!state.currentSpread || state.drawn.length !== state.currentSpread.count) return;
    if (!state.drawn.every((d) => d && d.revealed)) return;

    const record = {
      id: state.activeRecordId || genId(),
      createdAt: new Date().toISOString(),
      spreadId: state.currentSpread.id,
      spreadName: state.currentSpread.name,
      question: state.question.trim(),
      allowReversed: state.allowReversed,
      note: el.readingNoteInput.value.trim(),
      cards: state.drawn.map((d, idx) => ({ posIndex: idx, cardId: d.card.id, cardName: d.card.name, reversed: !!d.reversed }))
    };

    const idx = state.history.findIndex((r) => r.id === record.id);
    if (idx >= 0) { record.createdAt = state.history[idx].createdAt; state.history[idx] = record; }
    else {
      state.activeRecordId = record.id;
      state.history.unshift(record);
      if (state.history.length > MAX_HISTORY) state.history.length = MAX_HISTORY;
      showToast('已自动保存到本地记录');
    }
    persistHistory();
    if (window.PaipanCloudAuth) window.PaipanCloudAuth.syncRecord(record);
  }

  function saveNoteOnly() {
    if (!state.activeRecordId) { saveCurrentReading(); return; }
    const idx = state.history.findIndex((r) => r.id === state.activeRecordId);
    if (idx >= 0) {
      state.history[idx].note = el.readingNoteInput.value.trim();
      persistHistory();
      if (window.PaipanCloudAuth) window.PaipanCloudAuth.syncRecord(state.history[idx]);
      el.noteSavedHint.textContent = '笔记已保存 ✓';
      showToast('随记已保存到本地');
      setTimeout(() => { el.noteSavedHint.textContent = '自动同步到本地记录'; }, 2000);
    }
  }

  // ==================== Spread Selection ====================
  function renderMiniPreview(type) {
    switch (type) {
      case 'single': return `<div class="mini-slots"><span class="mini-slot"></span></div>`;
      case 'row-3': return `<div class="mini-slots"><span class="mini-slot"></span><span class="mini-slot"></span><span class="mini-slot"></span></div>`;
      case 'triangle': return `<div class="mini-triangle"><span class="mini-slot sm"></span><div class="mini-row"><span class="mini-slot sm"></span><span class="mini-slot sm"></span></div></div>`;
      case 'grid-4': return `<div class="mini-grid-4">${'<span class="mini-slot sm"></span>'.repeat(4)}</div>`;
      case 'row-5': return `<div class="mini-slots" style="gap:5px">${'<span class="mini-slot sm"></span>'.repeat(5)}</div>`;
      default: return `<div class="mini-slots"><span class="mini-slot"></span><span class="mini-slot"></span><span class="mini-slot"></span></div>`;
    }
  }

  function renderSpreadGrid() {
    const items = state.filter === 'all' ? SPREADS : SPREADS.filter((s) => s.category === state.filter);
    el.spreadGrid.innerHTML = items.map((s) => `
      <button class="spread-card ${s.featured ? 'featured' : ''}" data-spread-id="${s.id}" type="button">
        <div class="spread-card-top">
          <span class="cat-pill ${s.category}">${escapeHtml(s.categoryLabel)}</span>
          <span class="count-pill">${s.count} 张星卡</span>
        </div>
        <div class="spread-preview">${renderMiniPreview(s.layoutType)}</div>
        <h2 class="spread-card-title">${escapeHtml(s.name)}</h2>
        <div class="spread-card-sub">${escapeHtml(s.subtitle)}</div>
        <p class="spread-card-desc">${escapeHtml(s.description)}</p>
        <div class="spread-card-foot">
          <div class="tag-list">${s.tags.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join('')}</div>
          <span class="enter-arrow">进入抽牌 →</span>
        </div>
      </button>
    `).join('');

    el.spreadGrid.querySelectorAll('.spread-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spread = getSpreadById(btn.dataset.spreadId);
        if (spread) openSpread(spread);
      });
    });
  }

  function switchView(view) {
    state.view = view;
    const isDraw = view === 'draw';
    el.viewSpreads.classList.toggle('active', !isDraw);
    el.viewDraw.classList.toggle('active', isDraw);
    el.btnBackHome.classList.toggle('hidden', !isDraw);
    el.brandLogo.classList.toggle('hidden', isDraw);
    el.headerSpreadTitle.classList.toggle('hidden', !isDraw);
    el.btnResetDraw.classList.toggle('hidden', !isDraw);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function openSpread(spread) {
    state.currentSpread = spread;
    state.question = '';
    el.questionInput.value = '';
    el.topSpreadName.textContent = spread.name;
    el.topSpreadCount.textContent = `${spread.count} 张 · ${spread.subtitle}`;
    resetDrawState();
    switchView('draw');
  }

  function syncReversedUI() {
    el.toggleReversed.checked = state.allowReversed;
    if (el.modeIndicator) el.modeIndicator.textContent = state.allowReversed ? '正逆位' : '仅正位';
  }

  function loadReversedPref() {
    try {
      const raw = localStorage.getItem(PREF_REVERSED_KEY);
      if (raw === 'true' || raw === 'false') {
        state.allowReversed = raw === 'true';
      }
    } catch { /* ignore storage errors */ }
    syncReversedUI();
  }

  function saveReversedPref(val) {
    state.allowReversed = !!val;
    try {
      localStorage.setItem(PREF_REVERSED_KEY, String(state.allowReversed));
    } catch { /* ignore storage errors */ }
    syncReversedUI();
  }

  function resetDrawState() {
    state.phase = 'idle';
    loadReversedPref();
    state.shuffledDeck = shuffleArray(DECK);
    state.drawn = [];
    state.pickedDeckIndices = new Set();
    state.question = '';
    el.questionInput.value = '';
    state.activeRecordId = null;
    state.isViewingHistory = false;
    el.readingNoteInput.value = '';
    el.noteSavedHint.textContent = '自动同步到本地记录';
    renderDrawUI();
  }

  function renderSampleQuestions() {
    const samples = (state.currentSpread && state.currentSpread.sampleQuestions) || [];
    const show = samples.length > 0 && state.phase === 'idle' && !el.questionInput.value.trim();
    el.sampleQuestions.classList.toggle('hidden', !show);
    if (!show) return;
    el.sampleQuestions.innerHTML = `<span style="font-size:12px;color:var(--text-soft)">示例：</span>` +
      samples.map((q) => `<button type="button" class="sample-q-chip" data-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join('');
    el.sampleQuestions.querySelectorAll('.sample-q-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.question = chip.dataset.q;
        el.questionInput.value = state.question;
        renderSampleQuestions();
        updateQuestionBtnState();
        showToast('已填入并待绑定下次抽牌');
      });
    });
  }

  function buildSlotHtml(pos) {
    const item = state.drawn[pos.index];
    const isTarget = state.phase === 'picking' && state.drawn.length === pos.index;

    if (!item) {
      return `
        <div class="tarot-slot" data-pos="${pos.index}">
          <span class="slot-label">${escapeHtml(pos.label)}</span>
          <div class="card-frame empty ${isTarget ? 'active-target' : ''}">
            <div class="empty-slot-num"><span>${pos.index + 1}</span><small>${escapeHtml(pos.short)}</small></div>
          </div>
          <div class="slot-caption"></div>
        </div>
      `;
    }

    const { card, reversed, revealed } = item;
    const orientText = reversed ? '逆位' : '正位';
    const orientCls = reversed ? 'reversed' : 'upright';

    return `
      <div class="tarot-slot" data-pos="${pos.index}">
        <span class="slot-label">${escapeHtml(pos.label)}</span>
        <div class="card-frame ${revealed ? 'revealed' : ''}" data-pos="${pos.index}" role="button" tabindex="0" aria-label="${escapeHtml(pos.label)}：${revealed ? `${card.name} ${orientText}` : '未翻开，点击翻牌'}">
          <div class="card-inner">
            <div class="card-face card-back">${BACK_SVG}</div>
            <div class="card-face card-front ${reversed ? 'reversed' : ''}">${renderCardArt(card)}</div>
          </div>
        </div>
        <div class="slot-caption">
          ${revealed ? `<span class="slot-card-name">${escapeHtml(card.name)}</span><span class="orientation-pill ${orientCls}">${orientText}</span>` : ''}
        </div>
      </div>
    `;
  }

  function renderSpreadCanvas() {
    const spread = state.currentSpread;
    if (!spread) return;
    const p = spread.positions;
    let html = '';
    if (spread.layoutType === 'single') html = `<div class="layout-single">${buildSlotHtml(p[0])}</div>`;
    else if (spread.layoutType === 'triangle') html = `<div class="layout-triangle"><div class="tri-top">${buildSlotHtml(p[0])}</div><div class="tri-bottom">${buildSlotHtml(p[1])}${buildSlotHtml(p[2])}</div></div>`;
    else if (spread.layoutType === 'grid-4') html = `<div class="layout-grid-4">${p.map(buildSlotHtml).join('')}</div>`;
    else if (spread.layoutType === 'row-5') html = `<div class="layout-row-5">${p.map(buildSlotHtml).join('')}</div>`;
    else html = `<div class="layout-row-3">${p.map(buildSlotHtml).join('')}</div>`;

    el.spreadCanvas.innerHTML = html;
    el.spreadCanvas.querySelectorAll('.card-frame[data-pos]').forEach((frame) => {
      const handler = () => {
        const idx = Number(frame.dataset.pos);
        const d = state.drawn[idx];
        if (!d) return;
        if (!d.revealed) flipCard(idx);
        else openLightbox(idx);
      };
      frame.addEventListener('click', handler);
      frame.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
    });
  }

  function renderDrawUI() {
    const spread = state.currentSpread;
    if (!spread) return;
    const total = spread.count;
    const drawnCount = state.drawn.length;
    const revealedCount = state.drawn.filter((d) => d && d.revealed).length;

    el.drawProgressBadge.textContent = (state.phase === 'ready' || state.phase === 'revealed')
      ? `已翻 ${revealedCount} / ${total}`
      : `已抽 ${drawnCount} / ${total}`;

    if (state.phase === 'idle') {
      el.drawStatusText.textContent = '静心片刻，点击随机洗牌抽取，或从 34 张星卡中亲自点选';
      el.controlsSetup.classList.remove('hidden');
      el.controlsReveal.classList.add('hidden');
      el.manualDeckArea.classList.add('hidden');
      el.scrollCue.classList.add('hidden');
      el.readingSection.classList.add('hidden');
    } else if (state.phase === 'picking') {
      const remain = total - drawnCount;
      el.drawStatusText.textContent = `请凭直觉依次点选，还需 ${remain} 张`;
      el.manualDeckHint.innerHTML = `请凭直觉从 34 张星卡中再选 <strong>${remain}</strong> 张`;
      el.controlsSetup.classList.add('hidden');
      el.controlsReveal.classList.add('hidden');
      el.manualDeckArea.classList.remove('hidden');
      el.scrollCue.classList.add('hidden');
      el.readingSection.classList.add('hidden');
    } else if (state.phase === 'ready') {
      el.drawStatusText.textContent = '轻触任意牌面翻开，或点击「全部翻开」';
      el.controlsSetup.classList.add('hidden');
      el.controlsReveal.classList.remove('hidden');
      el.manualDeckArea.classList.add('hidden');
      el.scrollCue.classList.toggle('hidden', revealedCount === 0);
      el.readingSection.classList.toggle('hidden', revealedCount === 0);
    } else {
      el.drawStatusText.textContent = state.isViewingHistory ? '正在回看历史记录 · 点牌放大查看' : '全部翻开 · 点牌放大 · 下滑看解读';
      el.controlsSetup.classList.add('hidden');
      el.controlsReveal.classList.add('hidden');
      el.manualDeckArea.classList.add('hidden');
      el.scrollCue.classList.remove('hidden');
      el.readingSection.classList.remove('hidden');
    }

    renderSpreadCanvas();
    renderSampleQuestions();
    updateQuestionBtnState();
    if (revealedCount > 0) renderReadingSection();
  }

  function quickRandomDraw() {
    const spread = state.currentSpread;
    if (!spread) return;
    state.question = el.questionInput.value.trim();
    state.allowReversed = el.toggleReversed.checked;
    state.isViewingHistory = false;
    state.activeRecordId = null;
    el.readingNoteInput.value = '';
    state.shuffledDeck = shuffleArray(DECK);
    state.drawn = state.shuffledDeck.slice(0, spread.count).map((card) => ({ card, reversed: flipOrientation(state.allowReversed), revealed: false }));
    state.phase = 'ready';
    renderDrawUI();
    el.spreadCanvas.querySelectorAll('.tarot-slot').forEach((slot, i) => {
      setTimeout(() => { slot.classList.add('is-shuffling'); setTimeout(() => slot.classList.remove('is-shuffling'), 480); }, i * 60);
    });
  }

  function startManualPick() {
    const spread = state.currentSpread;
    if (!spread) return;
    state.question = el.questionInput.value.trim();
    state.allowReversed = el.toggleReversed.checked;
    state.isViewingHistory = false;
    state.activeRecordId = null;
    el.readingNoteInput.value = '';
    state.shuffledDeck = shuffleArray(DECK);
    state.drawn = [];
    state.pickedDeckIndices = new Set();
    state.phase = 'picking';

    el.manualDeckRow.innerHTML = state.shuffledDeck.map((_, idx) => `<button type="button" class="pick-card" data-idx="${idx}" aria-label="第 ${idx + 1} 张">${BACK_SVG}</button>`).join('');
    el.manualDeckRow.querySelectorAll('.pick-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.phase !== 'picking') return;
        const idx = Number(btn.dataset.idx);
        if (state.pickedDeckIndices.has(idx) || state.drawn.length >= spread.count) return;
        state.pickedDeckIndices.add(idx);
        btn.classList.add('picked');
        state.drawn.push({ card: state.shuffledDeck[idx], reversed: flipOrientation(state.allowReversed), revealed: false });
        if (state.drawn.length >= spread.count) { state.phase = 'ready'; showToast('选牌完成，点击翻开牌面'); }
        renderDrawUI();
      });
    });
    renderDrawUI();
  }

  function flipCard(index) {
    const d = state.drawn[index];
    if (!d || d.revealed) return;
    d.revealed = true;
    const f = el.spreadCanvas.querySelector(`.card-frame[data-pos="${index}"]`);
    if (f) f.classList.add('revealed');
    setTimeout(() => {
      if (state.drawn.every((x) => x && x.revealed)) { state.phase = 'revealed'; saveCurrentReading(); }
      renderDrawUI();
    }, 180);
  }

  function flipAllCards() {
    const list = [];
    state.drawn.forEach((d, idx) => { if (d && !d.revealed) list.push(idx); });
    list.forEach((idx, order) => {
      setTimeout(() => {
        if (!state.drawn[idx]) return;
        state.drawn[idx].revealed = true;
        const f = el.spreadCanvas.querySelector(`.card-frame[data-pos="${idx}"]`);
        if (f) f.classList.add('revealed');
        if (order === list.length - 1) setTimeout(() => { state.phase = 'revealed'; saveCurrentReading(); renderDrawUI(); }, 260);
      }, order * 110);
    });
  }

  // ==================== Reading Section ====================
  function renderReadingSection() {
    const spread = state.currentSpread;
    if (!spread) return;
    el.readingSpreadTitle.textContent = `${spread.name} · ${spread.subtitle}`;
    const q = state.question.trim();
    el.readingQuestionDisplay.textContent = q ? `提问：${q}` : '未填写问题 · 静默直觉抽取';

    const rev = state.drawn.filter((d) => d && d.revealed);
    const revCnt = rev.filter((d) => d.reversed).length;
    const majCnt = rev.filter((d) => d.card.group === 'major').length;
    const shCnt = rev.filter((d) => d.card.group === 'sihua').length;
    el.readingSummaryStats.innerHTML = `
      <span class="stat-chip">主星 <strong>${majCnt}</strong> · 四化 <strong>${shCnt}</strong></span>
      <span class="stat-chip">正位 <strong>${rev.length - revCnt}</strong> · 逆位 <strong>${revCnt}</strong></span>
    `;

    el.readingCardsList.innerHTML = spread.positions.map((pos) => {
      const item = state.drawn[pos.index];
      if (!item || !item.revealed) {
        return `<article class="reading-card-item" style="opacity:0.55">
          <div class="reading-thumb" style="background:rgba(255,255,255,0.04);display:grid;place-items:center;color:var(--text-soft);font-size:12px;">未翻开</div>
          <div class="reading-body"><div class="reading-pos-row"><span class="pos-badge">${pos.index + 1}. ${escapeHtml(pos.label)}</span><span class="pos-hint">${escapeHtml(pos.hint)}</span></div><p class="reading-summary" style="color:var(--text-soft)">回到上方翻开此星卡后显示解读。</p></div>
        </article>`;
      }
      const { card, reversed } = item;
      const data = reversed ? card.reversed : card.upright;
      const orientText = reversed ? '逆位' : '正位';
      return `
        <article class="reading-card-item" id="reading-pos-${pos.index}">
          <div class="reading-thumb ${reversed ? 'reversed' : ''}" data-pos="${pos.index}" role="button" tabindex="0" aria-label="放大查看 ${escapeHtml(card.name)}">${renderCardArt(card)}</div>
          <div class="reading-body">
            <div class="reading-pos-row">
              <span class="pos-badge">${pos.index + 1}. ${escapeHtml(pos.label)}</span>
              <span class="pos-hint">${escapeHtml(pos.hint)}</span>
            </div>
            <div class="reading-card-title-row">
              <h3>${escapeHtml(card.name)}</h3>
              <span class="orientation-pill ${reversed ? 'reversed' : 'upright'}">${orientText}</span>
              <span class="group-pill ${card.group}">${escapeHtml(card.groupLabel)}</span>
              <span class="reading-card-en">${escapeHtml(card.py)}</span>
            </div>
            <div class="reading-meta-line">${card.element ? `五行：${escapeHtml(card.element)} · ` : ''}象征意象：${escapeHtml(card.symbol)}</div>
            <div class="keyword-group">${data.keywords.map((kw) => `<span class="kw-chip ${reversed ? 'reversed' : ''}">${escapeHtml(kw)}</span>`).join('')}</div>
            <p class="reading-summary">${escapeHtml(data.summary)}</p>
          </div>
        </article>
      `;
    }).join('');

    el.readingCardsList.querySelectorAll('.reading-thumb[data-pos]').forEach((thumb) => {
      const idx = Number(thumb.dataset.pos);
      thumb.addEventListener('click', () => openLightbox(idx));
      thumb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(idx); } });
    });
  }

  // ==================== Lightbox ====================
  const getRevealedIndices = () => (state.currentSpread ? state.currentSpread.positions.map((p) => p.index).filter((i) => state.drawn[i] && state.drawn[i].revealed) : []);

  function openLightbox(posIndex) {
    const item = state.drawn[posIndex];
    if (!item || !item.revealed) return;
    state.lightboxIndex = posIndex;
    state.lightboxTempUpright = false;
    updateLightboxUI();
    el.cardLightbox.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    el.cardLightbox.classList.add('hidden');
    document.body.classList.remove('modal-open');
    state.lightboxIndex = -1;
    state.lightboxTempUpright = false;
  }

  function stepLightbox(delta) {
    const list = getRevealedIndices();
    if (list.length <= 1) return;
    const cur = list.indexOf(state.lightboxIndex);
    if (cur < 0) return;
    state.lightboxIndex = list[(cur + delta + list.length) % list.length];
    state.lightboxTempUpright = false;
    updateLightboxUI();
  }

  function updateLightboxUI() {
    const spread = state.currentSpread;
    const idx = state.lightboxIndex;
    const item = state.drawn[idx];
    if (!spread || !item) return;
    const pos = spread.positions[idx];
    const { card, reversed } = item;
    el.lightboxPos.textContent = pos ? `${idx + 1}. ${pos.label}` : '';
    el.lightboxTitle.textContent = card.name;
    el.lightboxOrient.textContent = reversed ? '逆位' : '正位';
    el.lightboxOrient.className = `orientation-pill ${reversed ? 'reversed' : 'upright'}`;
    el.lightboxSub.textContent = `${card.groupLabel}${card.element ? ` · ${card.element}` : ''} · 意象：${card.symbol}`;
    el.lightboxCardWrap.innerHTML = renderCardArt(card);
    el.lightboxCardWrap.classList.toggle('is-reversed', reversed && !state.lightboxTempUpright);

    el.btnToggleUprightView.classList.toggle('hidden', !reversed);
    if (reversed) {
      el.btnToggleUprightView.classList.toggle('active', state.lightboxTempUpright);
      el.btnToggleUprightView.textContent = state.lightboxTempUpright ? '恢复逆位视角' : '临时正置看图';
    }
    const list = getRevealedIndices();
    const hasMulti = list.length > 1;
    el.btnLightboxPrev.classList.toggle('disabled', !hasMulti);
    el.btnLightboxNext.classList.toggle('disabled', !hasMulti);
    el.lightboxCounter.textContent = `${list.indexOf(idx) + 1} / ${list.length}`;
  }

  // ==================== Question Explicit Save ====================
  function updateQuestionBtnState() {
    const draft = el.questionInput.value.trim();
    const saved = (state.question || '').trim();
    const isDirty = draft !== saved;
    const hasCurrentRecord = Boolean(state.activeRecordId);
    el.btnClearQuestion.classList.toggle('hidden', el.questionInput.value.length === 0);
    if (!draft && !saved) { el.btnSaveQuestion.classList.add('hidden'); return; }
    el.btnSaveQuestion.classList.remove('hidden', 'saved-current', 'saved-next');
    if (isDirty) {
      el.btnSaveQuestion.textContent = '保存';
    } else if (hasCurrentRecord && saved) {
      el.btnSaveQuestion.textContent = '已存本次 ✓';
      el.btnSaveQuestion.classList.add('saved-current');
    } else if (saved) {
      el.btnSaveQuestion.textContent = '待绑下次 ✓';
      el.btnSaveQuestion.classList.add('saved-next');
    } else {
      el.btnSaveQuestion.classList.add('hidden');
    }
  }

  function commitQuestionSave() {
    const draft = el.questionInput.value.trim();
    state.question = draft;
    el.questionInput.value = draft;
    el.questionInput.blur();
    if (state.activeRecordId) {
      const idx = state.history.findIndex((r) => r.id === state.activeRecordId);
      if (idx >= 0) { state.history[idx].question = draft; persistHistory(); }
      el.readingQuestionDisplay.textContent = draft ? `提问：${draft}` : '未填写问题 · 静默直觉抽取';
      showToast(draft ? '已保存到本次抽牌记录' : '已清空本次记录中的问题');
    } else {
      showToast(draft ? '已保存，将绑定下次抽牌' : '已清空问题');
    }
    renderSampleQuestions();
    updateQuestionBtnState();
  }

  function copyReadingSummary() {
    if (!state.currentSpread || state.drawn.length === 0) return;
    const lines = [`【紫微星卡】${state.currentSpread.name}（${state.currentSpread.subtitle}）`, `问题：${state.question.trim() || '未填写（静默抽取）'}`, `时间：${formatTime(new Date().toISOString())}`, ''];
    state.currentSpread.positions.forEach((pos) => {
      const d = state.drawn[pos.index];
      if (!d || !d.revealed) return;
      const info = d.reversed ? d.card.reversed : d.card.upright;
      lines.push(`${pos.index + 1}. ${pos.label}：${d.card.name}（${d.reversed ? '逆位' : '正位'} · ${d.card.groupLabel}）`);
      lines.push(`   关键词：${info.keywords.join(' / ')}`);
      lines.push(`   解读：${info.summary}`);
    });
    const note = el.readingNoteInput.value.trim();
    if (note) lines.push('', `随记：${note}`);
    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('已复制文字摘要')).catch(() => showToast('请手动复制'));
    }
  }

  // ==================== History Drawer ====================
  function openHistoryDrawer() { state.clearArmed = false; el.btnClearHistory.textContent = '清空全部记录'; renderHistoryList(); el.historyBackdrop.classList.remove('hidden'); el.historyDrawer.classList.remove('hidden'); }
  function closeHistoryDrawer() { el.historyBackdrop.classList.add('hidden'); el.historyDrawer.classList.add('hidden'); state.clearArmed = false; }

  function renderHistoryList() {
    el.historySubtitle.textContent = `共 ${state.history.length} 条记录 · 最多保留最新 100 条`;
    el.btnClearHistory.classList.toggle('hidden', state.history.length === 0);
    if (state.history.length === 0) { el.historyList.innerHTML = `<div class="history-empty">还没有星卡记录<br>抽牌并翻开全部星卡后会自动保存。</div>`; return; }

    el.historyList.innerHTML = state.history.map((rec) => `
      <div class="history-item">
        <div class="history-item-top"><span class="history-spread">${escapeHtml(rec.spreadName)}</span><span class="history-time">${formatTime(rec.createdAt)}</span></div>
        <div class="history-q ${rec.question ? '' : 'blank'}">${rec.question ? escapeHtml(rec.question) : '未填写问题 · 静默抽取'}</div>
        <div class="history-chips">${rec.cards.map((c) => `<span class="h-chip ${c.reversed ? 'reversed' : ''}">${escapeHtml(c.cardName)}·${c.reversed ? '逆' : '正'}</span>`).join('')}</div>
        ${rec.note ? `<div style="font-size:12px;color:var(--text-muted);border-left:2px solid var(--border);padding-left:8px;">${escapeHtml(rec.note)}</div>` : ''}
        <div class="history-item-actions"><button type="button" class="history-action-btn open-rec" data-id="${rec.id}">查看详情</button><button type="button" class="history-action-btn del del-rec" data-id="${rec.id}">删除</button></div>
      </div>
    `).join('');
    el.historyList.querySelectorAll('.open-rec').forEach((b) => b.addEventListener('click', () => loadRecordIntoView(b.dataset.id)));
    el.historyList.querySelectorAll('.del-rec').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.id;
      state.history = state.history.filter((r) => r.id !== id);
      if (state.activeRecordId === id) state.activeRecordId = null;
      persistHistory();
      if (window.PaipanCloudAuth) window.PaipanCloudAuth.deleteRecord(id);
      renderHistoryList(); showToast('已删除该条记录');
    }));
  }

  function loadRecordIntoView(id) {
    const rec = state.history.find((r) => r.id === id);
    const spread = rec && getSpreadById(rec.spreadId);
    if (!spread) return;
    state.currentSpread = spread; state.question = rec.question || '';
    state.activeRecordId = rec.id; state.isViewingHistory = true;
    state.drawn = rec.cards.map((c) => ({ card: getCardById(c.cardId) || DECK[0], reversed: !!c.reversed, revealed: true }));
    state.phase = 'revealed';
    el.questionInput.value = state.question; el.readingNoteInput.value = rec.note || '';
    el.topSpreadName.textContent = spread.name; el.topSpreadCount.textContent = `${spread.count} 张 · ${spread.subtitle}`;
    closeHistoryDrawer(); switchView('draw'); renderDrawUI(); showToast('已恢复该条历史记录');
  }

  // ==================== Events ====================
  function bindEvents() {
    el.filterTabs.forEach((tab) => tab.addEventListener('click', () => {
      state.filter = tab.dataset.category;
      el.filterTabs.forEach((t) => { const a = t === tab; t.classList.toggle('active', a); t.setAttribute('aria-selected', String(a)); });
      renderSpreadGrid();
    }));
    el.btnBackHome.addEventListener('click', () => switchView('spreads'));
    el.btnResetDraw.addEventListener('click', () => { resetDrawState(); window.scrollTo({ top: 0, behavior: 'smooth' }); showToast('已重新洗牌'); });
    el.questionInput.addEventListener('input', () => { renderSampleQuestions(); updateQuestionBtnState(); });
    el.questionInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); commitQuestionSave(); } });
    el.btnSaveQuestion.addEventListener('click', commitQuestionSave);
    el.btnClearQuestion.addEventListener('click', () => { el.questionInput.value = ''; if (!state.activeRecordId) state.question = ''; renderSampleQuestions(); updateQuestionBtnState(); el.questionInput.focus(); });
    el.toggleReversed.addEventListener('change', () => { saveReversedPref(el.toggleReversed.checked); showToast(state.allowReversed ? '全局已设为：包含正逆位' : '全局已设为：仅抽正位'); });
    window.addEventListener('storage', (e) => { if (e.key === PREF_REVERSED_KEY) loadReversedPref(); });
    el.btnQuickDraw.addEventListener('click', quickRandomDraw);
    el.btnManualMode.addEventListener('click', startManualPick);
    el.btnCancelManual.addEventListener('click', quickRandomDraw);
    el.btnFlipAll.addEventListener('click', flipAllCards);
    el.scrollCue.addEventListener('click', () => el.readingSection.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    el.btnSaveNote.addEventListener('click', saveNoteOnly);
    el.readingNoteInput.addEventListener('blur', () => {
      if (state.activeRecordId) {
        const idx = state.history.findIndex((r) => r.id === state.activeRecordId);
        if (idx >= 0 && state.history[idx].note !== el.readingNoteInput.value.trim()) {
          state.history[idx].note = el.readingNoteInput.value.trim(); persistHistory();
          el.noteSavedHint.textContent = '已自动保存 ✓'; setTimeout(() => { el.noteSavedHint.textContent = '自动同步到本地记录'; }, 1800);
        }
      }
    });
    el.btnCopySummary.addEventListener('click', copyReadingSummary);
    el.btnDrawAgainBottom.addEventListener('click', () => { resetDrawState(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    el.btnOpenHistory.addEventListener('click', openHistoryDrawer);
    el.btnCloseHistory.addEventListener('click', closeHistoryDrawer);
    el.historyBackdrop.addEventListener('click', closeHistoryDrawer);
    el.btnClearHistory.addEventListener('click', () => {
      if (!state.clearArmed) { state.clearArmed = true; el.btnClearHistory.textContent = '再次点击确认清空'; setTimeout(() => { if (state.clearArmed) { state.clearArmed = false; el.btnClearHistory.textContent = '清空全部记录'; } }, 3500); return; }
      state.history = []; state.activeRecordId = null; state.clearArmed = false; el.btnClearHistory.textContent = '清空全部记录'; persistHistory();
      if (window.PaipanCloudAuth) window.PaipanCloudAuth.clearAll();
      renderHistoryList(); showToast('已清空全部记录');
    });
    el.btnCloseLightbox.addEventListener('click', closeLightbox);
    el.lightboxBackdrop.addEventListener('click', closeLightbox);
    el.lightboxStage.addEventListener('click', (e) => { if (e.target === el.lightboxStage) closeLightbox(); });
    el.btnLightboxPrev.addEventListener('click', () => stepLightbox(-1));
    el.btnLightboxNext.addEventListener('click', () => stepLightbox(1));
    el.btnToggleUprightView.addEventListener('click', () => { state.lightboxTempUpright = !state.lightboxTempUpright; updateLightboxUI(); });
    let sx = 0, sy = 0;
    el.lightboxStage.addEventListener('touchstart', (e) => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    el.lightboxStage.addEventListener('touchend', (e) => { if (e.changedTouches.length !== 1) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) stepLightbox(dx < 0 ? 1 : -1); }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (!el.cardLightbox.classList.contains('hidden')) {
        if (e.key === 'Escape') closeLightbox(); else if (e.key === 'ArrowLeft') stepLightbox(-1); else if (e.key === 'ArrowRight') stepLightbox(1);
        return;
      }
      if (e.key === 'Escape' && !el.historyDrawer.classList.contains('hidden')) closeHistoryDrawer();
    });
  }

  loadReversedPref();
  loadHistory();
  renderSpreadGrid();
  bindEvents();
  if (window.PaipanCloudAuth) {
    window.PaipanCloudAuth.init({
      appType: 'ziwei_cards',
      getHistory: () => state.history,
      setHistory: (arr) => { state.history = arr; persistHistory(); },
      onSync: () => { if (!el.historyDrawer.classList.contains('hidden')) renderHistoryList(); },
      onToast: showToast
    });
  }
})();
