/* =========================================================
   APWEBX BioMaker — LocalStorage Manager (storage.js)
   100% browser-local persistence. No external tracking.
   ========================================================= */

window.BioStorage = (function () {
  const KEYS = {
    FAVORITES: 'apwebx_bm_favorites',
    RECENT: 'apwebx_bm_recent',
    LANGUAGE: 'apwebx_bm_lang',
    DRAFT: 'apwebx_bm_draft'
  };

  function safeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getFavorites() {
    const data = safeGet(KEYS.FAVORITES, []);
    return Array.isArray(data) ? data : [];
  }

  function toggleFavorite(id) {
    const favs = new Set(getFavorites());
    let added = false;
    if (favs.has(id)) {
      favs.delete(id);
    } else {
      favs.add(id);
      added = true;
    }
    safeSet(KEYS.FAVORITES, Array.from(favs));
    return added;
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function getRecent() {
    const data = safeGet(KEYS.RECENT, []);
    return Array.isArray(data) ? data : [];
  }

  function addRecent(text) {
    const trimmed = (text || '').trim();
    if (!trimmed) return getRecent();
    let list = getRecent().filter((item) => item !== trimmed);
    list.unshift(trimmed);
    list = list.slice(0, 12);
    safeSet(KEYS.RECENT, list);
    return list;
  }

  function clearRecent() {
    safeSet(KEYS.RECENT, []);
  }

  function getLanguage() {
    const lang = safeGet(KEYS.LANGUAGE, 'en');
    return ['en', 'ta', 'si'].includes(lang) ? lang : 'en';
  }

  function setLanguage(lang) {
    if (['en', 'ta', 'si'].includes(lang)) {
      safeSet(KEYS.LANGUAGE, lang);
    }
  }

  function getDraft() {
    return safeGet(KEYS.DRAFT, {
      platform: 'instagram',
      category: 'simple',
      name: 'APWEBX Creator',
      handle: '@apwebx.lk',
      bio: 'Create Your Identity. Express Yourself. ✨\nBuilding bold ideas on the web.'
    });
  }

  function saveDraft(draft) {
    safeSet(KEYS.DRAFT, draft);
  }

  return {
    getFavorites,
    toggleFavorite,
    isFavorite,
    getRecent,
    addRecent,
    clearRecent,
    getLanguage,
    setLanguage,
    getDraft,
    saveDraft
  };
})();
