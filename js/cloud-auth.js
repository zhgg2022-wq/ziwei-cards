/* 统一云端账号与同步模块（与紫微斗数、阴盘奇门、韦特塔罗、雷诺曼、紫微星卡共用同一 Supabase 账号，各软件记录互相独立） */
(function (global) {
  'use strict';

  const SUPABASE_URL = 'https://imoqvckivthzejqgrwyc.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_bCnF0ue4anIREbbzD8EaUQ_q6zv0Ha-';
  const SESSION_KEY = 'paipan_supabase_session_v1';

  function toSupabaseEmail(rawAccount) {
    const clean = String(rawAccount || '').trim();
    if (!clean) return '';
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return clean.toLowerCase();
    const lower = clean.toLowerCase();
    if (/^[a-z0-9._-]+$/.test(lower)) return 'u_' + lower + '@paipan.example.com';
    const bytes = new TextEncoder().encode(lower);
    let hex = '';
    for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, '0');
    return 'x_' + hex + '@paipan.example.com';
  }

  function toSupabasePassword(rawPassword) {
    const p = String(rawPassword == null ? '' : rawPassword);
    return p.length >= 6 ? p : ('pp!' + p + '!2026');
  }

  function formatDisplayAccount(user, fallbackLabel) {
    if (fallbackLabel) return fallbackLabel;
    if (!user) return '';
    const meta = user.user_metadata;
    if (meta && meta.account_label) return meta.account_label;
    const em = String(user.email || '');
    const mSimple = em.match(/^u_([a-z0-9._-]+)@paipan\.example\.com$/i);
    if (mSimple) return mSimple[1];
    return em;
  }

  function readSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return (s && s.access_token && s.user && s.user.id) ? s : null;
    } catch { return null; }
  }

  function writeSession(data, rawAccountLabel) {
    if (!data || !data.access_token) { clearSession(); return null; }
    const label = formatDisplayAccount(data.user, rawAccountLabel);
    const sess = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || '',
      expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + (data.expires_in || 3600)),
      user: {
        id: data.user.id,
        email: data.user.email || '',
        label: label
      }
    };
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(sess)); } catch {}
    return sess;
  }

  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch {}
  }

  function translateError(msg) {
    const m = String(msg || '');
    if (/Invalid login credentials/i.test(m)) return '账号或密码不正确，请核对后重试。';
    if (/already registered|already exists/i.test(m)) return '该账号已被注册，请直接切换到「登录」。';
    if (/Email not confirmed/i.test(m)) return '该账号尚未完成验证，请稍后重试。';
    if (/rate limit|too many/i.test(m)) return '操作过于频繁，请稍后再试。';
    if (/Failed to fetch|NetworkError|AbortError/i.test(m)) return '网络暂时无法连接云端，可继续使用本机记录。';
    return m || '操作失败，请稍后重试。';
  }

  async function fetchWithTimeout(url, opts, ms) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms || 10000);
    try { return await fetch(url, Object.assign({}, opts, { signal: ctrl.signal })); }
    finally { clearTimeout(timer); }
  }

  async function refreshSession() {
    const s = readSession();
    if (!s || !s.refresh_token) return null;
    try {
      const res = await fetchWithTimeout(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: s.refresh_token })
      });
      if (!res.ok) {
        if (res.status === 400 || res.status === 401) clearSession();
        return null;
      }
      const data = await res.json();
      return writeSession(data, s.user && s.user.label);
    } catch { return null; }
  }

  async function ensureSession() {
    const s = readSession();
    if (!s) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (s.expires_at && s.expires_at - nowSec < 60 && s.refresh_token) {
      return (await refreshSession()) || s;
    }
    return s;
  }

  async function restFetch(path, opts) {
    let s = await ensureSession();
    if (!s) throw new Error('未登录');
    const doReq = (token) => fetchWithTimeout(SUPABASE_URL + '/rest/v1/' + path, Object.assign({}, opts, {
      headers: Object.assign({
        apikey: SUPABASE_KEY,
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json'
      }, (opts && opts.headers) || {})
    }));
    let res = await doReq(s.access_token);
    if (res.status === 401) {
      const next = await refreshSession();
      if (!next) { clearSession(); throw new Error('登录已过期，请重新登录'); }
      s = next;
      res = await doReq(s.access_token);
    }
    if (!res.ok) {
      let errTxt = 'HTTP ' + res.status;
      try { const j = await res.json(); errTxt = j.message || j.error_description || errTxt; } catch {}
      throw new Error(errTxt);
    }
    return res;
  }

  function injectStyles() {
    if (document.getElementById('paipan-cloud-styles')) return;
    const style = document.createElement('style');
    style.id = 'paipan-cloud-styles';
    style.textContent = `
      .pc-hdr-btn.is-on {
        border-color: rgba(110, 231, 183, 0.48) !important;
        background: rgba(16, 185, 129, 0.14) !important;
        color: #6ee7b7 !important;
      }
      .pc-dot {
        width: 6px; height: 6px; border-radius: 50%;
        background: #10b981; display: inline-block; flex-shrink: 0;
      }
      .pc-banner {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        margin: 0 18px 10px; padding: 8px 10px; border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);
        font-size: 12px; color: rgba(255,255,255,0.82);
      }
      .pc-banner.on {
        border-color: rgba(16,185,129,0.38); background: rgba(16,185,129,0.1); color: #a7f3d0;
      }
      .pc-banner-txt { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }
      .pc-banner-acts { display: flex; gap: 5px; flex-shrink: 0; }
      .pc-mini-btn {
        border: 1px solid rgba(229,203,148,0.36); background: rgba(229,203,148,0.1);
        color: #f3dfb0; border-radius: 7px; padding: 4px 8px; font-size: 11.5px; cursor: pointer; white-space: nowrap;
      }
      .pc-mini-btn:active { opacity: 0.78; }
      .pc-mask {
        position: fixed; inset: 0; z-index: 9999; background: rgba(4, 7, 16, 0.76);
        backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        display: flex; align-items: flex-end; justify-content: center; padding: 0;
      }
      .pc-mask.hidden { display: none !important; }
      .pc-sheet {
        width: 100%; max-width: 440px; background: #0e1424;
        border: 1px solid rgba(229,203,148,0.28); border-radius: 18px 18px 0 0;
        padding: 16px 16px calc(18px + env(safe-area-inset-bottom, 0px));
        color: #f4f1ea; box-shadow: 0 -10px 40px rgba(0,0,0,0.55);
      }
      @media (min-width: 640px) {
        .pc-mask { align-items: center; padding: 16px; }
        .pc-sheet { border-radius: 16px; }
      }
      .pc-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
      .pc-title { font-size: 15.5px; font-weight: 600; color: #f6e6be; }
      .pc-close {
        width: 30px; height: 30px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.14);
        background: transparent; color: rgba(255,255,255,0.75); font-size: 18px; line-height: 1; cursor: pointer;
      }
      .pc-tabs {
        display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 3px;
        border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
        margin-bottom: 12px;
      }
      .pc-tab {
        border: none; background: transparent; color: rgba(255,255,255,0.68);
        padding: 7px 6px; border-radius: 7px; font-size: 13px; cursor: pointer;
      }
      .pc-tab.active { background: rgba(229,203,148,0.18); color: #f8e9c4; font-weight: 600; }
      .pc-field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 10px; }
      .pc-field label { font-size: 12px; color: rgba(255,255,255,0.72); }
      .pc-field input {
        width: 100%; box-sizing: border-box; padding: 9px 11px; border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.05);
        color: #fff; font-size: 14px; outline: none;
      }
      .pc-field input:focus { border-color: rgba(229,203,148,0.65); }
      .pc-msg {
        padding: 8px 10px; border-radius: 9px; font-size: 12px; line-height: 1.45; margin-bottom: 10px;
        border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.05); color: #e5e7eb;
      }
      .pc-msg.err { border-color: rgba(244,63,94,0.45); background: rgba(244,63,94,0.12); color: #fda4af; }
      .pc-msg.ok  { border-color: rgba(16,185,129,0.45); background: rgba(16,185,129,0.12); color: #6ee7b7; }
      .pc-note { font-size: 11.5px; color: rgba(255,255,255,0.56); line-height: 1.5; margin-bottom: 12px; }
      .pc-acts { display: flex; gap: 8px; }
      .pc-btn {
        border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.06);
        color: #f4f1ea; border-radius: 10px; padding: 9px 14px; font-size: 13.5px; cursor: pointer; white-space: nowrap;
      }
      .pc-btn-pri {
        flex: 1; border-color: #d4af6a; background: linear-gradient(135deg, #c99d4f, #e5cb94);
        color: #16120a; font-weight: 600;
      }
      .pc-btn:disabled { opacity: 0.6; cursor: wait; }
      .pc-hidden { display: none !important; }
    `;
    document.head.appendChild(style);
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  let cfg = null;
  let authMode = 'login';

  function getUser() { const s = readSession(); return s ? s.user : null; }
  function isLoggedIn() { return !!readSession(); }

  async function signUp(rawAccount, rawPassword) {
    const email = toSupabaseEmail(rawAccount);
    const password = toSupabasePassword(rawPassword);
    const label = String(rawAccount || '').trim();
    const res = await fetchWithTimeout(SUPABASE_URL + '/auth/v1/signup', {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, data: { account_label: label } })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(translateError(data.msg || data.error_description || data.message || ('注册失败 (' + res.status + ')')));
    if (data.access_token) return { session: writeSession(data, label), needsConfirm: false };
    return { session: null, needsConfirm: true };
  }

  async function signIn(rawAccount, rawPassword) {
    const email = toSupabaseEmail(rawAccount);
    const password = toSupabasePassword(rawPassword);
    const label = String(rawAccount || '').trim();
    const res = await fetchWithTimeout(SUPABASE_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(translateError(data.msg || data.error_description || data.message || ('登录失败 (' + res.status + ')')));
    return { session: writeSession(data, label) };
  }

  async function signOut() {
    const s = readSession();
    clearSession();
    if (s && s.access_token) {
      try {
        await fetchWithTimeout(SUPABASE_URL + '/auth/v1/logout', {
          method: 'POST',
          headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + s.access_token }
        }, 5000);
      } catch {}
    }
  }

  async function listRecords(appType) {
    const res = await restFetch('paipan_records?app_type=eq.' + encodeURIComponent(appType) + '&select=client_id,title,group_name,payload,updated_at&order=updated_at.desc', { method: 'GET' });
    return res.json();
  }

  async function upsertRecords(appType, rows) {
    const s = await ensureSession();
    if (!s || !rows.length) return;
    const body = rows.map(r => ({
      user_id: s.user.id,
      app_type: appType,
      client_id: String(r.client_id),
      title: String(r.title || '').slice(0, 120),
      group_name: String(r.group_name || '默认').slice(0, 40),
      payload: r.payload
    }));
    await restFetch('paipan_records?on_conflict=user_id,app_type,client_id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(body)
    });
  }

  async function deleteRecordApi(appType, clientId) {
    await restFetch('paipan_records?app_type=eq.' + encodeURIComponent(appType) + '&client_id=eq.' + encodeURIComponent(String(clientId)), {
      method: 'DELETE',
      headers: { Prefer: 'return=minimal' }
    });
  }

  async function deleteAllAppRecords(appType) {
    await restFetch('paipan_records?app_type=eq.' + encodeURIComponent(appType), {
      method: 'DELETE',
      headers: { Prefer: 'return=minimal' }
    });
  }

  function setMsg(id, txt, cls) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!txt) { el.className = 'pc-msg pc-hidden'; el.textContent = ''; return; }
    el.className = 'pc-msg ' + (cls || '');
    el.textContent = txt;
  }

  function switchTab(mode) {
    authMode = mode;
    const tL = document.getElementById('pcTabLogin');
    const tR = document.getElementById('pcTabReg');
    const sB = document.getElementById('pcBtnSubmit');
    if (tL) tL.classList.toggle('active', mode === 'login');
    if (tR) tR.classList.toggle('active', mode === 'reg');
    if (sB) sB.textContent = mode === 'login' ? '登录并同步' : '注册并开启云同步';
    setMsg('pcMsg', '');
  }

  function updateUI() {
    const user = getUser();
    const hdrBtn = document.getElementById('pcBtnHeaderAuth');
    if (hdrBtn) {
      hdrBtn.classList.toggle('is-on', !!user);
      hdrBtn.innerHTML = user
        ? '<span class="pc-dot"></span><span>云端</span>'
        : '<span>登录</span>';
      hdrBtn.title = user ? ('已登录：' + (user.label || user.email)) : '登录/注册以云端保存记录（不登录也可正常使用）';
    }
    const banner = document.getElementById('pcHistoryBanner');
    if (banner) {
      if (user) {
        banner.className = 'pc-banner on';
        banner.innerHTML = '<span class="pc-banner-txt">☁ ' + escapeHtml(user.label || user.email) + '</span>'
          + '<span class="pc-banner-acts"><button type="button" class="pc-mini-btn" id="pcQuickSync">同步</button><button type="button" class="pc-mini-btn" id="pcQuickAcct">账号</button></span>';
        document.getElementById('pcQuickSync').addEventListener('click', () => syncNow(true));
        document.getElementById('pcQuickAcct').addEventListener('click', () => openModal('login'));
      } else {
        banner.className = 'pc-banner';
        banner.innerHTML = '<span class="pc-banner-txt">本机保存中（不登录也可正常使用）</span>'
          + '<span class="pc-banner-acts"><button type="button" class="pc-mini-btn" id="pcQuickLogin">登录/云同步</button></span>';
        document.getElementById('pcQuickLogin').addEventListener('click', () => openModal('login'));
      }
    }
    const lo = document.getElementById('pcPaneLoggedOut');
    const li = document.getElementById('pcPaneLoggedIn');
    if (lo && li) {
      lo.classList.toggle('pc-hidden', !!user);
      li.classList.toggle('pc-hidden', !user);
      if (user) {
        const em = document.getElementById('pcUserDisplay');
        if (em) em.textContent = '☁ ' + (user.label || user.email);
      }
    }
  }

  function openModal(mode) {
    updateUI();
    if (mode) switchTab(mode);
    setMsg('pcMsg', '');
    setMsg('pcInMsg', '');
    const m = document.getElementById('pcAuthMask');
    if (m) m.classList.remove('hidden');
  }

  function closeModal() {
    const m = document.getElementById('pcAuthMask');
    if (m) m.classList.add('hidden');
  }

  async function syncNow(manual) {
    if (!cfg || !isLoggedIn()) return;
    try {
      if (manual) setMsg('pcInMsg', '正在同步本机与云端记录...', '');
      const cloudRows = await listRecords(cfg.appType);
      const map = new Map();
      const localOnly = [];
      cloudRows.forEach(row => {
        if (row.payload && row.payload.id) {
          map.set(String(row.payload.id), row.payload);
        }
      });
      const localArr = cfg.getHistory() || [];
      localArr.forEach(loc => {
        if (!loc || !loc.id) return;
        const cid = String(loc.id);
        if (!map.has(cid)) {
          map.set(cid, loc);
          localOnly.push({
            client_id: cid,
            title: loc.question || loc.spreadName || '抽牌记录',
            group_name: loc.spreadName || '默认',
            payload: loc
          });
        }
      });
      if (localOnly.length) await upsertRecords(cfg.appType, localOnly);
      const merged = Array.from(map.values()).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''))).slice(0, 100);
      cfg.setHistory(merged);
      if (typeof cfg.onSync === 'function') cfg.onSync(merged);
      const msg = '同步完成：共 ' + merged.length + ' 条记录' + (localOnly.length ? ('（上传本机 ' + localOnly.length + ' 条）') : '');
      setMsg('pcInMsg', msg, 'ok');
      if (manual && cfg.onToast) cfg.onToast(msg);
    } catch (e) {
      const em = translateError(e.message);
      setMsg('pcInMsg', em, 'err');
      if (manual && cfg.onToast) cfg.onToast(em);
      updateUI();
    }
  }

  function mountUI() {
    injectStyles();
    const hdrRight = document.querySelector('.header-right');
    if (hdrRight && !document.getElementById('pcBtnHeaderAuth')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'pcBtnHeaderAuth';
      btn.className = 'icon-btn pc-hdr-btn';
      btn.innerHTML = '<span>登录</span>';
      btn.addEventListener('click', () => openModal('login'));
      hdrRight.appendChild(btn);
    }
    const histList = document.getElementById('historyList');
    if (histList && !document.getElementById('pcHistoryBanner')) {
      const banner = document.createElement('div');
      banner.id = 'pcHistoryBanner';
      banner.className = 'pc-banner';
      histList.parentNode.insertBefore(banner, histList);
    }
    if (!document.getElementById('pcAuthMask')) {
      const mask = document.createElement('div');
      mask.id = 'pcAuthMask';
      mask.className = 'pc-mask hidden';
      mask.innerHTML = `
        <div class="pc-sheet" role="dialog" aria-modal="true" aria-label="云端账号与同步">
          <div class="pc-head">
            <span class="pc-title">云端账号与同步</span>
            <button type="button" class="pc-close" id="pcBtnClose" aria-label="关闭">&times;</button>
          </div>
          <div id="pcPaneLoggedOut">
            <div class="pc-tabs">
              <button type="button" class="pc-tab active" id="pcTabLogin">登录</button>
              <button type="button" class="pc-tab" id="pcTabReg">注册新账号</button>
            </div>
            <div class="pc-field">
              <label>账号（数字、字母、中文或邮箱均可）</label>
              <input type="text" id="pcInputAcct" autocomplete="username" placeholder="例如：12345、abc、张三 或邮箱" />
            </div>
            <div class="pc-field">
              <label>密码（任意组合，不限长度）</label>
              <input type="password" id="pcInputPwd" autocomplete="current-password" placeholder="请输入密码" />
            </div>
            <div id="pcMsg" class="pc-msg pc-hidden"></div>
            <div class="pc-note">不注册登录也能完整使用本软件（记录保存在本机）。登录后所有排盘与抽牌工具共用同一账号，但各自记录互相独立保存。</div>
            <div class="pc-acts">
              <button type="button" class="pc-btn" id="pcBtnLater">暂不登录</button>
              <button type="button" class="pc-btn pc-btn-pri" id="pcBtnSubmit">登录并同步</button>
            </div>
          </div>
          <div id="pcPaneLoggedIn" class="pc-hidden">
            <div class="pc-banner on" style="margin:0 0 12px;">
              <span class="pc-banner-txt" id="pcUserDisplay"></span>
              <span style="font-size:11px;opacity:0.85;">已连接云端</span>
            </div>
            <div class="pc-note">本工具记录已自动与云端独立同步；切换到紫微斗数、阴盘奇门或其他牌卡工具时自动保持同一账号登录，且互不干扰。</div>
            <div id="pcInMsg" class="pc-msg pc-hidden"></div>
            <div class="pc-acts">
              <button type="button" class="pc-btn" id="pcBtnLogout">退出登录</button>
              <button type="button" class="pc-btn pc-btn-pri" id="pcBtnSync">立即同步本地与云端</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(mask);
      mask.addEventListener('click', (e) => { if (e.target === mask) closeModal(); });
      document.getElementById('pcBtnClose').addEventListener('click', closeModal);
      document.getElementById('pcBtnLater').addEventListener('click', closeModal);
      document.getElementById('pcTabLogin').addEventListener('click', () => switchTab('login'));
      document.getElementById('pcTabReg').addEventListener('click', () => switchTab('reg'));
      document.getElementById('pcBtnSubmit').addEventListener('click', async () => {
        const acct = document.getElementById('pcInputAcct').value.trim();
        const pwd = document.getElementById('pcInputPwd').value;
        if (!acct) { setMsg('pcMsg', '请输入账号（数字、字母、中文或邮箱均可）。', 'err'); return; }
        if (!pwd) { setMsg('pcMsg', '请输入密码。', 'err'); return; }
        const btn = document.getElementById('pcBtnSubmit');
        btn.disabled = true;
        setMsg('pcMsg', authMode === 'login' ? '正在登录...' : '正在注册...', '');
        try {
          if (authMode === 'login') {
            await signIn(acct, pwd);
            updateUI();
            await syncNow(true);
            closeModal();
          } else {
            const res = await signUp(acct, pwd);
            if (res.session) {
              updateUI();
              await syncNow(true);
              closeModal();
              if (cfg && cfg.onToast) cfg.onToast('注册成功，已开启云端同步');
            } else {
              setMsg('pcMsg', '注册成功！如未自动登录，请直接切换到「登录」。', 'ok');
            }
          }
        } catch (e) {
          setMsg('pcMsg', e.message, 'err');
        } finally {
          btn.disabled = false;
        }
      });
      document.getElementById('pcBtnSync').addEventListener('click', () => syncNow(true));
      document.getElementById('pcBtnLogout').addEventListener('click', async () => {
        await signOut();
        updateUI();
        if (cfg && cfg.onToast) cfg.onToast('已退出登录（本机记录仍保留）');
      });
    }
    updateUI();
  }

  global.PaipanCloudAuth = {
    init(options) {
      cfg = options;
      mountUI();
      if (isLoggedIn()) syncNow(false);
    },
    isLoggedIn,
    getUser,
    openModal,
    updateUI,
    syncNow,
    syncRecord(rec) {
      if (!cfg || !isLoggedIn() || !rec || !rec.id) return;
      upsertRecords(cfg.appType, [{
        client_id: String(rec.id),
        title: rec.question || rec.spreadName || '抽牌记录',
        group_name: rec.spreadName || '默认',
        payload: rec
      }]).catch(() => {});
    },
    deleteRecord(id) {
      if (!cfg || !isLoggedIn() || !id) return;
      deleteRecordApi(cfg.appType, String(id)).catch(() => {});
    },
    clearAll() {
      if (!cfg || !isLoggedIn()) return;
      deleteAllAppRecords(cfg.appType).catch(() => {});
    }
  };
})(window);
