// =====================================================================
//  Yifan Portfolio — Interactions Layer
//  Implements 10 interactive modules:
//    1. Number rolling animation
//    2. Dark / light mode toggle
//    3. Scroll progress bar
//    4. Viewport entry animation
//    5. Philosophy hover reveal
//    6. Cursor follower
//    7. Hero typewriter effect
//    8. Mini nav map
//    9. Click ripple effect
//   10. Channel mix data visualization
// =====================================================================

(function () {
  'use strict';

  // -------------------------------------------------------------------
  // 0. Utility: respect prefers-reduced-motion
  // -------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = prefersReducedMotion ? 0 : 1; // motion multiplier (0 = disabled)

  // -------------------------------------------------------------------
  // 1. Number rolling animation
  // -------------------------------------------------------------------
  function animateNumber(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const targetText = el.textContent.trim();
    // Try to extract a number
    const match = targetText.match(/^([^0-9]*?)([0-9.,~]+)(.*)$/);
    if (!match) return;

    const prefix = match[1] || '';
    const numericPart = match[2];
    const suffix = match[3] || '';

    // Skip very small / non-animatable values
    const isNegotiable = numericPart.includes(',') || numericPart.includes('~');
    const cleanedNumber = numericPart.replace(/[,~]/g, '');
    const hasDecimal = cleanedNumber.includes('.');
    const targetValue = parseFloat(cleanedNumber);
    if (isNaN(targetValue)) return;

    // For values like "1,700" keep the comma formatting on display
    const preserveFormat = (val) => {
      let str = hasDecimal ? val.toFixed(1) : Math.round(val).toString();
      // Re-insert thousands separator
      const intPart = str.split('.')[0];
      const decPart = str.split('.')[1];
      const intWithCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return decPart ? intWithCommas + '.' + decPart : intWithCommas;
    };

    const duration = 1400 * R;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      const current = targetValue * eased;
      el.textContent = prefix + preserveFormat(current) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = targetText; // snap to exact original
    }
    requestAnimationFrame(tick);
  }

  // -------------------------------------------------------------------
  // 2. Dark / light mode toggle (with localStorage persistence + animation)
  // -------------------------------------------------------------------
  function initTheme() {
    const stored = localStorage.getItem('yifan-theme');
    // Default to DARK first visit (premium feel, partner/investor aesthetic)
    const initial = stored || 'dark';
    document.documentElement.classList.toggle('dark', initial === 'dark');

    // Add toggle button (bigger, more visible, with label and animation)
    const btn = document.createElement('button');
    btn.id = 'theme-toggle';
    btn.setAttribute('aria-label', 'Toggle theme');
    btn.setAttribute('title', 'Toggle dark/light mode');
    btn.className = 'theme-toggle';
    btn.innerHTML = `
      <span class="theme-icon-wrap">
        <span class="theme-sun" aria-hidden="true">☀</span>
        <span class="theme-moon" aria-hidden="true">☾</span>
      </span>
      <span class="theme-label"></span>
      <span class="theme-pulse" aria-hidden="true"></span>
    `;
    document.body.appendChild(btn);

    const updateLabel = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const labelEl = btn.querySelector('.theme-label');
      if (labelEl) labelEl.textContent = isDark ? 'DARK' : 'LIGHT';
    };
    updateLabel();

    btn.addEventListener('click', () => {
      // Add transition class for smooth animation
      document.documentElement.classList.add('theme-transitioning');
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('yifan-theme', isDark ? 'dark' : 'light');
      updateLabel();
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 400);
    });
  }

  // -------------------------------------------------------------------
  // 3. Scroll progress bar
  // -------------------------------------------------------------------
  function initProgressBar() {
    const bar = document.createElement('div');
    bar.id = 'scroll-progress';
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);

    let ticking = false;
    function update() {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrolled))})`;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  // -------------------------------------------------------------------
  // 4. Viewport entry animation (fade + rise) + wipe reveal for images
  // -------------------------------------------------------------------
  function initRevealAnimations() {
    const candidates = document.querySelectorAll('[data-reveal]');
    if (!candidates.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

    candidates.forEach((el) => observer.observe(el));
  }

  function initHeroAnimation() {
    // For the hero title, start the reveal animation as soon as it enters
    const heroTitle = document.querySelector('h1[data-typewriter]');
    if (!heroTitle) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-hero-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0 });
    observer.observe(heroTitle);
  }

  function initWipeReveal() {
    const wipeEls = document.querySelectorAll('[data-wipe-reveal]');
    if (!wipeEls.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fromLeft = entry.target.hasAttribute('data-wipe-from-left');
          setTimeout(() => {
            entry.target.classList.add('is-wiped');
            if (fromLeft) entry.target.classList.add('is-wiped-from-left');
          }, 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    wipeEls.forEach((el) => observer.observe(el));
  }

  // -------------------------------------------------------------------
  // 5. Philosophy hover reveal
  // -------------------------------------------------------------------
  function initPhilosophyReveal() {
    const items = document.querySelectorAll('[data-philosophy-item]');
    items.forEach((item) => {
      const detail = item.querySelector('[data-philosophy-detail]');
      if (!detail) return;
      item.addEventListener('mouseenter', () => {
        item.classList.add('is-active');
        const h = detail.scrollHeight;
        detail.style.maxHeight = h + 'px';
        detail.style.opacity = '1';
      });
      item.addEventListener('mouseleave', () => {
        item.classList.remove('is-active');
        detail.style.maxHeight = '0px';
        detail.style.opacity = '0';
      });
      // Touch / keyboard
      item.addEventListener('click', () => {
        const isActive = item.classList.toggle('is-active');
        if (isActive) {
          const h = detail.scrollHeight;
          detail.style.maxHeight = h + 'px';
          detail.style.opacity = '1';
        } else {
          detail.style.maxHeight = '0px';
          detail.style.opacity = '0';
        }
      });
    });
  }

  // -------------------------------------------------------------------
  // 6. Cursor follower
  // -------------------------------------------------------------------
  function initCursorFollower() {
    // Skip on touch / coarse pointers
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = document.createElement('div');
    cursor.className = 'cursor-follower';
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    let mx = 0, my = 0; // mouse
    let fx = 0, fy = 0; // follower
    let dx = 0, dy = 0; // dot
    let raf = null;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.left = mx + 'px';
      cursorDot.style.top = my + 'px';
      if (!raf) loop();
    });

    function loop() {
      fx += (mx - fx) * 0.12 * R;
      fy += (my - fy) * 0.12 * R;
      cursor.style.transform = `translate(${fx}px, ${fy}px)`;
      if (Math.abs(mx - fx) > 0.1 || Math.abs(my - fy) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    }

    // Hover state for interactive elements
    const interactive = 'a, button, [data-philosophy-item], [role="button"]';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactive)) cursor.classList.add('is-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactive)) cursor.classList.remove('is-hover');
    });
  }

  // -------------------------------------------------------------------
  // 7. Hero typewriter effect
  // -------------------------------------------------------------------
  function initTypewriter() {
    const target = document.querySelector('[data-typewriter]');
    if (!target) return;

    // Get the current text and split into lines
    const fullText = target.textContent;
    // Keep full text visible by default; only animate if motion is allowed
    target.classList.add('typewriter-cursor');
    if (!R) {
      // Reduced motion: just keep the text as-is
      return;
    }
    const lines = fullText.split('\n').filter(l => l.trim().length > 0);
    target.textContent = '';

    let lineIdx = 0;
    let charIdx = 0;
    let currentLine = '';

    function tick() {
      if (lineIdx >= lines.length) {
        // Hold final state, then maybe restart after long pause
        setTimeout(() => {
          if (!prefersReducedMotion) {
            lineIdx = 0;
            charIdx = 0;
            currentLine = '';
            target.textContent = '';
            tick();
          }
        }, 6000);
        return;
      }
      const line = lines[lineIdx];
      if (charIdx < line.length) {
        currentLine += line[charIdx];
        target.textContent = lines.slice(0, lineIdx).concat([currentLine]).join('\n');
        charIdx++;
        // Faster typing — 25ms per char base
        setTimeout(tick, 25 * R + 10);
      } else {
        lineIdx++;
        charIdx = 0;
        currentLine = '';
        setTimeout(tick, 200);
      }
    }
    if (R > 0) {
      setTimeout(tick, 200);
    } else {
      target.textContent = fullText;
    }
  }

  // -------------------------------------------------------------------
  // 8. Mini nav map (right side, current section indicator)
  // -------------------------------------------------------------------
  function initMiniNav() {
    const sections = [
      { id: 'now', label: { zh: '现在', en: 'NOW', es: 'AHORA' } },
      { id: 'ventures', label: { zh: '事业', en: 'WORK', es: 'PROY' } },
      { id: 'metrics', label: { zh: '数据', en: 'NUMS', es: 'DATOS' } },
      { id: 'philosophy', label: { zh: '原则', en: 'RULES', es: 'REGLAS' } },
      { id: 'systems', label: { zh: '系统', en: 'SYSTEMS', es: 'SIST' } },
      { id: 'contact', label: { zh: '联系', en: 'TALK', es: 'CONTACTO' } }
    ];
    const locale = (document.documentElement.lang || 'zh').toLowerCase();
    const langKey = ['zh', 'en', 'es'].includes(locale) ? locale : 'zh';

    const nav = document.createElement('nav');
    nav.className = 'mini-nav';
    nav.setAttribute('aria-label', 'Section navigation');
    nav.innerHTML = sections.map(s => `
      <a href="#${s.id}" class="mini-nav-link" data-target="${s.id}">
        <span class="mini-nav-dot"></span>
        <span class="mini-nav-label">${s.label[langKey]}</span>
      </a>
    `).join('');
    document.body.appendChild(nav);

    const links = nav.querySelectorAll('.mini-nav-link');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove('is-active'));
          const active = nav.querySelector(`[data-target="${entry.target.id}"]`);
          if (active) active.classList.add('is-active');
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
  }

  // -------------------------------------------------------------------
  // 9. Click ripple effect
  // -------------------------------------------------------------------
  function initRipple() {
    document.addEventListener('mousedown', (e) => {
      // Skip non-button clicks
      const target = e.target.closest('a, button, [data-philosophy-item]');
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      target.style.position = target.style.position || 'relative';
      target.style.overflow = 'hidden';
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  }

  // -------------------------------------------------------------------
  // 14. Parallax scroll for banknote watermarks (varying per section)
  // -------------------------------------------------------------------
  function initParallax() {
    const watermarks = document.querySelectorAll('.banknote-watermark');
    if (!watermarks.length) return;

    let ticking = false;
    function update() {
      const scrollY = window.scrollY;
      watermarks.forEach((el, i) => {
        const rect = el.parentElement.getBoundingClientRect();
        // Only parallax when the section is in view
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          // Different speeds per watermark for organic feel
          const speed = 0.08 + (i * 0.04);
          const yOffset = (scrollY - rect.top) * speed;
          const baseTransform = el.classList.contains('banknote-watermark--1')
            ? 'rotate(15deg)' : el.classList.contains('banknote-watermark--2')
            ? 'rotate(-12deg)' : 'rotate(8deg)';
          el.style.transform = `${baseTransform} translateY(${yOffset}px)`;
        }
      });
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  // -------------------------------------------------------------------
  // 15. Varied reveals (different per section, not uniform reflex)
  // -------------------------------------------------------------------
  function initVariedReveals() {
    // Sections get different reveal modes
    const sectionReveals = {
      'now': 'fade-up',          // Section 1: gentle fade + rise
      'ventures': 'wipe-up',      // Section 2: bottom-to-top wipe
      'metrics': 'counter-up',   // Section 3: numbers animate (already)
      'philosophy': 'fade-in',   // Section 4: just fade
      'systems': 'blur-in',      // Section 5: blur to focus
      'contact': 'slide-up'      // Section 6: slide from below
    };

    Object.entries(sectionReveals).forEach(([id, mode]) => {
      const section = document.getElementById(id);
      if (!section) return;
      section.setAttribute('data-reveal-mode', mode);
    });

    // Apply CSS-based reveals for fade-up and fade-in
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const mode = entry.target.getAttribute('data-reveal-mode');
          entry.target.classList.add(`reveal-${mode}`);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

    Object.keys(sectionReveals).forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  // -------------------------------------------------------------------
  // 10. Channel mix data visualization (SVG bar chart)
  // -------------------------------------------------------------------
  function initChannelChart() {
    const host = document.querySelector('[data-channel-chart]');
    if (!host) return;

    // Pull i18n labels from data attributes (set by Astro component)
    let channels = {};
    try {
      channels = JSON.parse(host.getAttribute('data-channels') || '{}');
    } catch (e) { channels = {}; }
    const totalLabel = host.getAttribute('data-total-label') || 'CHANNEL MIX';

    // Share % + color — order matters (data-driven by Yifan's real mix)
    const data = [
      { key: 'mercadoLibre', share: 38, color: '#FFE600' },
      { key: 'amazonMx', share: 26, color: '#FF9900' },
      { key: 'tiktokShop', share: 14, color: '#FE2C55' },
      { key: 'popupOffline', share: 12, color: '#1B4D3E' },
      { key: 'liverpoolPalacio', share: 6, color: '#FF5C00' },
      { key: 'otros', share: 4, color: '#A0A0A0' }
    ].map(d => ({ ...d, name: channels[d.key] || d.key }));

    const max = Math.max(...data.map(d => d.share));
    const total = data.reduce((s, d) => s + d.share, 0);

    host.innerHTML = `
      <div class="channel-chart">
        <div class="channel-bars">
          ${data.map(d => `
            <div class="channel-bar-row">
              <div class="channel-bar-label">
                <span class="channel-bar-name">${d.name}</span>
                <span class="channel-bar-pct">${d.share}%</span>
              </div>
              <div class="channel-bar-track">
                <div class="channel-bar-fill" style="--bar-color: ${d.color}; --bar-width: ${(d.share / max) * 100}%;">
                  <span class="channel-bar-glow"></span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="channel-summary">
          <div class="channel-summary-num">${total}</div>
          <div class="channel-summary-label">% ${totalLabel}</div>
        </div>
      </div>
    `;

    // Animate on intersection
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          host.classList.add('is-revealed');
          host.querySelectorAll('.channel-bar-fill').forEach((bar, i) => {
            setTimeout(() => bar.classList.add('is-animated'), i * 80);
          });
          observer.unobserve(host);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(host);
  }

  // -------------------------------------------------------------------
  // 11. Magnetic buttons (pull toward cursor)
  // -------------------------------------------------------------------
  function initMagnetic() {
    const magnets = document.querySelectorAll('.magnetic');
    magnets.forEach((el) => {
      const strength = parseFloat(el.getAttribute('data-magnetic') || '0.3');
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  // -------------------------------------------------------------------
  // 12. Spotlight cards (cursor-following light)
  // -------------------------------------------------------------------
  function initSpotlight() {
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
      });
    });
  }

  // -------------------------------------------------------------------
  // 13. Text scramble on hover (for titles)
  // -------------------------------------------------------------------
  function initTextScramble() {
    const chars = '!<>-_\\/[]{}—=+*^?#@$%&abcdefghijklmnopqrstuvwxyz';
    const elements = document.querySelectorAll('[data-scramble]');
    elements.forEach((el) => {
      const original = el.textContent;
      el.addEventListener('mouseenter', () => {
        if (el.dataset.scrambling === 'true') return;
        el.dataset.scrambling = 'true';
        let frame = 0;
        const queue = [];
        for (let i = 0; i < original.length; i++) {
          const from = original[i];
          const to = original[i];
          const start = Math.floor(Math.random() * 4);
          const end = start + 4 + Math.floor(Math.random() * 4);
          queue.push({ from, to, start, end, char: '' });
        }
        function update() {
          let output = '';
          let complete = 0;
          for (let i = 0; i < queue.length; i++) {
            const q = queue[i];
            if (frame >= q.end) {
              complete++;
              output += q.to;
            } else if (frame >= q.start) {
              if (!q.char || Math.random() < 0.28) {
                q.char = chars[Math.floor(Math.random() * chars.length)];
              }
              output += q.char;
            } else {
              output += q.from;
            }
          }
          el.textContent = output;
          if (complete < queue.length) {
            frame++;
            requestAnimationFrame(update);
          } else {
            el.textContent = original;
            el.dataset.scrambling = 'false';
          }
        }
        update();
      });
    });
  }

  // -------------------------------------------------------------------
  // Master: apply on number stats (data-animate-number)
  // -------------------------------------------------------------------
  function initNumberStats() {
    const numbers = document.querySelectorAll('[data-animate-number]');
    if (!numbers.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    numbers.forEach((n) => observer.observe(n));
  }

  // -------------------------------------------------------------------
  // Init everything on DOM ready
  // -------------------------------------------------------------------
  function init() {
    initTheme();
    initProgressBar();
    initRevealAnimations();
    initWipeReveal();
    initPhilosophyReveal();
    initCursorFollower();
    initTypewriter();
    initMiniNav();
    initRipple();
    initChannelChart();
    initNumberStats();
    initMagnetic();
    initSpotlight();
    initTextScramble();
    initParallax();
    initVariedReveals();
  }

  // Defer to ensure DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
