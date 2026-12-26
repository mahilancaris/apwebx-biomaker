/* =========================================================
   APWEBX BioMaker — Main Application Bootstrapper (app.js)
   ========================================================= */

window.BioApp = (function () {
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i data-lucide="check-circle-2"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    refreshIcons();

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  async function copyText(text, customMsg) {
    if (!text) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(customMsg || window.BioLang.t('toast_copied'));
      return true;
    } catch (e) {
      return false;
    }
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function initNavigation() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });

      navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => navLinks.classList.remove('open'));
      });
    }

    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-links .nav-link');
    if (!sections.length || !links.length) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY + 120;
      let current = 'home';
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop) {
          current = sec.id;
        }
      });
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }, { passive: true });
  }

  async function init() {
    await window.BioLang.init();
    await window.BioTemplates.init();
    window.BioFonts.init();
    window.BioUsername.init();
    window.BioGenerator.init();
    initNavigation();
    refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    escapeHtml,
    showToast,
    copyText,
    refreshIcons
  };
})();
