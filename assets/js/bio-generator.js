/* =========================================================
   APWEBX BioMaker — Bio Generator & Live Preview (bio-generator.js)
   Includes Emoji Bio Creator, Character Meter, Recent Bios, PNG Export
   ========================================================= */

window.BioGenerator = (function () {
  const PLATFORMS = [
    { id: 'instagram', label: 'Instagram', limit: 150 },
    { id: 'facebook', label: 'Facebook', limit: 101 },
    { id: 'tiktok', label: 'TikTok', limit: 80 },
    { id: 'whatsapp', label: 'WhatsApp', limit: 139 },
    { id: 'youtube', label: 'YouTube', limit: 1000 },
    { id: 'professional', label: 'Professional', limit: 220 },
    { id: 'personal', label: 'Personal', limit: 160 }
  ];

  const EMOJI_SETS = {
    'Popular': ['✨', '🔥', '❤️', '😎', '🚀', '💯', '👑', '⚡', '🎯', '🌟', '🤍', '🖤', '💎', '🦋', '✌️', '🙌'],
    'Love': ['❤️', '💕', '💖', '🥰', '🌹', '♾️', '🔐', '💗', '💌', '🫶', '💍', '💞'],
    'Creative': ['📸', '🎨', '🎬', '🎧', '🎶', '✍️', '💻', '🌐', '📱', '🎞️', '💡', '🎤'],
    'Travel': ['✈️', '🌍', '🏔️', '🌊', '🌅', '🌴', '🗺️', '🧭', '🚗', '☕', '🌙', '🍂'],
    'Work': ['💼', '📈', '🏆', '🎓', '📚', '📩', '👇', '•', '|', '—', '✅', '🚀']
  };

  let state = {
    platform: 'instagram',
    category: 'simple',
    name: 'APWEBX Creator',
    handle: '@apwebx.lk',
    bio: '',
    previewStyle: 'instagram'
  };

  function getPlatform(id) {
    return PLATFORMS.find((p) => p.id === id) || PLATFORMS[0];
  }

  function renderPlatforms() {
    const wrap = document.getElementById('platform-pills');
    if (!wrap) return;
    wrap.innerHTML = '';

    PLATFORMS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn${state.platform === p.id ? ' active' : ''}`;
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        state.platform = p.id;
        if (['instagram', 'tiktok', 'facebook'].includes(p.id)) {
          state.previewStyle = p.id;
          updatePreviewTabs();
        }
        renderPlatforms();
        updateAll();
      });
      wrap.appendChild(btn);
    });
  }

  function renderEmojiPicker() {
    const tabsWrap = document.getElementById('emoji-tabs');
    const grid = document.getElementById('emoji-grid');
    if (!tabsWrap || !grid) return;

    const groups = Object.keys(EMOJI_SETS);
    let activeGroup = groups[0];

    function renderGrid(group) {
      grid.innerHTML = '';
      EMOJI_SETS[group].forEach((em) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'emoji-btn';
        btn.textContent = em;
        btn.title = `Insert ${em}`;
        btn.addEventListener('click', () => insertAtCursor(em));
        grid.appendChild(btn);
      });
    }

    tabsWrap.innerHTML = '';
    groups.forEach((g) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `pill-btn${g === activeGroup ? ' active' : ''}`;
      tab.style.padding = '0.28rem 0.7rem';
      tab.style.fontSize = '0.74rem';
      tab.textContent = g;
      tab.addEventListener('click', () => {
        activeGroup = g;
        tabsWrap.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
        tab.classList.add('active');
        renderGrid(g);
      });
      tabsWrap.appendChild(tab);
    });

    renderGrid(activeGroup);
  }

  function insertAtCursor(text) {
    const ta = document.getElementById('bio-text-input');
    if (!ta) return;
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    ta.value = ta.value.slice(0, start) + text + ta.value.slice(end);
    ta.selectionStart = ta.selectionEnd = start + text.length;
    state.bio = ta.value;
    ta.focus();
    updateAll();
  }

  function renderQuickCategories() {
    const wrap = document.getElementById('generator-category-pills');
    const select = document.getElementById('quick-template-select');
    if (!window.BioTemplates) return;

    const cats = window.BioTemplates.getCategories();
    if (wrap) {
      wrap.innerHTML = '';
      cats.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `pill-btn${state.category === cat.id ? ' active' : ''}`;
        btn.textContent = `${cat.emoji} ${window.BioLang.t('cat_' + cat.id) || cat.label}`;
        btn.addEventListener('click', () => {
          state.category = cat.id;
          renderQuickCategories();
          updateQuickTemplateSelect();
        });
        wrap.appendChild(btn);
      });
    }

    if (select) {
      updateQuickTemplateSelect();
    }
  }

  function updateQuickTemplateSelect() {
    const select = document.getElementById('quick-template-select');
    if (!select || !window.BioTemplates) return;

    const list = window.BioTemplates.getByCategory(state.category);
    const catLabel = window.BioLang.t('cat_' + state.category) || state.category;
    select.innerHTML = `<option value="">— ${window.BioApp.escapeHtml(catLabel)} —</option>`;
    list.forEach((tpl) => {
      const opt = document.createElement('option');
      opt.value = tpl.id;
      const snippet = tpl.text.replace(/\n/g, ' ');
      opt.textContent = snippet.length > 58 ? snippet.slice(0, 58) + '…' : snippet;
      select.appendChild(opt);
    });
  }

  function updatePreviewTabs() {
    document.querySelectorAll('.preview-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.style === state.previewStyle);
    });
    const mock = document.getElementById('mock-phone');
    if (mock) {
      mock.classList.remove('style-instagram', 'style-tiktok', 'style-facebook');
      mock.classList.add(`style-${state.previewStyle}`);
    }
    const label = document.getElementById('mock-platform-label');
    if (label) {
      const map = { instagram: 'Instagram Profile', tiktok: 'TikTok Profile', facebook: 'Facebook Intro' };
      label.textContent = map[state.previewStyle] || 'Profile Preview';
    }
  }

  function updateAll() {
    const plat = getPlatform(state.platform);
    const bioText = state.bio || '';
    const charLen = Array.from(bioText).length;

    // Live preview text (safe textContent)
    const nameEl = document.getElementById('mock-name');
    const handleEl = document.getElementById('mock-handle');
    const bioEl = document.getElementById('mock-bio');
    const avatarInitials = document.getElementById('mock-avatar-fallback');

    const safeName = state.name.trim() || 'APWEBX Creator';
    const rawHandle = state.handle.trim() || '@apwebx.lk';
    const safeHandle = rawHandle.startsWith('@') ? rawHandle : '@' + rawHandle;

    if (nameEl) nameEl.textContent = safeName;
    if (handleEl) handleEl.textContent = safeHandle;
    if (bioEl) bioEl.textContent = bioText || 'Your stunning bio will appear here in real time... ✨';
    if (avatarInitials) {
      avatarInitials.textContent = safeName.slice(0, 2).toUpperCase();
    }

    // Character meter
    const countEl = document.getElementById('char-count');
    const statusEl = document.getElementById('char-status');
    const fillEl = document.getElementById('char-bar-fill');

    if (countEl) countEl.textContent = `${charLen} / ${plat.limit} (${plat.label})`;

    const pct = Math.min(100, (charLen / plat.limit) * 100);
    if (fillEl) {
      fillEl.style.width = `${pct}%`;
      fillEl.classList.remove('near', 'over');
    }
    if (statusEl) statusEl.classList.remove('near', 'over');

    if (charLen > plat.limit) {
      if (fillEl) fillEl.classList.add('over');
      if (statusEl) {
        statusEl.classList.add('over');
        statusEl.textContent = window.BioLang.t('len_over');
      }
    } else if (charLen >= plat.limit * 0.85) {
      if (fillEl) fillEl.classList.add('near');
      if (statusEl) {
        statusEl.classList.add('near');
        statusEl.textContent = window.BioLang.t('len_near');
      }
    } else if (statusEl) {
      statusEl.textContent = window.BioLang.t('len_optimal');
    }

    window.BioStorage.saveDraft({
      platform: state.platform,
      category: state.category,
      name: state.name,
      handle: state.handle,
      bio: state.bio
    });
  }

  function renderRecent() {
    const listWrap = document.getElementById('recent-list');
    if (!listWrap) return;
    const recent = window.BioStorage.getRecent();

    if (!recent.length) {
      listWrap.innerHTML = `<div style="font-size:0.82rem;color:var(--text-muted);">${window.BioApp.escapeHtml(window.BioLang.t('lbl_no_recent'))}</div>`;
      return;
    }

    listWrap.innerHTML = '';
    recent.forEach((text) => {
      const row = document.createElement('div');
      row.className = 'recent-item';

      const span = document.createElement('span');
      span.className = 'recent-item-text';
      span.textContent = text.replace(/\n/g, ' ');

      const icon = document.createElement('i');
      icon.setAttribute('data-lucide', 'arrow-up-left');
      icon.style.width = '15px';
      icon.style.height = '15px';
      icon.style.flexShrink = '0';

      row.appendChild(span);
      row.appendChild(icon);
      row.addEventListener('click', () => loadBio(text));
      listWrap.appendChild(row);
    });
    window.BioApp.refreshIcons();
  }

  function loadBio(text, notify) {
    const ta = document.getElementById('bio-text-input');
    if (ta) ta.value = text;
    state.bio = text;
    updateAll();
    if (notify) {
      window.BioApp.showToast(window.BioLang.t('toast_loaded'));
    }
  }

  function generateRandomBio() {
    const all = window.BioTemplates ? window.BioTemplates.getAll() : [];
    if (!all.length) return;
    const pick = all[Math.floor(Math.random() * all.length)];
    state.category = pick.category;
    renderQuickCategories();
    loadBio(pick.text);
    window.BioApp.showToast(window.BioLang.t('toast_loaded'));
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const paragraphs = text.split('\n');
    const lines = [];
    paragraphs.forEach((p) => {
      if (!p.trim()) {
        lines.push('');
        return;
      }
      const words = p.split(' ');
      let current = '';
      words.forEach((w) => {
        const test = current ? `${current} ${w}` : w;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = w;
        } else {
          current = test;
        }
      });
      if (current) lines.push(current);
    });
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function downloadPng() {
    const canvas = document.createElement('canvas');
    const width = 1080;
    const height = 640;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#080808');
    bg.addColorStop(0.55, '#120808');
    bg.addColorStop(1, '#190507');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle red radial glow
    const glow = ctx.createRadialGradient(900, 120, 20, 900, 120, 420);
    glow.addColorStop(0, 'rgba(229, 9, 20, 0.35)');
    glow.addColorStop(1, 'rgba(229, 9, 20, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Card surface
    roundRect(ctx, 64, 64, width - 128, height - 128, 34);
    ctx.fillStyle = 'rgba(20, 20, 20, 0.92)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(229, 9, 20, 0.55)';
    ctx.stroke();

    // Accent bar
    ctx.fillStyle = '#E50914';
    roundRect(ctx, 118, 118, 70, 6, 3);
    ctx.fill();

    // Name & Handle
    const safeName = state.name.trim() || 'APWEBX Creator';
    const rawHandle = state.handle.trim() || '@apwebx.lk';
    const safeHandle = rawHandle.startsWith('@') ? rawHandle : '@' + rawHandle;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 42px "Outfit", "Noto Sans Tamil", "Noto Sans Sinhala", sans-serif';
    ctx.fillText(safeName, 118, 190);

    ctx.fillStyle = '#FF4D57';
    ctx.font = '500 26px "JetBrains Mono", monospace';
    ctx.fillText(safeHandle, 118, 232);

    // Bio body
    const bioText = state.bio.trim() || 'Create Your Identity. Express Yourself.';
    ctx.fillStyle = '#EDEDED';
    ctx.font = '400 32px "Plus Jakarta Sans", "Noto Sans Tamil", "Noto Sans Sinhala", sans-serif';
    const lines = wrapCanvasText(ctx, bioText, width - 240).slice(0, 6);
    let y = 310;
    lines.forEach((line) => {
      ctx.fillText(line, 118, y);
      y += 46;
    });

    // Footer watermark
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${getPlatform(state.platform).label.toUpperCase()} BIO`, 118, height - 108);

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'right';
    ctx.font = '700 22px "Outfit", sans-serif';
    ctx.fillText('APWEBX BioMaker • apwebx.lk', width - 118, height - 108);

    const link = document.createElement('a');
    link.download = `apwebx-bio-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.BioApp.showToast(window.BioLang.t('toast_png'));
  }

  function init() {
    const draft = window.BioStorage.getDraft();
    state.platform = draft.platform || 'instagram';
    state.category = draft.category || 'simple';
    state.name = draft.name || 'APWEBX Creator';
    state.handle = draft.handle || '@apwebx.lk';
    state.bio = draft.bio || '';

    const nameInput = document.getElementById('bio-name-input');
    const handleInput = document.getElementById('bio-handle-input');
    const bioInput = document.getElementById('bio-text-input');
    const quickSelect = document.getElementById('quick-template-select');
    const fontSelect = document.getElementById('bio-font-select');

    if (nameInput) {
      nameInput.value = state.name;
      nameInput.addEventListener('input', () => {
        state.name = nameInput.value;
        updateAll();
      });
    }

    if (handleInput) {
      handleInput.value = state.handle;
      handleInput.addEventListener('input', () => {
        state.handle = handleInput.value;
        updateAll();
      });
    }

    if (bioInput) {
      bioInput.value = state.bio;
      bioInput.addEventListener('input', () => {
        state.bio = bioInput.value;
        updateAll();
      });
    }

    if (quickSelect) {
      quickSelect.addEventListener('change', () => {
        if (!quickSelect.value || !window.BioTemplates) return;
        const tpl = window.BioTemplates.getAll().find((t) => t.id === quickSelect.value);
        if (tpl) loadBio(tpl.text, true);
      });
    }

    if (fontSelect) {
      fontSelect.addEventListener('change', () => {
        if (!fontSelect.value || !state.bio) return;
        const converted = window.BioFonts.transformText(state.bio, fontSelect.value);
        loadBio(converted);
        fontSelect.value = '';
      });
    }

    document.querySelectorAll('.preview-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.previewStyle = tab.dataset.style;
        updatePreviewTabs();
      });
    });

    document.getElementById('btn-random-bio')?.addEventListener('click', generateRandomBio);

    document.getElementById('btn-clear-bio')?.addEventListener('click', () => {
      loadBio('');
      window.BioApp.showToast(window.BioLang.t('toast_cleared'));
    });

    document.getElementById('btn-copy-bio')?.addEventListener('click', () => {
      if (!state.bio.trim()) return;
      window.BioStorage.addRecent(state.bio);
      renderRecent();
      window.BioApp.copyText(state.bio);
    });

    document.getElementById('btn-copy-all-bio')?.addEventListener('click', () => {
      const full = `${state.name.trim() || 'APWEBX Creator'}\n${state.handle.trim() || '@apwebx.lk'}\n\n${state.bio}`;
      if (state.bio.trim()) {
        window.BioStorage.addRecent(state.bio);
        renderRecent();
      }
      window.BioApp.copyText(full);
    });

    document.getElementById('btn-save-recent')?.addEventListener('click', () => {
      if (!state.bio.trim()) return;
      window.BioStorage.addRecent(state.bio);
      renderRecent();
      window.BioApp.showToast(window.BioLang.t('toast_saved'));
    });

    document.getElementById('btn-download-png')?.addEventListener('click', downloadPng);

    renderPlatforms();
    renderQuickCategories();
    renderEmojiPicker();
    updatePreviewTabs();
    renderRecent();
    updateAll();
  }

  return { init, loadBio, renderQuickCategories, renderRecent, updateAll };
})();
