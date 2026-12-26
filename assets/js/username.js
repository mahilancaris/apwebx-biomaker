/* =========================================================
   APWEBX BioMaker — Username Generator (username.js)
   Generates creative social handles locally.
   ========================================================= */

window.BioUsername = (function () {
  const PREFIXES = ['real', 'its', 'the', 'hey', 'iam', 'official', 'mr', 'miss', 'vibe', 'pro', 'x'];
  const SUFFIXES = ['hq', 'studio', 'daily', 'vibes', 'world', 'club', 'lab', 'zone', 'media', 'craft', 'xo'];

  let currentList = [];

  function cleanToken(str) {
    return (str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .trim()
      .replace(/\s+/g, '');
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generate() {
    const name = cleanToken(document.getElementById('user-name')?.value);
    const nick = cleanToken(document.getElementById('user-nick')?.value);
    const interest = cleanToken(document.getElementById('user-interest')?.value);
    const keyword = cleanToken(document.getElementById('user-keyword')?.value);
    const useNum = Boolean(document.getElementById('user-num')?.checked);
    const useSym = Boolean(document.getElementById('user-sym')?.checked);

    const bases = [name, nick, interest, keyword].filter(Boolean);
    const container = document.getElementById('username-results');
    const copyAllBtn = document.getElementById('btn-copy-all-usernames');

    if (!container) return;

    if (bases.length === 0) {
      currentList = [];
      container.innerHTML = `<div class="empty-state" data-i18n="user_empty">${window.BioApp.escapeHtml(window.BioLang.t('user_empty'))}</div>`;
      if (copyAllBtn) copyAllBtn.disabled = true;
      return;
    }

    const sep = useSym ? ['_', '.', 'x', ''] : [''];
    const getSep = () => pick(sep);
    const getNum = () => (useNum ? String(Math.floor(Math.random() * 98) + 1) : '');
    const getYear = () => (useNum ? String(2000 + Math.floor(Math.random() * 26)) : '');

    const primary = name || nick || keyword || interest;
    const secondary = interest || keyword || nick || pick(SUFFIXES);

    const set = new Set();
    const candidates = [
      `${primary}${getSep()}${secondary}`,
      `${pick(PREFIXES)}${getSep()}${primary}`,
      `${primary}${getSep()}${pick(SUFFIXES)}`,
      `${secondary}${getSep()}${primary}`,
      `${primary}${getNum()}`,
      `${primary}${getSep()}${secondary}${getNum()}`,
      `${pick(PREFIXES)}${getSep()}${primary}${getNum()}`,
      `${primary}${getSep()}${pick(SUFFIXES)}${getNum()}`,
      `${primary}${useSym ? '_x' : ''}${secondary}`,
      `${primary}${useSym ? '.' : ''}${getYear()}`,
      `${nick || primary}${getSep()}${keyword || pick(SUFFIXES)}`,
      `${pick(PREFIXES)}${getSep()}${nick || primary}${getSep()}${pick(SUFFIXES)}`,
      `${primary.slice(0, 5)}${getSep()}${secondary}`,
      `${primary}${useSym ? '__' : ''}${pick(SUFFIXES)}`,
      `only${getSep()}${primary}${getNum()}`,
      `just${getSep()}${primary}${useSym ? '.' : ''}${interest || 'vibes'}`,
      `the${getSep()}${primary}${getSep()}${keyword || 'official'}`,
      `${primary}${useSym ? '.io' : 'io'}`
    ];

    candidates.forEach((c) => {
      const normalized = c.replace(/^[._]+|[._]+$/g, '').replace(/([._])\1+/g, '$1');
      if (normalized.length >= 3) set.add('@' + normalized);
    });

    // Guarantee at least 15 unique items if inputs are short
    let guard = 0;
    while (set.size < 15 && guard < 40) {
      guard++;
      const n = Math.floor(Math.random() * 999);
      const extra = `@${primary}${useSym ? pick(['_', '.']) : ''}${pick(SUFFIXES)}${useNum ? n : ''}`;
      set.add(extra);
    }

    currentList = Array.from(set).slice(0, 18);
    container.innerHTML = '';

    currentList.forEach((handle) => {
      const chip = document.createElement('div');
      chip.className = 'username-chip';

      const text = document.createElement('span');
      text.textContent = handle;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-icon';
      btn.setAttribute('aria-label', `Copy ${handle}`);
      btn.innerHTML = '<i data-lucide="copy"></i>';
      btn.addEventListener('click', () => window.BioApp.copyText(handle));

      chip.appendChild(text);
      chip.appendChild(btn);
      container.appendChild(chip);
    });

    if (copyAllBtn) copyAllBtn.disabled = false;
    window.BioApp.refreshIcons();
  }

  function init() {
    const genBtn = document.getElementById('btn-generate-usernames');
    const copyAllBtn = document.getElementById('btn-copy-all-usernames');

    if (genBtn) genBtn.addEventListener('click', generate);
    if (copyAllBtn) {
      copyAllBtn.addEventListener('click', () => {
        if (currentList.length) {
          window.BioApp.copyText(currentList.join('\n'));
        }
      });
    }

    ['user-name', 'user-nick', 'user-interest', 'user-keyword'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            generate();
          }
        });
      }
    });
  }

  return { init, generate };
})();
