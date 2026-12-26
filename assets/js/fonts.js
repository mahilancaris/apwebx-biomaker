/* =========================================================
   APWEBX BioMaker — Stylish Unicode Font Generator (fonts.js)
   100% client-side character mapping.
   ========================================================= */

window.BioFonts = (function () {
  const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const LOWER = 'abcdefghijklmnopqrstuvwxyz';
  const DIGITS = '0123456789';

  function mapFromString(text, upperStr, lowerStr, digitStr) {
    const up = upperStr ? Array.from(upperStr) : null;
    const lo = lowerStr ? Array.from(lowerStr) : null;
    const di = digitStr ? Array.from(digitStr) : null;

    return Array.from(text).map((ch) => {
      const ui = UPPER.indexOf(ch);
      if (ui !== -1 && up && up[ui]) return up[ui];
      const li = LOWER.indexOf(ch);
      if (li !== -1 && lo && lo[li]) return lo[li];
      const ni = DIGITS.indexOf(ch);
      if (ni !== -1 && di && di[ni]) return di[ni];
      return ch;
    }).join('');
  }

  function mapByRange(text, upperStart, lowerStart, digitStart, exceptions) {
    const exc = exceptions || {};
    return Array.from(text).map((ch) => {
      if (exc[ch]) return exc[ch];
      const code = ch.charCodeAt(0);
      if (upperStart && code >= 65 && code <= 90) {
        return String.fromCodePoint(upperStart + (code - 65));
      }
      if (lowerStart && code >= 97 && code <= 122) {
        return String.fromCodePoint(lowerStart + (code - 97));
      }
      if (digitStart && code >= 48 && code <= 57) {
        return String.fromCodePoint(digitStart + (code - 48));
      }
      return ch;
    }).join('');
  }

  const SMALL_CAPS_MAP = {
    a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
    j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
    s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ'
  };

  const STYLES = [
    {
      id: 'script-bold',
      name: 'Stylish',
      transform: (t) => mapByRange(t, 0x1D4D0, 0x1D4EA, null)
    },
    {
      id: 'bold',
      name: 'Bold',
      transform: (t) => mapByRange(t, 0x1D400, 0x1D41A, 0x1D7CE)
    },
    {
      id: 'italic',
      name: 'Italic',
      transform: (t) => mapByRange(t, 0x1D434, 0x1D44E, null, { h: 'ℎ' })
    },
    {
      id: 'bold-italic',
      name: 'Bold Italic',
      transform: (t) => mapByRange(t, 0x1D468, 0x1D482, null)
    },
    {
      id: 'gothic',
      name: 'Gothic',
      transform: (t) => mapByRange(t, 0x1D56C, 0x1D586, null)
    },
    {
      id: 'typewriter',
      name: 'Typewriter',
      transform: (t) => mapByRange(t, 0x1D670, 0x1D68A, 0x1D7F6)
    },
    {
      id: 'circled',
      name: 'Circle',
      transform: (t) => mapFromString(
        t,
        'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
        'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
        '⓪①②③④⑤⑥⑦⑧⑨'
      )
    },
    {
      id: 'squared',
      name: 'Squared',
      transform: (t) => mapFromString(
        t,
        '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
        '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
        null
      )
    },
    {
      id: 'double-struck',
      name: 'Double Struck',
      transform: (t) => mapByRange(t, 0x1D538, 0x1D552, 0x1D7D8, {
        C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ'
      })
    },
    {
      id: 'sans-bold',
      name: 'Sans Bold',
      transform: (t) => mapByRange(t, 0x1D5D4, 0x1D5EE, 0x1D7EC)
    },
    {
      id: 'small-caps',
      name: 'Small Caps',
      transform: (t) => Array.from(t).map((ch) => SMALL_CAPS_MAP[ch.toLowerCase()] || ch).join('')
    },
    {
      id: 'wide',
      name: 'Aesthetic Wide',
      transform: (t) => Array.from(t).map((ch) => {
        const c = ch.charCodeAt(0);
        if (c >= 33 && c <= 126) return String.fromCharCode(c + 0xFEE0);
        if (c === 32) return '\u3000';
        return ch;
      }).join('')
    }
  ];

  function transformText(text, styleId) {
    const style = STYLES.find((s) => s.id === styleId);
    return style ? style.transform(text) : text;
  }

  function renderFontCards() {
    const input = document.getElementById('fonts-input');
    const grid = document.getElementById('fonts-grid');
    if (!grid) return;

    const raw = (input && input.value.trim()) ? input.value : 'APWEBX BioMaker';
    grid.innerHTML = '';

    STYLES.forEach((style) => {
      const converted = style.transform(raw);
      const card = document.createElement('div');
      card.className = 'font-card';

      const meta = document.createElement('div');
      meta.className = 'font-meta';
      meta.innerHTML = `<div class="font-label">${window.BioApp.escapeHtml(style.name)}</div><div class="font-output"></div>`;
      meta.querySelector('.font-output').textContent = converted;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary btn-sm';
      const copyLabel = (window.BioLang && window.BioLang.t) ? window.BioLang.t('btn_copy') : 'Copy';
      btn.innerHTML = `<i data-lucide="copy"></i><span>${window.BioApp.escapeHtml(copyLabel)}</span>`;
      btn.addEventListener('click', () => window.BioApp.copyText(converted));

      card.appendChild(meta);
      card.appendChild(btn);
      grid.appendChild(card);
    });

    window.BioApp.refreshIcons();
  }

  function init() {
    const input = document.getElementById('fonts-input');
    if (input) {
      input.addEventListener('input', renderFontCards);
    }

    const select = document.getElementById('bio-font-select');
    if (select) {
      STYLES.forEach((s) => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = `${s.name} — ${s.transform('Bio')}`;
        select.appendChild(opt);
      });
    }

    renderFontCards();
  }

  return { STYLES, transformText, init, renderFontCards };
})();
