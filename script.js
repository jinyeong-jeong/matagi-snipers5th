// =========================================================================
// MATAGI SNIPERS 5TH ANNIVERSARY - INTERACTION ENGINE
// Architecture: Staged Section Choreographer & Interactive Archive
// =========================================================================

const MS_SYMBOL_SVG = `
  <svg class="history-typo-symbol" viewBox="0 0 163.33 63.09" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill="#A83897" d="M20.97,60.45c-.46.24-.65.8-.41,1.26l.44.87c.24.46.8.65,1.26.41l37.65-19.18-3.11-1.59-35.84,18.23Z"/>
    <path fill="#A83897" d="M125.81,10.23c.46-.24.65-.8.41-1.26l-.44-.87c-.24-.46-.8-.65-1.26-.41l-23.12,11.78,3.12,1.61,21.29-10.85Z"/>
    <path fill="#A83897" d="M142.75,0l-6.54,5.78-2.17,1.1-5.99,2.28c.41-.21.69-1.1.31-1.84h0c-.38-.74-1.26-1.04-1.67-.83l5.37-3.51,2.17-1.1,8.52-1.89"/>
    <path fill="#FFFFFF" d="M13.02,37.88l-.68-6.7-4.52,7.23-4.5-7.16-.65,6.63H0l1.8-13.56,6.04,9.57,6.02-9.55,1.82,13.55h-2.65Z"/>
    <path fill="#FFFFFF" d="M28.85,37.88l-1.15-2.43h-5.99l-1.15,2.43h-2.76l6.91-13.79,6.91,13.79h-2.78ZM24.7,29.19l-1.97,4.19h3.98l-2.01-4.19Z"/>
    <path fill="#FFFFFF" d="M35.83,37.88v-10.96h-3.89v-2.23h10.28v2.23h-3.91v10.96h-2.48Z"/>
    <path fill="#FFFFFF" d="M53.58,37.88l-1.15-2.43h-5.99l-1.15,2.43h-2.76l6.91-13.79,6.91,13.79h-2.78ZM49.42,29.19l-1.97,4.19h3.98l-2.01-4.19Z"/>
    <path fill="#FFFFFF" d="M64.63,32.87v-2.16h5.94c0,5.62-3.25,7.47-6.37,7.47-4.07,0-7.38-3-7.38-6.83,0-4.05,3.07-6.98,7.14-6.98,3.23,0,5.01,1.62,5.11,1.73l-1.22,1.87c-.09-.12-1.47-1.36-3.86-1.36-2.78,0-4.54,2.02-4.54,4.71,0,2.44,1.94,4.63,4.77,4.63,2.01,0,3.61-1.36,3.75-3.07h-3.33Z"/>
    <path fill="#FFFFFF" d="M73.5,37.88v-13.22h2.48v13.22h-2.48Z"/>
    <path fill="#FFFFFF" d="M85.35,34.51c.68.63,1.92,1.43,3.4,1.43,1.34,0,2.06-.63,2.06-1.59,0-2.79-5.87-2.36-5.87-6.39,0-2.36,2.11-3.61,4.31-3.61,2.04,0,3.49,1.26,3.75,1.54l-1.2,1.85c-.68-.68-1.64-1.17-2.53-1.17s-1.75.38-1.75,1.29c0,2.32,5.92,1.8,5.92,6.46,0,2.04-1.8,3.86-4.89,3.86-1.9,0-3.79-1.13-4.5-1.89l1.29-1.78Z"/>
    <path fill="#FFFFFF" d="M99.06,29.82l.03,8.07h-2.48l.04-13.58,9.71,8.78-.02-8.41h2.48l-.04,13.7-9.72-8.55Z"/>
    <path fill="#FFFFFF" d="M112.67,37.88v-13.22h2.48v13.22h-2.48Z"/>
    <path fill="#FFFFFF" d="M119.03,37.88v-13.22h2.95c3.32,0,5.73,1,5.73,4.26,0,2.64-1.68,4.38-5.27,4.38h-.93v4.57h-2.48ZM122.38,31.06c1.82,0,2.71-.82,2.71-2.13,0-1.2-.77-2.01-2.43-2.01h-1.15v4.14h.87Z"/>
    <path fill="#FFFFFF" d="M130.7,37.87v-13.18h7.86v2.23h-5.38v2.85h4.33v2.25h-4.33v3.6h5.92v2.25h-8.4Z"/>
    <path fill="#FFFFFF" d="M149.94,37.88l-4.96-4.92h-.26v4.92h-2.48v-13.22h2.72c2.55,0,5.95.51,5.95,4.07,0,2.5-1.45,3.56-3.18,4l5.62,5.15h-3.42ZM145.56,30.71c1.87,0,2.74-.65,2.74-1.96,0-1.1-.79-1.83-2.67-1.83h-.91v3.79h.84Z"/>
    <path fill="#FFFFFF" d="M155.23,34.51c.68.63,1.92,1.43,3.4,1.43,1.34,0,2.06-.63,2.06-1.59,0-2.79-5.87-2.36-5.87-6.39,0-2.36,2.11-3.61,4.31-3.61,2.04,0,3.49,1.26,3.75,1.54l-1.2,1.85c-.68-.68-1.64-1.17-2.53-1.17s-1.75.38-1.75,1.29c0,2.32,5.92,1.8,5.92,6.46,0,2.04-1.8,3.86-4.89,3.86-1.9,0-3.79-1.13-4.5-1.89l1.29-1.78Z"/>
  </svg>
`;

const pad2 = (n) => String(n).padStart(2, '0');

const normalizeWheelDeltaY = (e) => {
  if (e.deltaMode === 1) return e.deltaY * 32;
  if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
  return e.deltaY;
};

const bindActivateKey = (el, handler) => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handler(e);
    }
  });
};

// 日本語見出しの括弧（「」/『』/（）/[]）途中改行と1〜3文字の孤立改行を防ぐフォーマッター
const renderFormattedTitle = (el, text) => {
  if (!el) return;
  const str = String(text || '').trim();
  el.textContent = '';
  if (!str) return;

  const pattern = /([「『\[][^」』\]]+[」』\]](?:[^「『\[・＆、]{1,3}$)?|（[^）]+）|[^「『\[（、＆・]+(?:、|＆|・)?)/g;
  const raw = str.match(pattern) || [str];

  // 短い接続句（6文字以下・末尾が「・」または「＆」）は後続句と結合して不自然な改行を防止
  const step1 = [];
  for (let i = 0; i < raw.length; i += 1) {
    const cur = raw[i];
    const next = raw[i + 1];
    if (next && cur.length <= 6 && /[・＆]$/.test(cur) && !/^[「『\[]/.test(next)) {
      step1.push(cur + next);
      i += 1;
    } else {
      step1.push(cur);
    }
  }

  // 末尾1〜3文字（出演・開催・講演など）の孤立改行を防止
  const chunks = [];
  step1.forEach((part) => {
    if (chunks.length && part.length <= 3) {
      chunks[chunks.length - 1] += part;
    } else {
      chunks.push(part);
    }
  });

  if (chunks.length <= 1) {
    el.textContent = str;
    return;
  }

  chunks.forEach((chunk) => {
    const span = document.createElement('span');
    const isBracketed = /[「『\[（]/.test(chunk);
    span.className = (isBracketed || chunk.length <= 18) ? 'title-chunk is-atomic' : 'title-chunk';
    span.textContent = chunk;
    el.appendChild(span);
  });
};

// 選手写真未設定時のフォールバック用シルエット SVG
const buildProBustSvg = (variantIdx, uniqueKey = variantIdx) => {
  const uid = `ivBust${variantIdx}_${uniqueKey}`;
  const variants = [
    `
    <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="${uid}Skin" x1="130" y1="26" x2="130" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F6DFD2" />
          <stop offset="62%" stop-color="#DEB49F" />
          <stop offset="100%" stop-color="#B98772" />
        </linearGradient>
        <linearGradient id="${uid}Suit" x1="50" y1="145" x2="215" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#3C2942" />
          <stop offset="52%" stop-color="#1E1724" />
          <stop offset="100%" stop-color="#110E16" />
        </linearGradient>
        <linearGradient id="${uid}Rim" x1="130" y1="20" x2="130" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F6D8F0" stop-opacity="0.9" />
          <stop offset="45%" stop-color="#D87AC8" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#8B2A7D" stop-opacity="0.1" />
        </linearGradient>
      </defs>
      <path d="M22 320 L34 218 C39 183 68 164 102 156 L112 146 L148 146 L158 156 C192 164 221 183 226 218 L238 320 Z" fill="url(#${uid}Suit)" />
      <path d="M98 158 L130 228 L162 158 L149 148 L130 184 L111 148 Z" fill="#F4F1F6" fill-opacity="0.92" />
      <path d="M88 160 L124 238 L108 242 L74 176 Z" fill="#8B2A7D" fill-opacity="0.88" />
      <path d="M172 160 L136 238 L152 242 L186 176 Z" fill="#6D2062" fill-opacity="0.88" />
      <path d="M113 128 L147 128 L149 156 C140 166 120 166 111 156 Z" fill="url(#${uid}Skin)" />
      <path d="M93 74 C93 42 108 24 130 24 C152 24 167 42 167 74 C167 104 152 134 130 138 C108 134 93 104 93 74 Z" fill="url(#${uid}Skin)" />
      <path d="M89 72 C88 38 106 18 132 18 C158 18 173 36 171 69 C165 55 154 45 138 43 C118 41 102 49 89 72 Z" fill="#2A2430" />
      <path d="M98 78 L123 78 L121 91 L100 91 Z M137 78 L162 78 L160 91 L139 91 Z M123 82 L137 82" stroke="#1E1824" stroke-width="2.6" stroke-linejoin="round" fill="rgba(255,255,255,0.16)" />
      <path d="M34 218 C39 183 68 164 102 156 M226 218 C221 183 192 164 158 156" stroke="url(#${uid}Rim)" stroke-width="2" />
    </svg>`,
    `
    <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="${uid}Skin" x1="130" y1="24" x2="130" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F2D7C7" />
          <stop offset="64%" stop-color="#D5A992" />
          <stop offset="100%" stop-color="#AE7D68" />
        </linearGradient>
        <linearGradient id="${uid}Jersey" x1="40" y1="150" x2="225" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#35243C" />
          <stop offset="55%" stop-color="#191420" />
          <stop offset="100%" stop-color="#0E0C14" />
        </linearGradient>
      </defs>
      <path d="M18 320 L32 212 C38 176 72 158 106 152 L114 142 L152 142 L162 152 C196 160 224 180 230 218 L244 320 Z" fill="url(#${uid}Jersey)" />
      <path d="M52 214 L118 168 L132 198 L68 252 Z" fill="#8B2A7D" fill-opacity="0.72" />
      <path d="M168 160 L216 210 L204 238 L156 184 Z" fill="#A83897" fill-opacity="0.52" />
      <path d="M104 148 C118 176 146 176 160 148 L150 140 L114 140 Z" fill="#120F18" stroke="#D87AC8" stroke-width="2" />
      <path d="M115 126 L149 126 L151 154 C140 164 124 164 113 154 Z" fill="url(#${uid}Skin)" />
      <path d="M94 74 C94 40 110 22 132 22 C154 22 169 40 169 74 C169 105 154 134 132 138 C110 134 94 105 94 74 Z" fill="url(#${uid}Skin)" />
      <path d="M91 68 C92 34 109 16 134 16 C159 16 174 34 173 68 C164 49 149 42 131 43 C112 44 100 52 91 68 Z" fill="#3B3542" />
      <path d="M84 74 C84 32 104 12 132 12 C160 12 180 32 180 74" stroke="#221A28" stroke-width="7" stroke-linecap="round" />
      <rect x="78" y="68" width="16" height="36" rx="7" fill="#2A2031" stroke="#D87AC8" stroke-width="2" />
      <rect x="170" y="68" width="16" height="36" rx="7" fill="#2A2031" stroke="#D87AC8" stroke-width="2" />
      <path d="M86 102 C92 118 106 122 122 120" stroke="#D87AC8" stroke-width="2.5" stroke-linecap="round" />
    </svg>`,
    `
    <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="${uid}Skin" x1="130" y1="22" x2="130" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F5DDD0" />
          <stop offset="65%" stop-color="#DAAFA0" />
          <stop offset="100%" stop-color="#B18273" />
        </linearGradient>
        <linearGradient id="${uid}Coat" x1="36" y1="148" x2="226" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#402C47" />
          <stop offset="50%" stop-color="#211828" />
          <stop offset="100%" stop-color="#120E18" />
        </linearGradient>
      </defs>
      <path d="M20 320 L34 208 C40 174 70 156 104 150 L114 138 L148 138 L158 150 C192 156 222 174 228 208 L242 320 Z" fill="url(#${uid}Coat)" />
      <path d="M130 158 L130 320" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
      <path d="M62 178 L112 222 L106 254 L46 206 Z" fill="#8B2A7D" fill-opacity="0.82" />
      <path d="M198 178 L148 222 L154 254 L214 206 Z" fill="#A83897" fill-opacity="0.65" />
      <path d="M100 142 L114 136 L130 166 L146 136 L160 142 L152 172 L130 186 L108 172 Z" fill="#2A1D32" stroke="#D87AC8" stroke-width="1.6" />
      <path d="M114 122 L146 122 L148 150 C138 160 122 160 112 150 Z" fill="url(#${uid}Skin)" />
      <path d="M94 70 C94 38 110 20 130 20 C150 20 166 38 166 70 C166 102 151 130 130 134 C109 130 94 102 94 70 Z" fill="url(#${uid}Skin)" />
      <path d="M89 66 C87 30 107 14 132 14 C157 14 173 30 171 64 C160 44 147 38 128 40 C110 42 99 48 89 66 Z" fill="#27212E" />
    </svg>`,
    `
    <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="${uid}Skin" x1="130" y1="26" x2="130" y2="158" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F7E2D6" />
          <stop offset="62%" stop-color="#DFB6A3" />
          <stop offset="100%" stop-color="#B98B78" />
        </linearGradient>
        <linearGradient id="${uid}Blazer" x1="48" y1="152" x2="218" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#392840" />
          <stop offset="56%" stop-color="#1D1624" />
          <stop offset="100%" stop-color="#100D16" />
        </linearGradient>
      </defs>
      <path d="M26 320 L40 218 C45 184 72 164 104 156 L114 148 L146 148 L156 156 C188 164 215 184 220 218 L234 320 Z" fill="url(#${uid}Blazer)" />
      <path d="M104 156 L130 236 L156 156 Z" fill="#F8F5FA" fill-opacity="0.92" />
      <path d="M92 160 L126 244 L112 248 L78 180 Z" fill="#A83897" fill-opacity="0.82" />
      <path d="M168 160 L134 244 L148 248 L182 180 Z" fill="#8B2A7D" fill-opacity="0.85" />
      <path d="M84 78 C84 36 102 18 130 18 C158 18 176 36 176 78 L179 138 C172 146 162 148 152 144 L108 144 C98 148 88 146 81 138 Z" fill="#2A2231" />
      <path d="M115 128 L145 128 L147 156 C138 165 122 165 113 156 Z" fill="url(#${uid}Skin)" />
      <path d="M97 76 C97 44 111 28 130 28 C149 28 163 44 163 76 C163 104 149 132 130 136 C111 132 97 104 97 76 Z" fill="url(#${uid}Skin)" />
      <path d="M94 68 C102 44 116 32 136 30 C152 29 162 38 166 56 C155 44 142 40 126 42 C110 44 101 53 94 68 Z" fill="#2A2231" />
    </svg>`
  ];
  return variants[variantIdx % variants.length];
};

/**
 * Master Application Controller
 */
class MatagiApp {
  constructor() {
    this.navProgressBar = document.getElementById('navProgressBar');
    this.navEditorialItems = document.querySelectorAll('.nav-editorial-item');
    this.spNavItems = document.querySelectorAll('.sp-nav-item');
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.data = window.MATAGI_DATA || { history: [], roster: [] };

    this.init();
  }

  init() {
    this.setupMobileMenu();
    this.setupSectionObserver();
    this.setupScrollReveal();
    this.setupHistoryScopeDial();
    this.setupRosterInterviewSelector();
    this.setupArchiveBoard();
    this.setupSupportersExpand();
  }

  updateBodyScrollLock() {
    const historyModal = document.getElementById('historyZigzagModal');
    const lightbox = document.getElementById('archiveLightbox');
    const fullModal = document.getElementById('fullArchiveModal');
    const spDrawer = document.getElementById('spNavDrawer');
    const anyModalOpen = Boolean(
      (historyModal && historyModal.classList.contains('is-open')) ||
      (lightbox && !lightbox.hasAttribute('hidden')) ||
      (fullModal && !fullModal.hasAttribute('hidden')) ||
      (spDrawer && !spDrawer.hasAttribute('hidden'))
    );
    document.body.classList.toggle('is-detail-modal-open', anyModalOpen);
    document.documentElement.style.overflow = anyModalOpen ? 'hidden' : '';
  }

  setupMobileMenu() {
    const menuBtn = document.getElementById('spMenuBtn');
    const drawer = document.getElementById('spNavDrawer');
    const closeBtn = document.getElementById('spNavCloseBtn');
    if (!menuBtn || !drawer) return;

    const openDrawer = () => {
      drawer.removeAttribute('hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'メニューを閉じる');
      this.updateBodyScrollLock();
      window.requestAnimationFrame(() => {
        drawer.classList.add('is-open');
        if (closeBtn) closeBtn.focus();
      });
    };

    const closeDrawer = (restoreFocus = false) => {
      if (drawer.hasAttribute('hidden')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'メニューを開く');
      this.updateBodyScrollLock();
      if (restoreFocus) menuBtn.focus();
    };

    menuBtn.addEventListener('click', () => {
      if (drawer.hasAttribute('hidden')) {
        openDrawer();
      } else {
        closeDrawer(true);
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeDrawer(true));
    }

    drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hasAttribute('hidden')) {
        closeDrawer(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1025 && !drawer.hasAttribute('hidden')) {
        closeDrawer(false);
      }
    }, { passive: true });
  }

  setupScrollReveal() {
    const sectionRevealGroups = [
      {
        section: '#sec-interview',
        selectors: ['.torn-section-header', '.iv-leadership-stage .iv-part-head', '.iv-white-box', '.iv-roster-head', '.iv-slanted-carousel', '.iv-speech-box']
      },
      {
        section: '#sec-behind',
        selectors: ['.unsorted-header', '.unsorted-note-block']
      },
      {
        section: '#sec-archives',
        selectors: ['.memory-board-header', '.polaroid-board-canvas', '.archive-more-action']
      },
      {
        section: '#sec-partners',
        selectors: ['.partners-showcase-header', '.partner-logo-stage']
      },
      {
        section: '#sec-crowdfunding',
        selectors: ['.supporters-header-wrap']
      },
      {
        section: '#sec-goods',
        selectors: ['.goods-top-banner-head', '.goods-editorial-header']
      }
    ];

    const targets = [];
    sectionRevealGroups.forEach((group) => {
      const root = document.querySelector(group.section);
      if (!root) return;
      let order = 0;
      group.selectors.forEach((sel) => {
        root.querySelectorAll(sel).forEach((el) => {
          el.classList.add('sr-reveal');
          el.style.transitionDelay = `${Math.min(order, 4) * 110}ms`;
          order += 1;
          targets.push(el);
        });
      });
    });

    if (!targets.length) return;
    if (this.prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });
  }

  setupSectionObserver() {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navTrack = document.querySelector('.nav-progress-track');
    const messageSec = document.getElementById('sec-message');
    const navRevealBtn = document.getElementById('historyNavRevealBtn');
    if (sections.length === 0) return;

    const updateActiveSection = () => {
      const focusLine = window.innerHeight * 0.45;
      let currentIndex = 0;

      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom > focusLine) {
          currentIndex = i;
          break;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
        currentIndex = sections.length - 1;
      }

      const currentSection = sections[currentIndex];
      const id = currentSection.id;
      const theme = currentSection.getAttribute('data-theme') || 'light';

      if (messageSec) {
        const msgRect = messageSec.getBoundingClientRect();
        if (msgRect.top < window.innerHeight * 0.75 && msgRect.bottom > 0) {
          messageSec.classList.add('is-inview');
        }
      }

      document.body.classList.toggle('theme-light', theme !== 'dark');

      // 03 HISTORY 表示中は右サイドの INDEX ナビを非表示にし、専用トグル（<）で開閉
      const isHistoryNow = id === 'sec-history';
      document.body.classList.toggle('is-history-active', isHistoryNow);
      if (!isHistoryNow && document.body.classList.contains('is-history-nav-open')) {
        document.body.classList.remove('is-history-nav-open');
        if (navRevealBtn) {
          navRevealBtn.setAttribute('aria-expanded', 'false');
          navRevealBtn.setAttribute('aria-label', 'ナビゲーションを開く');
          const glyph = navRevealBtn.querySelector('.history-nav-reveal-glyph');
          if (glyph) glyph.textContent = '<';
        }
      }

      let activeItem = null;
      this.navEditorialItems.forEach((item) => {
        const isCurrent = item.getAttribute('data-target') === id;
        item.classList.toggle('is-active', isCurrent);
        if (isCurrent) activeItem = item;
      });
      this.spNavItems.forEach((item) => {
        item.classList.toggle('is-active', item.getAttribute('data-target') === id);
      });

      if (this.navProgressBar && activeItem && navTrack) {
        const trackRect = navTrack.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        this.navProgressBar.style.top = `${itemRect.top - trackRect.top}px`;
        this.navProgressBar.style.height = `${itemRect.height}px`;
      }
    };

    let navRafPending = false;
    const scheduleUpdateActiveSection = () => {
      if (navRafPending) return;
      navRafPending = true;
      window.requestAnimationFrame(() => {
        navRafPending = false;
        updateActiveSection();
      });
    };

    window.addEventListener('scroll', scheduleUpdateActiveSection, { passive: true });
    window.addEventListener('resize', scheduleUpdateActiveSection, { passive: true });
    updateActiveSection();
  }

  setupHistoryScopeDial() {
    const HISTORY_ARCHIVE_DATA = this.data.history;
    const section = document.getElementById('sec-history');
    const arcItemsWrap = document.getElementById('historyArcItems');

    const bgLayer = document.getElementById('historyWideBgLayer');
    const wideImg = document.getElementById('historyWideImg');
    const wideFallback = document.getElementById('historyWideFallback');
    const fallbackKicker = document.getElementById('wideFallbackKicker');
    const fallbackYear = document.getElementById('wideFallbackYear');

    const badgeEl = document.getElementById('historyWideBadge');
    const periodEl = document.getElementById('historyWidePeriod');
    const eventsCountEl = document.getElementById('historyWideEventsCount');
    const titleEl = document.getElementById('historyWideTitle');
    const summaryEl = document.getElementById('historyWideSummary');
    const yearCounterEl = document.getElementById('historyYearCounter');
    const detailOpenBtn = document.getElementById('historyDetailOpenBtn');
    const ctaLabelPc = document.getElementById('historyCtaLabelPc');
    const ctaLabelSp = document.getElementById('historyCtaLabelSp');
    const navRevealBtn = document.getElementById('historyNavRevealBtn');

    // Stage 2: 詳細年表モーダル要素
    const modal = document.getElementById('historyZigzagModal');
    const modalBackdrop = document.getElementById('zzModalBackdrop');
    const modalCloseBtn = document.getElementById('zzModalCloseBtn');
    const modalTitle = document.getElementById('zzModalTitle');
    const modalSubtitle = document.getElementById('zzModalSubtitle');
    const modalYearTabs = Array.from(document.querySelectorAll('.zz-year-tab'));
    const scrollViewport = document.getElementById('zzScrollViewport');
    const scrollTrack = document.getElementById('zzScrollTrack');

    if (!section || !arcItemsWrap || !modal || !scrollTrack || !HISTORY_ARCHIVE_DATA.length) return;

    const totalYears = HISTORY_ARCHIVE_DATA.length;
    const stickyVp = section.querySelector('.history-sticky-viewport');
    const isDesktopSticky = () => window.innerWidth >= 960;

    let activeYearIdx = 0;
    let modalOpenedYearIdx = 0;
    let scrollTicking = false;
    let gestureLocked = false;
    let wheelControlActive = false;
    let wheelIdleTimer = null;
    let wheelControlClearTimer = null;
    let lastStepTime = 0;
    let lastStepDir = 0;
    let prevAbsDelta = 0;
    let troughDeltaSinceStep = Infinity;
    let consecutiveRising = 0;
    let wheelAccum = 0;
    let suppressScrollSyncUntil = 0;
    let navAnchorJumpingUntil = 0;
    let navAnchorClickTime = 0;
    let wasPinned = false;
    let lastSectionTop = section.getBoundingClientRect().top;

    const clearWheelTimers = () => {
      if (wheelIdleTimer) {
        window.clearTimeout(wheelIdleTimer);
        wheelIdleTimer = null;
      }
      if (wheelControlClearTimer) {
        window.clearTimeout(wheelControlClearTimer);
        wheelControlClearTimer = null;
      }
    };

    const touchWheelSession = () => {
      wheelControlActive = true;
      if (wheelIdleTimer) window.clearTimeout(wheelIdleTimer);
      if (wheelControlClearTimer) window.clearTimeout(wheelControlClearTimer);

      // トラックパッド慣性スクロールの完全停止（200ms 無入力）後にのみ次ジェスチャーを許可
      wheelIdleTimer = window.setTimeout(() => {
        wheelIdleTimer = null;
        gestureLocked = false;
        wheelAccum = 0;
        troughDeltaSinceStep = Infinity;
        consecutiveRising = 0;
      }, 200);

      wheelControlClearTimer = window.setTimeout(() => {
        wheelControlClearTimer = null;
        wheelControlActive = false;
      }, 360);
    };

    const lockGesture = (now, dir, initialAbsDelta = 0) => {
      gestureLocked = true;
      wheelAccum = 0;
      lastStepTime = now;
      lastStepDir = dir;
      troughDeltaSinceStep = initialAbsDelta > 0 ? initialAbsDelta : Infinity;
      consecutiveRising = 0;
      touchWheelSession();
    };

    const heroSlideImgs = [];
    const heroSlideFailed = new Array(totalYears).fill(false);

    // 全6年度のメインビジュアルを初期ロード時にプリロード・GPU レイヤー化
    if (bgLayer && wideImg) {
      HISTORY_ARCHIVE_DATA.forEach((item, idx) => {
        if (!item.heroImageUrl && item.heroTypoVisual) {
          const typoEl = document.createElement('div');
          typoEl.className = `history-wide-slide history-wide-typo-slide ${idx === 0 ? 'is-active' : 'is-below'}`;
          typoEl.setAttribute('aria-hidden', 'true');

          const stageEl = document.createElement('div');
          stageEl.className = 'history-typo-stage';
          stageEl.insertAdjacentHTML('beforeend', MS_SYMBOL_SVG);

          const kickerSpan = document.createElement('span');
          kickerSpan.className = 'history-typo-kicker';
          kickerSpan.textContent = item.heroTypoVisual.kicker;

          const headlineDiv = document.createElement('div');
          headlineDiv.className = 'history-typo-headline';
          const prefixSpan = document.createElement('span');
          prefixSpan.className = 'history-typo-prefix';
          prefixSpan.textContent = item.heroTypoVisual.prefix;
          const mainSpan = document.createElement('span');
          mainSpan.className = 'history-typo-main';
          mainSpan.textContent = item.heroTypoVisual.main;
          headlineDiv.append(prefixSpan, mainSpan);

          const ruleSpan = document.createElement('span');
          ruleSpan.className = 'history-typo-rule';

          const subSpan = document.createElement('span');
          subSpan.className = 'history-typo-sub';
          subSpan.textContent = item.heroTypoVisual.sub;

          stageEl.append(kickerSpan, headlineDiv, ruleSpan, subSpan);
          typoEl.appendChild(stageEl);

          heroSlideFailed[idx] = false;
          bgLayer.insertBefore(typoEl, wideFallback || null);
          heroSlideImgs.push(typoEl);
          return;
        }

        const imgEl = idx === 0 ? wideImg : document.createElement('img');
        imgEl.className = `history-wide-slide ${idx === 0 ? 'is-active' : 'is-below'}`;
        imgEl.alt = `${item.year} ${item.headline}`;
        imgEl.decoding = 'async';
        imgEl.loading = 'eager';
        if (item.heroPosition) {
          imgEl.style.objectPosition = item.heroPosition;
        }
        imgEl.addEventListener('error', () => {
          heroSlideFailed[idx] = true;
          imgEl.style.display = 'none';
          if (idx === activeYearIdx && wideFallback) {
            wideFallback.classList.add('is-shown');
          }
        });
        imgEl.addEventListener('load', () => {
          if (imgEl.naturalWidth > 0) {
            heroSlideFailed[idx] = false;
            imgEl.style.display = 'block';
            if (typeof imgEl.decode === 'function') {
              imgEl.decode().catch(() => {});
            }
            if (idx === activeYearIdx && wideFallback) {
              wideFallback.classList.remove('is-shown');
            }
          }
        });

        if (!item.heroImageUrl) {
          heroSlideFailed[idx] = true;
          imgEl.style.display = 'none';
          if (idx > 0) {
            bgLayer.insertBefore(imgEl, wideFallback || null);
          } else {
            imgEl.removeAttribute('src');
          }
          heroSlideImgs.push(imgEl);
          return;
        }

        const encodedHeroUrl = encodeURI(item.heroImageUrl);
        if (idx > 0) {
          imgEl.dataset.lazySrc = encodedHeroUrl;
          bgLayer.insertBefore(imgEl, wideFallback || null);
        } else {
          const currentAttrSrc = imgEl.getAttribute('src') || '';
          if (currentAttrSrc !== item.heroImageUrl && currentAttrSrc !== encodedHeroUrl) {
            imgEl.src = encodedHeroUrl;
          }
          if (imgEl.complete && imgEl.naturalWidth > 0 && typeof imgEl.decode === 'function') {
            imgEl.decode().catch(() => {});
          }
        }
        heroSlideImgs.push(imgEl);
      });
    }

    // 2022〜2026 の背景ビジュアルは 03 HISTORY 付近に近づいた時点で一括プリロード（初回表示を軽量化）
    let heroSlidesHydrated = false;
    const hydrateHeroSlides = () => {
      if (heroSlidesHydrated) return;
      heroSlidesHydrated = true;
      heroSlideImgs.forEach((slideEl) => {
        if (slideEl && slideEl.tagName === 'IMG' && slideEl.dataset.lazySrc) {
          slideEl.src = slideEl.dataset.lazySrc;
          delete slideEl.dataset.lazySrc;
        }
      });
    };
    if ('IntersectionObserver' in window) {
      const heroPreloadObserver = new IntersectionObserver((entries, obs) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          hydrateHeroSlides();
          obs.disconnect();
        }
      }, { rootMargin: '800px 0px' });
      heroPreloadObserver.observe(section);
    } else {
      hydrateHeroSlides();
    }

    const getScrollYForYear = (idx) => {
      const clamped = Math.max(0, Math.min(totalYears - 1, idx));
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = totalYears > 1 ? clamped / (totalYears - 1) : 0;
      return sectionTop + progress * scrollable;
    };

    const syncWindowScrollToYear = (idx, smooth = false) => {
      if (!isDesktopSticky()) return;
      const targetY = getScrollYForYear(idx);
      suppressScrollSyncUntil = performance.now() + (smooth ? 480 : 240);
      window.scrollTo({
        top: targetY,
        behavior: smooth && !this.prefersReducedMotion ? 'smooth' : 'instant'
      });
    };

    // 左サイド年度インデックス／モバイル6等分プログレスタイムラインを生成
    const MOBILE_AUTO_MS = 4200;
    let mobileAutoTimer = null;
    let isMobileInView = false;

    const stopMobileAutoSlide = () => {
      if (mobileAutoTimer) {
        window.clearTimeout(mobileAutoTimer);
        mobileAutoTimer = null;
      }
      section.classList.add('is-auto-paused');
    };

    const scheduleMobileAutoSlide = () => {
      if (mobileAutoTimer) {
        window.clearTimeout(mobileAutoTimer);
        mobileAutoTimer = null;
      }
      if (isDesktopSticky() || !isMobileInView || isModalOpen() || this.prefersReducedMotion || document.hidden) {
        section.classList.add('is-auto-paused');
        return;
      }
      section.classList.remove('is-auto-paused');
      mobileAutoTimer = window.setTimeout(() => {
        mobileAutoTimer = null;
        if (isDesktopSticky() || !isMobileInView || isModalOpen() || document.hidden) return;
        selectYear((activeYearIdx + 1) % totalYears, true);
        scheduleMobileAutoSlide();
      }, MOBILE_AUTO_MS);
    };

    arcItemsWrap.innerHTML = '';
    const yearDialButtons = HISTORY_ARCHIVE_DATA.map((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'option');
      btn.className = 'history-arc-item';
      btn.dataset.yearIndex = String(idx);

      const idxSpan = document.createElement('span');
      idxSpan.className = 'history-arc-idx';
      idxSpan.textContent = pad2(idx + 1);
      const yearSpan = document.createElement('span');
      yearSpan.className = 'history-arc-year';
      yearSpan.textContent = item.year;
      const barSpan = document.createElement('span');
      barSpan.className = 'history-arc-bar';
      barSpan.setAttribute('aria-hidden', 'true');
      const barFill = document.createElement('span');
      barFill.className = 'history-arc-bar-fill';
      barSpan.appendChild(barFill);

      btn.append(idxSpan, yearSpan, barSpan);

      btn.addEventListener('click', () => {
        clearWheelTimers();
        gestureLocked = false;
        wheelControlActive = false;
        wheelAccum = 0;
        selectYear(idx, true);
        if (isDesktopSticky()) {
          syncWindowScrollToYear(idx, true);
        } else {
          scheduleMobileAutoSlide();
        }
      });
      arcItemsWrap.appendChild(btn);
      return btn;
    });

    const updateYearRailState = () => {
      yearDialButtons.forEach((btn, idx) => {
        const isActive = idx === activeYearIdx;
        btn.classList.toggle('is-passed', idx < activeYearIdx);
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.tabIndex = 0;

        // SP 自動スライド用プログレスアニメーションを先頭から再始動
        const fill = btn.querySelector('.history-arc-bar-fill');
        if (fill && isActive && !isDesktopSticky()) {
          fill.style.animation = 'none';
          void fill.offsetWidth;
          fill.style.animation = '';
        }
      });
    };

    const selectYear = (yearIdx, animate = true) => {
      const clamped = Math.max(0, Math.min(totalYears - 1, yearIdx));
      if (clamped > 0) hydrateHeroSlides();
      if (animate && clamped === activeYearIdx) return;
      activeYearIdx = clamped;

      const data = HISTORY_ARCHIVE_DATA[clamped];
      updateYearRailState();

      if (badgeEl) badgeEl.textContent = data.badge;
      if (periodEl) periodEl.textContent = data.period;
      if (eventsCountEl) eventsCountEl.textContent = `${pad2(data.events.length)} EVENTS`;
      if (titleEl) renderFormattedTitle(titleEl, data.headline);
      if (summaryEl) summaryEl.textContent = data.summary;
      if (yearCounterEl) yearCounterEl.textContent = `${pad2(clamped + 1)} / ${pad2(totalYears)}`;
      if (ctaLabelPc) ctaLabelPc.textContent = `${data.year}年の活動記録を見る（全${data.events.length}件）`;
      if (ctaLabelSp) ctaLabelSp.textContent = `${data.year}年の活動記録を見る（全${data.events.length}件）`;
      if (fallbackKicker) fallbackKicker.textContent = data.badge;
      if (fallbackYear) fallbackYear.textContent = data.year;

      if (stickyVp) {
        stickyVp.classList.toggle('is-light-hero', data.heroTone === 'light');
      }
      if (bgLayer) {
        bgLayer.classList.toggle('is-contain-fit', data.heroFit === 'contain');
        bgLayer.classList.toggle('is-no-anim', !animate || this.prefersReducedMotion);
      }

      heroSlideImgs.forEach((imgEl, i) => {
        imgEl.classList.toggle('is-active', i === clamped);
        imgEl.classList.toggle('is-above', i < clamped);
        imgEl.classList.toggle('is-below', i > clamped);
      });

      if (wideFallback) {
        wideFallback.classList.toggle('is-shown', Boolean(heroSlideFailed[clamped]));
      }
    };

    const syncYearWithScroll = () => {
      scrollTicking = false;
      if (!isDesktopSticky()) return;

      const now = performance.now();
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const isPinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;

      if (window.scrollY <= 2 && now < suppressScrollSyncUntil) {
        suppressScrollSyncUntil = 0;
        navAnchorJumpingUntil = 0;
      }

      if (now < suppressScrollSyncUntil) {
        wasPinned = isPinned;
        lastSectionTop = rect.top;
        return;
      }

      if (isPinned && !wasPinned && now >= navAnchorJumpingUntil) {
        const enteredFromAbove = lastSectionTop > 1;
        const enteredFromBelow = lastSectionTop < -scrollable - 1;
        if (enteredFromAbove) {
          wasPinned = true;
          lastSectionTop = 0;
          selectYear(0, false);
          syncWindowScrollToYear(0, false);
          lockGesture(now, 1, Math.max(prevAbsDelta, 24));
          return;
        }
        if (enteredFromBelow) {
          wasPinned = true;
          lastSectionTop = -scrollable;
          selectYear(totalYears - 1, false);
          syncWindowScrollToYear(totalYears - 1, false);
          lockGesture(now, -1, Math.max(prevAbsDelta, 24));
          return;
        }
      }

      // ホイール／トラックパッド制御中は scroll リスナーによる年度上書きをブロック
      if (isPinned && (wheelControlActive || gestureLocked)) {
        wasPinned = true;
        lastSectionTop = rect.top;
        return;
      }

      wasPinned = isPinned;
      lastSectionTop = rect.top;

      const rawProgress = -rect.top / scrollable;
      const scrollYProgress = Math.max(0, Math.min(1, rawProgress));
      const mappedIdx = Math.max(0, Math.min(totalYears - 1, Math.round(scrollYProgress * (totalYears - 1))));
      if (mappedIdx !== activeYearIdx) {
        selectYear(mappedIdx, true);
      }
    };

    const onWindowScroll = () => {
      if (!isDesktopSticky()) return;
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(syncYearWithScroll);
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });

    // PC 専用：トラックパッド慣性（1〜2.5秒）を吸収し、1スワイプあたり最大1年度のみ移動
    window.addEventListener('wheel', (e) => {
      if (!isDesktopSticky()) return;
      if (modal.classList.contains('is-open')) return;
      if (e.ctrlKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const deltaY = normalizeWheelDeltaY(e);
      const absDelta = Math.abs(deltaY);
      if (absDelta === 0) return;

      const now = performance.now();
      // アンカー移動直後に手動ホイール操作があれば即座にホイール制御を復帰
      if (now < navAnchorJumpingUntil) {
        if (now - navAnchorClickTime > 150 && absDelta >= 4) {
          navAnchorJumpingUntil = 0;
        } else {
          return;
        }
      }

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const isPinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
      const dir = deltaY > 0 ? 1 : -1;

      if (!isPinned) {
        // 上下セクションから境界を跨ぐ際、慣性による複数年度スキップを防ぐため先頭／末尾年度へスナップ固定
        const entryBuffer = absDelta * 1.5 + 8;
        const aboutToEnterFromAbove = dir === 1 && rect.top > 1 && rect.top <= entryBuffer;
        const aboutToEnterFromBelow = dir === -1 && rect.bottom < window.innerHeight - 1 && (window.innerHeight - rect.bottom) <= entryBuffer;

        if (aboutToEnterFromAbove) {
          e.preventDefault();
          wasPinned = true;
          lastSectionTop = 0;
          prevAbsDelta = absDelta;
          selectYear(0, false);
          syncWindowScrollToYear(0, false);
          lockGesture(now, 1, absDelta);
          return;
        }
        if (aboutToEnterFromBelow) {
          e.preventDefault();
          wasPinned = true;
          lastSectionTop = -scrollable;
          prevAbsDelta = absDelta;
          selectYear(totalYears - 1, false);
          syncWindowScrollToYear(totalYears - 1, false);
          lockGesture(now, -1, absDelta);
          return;
        }

        wasPinned = false;
        lastSectionTop = rect.top;
        wheelAccum = 0;
        prevAbsDelta = absDelta;
        return;
      }

      if (!wasPinned) {
        wasPinned = true;
        prevAbsDelta = absDelta;
        if (lastSectionTop > 1) {
          e.preventDefault();
          lastSectionTop = 0;
          selectYear(0, false);
          syncWindowScrollToYear(0, false);
          lockGesture(now, 1, absDelta);
          return;
        }
        if (lastSectionTop < -scrollable - 1) {
          e.preventDefault();
          lastSectionTop = -scrollable;
          selectYear(totalYears - 1, false);
          syncWindowScrollToYear(totalYears - 1, false);
          lockGesture(now, -1, absDelta);
          return;
        }
      }

      if (gestureLocked) {
        // 微小な慣性テール（deltaY = 1px 含む）も preventDefault して無入力タイマーを延長
        e.preventDefault();
        touchWheelSession();

        const elapsed = now - lastStepTime;
        if (absDelta < troughDeltaSinceStep) troughDeltaSinceStep = absDelta;
        if (absDelta > prevAbsDelta * 1.15 && absDelta >= 12) {
          consecutiveRising += 1;
        } else {
          consecutiveRising = 0;
        }

        // 例外的な早期ロック解除条件（慣性中の誤動作を防止）：
        // 1) 逆方向への意図的なスワイプ（慣性スクロールは自動で方向反転しない）
        // 2) 慣性がほぼ収束（<=6）した後に2フレーム連続で急加速（>=36 かつ最小値の4倍以上）する新規スワイプ
        // 通常の1回フリックやフレーム落ちは200ms無入力タイマーでのみ解除し、1操作=1年度を保証
        const isOppositeIntent = elapsed >= 280 && dir !== lastStepDir && absDelta >= 12;
        const isFreshSecondFlick = elapsed >= 520 && dir === lastStepDir && troughDeltaSinceStep <= 6 && absDelta >= 36 && absDelta >= troughDeltaSinceStep * 4.0 && consecutiveRising >= 2;

        if (!isOppositeIntent && !isFreshSecondFlick) {
          wheelAccum = 0;
          prevAbsDelta = absDelta;
          return;
        }

        gestureLocked = false;
        wheelAccum = 0;
      }

      const nextIdx = activeYearIdx + dir;
      if (nextIdx < 0 || nextIdx >= totalYears) {
        // 先頭（2021）上向き・末尾（2026）下向きでロック解除済みの新規操作なら隣接セクションへ自然に抜ける
        clearWheelTimers();
        wheelControlActive = false;
        wheelAccum = 0;
        prevAbsDelta = absDelta;
        return;
      }

      e.preventDefault();
      touchWheelSession();
      prevAbsDelta = absDelta;

      if ((wheelAccum > 0 && deltaY < 0) || (wheelAccum < 0 && deltaY > 0)) {
        wheelAccum = 0;
      }
      wheelAccum += deltaY;

      if (Math.abs(wheelAccum) < 36) return;

      selectYear(nextIdx, true);
      syncWindowScrollToYear(nextIdx, false);
      lockGesture(now, dir, absDelta);
    }, { passive: false });

    // Stage 2: 詳細クロニクル・タイムラインモーダルを描画
    const renderZigzagModalYear = (yearIdx) => {
      const clampedYear = Math.max(0, Math.min(totalYears - 1, yearIdx));
      const yearData = HISTORY_ARCHIVE_DATA[clampedYear];
      if (!yearData) return;

      if (modalTitle) modalTitle.textContent = `${yearData.year} CHRONICLE`;
      if (modalSubtitle) renderFormattedTitle(modalSubtitle, yearData.headline);

      modalYearTabs.forEach((tab, idx) => {
        const isActive = idx === clampedYear;
        const tabData = HISTORY_ARCHIVE_DATA[idx];
        if (tabData && !tab.querySelector('.zz-year-count')) {
          tab.textContent = '';
          const yearSpan = document.createElement('span');
          yearSpan.textContent = tabData.year;
          const countSpan = document.createElement('span');
          countSpan.className = 'zz-year-count';
          countSpan.textContent = pad2(tabData.events.length);
          tab.append(yearSpan, countSpan);
        }
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        if (isActive && typeof tab.scrollIntoView === 'function') {
          tab.scrollIntoView({ inline: 'center', block: 'nearest' });
        }
      });

      scrollTrack.innerHTML = '';
      const yearShort = String(yearData.year).slice(-2);

      yearData.events.forEach((ev, idx) => {
        const isOdd = idx % 2 === 0;
        const imageList = Array.isArray(ev.images) && ev.images.length
          ? ev.images
          : (ev.imageUrl ? [ev.imageUrl] : []);
        const isPressOnly = Boolean(ev.isPressNote || !imageList.length);

        const item = document.createElement('article');
        item.className = `zz-item ${isOdd ? 'is-odd' : 'is-even'}${isPressOnly ? ' is-press-only' : ''}`;
        item.dataset.eventIndex = String(idx);

        // 中央スパインの2段日付バッジ
        const numParts = String(ev.monthNum).split('.');
        const topDigits = numParts[0].slice(0, 2);
        const bottomDigits = numParts[1] ? numParts[1].slice(0, 2) : yearShort;

        const spineCell = document.createElement('div');
        spineCell.className = 'zz-spine-cell';
        const stackedNum = document.createElement('div');
        stackedNum.className = 'zz-stacked-num';
        stackedNum.setAttribute('aria-label', `${yearData.year}.${ev.monthNum}`);
        const topSpan = document.createElement('span');
        topSpan.textContent = topDigits;
        const bottomSpan = document.createElement('span');
        bottomSpan.textContent = bottomDigits;
        stackedNum.append(topSpan, bottomSpan);
        spineCell.appendChild(stackedNum);

        // 写真またはプレスカードカラム
        const photoCol = document.createElement('div');
        photoCol.className = 'zz-photo-col';

        if (isPressOnly) {
          const pressCard = document.createElement('div');
          pressCard.className = 'zz-press-plaque';
          const metaEl = document.createElement('span');
          metaEl.className = 'zz-press-meta';
          metaEl.textContent = ev.pressCategory || 'MEDIA COVERAGE · PRINT';
          const outletEl = document.createElement('strong');
          outletEl.className = 'zz-press-outlet';
          outletEl.textContent = ev.pressOutlet || ev.tag;
          const noteEl = document.createElement('span');
          noteEl.className = 'zz-press-note';
          noteEl.textContent = ev.pressBadge || '記事掲載';
          pressCard.append(metaEl, outletEl, noteEl);
          photoCol.appendChild(pressCard);
        } else {
          const isCollage = ev.imageLayout === 'collage' && imageList.length > 1;
          const container = imageList.length > 1 ? document.createElement('div') : photoCol;
          if (imageList.length > 1) {
            container.className = isCollage ? 'zz-photo-collage' : 'zz-photo-multi';
            photoCol.appendChild(container);
          }

          imageList.forEach((entry, photoIdx) => {
            const rawUrl = typeof entry === 'string' ? entry : entry.url;
            const fitMode = typeof entry === 'string' ? ev.imageFit : (entry.fit || ev.imageFit);
            const photoCard = document.createElement('div');
            const collageRole = isCollage ? (photoIdx === 0 ? ' is-collage-wide' : ' is-collage-portrait') : '';
            photoCard.className = `zz-photo-card${fitMode === 'contain' ? ' is-contain-photo' : ''}${collageRole}`;
            const altSuffix = imageList.length > 1 ? ` (${photoIdx + 1}/${imageList.length})` : '';

            const imgEl = document.createElement('img');
            imgEl.src = encodeURI(rawUrl);
            imgEl.alt = `${yearData.year}.${ev.monthNum} ${ev.title}${altSuffix}`;
            imgEl.loading = 'lazy';

            const pendingEl = document.createElement('div');
            pendingEl.className = 'zz-photo-pending';
            const pendingTitle = document.createElement('strong');
            pendingTitle.textContent = `${yearData.year}.${ev.monthNum} · ${ev.tag}`;
            const pendingSub = document.createElement('span');
            pendingSub.textContent = 'OFFICIAL ARCHIVE — PHOTO SLOT';
            pendingEl.append(pendingTitle, pendingSub);

            const showPending = () => {
              imgEl.style.display = 'none';
              pendingEl.classList.add('is-shown');
            };
            imgEl.addEventListener('error', showPending);
            if (imgEl.complete && imgEl.naturalWidth === 0) showPending();

            photoCard.append(imgEl, pendingEl);
            container.appendChild(photoCard);
          });
        }

        // テキストカラム
        const textCol = document.createElement('div');
        textCol.className = 'zz-text-col';

        const kickerEl = document.createElement('span');
        kickerEl.className = 'zz-kicker';
        kickerEl.textContent = `${yearData.year}.${ev.monthNum} · ${ev.tag}`;

        const headingEl = document.createElement('h4');
        renderFormattedTitle(headingEl, ev.title);

        const descEl = document.createElement('p');
        descEl.textContent = ev.description;

        textCol.append(kickerEl, headingEl, descEl);

        if (ev.linkUrl) {
          const extLink = document.createElement('a');
          extLink.className = 'zz-ext-link';
          extLink.href = ev.linkUrl;
          extLink.target = '_blank';
          extLink.rel = 'noopener noreferrer';

          const labelSpan = document.createElement('span');
          labelSpan.textContent = `▶ ${ev.linkLabel || '関連リンクを見る'}`;
          const arrowSpan = document.createElement('span');
          arrowSpan.setAttribute('aria-hidden', 'true');
          arrowSpan.textContent = '↗';
          extLink.append(labelSpan, arrowSpan);
          textCol.appendChild(extLink);
        }

        const watermarkEl = document.createElement('span');
        watermarkEl.className = 'zz-row-watermark';
        watermarkEl.setAttribute('aria-hidden', 'true');
        watermarkEl.textContent = ev.tag;

        item.append(watermarkEl, photoCol, spineCell, textCol);
        scrollTrack.appendChild(item);
      });

      if (scrollViewport) {
        scrollViewport.scrollTop = 0;
      }
    };

    const isModalOpen = () => modal.classList.contains('is-open');

    const openZigzagModal = () => {
      stopMobileAutoSlide();
      modalOpenedYearIdx = activeYearIdx;
      renderZigzagModalYear(activeYearIdx);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      this.updateBodyScrollLock();
    };

    const closeZigzagModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      this.updateBodyScrollLock();
      if (activeYearIdx !== modalOpenedYearIdx && isDesktopSticky()) {
        syncWindowScrollToYear(activeYearIdx, false);
      } else if (!isDesktopSticky()) {
        scheduleMobileAutoSlide();
      }
    };

    // SP 専用：03 HISTORY 表示中のみ自動スライド＆写真スワイプ／タップ詳細表示
    if ('IntersectionObserver' in window) {
      const mobileAutoObserver = new IntersectionObserver((entries) => {
        isMobileInView = entries.some((entry) => entry.isIntersecting);
        if (isMobileInView && !isDesktopSticky()) {
          hydrateHeroSlides();
          scheduleMobileAutoSlide();
        } else {
          stopMobileAutoSlide();
        }
      }, { threshold: 0.25 });
      mobileAutoObserver.observe(section);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopMobileAutoSlide();
      } else if (!isDesktopSticky() && isMobileInView) {
        scheduleMobileAutoSlide();
      }
    });

    if (bgLayer) {
      let spTouchStartX = 0;
      let spTouchStartY = 0;
      bgLayer.addEventListener('touchstart', (e) => {
        if (isDesktopSticky() || e.touches.length !== 1) return;
        spTouchStartX = e.touches[0].clientX;
        spTouchStartY = e.touches[0].clientY;
      }, { passive: true });

      bgLayer.addEventListener('touchend', (e) => {
        if (isDesktopSticky() || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - spTouchStartX;
        const dy = e.changedTouches[0].clientY - spTouchStartY;
        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
          const nextIdx = (activeYearIdx + (dx < 0 ? 1 : -1) + totalYears) % totalYears;
          selectYear(nextIdx, true);
          scheduleMobileAutoSlide();
        } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
          openZigzagModal();
        }
      }, { passive: true });
    }

    // 03 HISTORY 専用 右ナビ（<）の開閉トグル
    const setHistoryNavOpen = (open) => {
      document.body.classList.toggle('is-history-nav-open', open);
      if (navRevealBtn) {
        navRevealBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        navRevealBtn.setAttribute('aria-label', open ? 'ナビゲーションを閉じる' : 'ナビゲーションを開く');
        const glyph = navRevealBtn.querySelector('.history-nav-reveal-glyph');
        if (glyph) glyph.textContent = open ? '>' : '<';
      }
    };

    if (navRevealBtn) {
      navRevealBtn.addEventListener('click', () => {
        const isOpen = document.body.classList.contains('is-history-nav-open');
        setHistoryNavOpen(!isOpen);
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchorLink) => {
      anchorLink.addEventListener('click', (e) => {
        const href = anchorLink.getAttribute('href');
        const clickNow = performance.now();
        navAnchorClickTime = clickNow;
        navAnchorJumpingUntil = clickNow + 1800;
        clearWheelTimers();
        gestureLocked = false;
        wheelControlActive = false;
        wheelAccum = 0;
        setHistoryNavOpen(false);
        if (href === '#') {
          e.preventDefault();
          suppressScrollSyncUntil = clickNow + 1800;
          if (isModalOpen()) closeZigzagModal();
          window.scrollTo({
            top: 0,
            behavior: this.prefersReducedMotion ? 'instant' : 'smooth'
          });
        }
      });
    });

    if (detailOpenBtn) detailOpenBtn.addEventListener('click', openZigzagModal);
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeZigzagModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeZigzagModal);

    modalYearTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        selectYear(idx, true);
        renderZigzagModalYear(idx);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (!isModalOpen()) return;
      if (e.key === 'Escape') {
        closeZigzagModal();
      } else if (e.key === 'ArrowRight') {
        const nextY = Math.min(totalYears - 1, activeYearIdx + 1);
        selectYear(nextY, true);
        renderZigzagModalYear(nextY);
      } else if (e.key === 'ArrowLeft') {
        const prevY = Math.max(0, activeYearIdx - 1);
        selectYear(prevY, true);
        renderZigzagModalYear(prevY);
      }
    });

    window.addEventListener('resize', () => {
      syncYearWithScroll();
    }, { passive: true });

    selectYear(0, false);
    syncYearWithScroll();
  }

  setupRosterInterviewSelector() {
    const ROSTER_INTERVIEWS = this.data.roster;
    const rosterTrack = document.getElementById('ivRosterGrid');
    const viewport = document.getElementById('ivSlantedViewport');
    const divisionWrap = document.getElementById('ivDivisionFilters');
    const showcase = document.getElementById('ivSlashShowcase');
    const stageWatermarkEl = document.getElementById('ivStageWatermark');
    const prevBtn = document.getElementById('ivCarouselPrev');
    const nextBtn = document.getElementById('ivCarouselNext');
    const counterEl = document.getElementById('ivCarouselCounter');
    const badgeEl = document.getElementById('ivShowcaseBadge');
    const nameEl = document.getElementById('ivShowcaseName');
    const catchEl = document.getElementById('ivShowcaseCatch');
    const qaListEl = document.getElementById('ivShowcaseQaList');
    const tagTextEl = document.getElementById('ivShowcaseTagText');

    if (!rosterTrack || !viewport || !showcase || !qaListEl || !ROSTER_INTERVIEWS.length) return;

    let activeDivision = 'ALL';
    let filteredRoster = ROSTER_INTERVIEWS.slice();
    let activeIdx = 0;
    let cardElements = [];
    let cardSlots = [];

    const normalizeLogicalIdx = (idx) => {
      const len = filteredRoster.length;
      return len ? ((idx % len) + len) % len : 0;
    };

    const computeSlotFor = (idx, centerIdx, moveDir = 1) => {
      const len = filteredRoster.length;
      if (len <= 1) return 0;
      const diff = ((idx - centerIdx) % len + len) % len;
      if (diff === 0) return 0;
      if (diff === 1) return 1;
      if (diff === len - 1) return -1;
      if (len >= 5 && diff === 2) return 2;
      if (len >= 5 && diff === len - 2) return -2;
      return moveDir >= 0 ? -3 : 3;
    };

    const applySpotlightSlots = (newActiveIdx, stepDir = 0, animate = true) => {
      const len = filteredRoster.length;
      if (!len) return;
      const targetIdx = normalizeLogicalIdx(newActiveIdx);
      const nextSlots = filteredRoster.map((_, idx) => computeSlotFor(idx, targetIdx, stepDir >= 0 ? 1 : -1));

      if (animate && !this.prefersReducedMotion && stepDir !== 0 && cardSlots.length === len) {
        let needsReflow = false;
        cardElements.forEach((btn, idx) => {
          const prevSlot = cardSlots[idx];
          const nextSlot = nextSlots[idx];
          if (Math.abs(nextSlot - prevSlot) > Math.max(1, Math.abs(stepDir))) {
            const entrySlot = stepDir > 0 ? 3 : -3;
            btn.classList.add('is-instant');
            btn.dataset.slot = String(entrySlot);
            needsReflow = true;
          }
        });
        if (needsReflow) {
          void rosterTrack.offsetWidth;
          cardElements.forEach((btn) => btn.classList.remove('is-instant'));
        }
      } else if (!animate || this.prefersReducedMotion) {
        cardElements.forEach((btn) => btn.classList.add('is-instant'));
      }

      activeIdx = targetIdx;
      cardSlots = nextSlots;

      cardElements.forEach((btn, idx) => {
        const slot = nextSlots[idx];
        const isPrimary = slot === 0;
        const isVisible = Math.abs(slot) <= 2;
        btn.dataset.slot = String(slot);
        btn.classList.toggle('is-active', isPrimary);
        btn.setAttribute('aria-selected', isPrimary ? 'true' : 'false');
        btn.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
        btn.tabIndex = isPrimary ? 0 : -1;
        if (isPrimary && btn.id) {
          showcase.setAttribute('aria-labelledby', btn.id);
        }
      });

      if (!animate || this.prefersReducedMotion) {
        void rosterTrack.offsetWidth;
        cardElements.forEach((btn) => btn.classList.remove('is-instant'));
      }

      const player = filteredRoster[activeIdx];
      if (stageWatermarkEl) stageWatermarkEl.textContent = player.name;
      if (badgeEl) badgeEl.textContent = player.num;
      if (nameEl) nameEl.textContent = player.name;
      if (catchEl) catchEl.textContent = player.catchphrase;
      if (tagTextEl) tagTextEl.textContent = player.tagBar;

      qaListEl.innerHTML = '';
      player.qa.forEach((item) => {
        const block = document.createElement('div');
        block.className = 'iv-showcase-qa-item';

        const qEl = document.createElement('p');
        qEl.className = 'iv-showcase-q';
        qEl.textContent = item.q;

        const aEl = document.createElement('p');
        aEl.className = 'iv-showcase-a';
        aEl.textContent = item.a;

        block.append(qEl, aEl);
        qaListEl.appendChild(block);
      });

      if (counterEl) {
        counterEl.textContent = `${pad2(activeIdx + 1)} / ${pad2(len)}`;
      }
      if (prevBtn) prevBtn.disabled = len <= 1;
      if (nextBtn) nextBtn.disabled = len <= 1;

      if (animate && stepDir !== 0 && !this.prefersReducedMotion) {
        showcase.classList.remove('is-switching');
        void showcase.offsetWidth;
        showcase.classList.add('is-switching');
      }
    };

    const handleCardClick = (clickedIdx) => {
      if (clickedIdx === activeIdx) return;
      const currentSlot = cardSlots[clickedIdx] || 1;
      applySpotlightSlots(clickedIdx, currentSlot, true);
    };

    const stepSlide = (dir) => {
      if (filteredRoster.length <= 1) return;
      applySpotlightSlots(activeIdx + dir, dir, true);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => stepSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepSlide(1));

    let touchStartX = 0;
    viewport.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) >= 42) {
        stepSlide(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    const renderRosterGrid = () => {
      filteredRoster = activeDivision === 'ALL'
        ? ROSTER_INTERVIEWS.slice()
        : ROSTER_INTERVIEWS.filter((p) => p.division === activeDivision);

      activeIdx = 0;
      cardSlots = [];
      rosterTrack.innerHTML = '';

      cardElements = filteredRoster.map((player, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.id = `iv-roster-tab-${idx}`;
        btn.className = 'iv-slanted-card';
        btn.dataset.playerId = player.id;
        btn.dataset.logicalIdx = String(idx);
        btn.setAttribute('aria-controls', 'ivSlashShowcase');
        btn.setAttribute('aria-selected', 'false');

        const maskSpan = document.createElement('span');
        maskSpan.className = 'iv-slant-cutout-mask';
        const unskewSpan = document.createElement('span');
        unskewSpan.className = 'iv-slant-unskew';
        const visualSpan = document.createElement('span');
        visualSpan.className = 'iv-slant-visual';

        const fallbackSpan = document.createElement('span');
        fallbackSpan.className = `iv-slant-fallback${player.isPlaceholder ? ' is-shown' : ''}`;
        fallbackSpan.setAttribute('aria-hidden', 'true');
        fallbackSpan.insertAdjacentHTML('beforeend', buildProBustSvg(idx, idx));

        if (!player.isPlaceholder && player.cutoutUrl) {
          const imgEl = document.createElement('img');
          imgEl.className = 'iv-slant-img';
          imgEl.src = encodeURI(player.cutoutUrl);
          imgEl.alt = `${player.name} 選手カットアウト`;
          imgEl.style.setProperty('--iv-img-pos', player.cutoutPos || 'center top');
          imgEl.style.setProperty('--iv-img-scale', String(player.cutoutScale || 1));
          imgEl.loading = 'eager';
          imgEl.decoding = 'async';

          const showFallback = () => {
            imgEl.style.display = 'none';
            fallbackSpan.classList.add('is-shown');
          };
          imgEl.addEventListener('error', showFallback);
          imgEl.addEventListener('load', () => {
            if (imgEl.naturalWidth > 0) {
              imgEl.style.display = 'block';
              fallbackSpan.classList.remove('is-shown');
            }
          });
          if (imgEl.complete && imgEl.naturalWidth === 0) {
            showFallback();
          }
          visualSpan.appendChild(imgEl);
        }

        visualSpan.appendChild(fallbackSpan);
        unskewSpan.appendChild(visualSpan);
        maskSpan.appendChild(unskewSpan);

        const nameplateSpan = document.createElement('span');
        nameplateSpan.className = 'iv-slant-nameplate';
        nameplateSpan.textContent = player.name;

        btn.append(maskSpan, nameplateSpan);

        btn.addEventListener('click', () => handleCardClick(idx));
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepSlide(1);
            if (cardElements[activeIdx]) cardElements[activeIdx].focus({ preventScroll: true });
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepSlide(-1);
            if (cardElements[activeIdx]) cardElements[activeIdx].focus({ preventScroll: true });
          }
        });

        rosterTrack.appendChild(btn);
        return btn;
      });

      applySpotlightSlots(0, 0, false);
    };

    const divisions = Array.from(new Set(ROSTER_INTERVIEWS.map((p) => p.division)));
    if (divisionWrap && divisions.length > 1) {
      divisionWrap.hidden = false;
      ['ALL', ...divisions].forEach((divKey) => {
        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.setAttribute('role', 'tab');
        const isInitActive = divKey === activeDivision;
        tabBtn.setAttribute('aria-selected', isInitActive ? 'true' : 'false');
        tabBtn.className = `iv-div-btn${isInitActive ? ' is-active' : ''}`;
        tabBtn.textContent = divKey;
        tabBtn.addEventListener('click', () => {
          activeDivision = divKey;
          divisionWrap.querySelectorAll('.iv-div-btn').forEach((b) => {
            const selected = b.textContent === activeDivision;
            b.classList.toggle('is-active', selected);
            b.setAttribute('aria-selected', selected ? 'true' : 'false');
          });
          renderRosterGrid();
        });
        divisionWrap.appendChild(tabBtn);
      });
    }

    renderRosterGrid();
  }

  setupArchiveBoard() {
    const allCards = Array.from(document.querySelectorAll('.polaroid-card'));
    const fullModalGrid = document.getElementById('fullModalGrid');
    const lightbox = document.getElementById('archiveLightbox');
    const backdrop = document.getElementById('lightboxBackdrop');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const prevBtn = document.getElementById('lightboxPrevBtn');
    const nextBtn = document.getElementById('lightboxNextBtn');
    const lbMedia = document.getElementById('lightboxMediaText');
    const lbDate = document.getElementById('lightboxDate');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbCounter = document.getElementById('lightboxCounter');
    const openFullBtn = document.getElementById('openFullArchiveBtn');
    const fullModal = document.getElementById('fullArchiveModal');
    const fullBackdrop = document.getElementById('fullModalBackdrop');
    const closeFullBtn = document.getElementById('closeFullArchiveBtn');
    const filterBtns = Array.from(document.querySelectorAll('.year-filter-btn'));

    let currentGallery = [];
    let currentLightboxIdx = 0;

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.setAttribute('hidden', '');
      this.updateBodyScrollLock();
    };

    const closeFullModal = () => {
      if (!fullModal) return;
      fullModal.setAttribute('hidden', '');
      this.updateBodyScrollLock();
    };

    const renderLightboxSlide = () => {
      if (!lightbox || !lbMedia || !currentGallery.length) return;
      const total = currentGallery.length;
      currentLightboxIdx = ((currentLightboxIdx % total) + total) % total;
      const item = currentGallery[currentLightboxIdx];

      lbMedia.innerHTML = '';
      if (item.url) {
        const img = document.createElement('img');
        img.src = item.url;
        img.alt = item.title || 'Archive Photo';
        lbMedia.appendChild(img);
      } else {
        lbMedia.textContent = item.title || 'ARCHIVE PHOTO';
      }

      if (lbDate) lbDate.textContent = item.date || '';
      if (lbTitle) lbTitle.textContent = item.title || '';
      if (lbCounter) lbCounter.textContent = `${pad2(currentLightboxIdx + 1)} / ${pad2(total)}`;
      if (prevBtn) prevBtn.hidden = total <= 1;
      if (nextBtn) nextBtn.hidden = total <= 1;
    };

    const openPhotoGallery = (galleryList, startIdx) => {
      if (!lightbox || !galleryList.length) return;
      currentGallery = galleryList;
      currentLightboxIdx = startIdx;
      renderLightboxSlide();
      lightbox.removeAttribute('hidden');
      this.updateBodyScrollLock();
    };

    const stepLightbox = (dir) => {
      if (!lightbox || lightbox.hasAttribute('hidden') || currentGallery.length <= 1) return;
      currentLightboxIdx += dir;
      renderLightboxSlide();
    };

    if (lightbox) {
      if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
      if (backdrop) backdrop.addEventListener('click', closeLightbox);
      if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
      if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

      let lbTouchStartX = 0;
      lightbox.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) lbTouchStartX = e.touches[0].clientX;
      }, { passive: true });
      lightbox.addEventListener('touchend', (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - lbTouchStartX;
        if (Math.abs(dx) >= 44) stepLightbox(dx < 0 ? 1 : -1);
      }, { passive: true });

      // 06 ARCHIVES の各写真カード自体をクリック／タップで全年度フォトアーカイブを開く
      allCards.forEach((card) => {
        const openArchiveFromCard = () => {
          if (openFullBtn) openFullBtn.click();
        };
        card.addEventListener('click', openArchiveFromCard);
        bindActivateKey(card, openArchiveFromCard);
      });
    }

    // data.js の全年度活動写真データを集計（DOM 生成はモーダル初回オープン時に遅延実行）
    const archiveEntries = [];
    const vaultItems = [];
    const yearCounts = {};
    let isVaultRendered = false;
    let activeFilterYear = 'all';

    if (fullModalGrid && this.data.history.length) {
      const seenUrls = new Set();

      this.data.history.forEach((yearBlock) => {
        const entries = [];
        yearBlock.events.forEach((ev) => {
          const urls = Array.isArray(ev.images) && ev.images.length
            ? ev.images
            : (ev.imageUrl ? [ev.imageUrl] : []);
          urls.forEach((u) => {
            const url = typeof u === 'string' ? u : u.url;
            if (url && !seenUrls.has(url)) {
              seenUrls.add(url);
              entries.push({
                year: yearBlock.year,
                date: `${yearBlock.year}.${ev.monthNum}`,
                title: ev.title,
                url
              });
            }
          });
        });

        // イベント一覧に含まれない独立ヒーロー写真のみ先頭に追加（重複掲載を防止）
        if (yearBlock.includeHeroInArchive && yearBlock.heroImageUrl && !seenUrls.has(yearBlock.heroImageUrl)) {
          seenUrls.add(yearBlock.heroImageUrl);
          entries.unshift({
            year: yearBlock.year,
            date: yearBlock.year,
            title: yearBlock.headline,
            url: yearBlock.heroImageUrl
          });
        }

        yearCounts[yearBlock.year] = entries.length;
        archiveEntries.push(...entries);
      });

      // SP 2×2 プレビューの4枚目カードに残り枚数オーバーレイ（+N / ALL PHOTOS）を動的挿入
      const fourthPhotoBox = allCards[3] && allCards[3].querySelector('.polaroid-photo-box');
      if (fourthPhotoBox && archiveEntries.length > 3 && !fourthPhotoBox.querySelector('.sp-archive-more-overlay')) {
        const moreCount = archiveEntries.length - 3;
        const overlay = document.createElement('div');
        overlay.className = 'sp-archive-more-overlay';
        overlay.setAttribute('aria-hidden', 'true');

        const countEl = document.createElement('span');
        countEl.className = 'sp-archive-more-count';
        countEl.textContent = `+${moreCount}`;

        const labelEl = document.createElement('span');
        labelEl.className = 'sp-archive-more-label';
        labelEl.textContent = 'ALL PHOTOS →';

        overlay.append(countEl, labelEl);
        fourthPhotoBox.appendChild(overlay);
      }

      // 各年度フィルタータブに写真枚数バッジを表示
      filterBtns.forEach((btn) => {
        const y = btn.getAttribute('data-filter-year');
        const count = y === 'all' ? archiveEntries.length : (yearCounts[y] || 0);
        const label = y === 'all' ? 'ALL' : y;
        btn.innerHTML = '';
        const labelSpan = document.createElement('span');
        labelSpan.textContent = label;
        const countSpan = document.createElement('span');
        countSpan.className = 'year-filter-count';
        countSpan.textContent = String(count);
        btn.append(labelSpan, countSpan);
      });
    }

    const applyVaultFilter = (year) => {
      activeFilterYear = year;
      vaultItems.forEach(({ el }) => {
        if (year === 'all' || el.getAttribute('data-year') === year) {
          el.removeAttribute('hidden');
        } else {
          el.setAttribute('hidden', '');
        }
      });
    };

    const ensureVaultRendered = () => {
      if (isVaultRendered || !fullModalGrid) return;
      isVaultRendered = true;
      fullModalGrid.innerHTML = '';
      const frag = document.createDocumentFragment();

      archiveEntries.forEach((entry) => {
        const item = document.createElement('div');
        item.className = 'archive-vault-item';
        item.tabIndex = 0;
        item.setAttribute('role', 'button');
        item.dataset.year = entry.year;

        const thumb = document.createElement('div');
        thumb.className = 'vault-thumb';
        const img = document.createElement('img');
        img.src = encodeURI(entry.url);
        img.alt = `${entry.date} ${entry.title}`;
        img.loading = 'lazy';
        img.decoding = 'async';
        thumb.appendChild(img);

        const dateSpan = document.createElement('span');
        dateSpan.className = 'vault-date';
        dateSpan.textContent = entry.date;

        const titleEl = document.createElement('h4');
        renderFormattedTitle(titleEl, entry.title);

        item.append(thumb, dateSpan, titleEl);

        const vaultEntry = { ...entry, url: encodeURI(entry.url) };
        const openVaultItem = () => {
          const visibleEntries = vaultItems
            .filter((v) => !v.el.hasAttribute('hidden'))
            .map((v) => v.entry);
          const targetIdx = visibleEntries.indexOf(vaultEntry);
          openPhotoGallery(visibleEntries, Math.max(0, targetIdx));
        };
        item.addEventListener('click', openVaultItem);
        bindActivateKey(item, openVaultItem);

        frag.appendChild(item);
        vaultItems.push({ el: item, entry: vaultEntry });
      });

      fullModalGrid.appendChild(frag);
      applyVaultFilter(activeFilterYear);
    };

    if (openFullBtn && fullModal) {
      openFullBtn.addEventListener('click', () => {
        ensureVaultRendered();
        fullModal.removeAttribute('hidden');
        this.updateBodyScrollLock();
      });

      if (closeFullBtn) closeFullBtn.addEventListener('click', closeFullModal);
      if (fullBackdrop) fullBackdrop.addEventListener('click', closeFullModal);

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const year = btn.getAttribute('data-filter-year');
          filterBtns.forEach((b) => {
            const isSelected = b === btn;
            b.classList.toggle('is-active', isSelected);
            b.setAttribute('aria-selected', isSelected ? 'true' : 'false');
          });
          applyVaultFilter(year);
        });
      });
    }

    document.addEventListener('keydown', (e) => {
      const lbOpen = lightbox && !lightbox.hasAttribute('hidden');
      if (lbOpen) {
        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'ArrowRight') {
          stepLightbox(1);
        } else if (e.key === 'ArrowLeft') {
          stepLightbox(-1);
        }
        return;
      }
      if (e.key === 'Escape' && fullModal && !fullModal.hasAttribute('hidden')) {
        closeFullModal();
      }
    });
  }

  // SP 専用：サポーター人数が12名を超える場合に折りたたみ／展開トグルを有効化
  setupSupportersExpand() {
    const stage = document.querySelector('#sec-crowdfunding .patron-marquee-stage');
    const toggleWrap = document.getElementById('spSupportersToggleWrap');
    const toggleBtn = document.getElementById('spSupportersToggleBtn');
    const toggleLabel = document.getElementById('spSupportersToggleLabel');
    if (!stage || !toggleWrap || !toggleBtn || !toggleLabel) return;

    const realChips = Array.from(
      stage.querySelectorAll('.patron-tag-chip:not([aria-hidden="true"]):not(.is-stamp):not(.is-accent)')
    );
    const INITIAL_VISIBLE = 12;

    if (realChips.length <= INITIAL_VISIBLE) {
      toggleWrap.setAttribute('hidden', '');
      return;
    }

    realChips.forEach((chip, idx) => {
      if (idx >= INITIAL_VISIBLE) {
        chip.classList.add('is-sp-extra');
      }
    });

    const totalCount = realChips.length;
    const setExpanded = (expanded) => {
      stage.classList.toggle('is-sp-expanded', expanded);
      toggleBtn.classList.toggle('is-expanded', expanded);
      toggleBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      toggleLabel.textContent = expanded
        ? '表示を折りたたむ'
        : `すべてのサポーターを見る（全${totalCount}名）`;
    };

    toggleWrap.removeAttribute('hidden');
    setExpanded(false);

    toggleBtn.addEventListener('click', () => {
      const isCurrentlyExpanded = stage.classList.contains('is-sp-expanded');
      setExpanded(!isCurrentlyExpanded);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new MatagiApp();
});
