'use strict';

(() => {
  /* ==========================================================================
     Coffin Nails — Custom Gel Nail Designer (Hardened Interactive Studio)
     - Frozen config & palettes inside IIFE (zero globals leaked on window)
     - Zero innerHTML usage (100% DOM createElement + textContent)
     - Strict URL allowlist + clickjacking frame guard + drag/drop blocker
     - In-App Browser breakout banner (Instagram / Facebook / TikTok WebViews)
     - Live MutationObserver DOM integrity guard
     - Strictly validated URL hash sharing (#d=...) + High-Res PNG Export
     ========================================================================== */

  const SITE_CANONICAL_URL = 'https://trial87.github.io/coffin-nails-designer/';

  const STUDIO_CONFIG = Object.freeze({
    studioName: 'Coffin Nails',
    specialistName: 'Kristin Tackett',
    city: 'Kingsport, TN',
    instagramHandle: '@coffin.nails84',
    mainSiteUrl: 'https://trial87.github.io/coffin-nails/',
    bookingUrl: 'https://book.squareup.com/appointments/xodmbn3dr0j5xn/location/LEVC0820J9NPJ/services',
    instagramUrl: 'https://www.instagram.com/coffin.nails84?fqnt=b2ozYmg0MHB4MXgw',
    facebookUrl: 'https://www.facebook.com/share/1FpADkuexw/',
  });

  const ALLOWED_EXTERNAL_URLS = Object.freeze(
    new Set([
      STUDIO_CONFIG.mainSiteUrl,
      STUDIO_CONFIG.bookingUrl,
      STUDIO_CONFIG.instagramUrl,
      STUDIO_CONFIG.facebookUrl,
      SITE_CANONICAL_URL,
    ])
  );

  const NAIL_NAMES = Object.freeze(['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']);

  const SHAPES = Object.freeze([
    Object.freeze({ id: 'coffin', name: 'Coffin', sub: 'Signature' }),
    Object.freeze({ id: 'almond', name: 'Almond', sub: 'Tapered' }),
    Object.freeze({ id: 'square', name: 'Square', sub: 'Crisp Edge' }),
    Object.freeze({ id: 'oval', name: 'Short Oval', sub: 'Natural' }),
  ]);

  const BASE_COLORS = Object.freeze([
    Object.freeze({ name: 'Sheer Blush', hex: '#e5c6c0', light: '#f6e4e0', dark: '#b88e87' }),
    Object.freeze({ name: 'Milky Ivory', hex: '#eee4d8', light: '#fbf7f1', dark: '#c7b8a7' }),
    Object.freeze({ name: 'Velvet Black', hex: '#1c1819', light: '#443b3e', dark: '#0b090a' }),
    Object.freeze({ name: 'Deep Burgundy', hex: '#6c1d30', light: '#9e3850', dark: '#3e0c18' }),
    Object.freeze({ name: 'Crimson Red', hex: '#b82532', light: '#e24b58', dark: '#76111b' }),
    Object.freeze({ name: 'Espresso', hex: '#432a22', light: '#6e493d', dark: '#23140f' }),
    Object.freeze({ name: 'Botanical Sage', hex: '#7f9b7e', light: '#aac4a9', dark: '#4f684e' }),
    Object.freeze({ name: 'Baby Blue', hex: '#98bdd8', light: '#c3def1', dark: '#638aa8' }),
    Object.freeze({ name: 'Hot Magenta', hex: '#d13a81', light: '#f16dae', dark: '#8d1c52' }),
    Object.freeze({ name: 'Warm Amber', hex: '#c88743', light: '#e8b272', dark: '#88541e' }),
    Object.freeze({ name: 'Pearl Silver', hex: '#c8cdd5', light: '#eef1f6', dark: '#8b93a0' }),
    Object.freeze({ name: 'Soft Lavender', hex: '#b7a2cb', light: '#d9cae7', dark: '#7e6894' }),
  ]);

  const FINISHES = Object.freeze([
    Object.freeze({ id: 'gloss', name: 'High Gloss', sub: 'Liquid Glass' }),
    Object.freeze({ id: 'cateye', name: 'Velvet Cat-Eye', sub: 'Magnetic Glow' }),
    Object.freeze({ id: 'chrome', name: 'Pearl Chrome', sub: 'Glazed Sheen' }),
    Object.freeze({ id: 'matte', name: 'Soft Matte', sub: 'Velvet Satin' }),
  ]);

  const DESIGNS = Object.freeze([
    Object.freeze({ id: 'solid', name: 'Solid Gel', usesAccent: false }),
    Object.freeze({ id: 'metallic-tips', name: 'Metallic Tips', usesAccent: true }),
    Object.freeze({ id: 'flames', name: 'Flames', usesAccent: true }),
    Object.freeze({ id: 'cherries', name: 'Cherries', usesAccent: true }),
    Object.freeze({ id: 'checkerboard', name: 'Checkerboard', usesAccent: true }),
    Object.freeze({ id: 'pinstripes', name: 'Pinstripes', usesAccent: true }),
    Object.freeze({ id: 'polka-dots', name: 'Polka Dots', usesAccent: true }),
    Object.freeze({ id: 'pearl-flower', name: '3D Pearl Flower', usesAccent: true }),
    Object.freeze({ id: 'botanical', name: 'Botanical Floral', usesAccent: true }),
    Object.freeze({ id: 'starfish', name: 'Starfish', usesAccent: true }),
    Object.freeze({ id: 'gold-flakes', name: 'Foil Flakes', usesAccent: true }),
    Object.freeze({ id: 'snowflake', name: 'Snowflake', usesAccent: true }),
  ]);

  const ACCENT_COLORS = Object.freeze([
    Object.freeze({ name: 'Champagne Gold', hex: '#e2c38b', light: '#f8e6be', dark: '#9e7d43' }),
    Object.freeze({ name: 'Liquid Silver', hex: '#dce2eb', light: '#ffffff', dark: '#8d97a6' }),
    Object.freeze({ name: 'Crisp White', hex: '#f8f4ee', light: '#ffffff', dark: '#cfc8be' }),
    Object.freeze({ name: 'Jet Black', hex: '#171415', light: '#3e3739', dark: '#070607' }),
    Object.freeze({ name: 'Crimson', hex: '#c82636', light: '#ee5766', dark: '#7c101b' }),
    Object.freeze({ name: 'Hot Pink', hex: '#e54e98', light: '#ff8cc4', dark: '#9a205c' }),
  ]);

  // Preset recipes inspired directly by Kristin's Coffin Nails lookbook
  const PRESETS = Object.freeze([
    Object.freeze({
      name: 'Cat-Eye Glam',
      swatch: '#e5c6c0',
      shape: 0,
      nails: Object.freeze([
        Object.freeze({ color: 0, finish: 1, design: 1, accent: 1 }),
        Object.freeze({ color: 0, finish: 1, design: 1, accent: 1 }),
        Object.freeze({ color: 0, finish: 1, design: 1, accent: 1 }),
        Object.freeze({ color: 0, finish: 1, design: 1, accent: 1 }),
        Object.freeze({ color: 0, finish: 1, design: 1, accent: 1 }),
      ]),
    }),
    Object.freeze({
      name: 'Retro Rocker',
      swatch: '#1c1819',
      shape: 0,
      nails: Object.freeze([
        Object.freeze({ color: 2, finish: 0, design: 2, accent: 4 }),
        Object.freeze({ color: 1, finish: 0, design: 4, accent: 3 }),
        Object.freeze({ color: 2, finish: 0, design: 3, accent: 4 }),
        Object.freeze({ color: 2, finish: 0, design: 2, accent: 0 }),
        Object.freeze({ color: 2, finish: 0, design: 5, accent: 2 }),
      ]),
    }),
    Object.freeze({
      name: '3D Pearl Floral',
      swatch: '#b82532',
      shape: 1,
      nails: Object.freeze([
        Object.freeze({ color: 0, finish: 0, design: 6, accent: 4 }),
        Object.freeze({ color: 0, finish: 0, design: 7, accent: 2 }),
        Object.freeze({ color: 4, finish: 0, design: 0, accent: 0 }),
        Object.freeze({ color: 0, finish: 0, design: 7, accent: 2 }),
        Object.freeze({ color: 0, finish: 0, design: 6, accent: 4 }),
      ]),
    }),
    Object.freeze({
      name: 'Botanical Sage',
      swatch: '#7f9b7e',
      shape: 1,
      nails: Object.freeze([
        Object.freeze({ color: 6, finish: 3, design: 10, accent: 0 }),
        Object.freeze({ color: 6, finish: 3, design: 8, accent: 0 }),
        Object.freeze({ color: 1, finish: 2, design: 8, accent: 0 }),
        Object.freeze({ color: 6, finish: 3, design: 10, accent: 0 }),
        Object.freeze({ color: 6, finish: 3, design: 0, accent: 0 }),
      ]),
    }),
    Object.freeze({
      name: 'Coastal Summer',
      swatch: '#98bdd8',
      shape: 2,
      nails: Object.freeze([
        Object.freeze({ color: 7, finish: 2, design: 0, accent: 0 }),
        Object.freeze({ color: 7, finish: 2, design: 9, accent: 0 }),
        Object.freeze({ color: 1, finish: 2, design: 9, accent: 0 }),
        Object.freeze({ color: 7, finish: 2, design: 10, accent: 0 }),
        Object.freeze({ color: 7, finish: 2, design: 0, accent: 0 }),
      ]),
    }),
    Object.freeze({
      name: 'Holiday Luxe',
      swatch: '#6c1d30',
      shape: 0,
      nails: Object.freeze([
        Object.freeze({ color: 3, finish: 1, design: 0, accent: 1 }),
        Object.freeze({ color: 3, finish: 0, design: 11, accent: 2 }),
        Object.freeze({ color: 3, finish: 1, design: 5, accent: 0 }),
        Object.freeze({ color: 3, finish: 0, design: 11, accent: 2 }),
        Object.freeze({ color: 3, finish: 1, design: 0, accent: 1 }),
      ]),
    }),
  ]);

  // 5-nail graceful hand arc layout (normalized to a 960 x 560 coordinate stage)
  const NAIL_LAYOUT = Object.freeze([
    Object.freeze({ cx: 145, cy: 360, w: 96, h: 176, rot: -0.14 }), // Thumb
    Object.freeze({ cx: 310, cy: 266, w: 88, h: 192, rot: -0.05 }), // Index
    Object.freeze({ cx: 480, cy: 224, w: 92, h: 204, rot: 0.0 }),   // Middle
    Object.freeze({ cx: 650, cy: 266, w: 88, h: 192, rot: 0.05 }),  // Ring
    Object.freeze({ cx: 810, cy: 350, w: 78, h: 164, rot: 0.13 }),  // Pinky
  ]);

  /* --------------------------------------------------------------------------
     0. Clickjacking Frame Guard (active on public production hosts)
     -------------------------------------------------------------------------- */
  function initFrameGuard() {
    const host = window.location.hostname || '';
    const isLocal = host === 'localhost' || host === '127.0.0.1' || host === '';
    if (!isLocal && window.self !== window.top) {
      try {
        window.top.location.replace(SITE_CANONICAL_URL);
      } catch (_) {
        document.documentElement.style.display = 'none';
      }
    }
  }

  initFrameGuard();

  /* --------------------------------------------------------------------------
     Application State (strictly integer indices within frozen registries)
     -------------------------------------------------------------------------- */
  const state = {
    shape: 0,
    selectedTarget: 'all', // 'all' or integer 0..4
    hoveredNail: -1,
    activePreset: 0,
    nails: PRESETS[0].nails.map((n) => ({ ...n })),
  };

  // Smooth per-nail hover/selection animation values
  const animState = {
    lifts: [0, 0, 0, 0, 0],
    shimmerPhase: 0,
    reducedMotion: false,
  };

  /* --------------------------------------------------------------------------
     Bootstrapping
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    animState.reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    hydrateAllowedLinks();
    initDragDropBlocker();
    initInAppBrowserGuard();
    loadDesignFromHash();
    buildControls();
    bindStageInteractions();
    bindActionButtons();
    syncAllUI();
    startRenderLoop();
    initDomIntegrityGuard();

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });

  /* --------------------------------------------------------------------------
     1. Security Helpers: Allowlist, Drag/Drop Blocker, In-App Browser Guard
     -------------------------------------------------------------------------- */
  function isAllowedUrl(url) {
    return typeof url === 'string' && ALLOWED_EXTERNAL_URLS.has(url);
  }

  function hydrateAllowedLinks() {
    document.querySelectorAll('[data-config-href]').forEach((el) => {
      const key = el.getAttribute('data-config-href');
      if (key && Object.prototype.hasOwnProperty.call(STUDIO_CONFIG, key)) {
        const targetUrl = STUDIO_CONFIG[key];
        if (isAllowedUrl(targetUrl)) {
          el.setAttribute('href', targetUrl);
          el.setAttribute('rel', 'noopener noreferrer');
          el.setAttribute('referrerpolicy', 'no-referrer');
        }
      }
    });
  }

  function initDragDropBlocker() {
    const blockEvent = (event) => {
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = 'none';
      }
    };
    window.addEventListener('dragover', blockEvent, false);
    window.addEventListener('drop', blockEvent, false);
  }

  function getCanonicalShareUrl() {
    const hash = encodeDesignToHash();
    return `${SITE_CANONICAL_URL}${hash}`;
  }

  function getCurrentShareUrl() {
    const host = window.location.hostname || '';
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    const hash = encodeDesignToHash();
    if (isLocal) {
      return `${window.location.origin}${window.location.pathname}${hash}`;
    }
    return `${SITE_CANONICAL_URL}${hash}`;
  }

  function initInAppBrowserGuard() {
    const ua = navigator.userAgent || '';
    const isInApp = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Messenger|BytedanceWebview|TikTok|Snapchat|Line\//i.test(ua);
    if (!isInApp) return;

    const banner = document.getElementById('browser-banner');
    const textEl = document.getElementById('browser-banner-text');
    const actionBtn = document.getElementById('browser-banner-action');
    const closeBtn = document.getElementById('browser-banner-close');
    if (!banner || !textEl || !actionBtn) return;

    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const targetShareUrl = getCanonicalShareUrl();

    if (isAndroid) {
      const hashPart = encodeDesignToHash();
      const intentUrl =
        `intent://trial87.github.io/coffin-nails-designer/${hashPart}#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=` +
        encodeURIComponent(targetShareUrl) +
        ';end';
      textEl.textContent = 'Open in Chrome or your main browser for smooth PNG saving & best security.';
      actionBtn.textContent = 'Open in Browser';
      actionBtn.setAttribute('href', intentUrl);
    } else if (isIOS) {
      textEl.textContent = 'Tap ••• (top-right) → Open in external browser, or copy link for Safari.';
      actionBtn.textContent = 'Copy Link';
      actionBtn.setAttribute('href', targetShareUrl);
      actionBtn.addEventListener('click', (event) => {
        event.preventDefault();
        copyTextSafely(getCanonicalShareUrl());
        actionBtn.textContent = 'Copied!';
        showToast('Design link copied! Paste in Safari to open securely.');
        setTimeout(() => {
          actionBtn.textContent = 'Copy Link';
        }, 2500);
      });
    }

    const syncBannerHeight = () => {
      if (banner.hidden) {
        document.body.classList.remove('has-browser-banner');
        document.documentElement.style.removeProperty('--banner-h');
        return;
      }
      const h = Math.ceil(banner.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--banner-h', `${h}px`);
      document.body.classList.add('has-browser-banner');
    };

    banner.hidden = false;
    requestAnimationFrame(syncBannerHeight);
    window.addEventListener('resize', syncBannerHeight);

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        banner.hidden = true;
        syncBannerHeight();
      });
    }
  }

  function initDomIntegrityGuard() {
    if (!('MutationObserver' in window)) return;

    const lockedLinks = new WeakMap();
    document.querySelectorAll('a[data-config-href]').forEach((link) => {
      lockedLinks.set(link, link.getAttribute('href') || '');
    });

    const isForbiddenNode = (node) => {
      if (!node || node.nodeType !== 1) return false;
      const tag = node.tagName;
      if (tag === 'IFRAME' || tag === 'OBJECT' || tag === 'EMBED' || tag === 'BASE' || tag === 'SCRIPT') {
        return true;
      }
      if (tag === 'INPUT' && (node.getAttribute('type') || '').toLowerCase() === 'file') {
        return true;
      }
      return false;
    };

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes') {
          const target = mutation.target;
          if (target.tagName === 'A' && mutation.attributeName === 'href' && lockedLinks.has(target)) {
            const expectedHref = lockedLinks.get(target);
            if (target.getAttribute('href') !== expectedHref) {
              target.setAttribute('href', expectedHref);
            }
          }
          if (target.hasAttribute && target.hasAttribute('contenteditable')) {
            target.removeAttribute('contenteditable');
          }
        }
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (isForbiddenNode(node) && node.parentNode) {
              node.parentNode.removeChild(node);
            }
          });
        }
      });
    });

    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['href', 'contenteditable'],
    });
  }

  /* --------------------------------------------------------------------------
     2. Strictly Validated URL Hash State Encoding & Decoding
     Format: #d=<shape>.<c0>-<f0>-<d0>-<a0>_..._<c4>-<f4>-<d4>-<a4>
     Rejects any non-numeric, out-of-range, or tampered hash safely.
     -------------------------------------------------------------------------- */
  const HASH_REGEX = /^#d=([0-3])\.((?:\d{1,2}-\d-\d{1,2}-\d_){4}\d{1,2}-\d-\d{1,2}-\d)$/;

  function encodeDesignToHash() {
    const parts = state.nails.map((n) => `${n.color}-${n.finish}-${n.design}-${n.accent}`);
    return `#d=${state.shape}.${parts.join('_')}`;
  }

  function syncUrlHash() {
    try {
      const nextHash = encodeDesignToHash();
      if (window.location.hash !== nextHash && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', nextHash);
      }
    } catch (_) {
      // Ignore if running in a restricted origin context
    }
  }

  function parseDesignHash(rawHash) {
    if (typeof rawHash !== 'string') return null;
    const match = HASH_REGEX.exec(rawHash.trim());
    if (!match) return null;

    const shape = Number.parseInt(match[1], 10);
    if (!Number.isInteger(shape) || shape < 0 || shape >= SHAPES.length) return null;

    const nailTokens = match[2].split('_');
    if (nailTokens.length !== 5) return null;

    const parsedNails = [];
    for (let i = 0; i < 5; i += 1) {
      const nums = nailTokens[i].split('-').map((v) => Number.parseInt(v, 10));
      if (nums.length !== 4 || nums.some((v) => !Number.isInteger(v))) return null;
      const [color, finish, design, accent] = nums;
      if (
        color < 0 || color >= BASE_COLORS.length ||
        finish < 0 || finish >= FINISHES.length ||
        design < 0 || design >= DESIGNS.length ||
        accent < 0 || accent >= ACCENT_COLORS.length
      ) {
        return null;
      }
      parsedNails.push({ color, finish, design, accent });
    }

    return { shape, nails: parsedNails };
  }

  function loadDesignFromHash() {
    const parsed = parseDesignHash(window.location.hash);
    if (!parsed) return;
    state.shape = parsed.shape;
    state.nails = parsed.nails;
    state.activePreset = -1;
  }

  /* --------------------------------------------------------------------------
     3. Build All Interactive Controls Safely (Zero innerHTML)
     -------------------------------------------------------------------------- */
  function buildControls() {
    // Presets
    const presetsWrap = document.getElementById('presets-container');
    if (presetsWrap) {
      PRESETS.forEach((preset, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'preset-btn';
        btn.dataset.presetIndex = String(idx);

        const dot = document.createElement('span');
        dot.className = 'preset-swatch';
        dot.style.backgroundColor = preset.swatch;
        dot.setAttribute('aria-hidden', 'true');

        const label = document.createElement('span');
        label.textContent = preset.name;

        btn.appendChild(dot);
        btn.appendChild(label);
        btn.addEventListener('click', () => applyPreset(idx));
        presetsWrap.appendChild(btn);
      });
    }

    // Shapes
    const shapeWrap = document.getElementById('shape-options');
    if (shapeWrap) {
      SHAPES.forEach((shape, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-chip';
        btn.dataset.shapeIndex = String(idx);

        const title = document.createElement('span');
        title.textContent = shape.name;

        const sub = document.createElement('span');
        sub.className = 'option-chip-sub';
        sub.textContent = shape.sub;

        btn.appendChild(title);
        btn.appendChild(sub);
        btn.addEventListener('click', () => {
          state.shape = idx;
          state.activePreset = -1;
          syncAllUI();
        });
        shapeWrap.appendChild(btn);
      });
    }

    // Base Gel Colors
    const colorWrap = document.getElementById('color-options');
    if (colorWrap) {
      BASE_COLORS.forEach((col, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch-btn';
        btn.dataset.colorIndex = String(idx);
        btn.style.background = `radial-gradient(circle at 32% 28%, ${col.light} 0%, ${col.hex} 58%, ${col.dark} 100%)`;
        btn.setAttribute('aria-label', col.name);
        btn.title = col.name;
        btn.addEventListener('click', () => {
          updateTargetNails('color', idx);
        });
        colorWrap.appendChild(btn);
      });
    }

    // Gel Finishes
    const finishWrap = document.getElementById('finish-options');
    if (finishWrap) {
      FINISHES.forEach((fin, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-chip';
        btn.dataset.finishIndex = String(idx);

        const title = document.createElement('span');
        title.textContent = fin.name;

        const sub = document.createElement('span');
        sub.className = 'option-chip-sub';
        sub.textContent = fin.sub;

        btn.appendChild(title);
        btn.appendChild(sub);
        btn.addEventListener('click', () => {
          updateTargetNails('finish', idx);
        });
        finishWrap.appendChild(btn);
      });
    }

    // Nail Art Designs
    const designWrap = document.getElementById('design-options');
    if (designWrap) {
      DESIGNS.forEach((des, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'design-btn';
        btn.dataset.designIndex = String(idx);
        btn.textContent = des.name;
        btn.addEventListener('click', () => {
          updateTargetNails('design', idx);
        });
        designWrap.appendChild(btn);
      });
    }

    // Art Accent Colors
    const accentWrap = document.getElementById('accent-options');
    if (accentWrap) {
      ACCENT_COLORS.forEach((acc, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch-btn';
        btn.dataset.accentIndex = String(idx);
        btn.style.background = `radial-gradient(circle at 32% 28%, ${acc.light} 0%, ${acc.hex} 58%, ${acc.dark} 100%)`;
        btn.setAttribute('aria-label', acc.name);
        btn.title = acc.name;
        btn.addEventListener('click', () => {
          updateTargetNails('accent', idx);
        });
        accentWrap.appendChild(btn);
      });
    }

    // Nail selector pills
    document.querySelectorAll('.nail-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = pill.getAttribute('data-nail-target');
        if (target === 'all') {
          state.selectedTarget = 'all';
        } else {
          const parsed = Number.parseInt(target || '', 10);
          if (Number.isInteger(parsed) && parsed >= 0 && parsed < 5) {
            state.selectedTarget = parsed;
          }
        }
        syncAllUI();
      });
    });
  }

  function applyPreset(presetIdx) {
    const preset = PRESETS[presetIdx];
    if (!preset) return;
    state.shape = preset.shape;
    state.nails = preset.nails.map((n) => ({ ...n }));
    state.activePreset = presetIdx;
    syncAllUI();
    showToast(`Applied "${preset.name}" studio preset`);
  }

  function updateTargetNails(prop, value) {
    if (state.selectedTarget === 'all') {
      for (let i = 0; i < 5; i += 1) {
        state.nails[i][prop] = value;
      }
    } else {
      state.nails[state.selectedTarget][prop] = value;
    }
    state.activePreset = -1;
    syncAllUI();
  }

  function getActiveSampleNail() {
    if (state.selectedTarget === 'all') return state.nails[2]; // Middle finger representative
    return state.nails[state.selectedTarget];
  }

  function syncAllUI() {
    const sample = getActiveSampleNail();

    // Update target pills + color indicator dots
    document.querySelectorAll('.nail-pill').forEach((pill) => {
      const target = pill.getAttribute('data-nail-target');
      const isMatch =
        (target === 'all' && state.selectedTarget === 'all') ||
        (target !== 'all' && Number.parseInt(target || '-1', 10) === state.selectedTarget);
      pill.classList.toggle('is-active', isMatch);
      pill.setAttribute('aria-pressed', String(isMatch));
    });

    for (let i = 0; i < 5; i += 1) {
      const dot = document.querySelector(`[data-dot="${i}"]`);
      if (dot) {
        dot.style.backgroundColor = BASE_COLORS[state.nails[i].color].hex;
      }
    }

    // Stage editing label
    const stageLabel = document.getElementById('stage-selection-label');
    if (stageLabel) {
      stageLabel.textContent =
        state.selectedTarget === 'all'
          ? 'Editing: All 5 Nails'
          : `Editing: ${NAIL_NAMES[state.selectedTarget]} Nail`;
    }

    // Presets active state
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      const idx = Number.parseInt(btn.dataset.presetIndex || '-1', 10);
      btn.classList.toggle('is-active', idx === state.activePreset);
    });

    // Shape active state
    document.querySelectorAll('[data-shape-index]').forEach((btn) => {
      const idx = Number.parseInt(btn.dataset.shapeIndex || '-1', 10);
      btn.classList.toggle('is-active', idx === state.shape);
    });
    const shapeNameEl = document.getElementById('current-shape-name');
    if (shapeNameEl) shapeNameEl.textContent = SHAPES[state.shape].name;

    // Color active state
    document.querySelectorAll('[data-color-index]').forEach((btn) => {
      const idx = Number.parseInt(btn.dataset.colorIndex || '-1', 10);
      btn.classList.toggle('is-active', idx === sample.color);
    });
    const colorNameEl = document.getElementById('current-color-name');
    if (colorNameEl) colorNameEl.textContent = BASE_COLORS[sample.color].name;

    // Finish active state
    document.querySelectorAll('[data-finish-index]').forEach((btn) => {
      const idx = Number.parseInt(btn.dataset.finishIndex || '-1', 10);
      btn.classList.toggle('is-active', idx === sample.finish);
    });
    const finishNameEl = document.getElementById('current-finish-name');
    if (finishNameEl) finishNameEl.textContent = FINISHES[sample.finish].name;

    // Design active state
    document.querySelectorAll('[data-design-index]').forEach((btn) => {
      const idx = Number.parseInt(btn.dataset.designIndex || '-1', 10);
      btn.classList.toggle('is-active', idx === sample.design);
    });
    const designNameEl = document.getElementById('current-design-name');
    if (designNameEl) designNameEl.textContent = DESIGNS[sample.design].name;

    // Accent active state & muted hint when Solid Gel is selected
    document.querySelectorAll('[data-accent-index]').forEach((btn) => {
      const idx = Number.parseInt(btn.dataset.accentIndex || '-1', 10);
      btn.classList.toggle('is-active', idx === sample.accent);
    });
    const accentNameEl = document.getElementById('current-accent-name');
    if (accentNameEl) accentNameEl.textContent = ACCENT_COLORS[sample.accent].name;

    const accentGroup = document.getElementById('accent-group');
    if (accentGroup) {
      const anyUsesAccent =
        state.selectedTarget === 'all'
          ? state.nails.some((n) => DESIGNS[n.design].usesAccent)
          : DESIGNS[sample.design].usesAccent;
      accentGroup.classList.toggle('is-muted', !anyUsesAccent);
    }

    // Recipe summary
    const recipeEl = document.getElementById('recipe-summary');
    if (recipeEl) {
      recipeEl.textContent = buildRecipeSummary();
    }

    syncUrlHash();
  }

  function buildRecipeSummary() {
    const shapeName = SHAPES[state.shape].name;
    const uniqueColors = [...new Set(state.nails.map((n) => BASE_COLORS[n.color].name))];
    const uniqueFinishes = [...new Set(state.nails.map((n) => FINISHES[n.finish].name))];
    const uniqueDesigns = [...new Set(state.nails.map((n) => DESIGNS[n.design].name))];

    const colorStr = uniqueColors.length <= 2 ? uniqueColors.join(' & ') : `${uniqueColors[0]} + ${uniqueColors.length - 1} more`;
    const finishStr = uniqueFinishes.length === 1 ? uniqueFinishes[0] : 'Mixed Finishes';
    const artNames = uniqueDesigns.filter((d) => d !== 'Solid Gel');
    const designStr =
      artNames.length === 0
        ? 'Solid Gel'
        : artNames.length <= 2
          ? artNames.join(' + ')
          : `${artNames[0]}, ${artNames[1]} + more`;

    return `${shapeName} · ${colorStr} · ${finishStr} · ${designStr}`;
  }

  /* --------------------------------------------------------------------------
     4. Interactive Canvas Hit-Testing (Click/Tap/Hover Any Nail Directly)
     -------------------------------------------------------------------------- */
  function hitTestNail(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return -1;
    const x = ((clientX - rect.left) / rect.width) * 960;
    const y = ((clientY - rect.top) / rect.height) * 560;

    for (let i = 0; i < NAIL_LAYOUT.length; i += 1) {
      const slot = NAIL_LAYOUT[i];
      const dx = x - slot.cx;
      const dy = y - slot.cy;
      const cos = Math.cos(-slot.rot);
      const sin = Math.sin(-slot.rot);
      const lx = dx * cos - dy * sin;
      const ly = dx * sin + dy * cos;

      if (Math.abs(lx) <= slot.w * 0.62 && Math.abs(ly) <= slot.h * 0.62) {
        return i;
      }
    }
    return -1;
  }

  function bindStageInteractions() {
    const canvas = document.getElementById('nail-stage-canvas');
    if (!canvas) return;

    canvas.addEventListener('pointermove', (event) => {
      const idx = hitTestNail(canvas, event.clientX, event.clientY);
      state.hoveredNail = idx;
      canvas.style.cursor = idx >= 0 ? 'pointer' : 'default';
    });

    canvas.addEventListener('pointerleave', () => {
      state.hoveredNail = -1;
    });

    canvas.addEventListener('click', (event) => {
      const idx = hitTestNail(canvas, event.clientX, event.clientY);
      if (idx >= 0) {
        state.selectedTarget = state.selectedTarget === idx ? 'all' : idx;
        syncAllUI();
      } else if (state.selectedTarget !== 'all') {
        state.selectedTarget = 'all';
        syncAllUI();
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Action Buttons: Reset, Save High-Res PNG Card, Share & Copy Link
     -------------------------------------------------------------------------- */
  function bindActionButtons() {
    const resetBtn = document.getElementById('reset-design-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.selectedTarget = 'all';
        applyPreset(0);
      });
    }

    const saveBtn = document.getElementById('save-png-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        exportDesignCardPng();
      });
    }

    const shareBtn = document.getElementById('share-design-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        shareDesign();
      });
    }

    const copyBtn = document.getElementById('copy-link-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const shareUrl = getCurrentShareUrl();
        copyTextSafely(shareUrl);
        showToast('Custom design link copied! Share it with Kristin.');
      });
    }
  }

  function buildExportCanvas() {
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = 1400;
    exportCanvas.height = 980;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return null;

    // Background luxury gradient
    const bgGrad = ctx.createRadialGradient(700, 390, 60, 700, 490, 780);
    bgGrad.addColorStop(0, '#241d19');
    bgGrad.addColorStop(0.6, '#171311');
    bgGrad.addColorStop(1, '#110e0d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1400, 980);

    // Subtle botanical sage & gold ambient glows
    const sageGlow = ctx.createRadialGradient(240, 220, 10, 240, 220, 340);
    sageGlow.addColorStop(0, 'rgba(142, 169, 141, 0.14)');
    sageGlow.addColorStop(1, 'rgba(142, 169, 141, 0)');
    ctx.fillStyle = sageGlow;
    ctx.fillRect(0, 0, 1400, 980);

    const goldGlow = ctx.createRadialGradient(1160, 240, 10, 1160, 240, 340);
    goldGlow.addColorStop(0, 'rgba(210, 178, 127, 0.14)');
    goldGlow.addColorStop(1, 'rgba(210, 178, 127, 0)');
    ctx.fillStyle = goldGlow;
    ctx.fillRect(0, 0, 1400, 980);

    // Outer hairline frame
    ctx.strokeStyle = 'rgba(210, 178, 127, 0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, 1336, 916);

    // Header diamond brand mark
    ctx.save();
    ctx.translate(700, 82);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = '#d2b27f';
    ctx.lineWidth = 2;
    ctx.strokeRect(-9, -9, 18, 18);
    ctx.fillStyle = '#8ea98d';
    ctx.fillRect(-4, -4, 8, 8);
    ctx.restore();

    // Brand Title
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8ea98d';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('CUSTOM GEL SET DESIGN', 700, 126);

    ctx.fillStyle = '#f7f2ea';
    ctx.font = '700 44px "Playfair Display", Georgia, serif';
    ctx.fillText('Coffin Nails', 700, 176);

    // Render the 5 nails centered cleanly
    ctx.save();
    ctx.translate(104, 180);
    ctx.scale(1.24, 1.24);
    renderStudioNails(ctx, 960, 560, { exportMode: true, phase: 0.45 });
    ctx.restore();

    // Bottom Recipe Panel
    ctx.fillStyle = 'rgba(17, 14, 13, 0.72)';
    ctx.fillRect(72, 792, 1256, 122);
    ctx.strokeStyle = 'rgba(210, 178, 127, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(72, 792, 1256, 122);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#d2b27f';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('DESIGN RECIPE', 700, 826);

    ctx.fillStyle = '#f7f2ea';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(buildRecipeSummary(), 700, 860);

    ctx.fillStyle = '#9c9082';
    ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Kristin Tackett  ·  Kingsport, TN  ·  @coffin.nails84  ·  trial87.github.io/coffin-nails', 700, 894);

    return exportCanvas;
  }

  function exportDesignCardPng() {
    const exportCanvas = buildExportCanvas();
    if (!exportCanvas) {
      showToast('Could not generate image on this device.');
      return;
    }

    try {
      const dataUrl = exportCanvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `coffin-nails-custom-set-${SHAPES[state.shape].id}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Saved your Coffin Nails PNG design card!');
    } catch (_) {
      showToast('Please open in Safari or Chrome to download the PNG card.');
    }
  }

  async function shareDesign() {
    const shareUrl = getCurrentShareUrl();
    const summary = buildRecipeSummary();

    if (typeof navigator.share === 'function') {
      // Attempt sharing the rendered PNG card alongside the link if supported
      try {
        const exportCanvas = buildExportCanvas();
        if (exportCanvas && typeof exportCanvas.toBlob === 'function') {
          const blob = await new Promise((resolve) => exportCanvas.toBlob(resolve, 'image/png'));
          if (blob && typeof File === 'function') {
            const file = new File([blob], 'coffin-nails-design.png', { type: 'image/png' });
            const sharePayload = {
              title: 'My Custom Coffin Nails Gel Set',
              text: `${summary} — designed on Coffin Nails`,
              url: shareUrl,
              files: [file],
            };
            if (typeof navigator.canShare === 'function' && navigator.canShare(sharePayload)) {
              await navigator.share(sharePayload);
              showToast('Design shared!');
              return;
            }
          }
        }

        await navigator.share({
          title: 'My Custom Coffin Nails Gel Set',
          text: `${summary} — designed on Coffin Nails`,
          url: shareUrl,
        });
        showToast('Design link shared!');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    copyTextSafely(shareUrl);
    showToast('Design link copied! Paste in a message or Instagram to share.');
  }

  function copyTextSafely(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
    } catch (_) {
      // Ignore
    }
    document.body.removeChild(area);
  }

  /* --------------------------------------------------------------------------
     6. High-Craft 60fps Canvas Nail Rendering Engine
     -------------------------------------------------------------------------- */
  function startRenderLoop() {
    const canvas = document.getElementById('nail-stage-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frame = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(320, Math.round(rect.width * dpr));
      const targetH = Math.max(200, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      // Smoothly interpolate per-nail hover/selection lift
      for (let i = 0; i < 5; i += 1) {
        const isSelected = state.selectedTarget === i;
        const isHovered = state.hoveredNail === i;
        const targetLift = isSelected ? 12 : isHovered ? 7 : 0;
        animState.lifts[i] += (targetLift - animState.lifts[i]) * 0.16;
      }

      if (!animState.reducedMotion) {
        animState.shimmerPhase = (animState.shimmerPhase + 0.008) % (Math.PI * 2);
      }

      ctx.save();
      ctx.setTransform(targetW / 960, 0, 0, targetH / 560, 0, 0);
      ctx.clearRect(0, 0, 960, 560);
      renderStudioNails(ctx, 960, 560, {
        exportMode: false,
        phase: (Math.sin(animState.shimmerPhase) + 1) * 0.5,
      });
      ctx.restore();

      window.requestAnimationFrame(frame);
    };

    window.requestAnimationFrame(frame);
  }

  function renderStudioNails(ctx, stageW, stageH, opts) {
    const exportMode = Boolean(opts && opts.exportMode);
    const phase = opts ? opts.phase : 0.5;

    // Subtle luxury studio tray arc behind fingers
    const cushionGrad = ctx.createRadialGradient(stageW * 0.5, stageH * 0.86, 40, stageW * 0.5, stageH * 0.78, 420);
    cushionGrad.addColorStop(0, 'rgba(210, 178, 127, 0.12)');
    cushionGrad.addColorStop(0.55, 'rgba(38, 32, 28, 0.45)');
    cushionGrad.addColorStop(1, 'rgba(17, 14, 13, 0)');
    ctx.fillStyle = cushionGrad;
    ctx.beginPath();
    ctx.ellipse(stageW * 0.5, stageH * 0.85, 420, 175, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle horizontal gold hairline accent
    ctx.strokeStyle = 'rgba(210, 178, 127, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(70, stageH - 42);
    ctx.lineTo(stageW - 70, stageH - 42);
    ctx.stroke();

    for (let i = 0; i < 5; i += 1) {
      const slot = NAIL_LAYOUT[i];
      const nail = state.nails[i];
      const lift = exportMode ? 0 : animState.lifts[i];
      const isSelected = !exportMode && state.selectedTarget === i;
      const isHovered = !exportMode && state.hoveredNail === i;

      ctx.save();
      ctx.translate(slot.cx, slot.cy - lift);
      ctx.rotate(slot.rot);

      // Soft studio fingertip pedestal beneath nail
      drawFingerPedestal(ctx, slot.w, slot.h);

      // Selection or hover champagne aura
      if (isSelected || isHovered) {
        ctx.save();
        buildNailPath(ctx, slot.w + 10, slot.h + 10, state.shape);
        ctx.strokeStyle = isSelected ? '#e6cca0' : 'rgba(210, 178, 127, 0.55)';
        ctx.lineWidth = isSelected ? 2.5 : 1.5;
        ctx.shadowColor = isSelected ? 'rgba(210, 178, 127, 0.65)' : 'rgba(210, 178, 127, 0.35)';
        ctx.shadowBlur = isSelected ? 18 : 10;
        ctx.stroke();
        ctx.restore();
      }

      // Drop shadow under sculpted nail
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 12;
      buildNailPath(ctx, slot.w, slot.h, state.shape);
      ctx.fillStyle = BASE_COLORS[nail.color].dark;
      ctx.fill();
      ctx.restore();

      // Clipped nail interior: base gel + finish + art + specular top coat
      ctx.save();
      buildNailPath(ctx, slot.w, slot.h, state.shape);
      ctx.clip();

      drawBaseGel(ctx, slot.w, slot.h, BASE_COLORS[nail.color]);
      drawFinishUnderlay(ctx, slot.w, slot.h, FINISHES[nail.finish].id, BASE_COLORS[nail.color], phase);
      drawNailArt(ctx, slot.w, slot.h, DESIGNS[nail.design].id, ACCENT_COLORS[nail.accent], BASE_COLORS[nail.color]);
      drawTopCoatLighting(ctx, slot.w, slot.h, FINISHES[nail.finish].id);

      ctx.restore();

      // Subtle sculpted rim highlight
      ctx.save();
      buildNailPath(ctx, slot.w, slot.h, state.shape);
      ctx.strokeStyle = 'rgba(255, 250, 242, 0.22)';
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // Minimal finger caption below nail
      ctx.fillStyle = isSelected ? '#e6cca0' : 'rgba(206, 196, 183, 0.65)';
      ctx.font = `${isSelected ? '700' : '600'} 12px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(NAIL_NAMES[i].toUpperCase(), 0, slot.h * 0.5 + 48);

      ctx.restore();
    }
  }

  function drawFingerPedestal(ctx, w, h) {
    const fw = w * 1.18;
    const topY = h * 0.04;
    const botY = h * 0.92;
    const grad = ctx.createLinearGradient(-fw * 0.5, 0, fw * 0.5, 0);
    grad.addColorStop(0, '#2a211d');
    grad.addColorStop(0.35, '#463730');
    grad.addColorStop(0.55, '#514038');
    grad.addColorStop(1, '#241c19');

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-fw * 0.5, botY);
    ctx.lineTo(-fw * 0.48, topY + 28);
    ctx.quadraticCurveTo(0, topY - 12, fw * 0.48, topY + 28);
    ctx.lineTo(fw * 0.5, botY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Fade softly into dark velvet studio bottom
    const fadeGrad = ctx.createLinearGradient(0, h * 0.48, 0, botY);
    fadeGrad.addColorStop(0, 'rgba(20, 16, 15, 0)');
    fadeGrad.addColorStop(1, 'rgba(20, 16, 15, 0.95)');
    ctx.fillStyle = fadeGrad;
    ctx.fill();
    ctx.restore();
  }

  function buildNailPath(ctx, w, h, shapeIndex) {
    const hw = w * 0.5;
    const hh = h * 0.5;
    ctx.beginPath();

    if (shapeIndex === 0) {
      // Coffin / Ballerina: rounded cuticle base, tapered flat-softened tip
      const tipW = hw * 0.56;
      ctx.moveTo(-tipW, -hh);
      ctx.lineTo(tipW, -hh);
      ctx.quadraticCurveTo(tipW + 4, -hh, tipW + 6, -hh + 10);
      ctx.bezierCurveTo(hw * 0.92, -hh * 0.35, hw, hh * 0.25, hw * 0.92, hh * 0.65);
      ctx.bezierCurveTo(hw * 0.84, hh * 0.94, hw * 0.38, hh, 0, hh);
      ctx.bezierCurveTo(-hw * 0.38, hh, -hw * 0.84, hh * 0.94, -hw * 0.92, hh * 0.65);
      ctx.bezierCurveTo(-hw, hh * 0.25, -hw * 0.92, -hh * 0.35, -tipW - 6, -hh + 10);
      ctx.quadraticCurveTo(-tipW - 4, -hh, -tipW, -hh);
    } else if (shapeIndex === 1) {
      // Almond: smooth tapered oval tip
      ctx.moveTo(0, -hh);
      ctx.bezierCurveTo(hw * 0.58, -hh * 0.9, hw * 0.98, -hh * 0.2, hw * 0.94, hh * 0.55);
      ctx.bezierCurveTo(hw * 0.88, hh * 0.92, hw * 0.42, hh, 0, hh);
      ctx.bezierCurveTo(-hw * 0.42, hh, -hw * 0.88, hh * 0.92, -hw * 0.94, hh * 0.55);
      ctx.bezierCurveTo(-hw * 0.98, -hh * 0.2, -hw * 0.58, -hh * 0.9, 0, -hh);
    } else if (shapeIndex === 2) {
      // Square: crisp side walls & gently softened corners
      const r = 9;
      ctx.moveTo(-hw + r, -hh);
      ctx.lineTo(hw - r, -hh);
      ctx.quadraticCurveTo(hw, -hh, hw, -hh + r);
      ctx.lineTo(hw * 0.96, hh * 0.62);
      ctx.bezierCurveTo(hw * 0.92, hh * 0.94, hw * 0.42, hh, 0, hh);
      ctx.bezierCurveTo(-hw * 0.42, hh, -hw * 0.92, hh * 0.94, -hw * 0.96, hh * 0.62);
      ctx.lineTo(-hw, -hh + r);
      ctx.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
    } else {
      // Short Oval: compact refined silhouette
      const sh = hh * 0.82;
      ctx.moveTo(0, -sh + 14);
      ctx.bezierCurveTo(hw * 0.78, -sh + 14, hw * 0.98, -sh * 0.15, hw * 0.95, hh * 0.58);
      ctx.bezierCurveTo(hw * 0.9, hh * 0.94, hw * 0.42, hh, 0, hh);
      ctx.bezierCurveTo(-hw * 0.42, hh, -hw * 0.9, hh * 0.94, -hw * 0.95, hh * 0.58);
      ctx.bezierCurveTo(-hw * 0.98, -sh * 0.15, -hw * 0.78, -sh + 14, 0, -sh + 14);
    }
    ctx.closePath();
  }

  function drawBaseGel(ctx, w, h, color) {
    // 3D cylindrical gel shading
    const grad = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
    grad.addColorStop(0, color.dark);
    grad.addColorStop(0.24, color.hex);
    grad.addColorStop(0.46, color.light);
    grad.addColorStop(0.74, color.hex);
    grad.addColorStop(1, color.dark);
    ctx.fillStyle = grad;
    ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);

    // Subtle cuticle depth shading
    const cutGrad = ctx.createLinearGradient(0, h * 0.5, 0, -h * 0.1);
    cutGrad.addColorStop(0, 'rgba(0, 0, 0, 0.24)');
    cutGrad.addColorStop(0.45, 'rgba(0, 0, 0, 0.04)');
    cutGrad.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
    ctx.fillStyle = cutGrad;
    ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);
  }

  function drawFinishUnderlay(ctx, w, h, finishId, baseColor, phase) {
    if (finishId === 'cateye') {
      // Diagonal velvet magnetic shimmer band
      const shift = (phase - 0.5) * 26;
      const catGrad = ctx.createLinearGradient(-w * 0.55, -h * 0.45 + shift, w * 0.55, h * 0.35 + shift);
      catGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      catGrad.addColorStop(0.32, 'rgba(255, 245, 232, 0.12)');
      catGrad.addColorStop(0.5, 'rgba(255, 250, 242, 0.48)');
      catGrad.addColorStop(0.68, 'rgba(210, 178, 127, 0.18)');
      catGrad.addColorStop(1, 'rgba(0, 0, 0, 0.16)');
      ctx.fillStyle = catGrad;
      ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);

      // Fine magnetic micro-sparkles
      ctx.fillStyle = 'rgba(255, 252, 245, 0.45)';
      const dots = [
        [-0.22, -0.18], [-0.08, -0.05], [0.12, 0.06], [0.24, 0.18],
        [-0.14, 0.14], [0.05, -0.22], [0.18, -0.08], [-0.26, 0.04],
      ];
      dots.forEach(([dx, dy], idx) => {
        const r = idx % 2 === 0 ? 1.4 : 0.9;
        ctx.beginPath();
        ctx.arc(dx * w, dy * h + shift * 0.25, r, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (finishId === 'chrome') {
      // Glazed pearl chrome iridescence
      const chromeGrad = ctx.createLinearGradient(-w * 0.5, -h * 0.5, w * 0.5, h * 0.5);
      chromeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
      chromeGrad.addColorStop(0.3, 'rgba(232, 214, 248, 0.24)');
      chromeGrad.addColorStop(0.52, 'rgba(255, 244, 224, 0.46)');
      chromeGrad.addColorStop(0.78, 'rgba(182, 214, 230, 0.22)');
      chromeGrad.addColorStop(1, 'rgba(255, 255, 255, 0.34)');
      ctx.fillStyle = chromeGrad;
      ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);
    } else if (finishId === 'matte') {
      // Soft velvety satin diffusion
      const matteGrad = ctx.createRadialGradient(-w * 0.1, -h * 0.15, 6, 0, 0, h * 0.65);
      matteGrad.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
      matteGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.02)');
      matteGrad.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
      ctx.fillStyle = matteGrad;
      ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);
    }
    void baseColor;
  }

  function drawNailArt(ctx, w, h, designId, accent, baseColor) {
    if (designId === 'solid') return;

    ctx.save();
    if (designId === 'metallic-tips') {
      // Sculpted molten chrome tip (inspired by Hero set)
      const tipGrad = ctx.createLinearGradient(-w * 0.4, -h * 0.52, w * 0.4, -h * 0.18);
      tipGrad.addColorStop(0, accent.dark);
      tipGrad.addColorStop(0.35, accent.light);
      tipGrad.addColorStop(0.65, accent.hex);
      tipGrad.addColorStop(1, accent.dark);

      ctx.fillStyle = tipGrad;
      ctx.beginPath();
      ctx.moveTo(-w * 0.6, -h * 0.6);
      ctx.lineTo(w * 0.6, -h * 0.6);
      ctx.lineTo(w * 0.6, -h * 0.28);
      ctx.bezierCurveTo(w * 0.28, -h * 0.18, -w * 0.28, -h * 0.18, -w * 0.6, -h * 0.28);
      ctx.closePath();
      ctx.fill();

      // Delicate molten highlight line along edge
      ctx.strokeStyle = accent.light;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-w * 0.45, -h * 0.26);
      ctx.bezierCurveTo(-w * 0.16, -h * 0.18, w * 0.16, -h * 0.18, w * 0.45, -h * 0.26);
      ctx.stroke();
    } else if (designId === 'flames') {
      // Layered retro flames climbing upward
      const flameGrad = ctx.createLinearGradient(0, h * 0.5, 0, -h * 0.35);
      flameGrad.addColorStop(0, accent.dark);
      flameGrad.addColorStop(0.55, accent.hex);
      flameGrad.addColorStop(1, accent.light);
      ctx.fillStyle = flameGrad;

      ctx.beginPath();
      ctx.moveTo(-w * 0.55, h * 0.55);
      ctx.lineTo(-w * 0.45, -h * 0.05);
      ctx.quadraticCurveTo(-w * 0.34, -h * 0.28, -w * 0.22, 0.05 * h);
      ctx.quadraticCurveTo(-w * 0.06, -h * 0.44, 0.04 * w, -h * 0.36);
      ctx.quadraticCurveTo(w * 0.06, -h * 0.06, w * 0.18, -h * 0.18);
      ctx.quadraticCurveTo(w * 0.34, -h * 0.34, w * 0.36, h * 0.06);
      ctx.lineTo(w * 0.55, h * 0.55);
      ctx.closePath();
      ctx.fill();

      // Inner bright tongue
      ctx.fillStyle = 'rgba(255, 245, 224, 0.32)';
      ctx.beginPath();
      ctx.moveTo(-w * 0.28, h * 0.52);
      ctx.quadraticCurveTo(-w * 0.04, -h * 0.16, w * 0.06, h * 0.08);
      ctx.quadraticCurveTo(w * 0.18, -h * 0.06, w * 0.28, h * 0.52);
      ctx.closePath();
      ctx.fill();
    } else if (designId === 'cherries') {
      // Twin glossy cherries + stems + sage leaf
      const drawCherryPair = (ox, oy, scale) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.scale(scale, scale);

        // Stems
        ctx.strokeStyle = '#6f946d';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-11, 8);
        ctx.quadraticCurveTo(-8, -14, 2, -24);
        ctx.moveTo(11, 11);
        ctx.quadraticCurveTo(10, -10, 2, -24);
        ctx.stroke();

        // Leaf
        ctx.fillStyle = '#8ea98d';
        ctx.beginPath();
        ctx.ellipse(10, -21, 9, 4.2, -0.35, 0, Math.PI * 2);
        ctx.fill();

        // Two cherries
        [[-11, 12], [11, 15]].forEach(([cx, cy]) => {
          const cGrad = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, 11);
          cGrad.addColorStop(0, accent.light);
          cGrad.addColorStop(0.5, accent.hex);
          cGrad.addColorStop(1, accent.dark);
          ctx.fillStyle = cGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, 10.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.beginPath();
          ctx.arc(cx - 3.5, cy - 3.5, 2.3, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      };

      drawCherryPair(-w * 0.04, -h * 0.05, 0.98);
      drawCherryPair(w * 0.06, h * 0.28, 0.72);
    } else if (designId === 'checkerboard') {
      // Crisp retro checkerboard pattern
      const cell = Math.max(13, Math.round(w / 5.2));
      ctx.fillStyle = accent.hex;
      ctx.globalAlpha = 0.88;
      for (let row = -8; row <= 8; row += 1) {
        for (let col = -4; col <= 4; col += 1) {
          if ((row + col) % 2 === 0) {
            ctx.fillRect(col * cell - cell * 0.5, row * cell - cell * 0.5, cell, cell);
          }
        }
      }
      ctx.globalAlpha = 1;
    } else if (designId === 'pinstripes') {
      // Ultra-clean luxury pinstripes
      const count = 5;
      const gap = w / (count + 1);
      ctx.strokeStyle = accent.hex;
      ctx.lineWidth = 2.4;
      for (let i = 1; i <= count; i += 1) {
        const x = -w * 0.5 + i * gap;
        ctx.beginPath();
        ctx.moveTo(x, -h * 0.55);
        ctx.lineTo(x, h * 0.55);
        ctx.stroke();
      }
    } else if (designId === 'polka-dots') {
      // Playful luxury staggered polka dots
      const spacingX = w * 0.28;
      const spacingY = h * 0.16;
      for (let row = -3; row <= 3; row += 1) {
        const offsetX = row % 2 === 0 ? 0 : spacingX * 0.5;
        for (let col = -2; col <= 2; col += 1) {
          const px = col * spacingX + offsetX;
          const py = row * spacingY;
          ctx.fillStyle = accent.hex;
          ctx.beginPath();
          ctx.arc(px, py, 5.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.beginPath();
          ctx.arc(px - 1.5, py - 1.5, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (designId === 'pearl-flower') {
      // Sculpted 3D 5-petal raised flowers with pearl centers
      const drawBloom = (cx, cy, r) => {
        ctx.save();
        ctx.translate(cx, cy);
        for (let p = 0; p < 5; p += 1) {
          const ang = (p * Math.PI * 2) / 5 - Math.PI / 2;
          const px = Math.cos(ang) * r * 0.85;
          const py = Math.sin(ang) * r * 0.85;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(ang);
          ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 2;
          const pGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, r * 0.72);
          pGrad.addColorStop(0, accent.light);
          pGrad.addColorStop(0.65, accent.hex);
          pGrad.addColorStop(1, accent.dark);
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 0.68, r * 0.44, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        // Center gold/pearl bead
        const beadGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, r * 0.42);
        beadGrad.addColorStop(0, '#fffaf0');
        beadGrad.addColorStop(0.6, '#e2c38b');
        beadGrad.addColorStop(1, '#9e7d43');
        ctx.fillStyle = beadGrad;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      drawBloom(-w * 0.08, -h * 0.1, 14);
      drawBloom(w * 0.14, h * 0.18, 11);
      // Companion tiny pearls
      ctx.fillStyle = '#f8f4ee';
      [
        [w * 0.16, -h * 0.26, 3],
        [-w * 0.22, h * 0.14, 2.8],
        [-w * 0.02, h * 0.34, 2.5],
      ].forEach(([bx, by, br]) => {
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (designId === 'botanical') {
      // Delicate botanical leafy sprig + wildflower buds
      ctx.strokeStyle = accent.hex;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-w * 0.14, h * 0.42);
      ctx.bezierCurveTo(-w * 0.22, h * 0.05, w * 0.18, -h * 0.06, w * 0.06, -h * 0.36);
      ctx.stroke();

      const leaves = [
        [-w * 0.14, h * 0.24, -0.7, 11],
        [-w * 0.04, h * 0.12, 0.65, 11],
        [-w * 0.04, -h * 0.02, -0.65, 10],
        [w * 0.1, -h * 0.12, 0.6, 10],
        [w * 0.02, -h * 0.24, -0.5, 9],
      ];
      leaves.forEach(([lx, ly, rot, len]) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.fillStyle = accent.hex;
        ctx.beginPath();
        ctx.ellipse(len * 0.55, 0, len * 0.6, len * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Tiny gold/light flower bud at tip
      ctx.fillStyle = accent.light;
      ctx.beginPath();
      ctx.arc(w * 0.06, -h * 0.37, 4.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (designId === 'starfish') {
      // Coastal sculpted starfish + tiny ocean pearls
      ctx.save();
      ctx.translate(0, -h * 0.02);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.32)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;

      const sGrad = ctx.createRadialGradient(-4, -4, 2, 0, 0, 32);
      sGrad.addColorStop(0, accent.light);
      sGrad.addColorStop(0.55, accent.hex);
      sGrad.addColorStop(1, accent.dark);
      ctx.fillStyle = sGrad;

      ctx.beginPath();
      for (let i = 0; i < 10; i += 1) {
        const radius = i % 2 === 0 ? 28 : 11;
        const angle = (i * Math.PI) / 5 - Math.PI / 2;
        const sx = Math.cos(angle) * radius;
        const sy = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();

      // Texture dots along starfish arms
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 252, 244, 0.72)';
      for (let arm = 0; arm < 5; arm += 1) {
        const ang = (arm * Math.PI * 2) / 5 - Math.PI / 2;
        [9, 16, 22].forEach((dist) => {
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * dist, Math.sin(ang) * dist, 1.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();

      // Companion sea pearls
      ctx.fillStyle = '#f8f4ee';
      [
        [-w * 0.2, -h * 0.28, 3.2],
        [w * 0.22, h * 0.22, 3.6],
        [-w * 0.14, h * 0.28, 2.4],
      ].forEach(([px, py, pr]) => {
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (designId === 'gold-flakes') {
      // Organic metallic foil leaf shards
      const shards = [
        [-0.24, -0.32, 13, 7, 0.4],
        [0.14, -0.24, 15, 8, -0.5],
        [-0.08, -0.1, 18, 9, 0.25],
        [0.2, 0.04, 12, 7, 0.8],
        [-0.22, 0.14, 16, 8, -0.3],
        [0.06, 0.24, 14, 7, 0.55],
        [-0.02, -0.38, 9, 5, -0.7],
        [0.18, 0.34, 10, 6, 0.2],
      ];
      shards.forEach(([sx, sy, sw, sh, rot], idx) => {
        ctx.save();
        ctx.translate(sx * w, sy * h);
        ctx.rotate(rot);
        ctx.fillStyle = idx % 2 === 0 ? accent.light : accent.hex;
        ctx.beginPath();
        ctx.moveTo(-sw * 0.5, -sh * 0.2);
        ctx.lineTo(0, -sh * 0.55);
        ctx.lineTo(sw * 0.5, -sh * 0.1);
        ctx.lineTo(sw * 0.25, sh * 0.5);
        ctx.lineTo(-sw * 0.4, sh * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    } else if (designId === 'snowflake') {
      // Crisp 6-point winter crystal + tiny snow dots
      const drawFlake = (cx, cy, r) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = accent.hex;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i += 1) {
          ctx.save();
          ctx.rotate((i * Math.PI) / 3);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r);
          ctx.moveTo(0, -r * 0.58);
          ctx.lineTo(-r * 0.25, -r * 0.78);
          ctx.moveTo(0, -r * 0.58);
          ctx.lineTo(r * 0.25, -r * 0.78);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      };

      drawFlake(0, -h * 0.08, 22);
      drawFlake(-w * 0.16, h * 0.24, 12);
      ctx.fillStyle = accent.light;
      [
        [w * 0.22, -h * 0.26, 2.6],
        [-w * 0.24, -h * 0.22, 2.2],
        [w * 0.2, h * 0.26, 2.8],
        [w * 0.04, h * 0.34, 2],
      ].forEach(([dx, dy, dr]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
    void baseColor;
  }

  function drawTopCoatLighting(ctx, w, h, finishId) {
    if (finishId === 'matte') {
      // Subtle edge softness only for matte top coat
      const edgeShadow = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      edgeShadow.addColorStop(0, 'rgba(0, 0, 0, 0.22)');
      edgeShadow.addColorStop(0.18, 'rgba(0, 0, 0, 0)');
      edgeShadow.addColorStop(0.82, 'rgba(0, 0, 0, 0)');
      edgeShadow.addColorStop(1, 'rgba(0, 0, 0, 0.24)');
      ctx.fillStyle = edgeShadow;
      ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);
      return;
    }

    // Liquid-glass primary specular highlight streak down left apex
    ctx.save();
    const glossGrad = ctx.createLinearGradient(-w * 0.26, -h * 0.42, -w * 0.04, h * 0.32);
    glossGrad.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
    glossGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.18)');
    glossGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glossGrad;
    ctx.beginPath();
    ctx.ellipse(-w * 0.2, -h * 0.06, w * 0.11, h * 0.36, -0.06, 0, Math.PI * 2);
    ctx.fill();

    // Secondary crisp right-edge rim catchlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.ellipse(w * 0.31, -h * 0.04, w * 0.045, h * 0.3, 0.06, 0, Math.PI * 2);
    ctx.fill();

    // Subtle tip gleam
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.41, w * 0.2, h * 0.03, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     7. Toast Helper
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3400);
  }
})();
