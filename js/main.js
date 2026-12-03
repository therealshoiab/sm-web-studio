/* ==========================================================================
   GLOBAL INTERACTIVE JAVASCRIPT
   (Theme Toggles, Custom Cursor, Spotlight Glow, Counters, Scroll Reveal, Banner)
   ========================================================================== */
/* CLEAN URL BAR (Remove .html and index.html without page reload) */
(function cleanUrlBar() {
  try {
    const loc = window.location;
    if (loc.protocol === 'file:') return;
    let pathname = loc.pathname;
    let updated = false;

    if (pathname.endsWith('/index.html')) {
      pathname = pathname.replace(/\/index\.html$/, '/') || '/';
      updated = true;
    } else if (pathname === '/index.html' || pathname === 'index.html') {
      pathname = '/';
      updated = true;
    } else if (pathname.endsWith('.html')) {
      pathname = pathname.replace(/\.html$/, '');
      updated = true;
    }

    if (updated) {
      window.history.replaceState(null, '', pathname + loc.search + loc.hash);
    }
  } catch (e) {
    // Graceful fallback
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  initBrandLogo();
  initLoadingScreen();
  initPurpleThreads();
  initTheme();
  initStickyHeader();
  initMobileMenu();
  initScrollProgress();
  initScrollReveal();
  initStatsCounters();
  initBackToTop();
  initCookieBanner();
  initCardSpotlightGlow();
  initProgressBars();
});

/* 0. HEADER SM BRAND BADGE */
function initBrandLogo() {
  const headerLogos = document.querySelectorAll('.header .logo');
  headerLogos.forEach(logo => {
    if (!logo.querySelector('.logo-chinar-badge')) {
      const img = document.createElement('img');
      img.src = '/assets/images/sm-logo.jpg?v=20261203';
      img.alt = 'SM';
      img.className = 'logo-chinar-badge';
      logo.prepend(img);
    }
  });
}

/* 1. LOADING SCREEN (Uman-style Logo + Name Reveal & Fly-to-Header) */
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loading-screen');
  const loaderBar = document.querySelector('.loader-bar');
  const loaderBarContainer = document.querySelector('.loader-bar-container');
  const loaderLogo = document.querySelector('.loader-logo');
  const headerLogo = document.querySelector('.header .logo');

  if (!loadingScreen) return;

  if (!loadingScreen.querySelector('.intro-bloom')) {
    const bloom = document.createElement('div');
    bloom.className = 'intro-bloom';
    loadingScreen.prepend(bloom);
  }
  if (!loadingScreen.querySelector('.intro-flare')) {
    const flare = document.createElement('div');
    flare.className = 'intro-flare';
    loadingScreen.prepend(flare);
  }

  let brandWrap = loadingScreen.querySelector('.loader-brand-wrap');
  if (!brandWrap && loaderLogo) {
    brandWrap = document.createElement('div');
    brandWrap.className = 'loader-brand-wrap';
    const emblem = document.createElement('img');
    emblem.src = '/assets/images/sm-logo.jpg?v=20261203';
    emblem.alt = 'SM';
    emblem.className = 'loader-emblem-img';
    loaderLogo.parentNode.insertBefore(brandWrap, loaderLogo);
    brandWrap.appendChild(emblem);
    brandWrap.appendChild(loaderLogo);
  }

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);

      setTimeout(() => {
        if (loaderBarContainer) loaderBarContainer.style.opacity = '0';
        const flare = loadingScreen.querySelector('.intro-flare');
        const bloom = loadingScreen.querySelector('.intro-bloom');
        if (flare) flare.style.opacity = '0';
        if (bloom) bloom.style.opacity = '0';

        // Fly BOTH the Chinar-leaf SM emblem AND SM WEB STUDIO together to the top-left header
        if (brandWrap && headerLogo) {
          const fromRect = brandWrap.getBoundingClientRect();
          const toRect = headerLogo.getBoundingClientRect();

          if (fromRect.width > 0 && toRect.width > 0) {
            const dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
            const dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
            const scale = Math.min(1, toRect.width / fromRect.width);
            brandWrap.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
          }
        }

        // Fade out backdrop as the brand unit lands on top-left header
        setTimeout(() => {
          loadingScreen.style.opacity = '0';
          loadingScreen.style.visibility = 'hidden';
          document.body.style.overflowY = 'auto';
        }, 480);
      }, 220);
    }
    if (loaderBar) {
      loaderBar.style.width = `${progress}%`;
    }
  }, 45);
}

/* 2. THEME HANDLING (Dark Mode Only) */
function initTheme() {
  document.body.classList.remove('light-theme');
  localStorage.setItem('theme', 'dark');
}


/* 4. STICKY HEADER & ACTIVE SECTION NAV LINKS */
function initStickyHeader() {
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }

    // Determine current active section
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    if (current) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
          link.classList.add('active');
        }
      });
    }
  });
}

/* 5. MOBILE NAVIGATION MENU */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Toggle body scroll to prevent background scrolling when mobile menu open
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* 6. SCROLL PROGRESS INDICATOR */
function initScrollProgress() {
  const progress = document.querySelector('.scroll-progress');
  if (!progress) return;

  window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    const currentProgress = (window.scrollY / totalScroll) * 100;
    progress.style.width = `${currentProgress}%`;
  });
}

/* 7. SCROLL REVEAL ANIMATIONS */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  if (reveals.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -20px 0px',
    threshold: 0
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after animating
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(element => {
    revealObserver.observe(element);
  });
}

/* 8. STATISTICS NUMBER COUNTERS */
function initStatsCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (counters.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.5
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 seconds animation
        const increment = target / (duration / 16); // ~60fps
        
        let current = 0;
        
        const updateCount = () => {
          current += increment;
          if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(updateCount);
          } else {
            counter.innerText = target;
          }
        };
        
        updateCount();
        observer.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

/* 9. BACK TO TOP BUTTON */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTopBtn.classList.add('active');
    } else {
      backToTopBtn.classList.remove('active');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* 10. COOKIE CONSENT BANNER */
function initCookieBanner() {
  const banner = document.querySelector('.cookie-banner');
  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');

  if (!banner || !acceptBtn) return;

  const CONSENT_KEY = 'cookieConsent';

  function getCookie(name) {
    try {
      const match = document.cookie.match(new RegExp('(^|;\\s*)' + name + '=([^;]*)'));
      return match ? decodeURIComponent(match[2]) : null;
    } catch (e) {
      return null;
    }
  }

  function setCookie(name, val) {
    try {
      document.cookie = name + '=' + encodeURIComponent(val) + '; max-age=31536000; path=/; SameSite=Lax';
    } catch (e) {}
  }

  function getConsent() {
    try {
      const val = localStorage.getItem(CONSENT_KEY);
      if (val) return val;
    } catch (e) {}
    return getCookie(CONSENT_KEY);
  }

  function saveConsent(status) {
    try {
      localStorage.setItem(CONSENT_KEY, status);
    } catch (e) {}
    setCookie(CONSENT_KEY, status);
  }

  // Show banner only if no choice is saved
  if (!getConsent()) {
    setTimeout(() => {
      if (!getConsent()) {
        banner.classList.add('active');
      }
    }, 2500);
  } else {
    banner.classList.remove('active');
  }

  acceptBtn.addEventListener('click', () => {
    saveConsent('accepted');
    banner.classList.remove('active');
  });

  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      saveConsent('declined');
      banner.classList.remove('active');
    });
  }
}

/* 11. SPOTLIGHT GLOW ON GLASS CARDS */
function initCardSpotlightGlow() {
  const cards = document.querySelectorAll('.glass-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* 12. PROGRESS BARS ANIMATION */
function initProgressBars() {
  const progressBars = document.querySelectorAll('.progress-bar-fill');
  if (progressBars.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = width;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.1 });

  progressBars.forEach(bar => observer.observe(bar));
}

/* 13. UTILS: TOAST GENERATION */
window.showToast = function(message, type = 'success') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const iconSvg = type === 'success' 
    ? `<svg class="toast-icon success" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`
    : `<svg class="toast-icon error" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;

  toast.innerHTML = `
    ${iconSvg}
    <div class="toast-text">${message}</div>
  `;

  toastContainer.appendChild(toast);

  // Auto remove toast
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-20px)';
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
};

/* 11. WEBGL PURPLE LIGHT-THREADS RIBBON (Mouse & Scroll Reactive, No Cursor Dot) */
function initPurpleThreads() {
  if (document.querySelector('.ribbon')) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const ribbonWrap = document.createElement('div');
  ribbonWrap.className = 'ribbon';
  ribbonWrap.setAttribute('aria-hidden', 'true');

  const canvas = document.createElement('canvas');
  ribbonWrap.appendChild(canvas);

  const mesh = document.querySelector('.bg-mesh-container');
  if (mesh && mesh.parentNode) {
    mesh.parentNode.insertBefore(ribbonWrap, mesh.nextSibling);
  } else {
    document.body.prepend(ribbonWrap);
  }

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: false
  });

  if (!gl) return;

  const isMobile = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth < 768;
  const maxStrands = isMobile ? 96 : 200;
  const minStrands = isMobile ? 46 : 90;
  const segs = isMobile ? 56 : 84;
  const dustCount = isMobile ? 120 : 380;

  // Mulberry32 deterministic PRNG
  let seedState = 20261110;
  function rand() {
    seedState |= 0;
    seedState = (seedState + 0x6d2b79f5) | 0;
    let t = Math.imul(seedState ^ (seedState >>> 15), 1 | seedState);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('Ribbon shader error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createProgram(vsSrc, fsSrc) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Ribbon program link error:', gl.getProgramInfoLog(prog));
      return null;
    }
    return prog;
  }

  // --- 1. STRANDS SHADER ---
  const strandVS = `
    precision highp float;
    attribute float a_t;
    attribute float a_side;
    attribute vec4 a_seed; // x: alphaSeed, y: tint, z: width/speedSeed, w: angle/offsetSeed

    uniform float u_time;
    uniform float u_aspect;
    uniform float u_px;
    uniform float u_width;
    uniform float u_alpha;
    uniform float u_soft;
    uniform float u_gain;
    uniform float u_energy;
    uniform float u_reveal;
    uniform vec4 u_shape; // x: apexX, y: curvature, z: apexY, w: twist
    uniform vec3 u_ptr;   // x: ptrX * aspect, y: -ptrY, z: presence

    varying float v_side;
    varying float v_alpha;
    varying float v_tint;

    vec3 curvePoint(float t) {
      float y = mix(1.18, -1.18, t);
      float dy = y - u_shape.z;
      float baseX = u_shape.x + u_shape.y * dy * dy;

      float spread = (0.36 + 0.22 * u_energy + u_soft * 0.16) * pow(abs(dy) + 0.04, 1.35);
      float ang = a_seed.w * 6.2831853 + t * (u_shape.w + u_energy * 1.4) + u_time * (0.22 + a_seed.z * 0.28);
      float r = (0.18 + 0.82 * a_seed.x) * spread;

      float wave = sin(t * 5.0 - u_time * (0.55 + a_seed.z * 0.4) + a_seed.x * 12.0) * (0.05 + 0.05 * u_energy);
      float x = baseX + cos(ang) * r * 0.85 + wave;
      float z = sin(ang) * r;
      return vec3(x, y, z);
    }

    vec2 repel(vec2 s) {
      vec2 dv = s - u_ptr.xy;
      float f = u_ptr.z * exp(-dot(dv, dv) / 0.035);
      return s + normalize(dv + vec2(0.0001, 0.0)) * f * 0.09;
    }

    void main() {
      float dt = 0.015;
      vec3 p0 = curvePoint(a_t);
      vec3 p1 = curvePoint(min(1.0, a_t + dt));

      vec2 s0 = repel(vec2(p0.x, p0.y));
      vec2 s1 = repel(vec2(p1.x, p1.y));

      vec2 dir = normalize(s1 - s0 + vec2(0.00001, -0.0001));
      vec2 nrm = vec2(-dir.y, dir.x);

      float width = (1.0 + a_seed.z * 1.6) * (1.0 + u_soft * 18.0) * u_width * u_px;
      vec2 pos = s0 + nrm * a_side * width;
      pos.x /= u_aspect;

      float d = abs(p0.y - u_shape.z);
      float core = 1.0 + 3.4 * exp(-d * d * 22.0) * (1.0 - u_soft * 0.85);
      float ends = smoothstep(0.0, 0.12, a_t) * smoothstep(1.0, 0.8, a_t);
      float depth = 0.45 + 0.55 * smoothstep(-0.3, 0.3, -p0.z);
      float pulse = 1.0 + (1.1 * pow(0.5 + 0.5 * sin(a_t * 10.0 - u_time * (0.5 + a_seed.z * 0.9) + a_seed.x * 40.0), 8.0) - 0.3) * (1.0 - u_soft);
      float rev = smoothstep(a_t - 0.18, a_t + 0.02, u_reveal * 1.2);

      v_side = a_side;
      v_tint = a_seed.y;
      v_alpha = (0.13 + 0.14 * a_seed.x) * core * ends * depth * pulse * rev * (1.0 - u_soft * 0.9) * u_gain * u_alpha;

      gl_Position = vec4(pos, 0.0, 1.0);
    }
  `;

  const strandFS = `
    precision highp float;
    varying float v_side;
    varying float v_alpha;
    varying float v_tint;

    void main() {
      float e = 1.0 - abs(v_side);
      e = e * e * (3.0 - 2.0 * e);

      vec3 col = mix(vec3(0.56, 0.18, 0.92), vec3(0.85, 0.70, 1.0), smoothstep(0.1, 0.72, v_tint));
      if (v_tint > 0.72 && v_tint < 0.88) {
        col = mix(col, vec3(0.93, 0.45, 0.98), smoothstep(0.72, 0.80, v_tint));
      } else if (v_tint >= 0.88) {
        col = mix(col, vec3(0.40, 0.46, 1.0), smoothstep(0.88, 0.96, v_tint));
      }

      float a = clamp(v_alpha * e, 0.0, 1.0);
      gl_FragColor = vec4(col * a, a);
    }
  `;

  // --- 2. STARDUST POINTS SHADER ---
  const dustVS = `
    precision highp float;
    attribute vec4 a_seed; // x: tSeed, y: radialSeed, z: sizeSeed, w: angleSeed
    uniform float u_time;
    uniform float u_aspect;
    uniform float u_dpr;
    uniform float u_soft;
    uniform float u_gain;
    uniform float u_reveal;
    uniform vec4 u_shape;
    varying float v_alpha;

    void main() {
      float t = fract(a_seed.x + u_time * (0.018 + a_seed.z * 0.025));
      float y = mix(1.12, -1.12, t);
      float dy = y - u_shape.z;
      float baseX = u_shape.x + u_shape.y * dy * dy;

      float spread = (0.48 + u_soft * 0.2) * pow(abs(dy) + 0.06, 1.25);
      float ang = a_seed.w * 6.2831853 + t * u_shape.w + u_time * 0.18;
      float r = (0.25 + 1.15 * a_seed.y) * spread;
      float x = baseX + cos(ang) * r;

      float twinkle = 0.4 + 0.6 * sin(u_time * (2.0 + a_seed.z * 3.0) + a_seed.x * 50.0);
      float ends = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.85, t);
      float rev = smoothstep(t - 0.15, t + 0.05, u_reveal * 1.2);

      v_alpha = 0.7 * twinkle * ends * rev * (1.0 - u_soft) * u_gain;
      gl_PointSize = (1.0 + a_seed.z * 2.8) * u_dpr;
      gl_Position = vec4(x / u_aspect, y, 0.0, 1.0);
    }
  `;

  const dustFS = `
    precision highp float;
    varying float v_alpha;
    void main() {
      vec2 c = gl_PointCoord - vec2(0.5);
      float d = dot(c, c) * 4.0;
      if (d > 1.0) discard;
      float a = (1.0 - d) * (1.0 - d) * v_alpha;
      vec3 col = vec3(0.9, 0.8, 1.0);
      gl_FragColor = vec4(col * a, a);
    }
  `;

  // --- 3. APEX BLOOM / FLARE QUAD SHADER ---
  const flareVS = `
    precision highp float;
    attribute vec2 a_q;
    uniform vec2 u_center;
    uniform vec2 u_size;
    varying vec2 v_q;
    void main() {
      v_q = a_q;
      gl_Position = vec4(u_center + a_q * u_size, 0.0, 1.0);
    }
  `;

  const flareFS = `
    precision highp float;
    varying vec2 v_q;
    uniform float u_intensity;
    void main() {
      float r2 = dot(v_q, v_q);
      float core = exp(-r2 * 11.0);
      float halo = exp(-r2 * 3.2) * 0.32;
      float streak = exp(-v_q.y * v_q.y * 1200.0) * exp(-v_q.x * v_q.x * 7.0) * 0.65;

      vec3 col = vec3(0.62, 0.30, 1.0) * halo + vec3(1.0, 0.93, 1.0) * (core * 0.85 + streak);
      float a = clamp((core * 0.85 + halo + streak) * u_intensity, 0.0, 1.0);
      gl_FragColor = vec4(col * a, a);
    }
  `;

  const progStrand = createProgram(strandVS, strandFS);
  const progDust = createProgram(dustVS, dustFS);
  const progFlare = createProgram(flareVS, flareFS);
  if (!progStrand || !progDust || !progFlare) return;

  // Build strand geometry buffer (maxStrands * segs * 2 vertices)
  const vertsPerStrand = (segs + 1) * 2;
  const totalVerts = maxStrands * vertsPerStrand;
  const strandData = new Float32Array(totalVerts * 6); // [t, side, s0, s1, s2, s3]
  const strandIndices = [];

  for (let s = 0; s < maxStrands; s++) {
    const s0 = rand();
    const s1 = rand();
    const s2 = rand();
    const s3 = rand();
    const baseVert = s * vertsPerStrand;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
        const side = sideIdx === 0 ? -1 : 1;
        const vIdx = baseVert + i * 2 + sideIdx;
        const off = vIdx * 6;
        strandData[off] = t;
        strandData[off + 1] = side;
        strandData[off + 2] = s0;
        strandData[off + 3] = s1;
        strandData[off + 4] = s2;
        strandData[off + 5] = s3;
      }
      if (i < segs) {
        const a = baseVert + i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        strandIndices.push(a, b, c, b, d, c);
      }
    }
  }

  const strandVBO = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, strandVBO);
  gl.bufferData(gl.ARRAY_BUFFER, strandData, gl.STATIC_DRAW);

  const strandIBO = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, strandIBO);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(strandIndices), gl.STATIC_DRAW);
  const extUint32 = gl.getExtension('OES_element_index_uint');
  if (!extUint32) {
    // Fallback to Uint16 if OES_element_index_uint missing
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(strandIndices), gl.STATIC_DRAW);
  }
  const indexType = extUint32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;

  // Dust buffer
  const dustData = new Float32Array(dustCount * 4);
  for (let i = 0; i < dustCount * 4; i++) dustData[i] = rand();
  const dustVBO = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, dustVBO);
  gl.bufferData(gl.ARRAY_BUFFER, dustData, gl.STATIC_DRAW);

  // Flare quad buffer
  const flareVBO = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, flareVBO);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  // Uniform & attribute locations
  const sLoc = {
    a_t: gl.getAttribLocation(progStrand, 'a_t'),
    a_side: gl.getAttribLocation(progStrand, 'a_side'),
    a_seed: gl.getAttribLocation(progStrand, 'a_seed'),
    u_time: gl.getUniformLocation(progStrand, 'u_time'),
    u_aspect: gl.getUniformLocation(progStrand, 'u_aspect'),
    u_px: gl.getUniformLocation(progStrand, 'u_px'),
    u_width: gl.getUniformLocation(progStrand, 'u_width'),
    u_alpha: gl.getUniformLocation(progStrand, 'u_alpha'),
    u_soft: gl.getUniformLocation(progStrand, 'u_soft'),
    u_gain: gl.getUniformLocation(progStrand, 'u_gain'),
    u_energy: gl.getUniformLocation(progStrand, 'u_energy'),
    u_reveal: gl.getUniformLocation(progStrand, 'u_reveal'),
    u_shape: gl.getUniformLocation(progStrand, 'u_shape'),
    u_ptr: gl.getUniformLocation(progStrand, 'u_ptr')
  };

  const dLoc = {
    a_seed: gl.getAttribLocation(progDust, 'a_seed'),
    u_time: gl.getUniformLocation(progDust, 'u_time'),
    u_aspect: gl.getUniformLocation(progDust, 'u_aspect'),
    u_dpr: gl.getUniformLocation(progDust, 'u_dpr'),
    u_soft: gl.getUniformLocation(progDust, 'u_soft'),
    u_gain: gl.getUniformLocation(progDust, 'u_gain'),
    u_reveal: gl.getUniformLocation(progDust, 'u_reveal'),
    u_shape: gl.getUniformLocation(progDust, 'u_shape')
  };

  const fLoc = {
    a_q: gl.getAttribLocation(progFlare, 'a_q'),
    u_center: gl.getUniformLocation(progFlare, 'u_center'),
    u_size: gl.getUniformLocation(progFlare, 'u_size'),
    u_intensity: gl.getUniformLocation(progFlare, 'u_intensity')
  };

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize(force) {
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    if (!force && Math.abs(newW - width) <= 2 && Math.abs(newH - height) <= 140) return;
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
    width = newW;
    height = newH;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  resize(true);
  window.addEventListener('resize', () => resize(false), { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(() => resize(true), 200), { passive: true });

  // Pointer & Scroll state
  let targetPtrX = 0, targetPtrY = 0, targetPtrOn = 0;
  let ptrX = 0, ptrY = 0, ptrOn = 0;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || !isMobile) {
      targetPtrX = (e.clientX / window.innerWidth) * 2 - 1;
      targetPtrY = (e.clientY / window.innerHeight) * 2 - 1;
      targetPtrOn = 1;
    }
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => {
    targetPtrOn = 0;
  }, { passive: true });

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  const isHome = window.location.pathname === '/' || window.location.pathname === '/index.html' || window.location.pathname === '';

  let smoothScroll = window.scrollY || 0;
  let energy = 0;
  let soft = isHome ? 0 : 0.45;
  let gain = isHome ? 1 : 0.72;
  let timeAcc = 0;
  let revealT = 0;
  let lastNow = performance.now();

  requestAnimationFrame(() => canvas.classList.add('is-on'));

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
    lastNow = now;

    // Smooth pointer
    const ptrRate = Math.min(1, dt * 9);
    ptrX += (targetPtrX - ptrX) * ptrRate;
    ptrY += (targetPtrY - ptrY) * ptrRate;
    ptrOn += (targetPtrOn - ptrOn) * Math.min(1, dt * 4);

    // Smooth scroll & energy
    const scrollDelta = (window.scrollY || 0) - smoothScroll;
    smoothScroll += scrollDelta * Math.min(1, dt * 7);
    const targetEnergy = Math.min(1, Math.abs(scrollDelta) / 380);
    energy += (targetEnergy - energy) * Math.min(1, dt * 5);
    timeAcc += dt + Math.abs(scrollDelta) * 0.0007;

    if (revealT < 1) {
      revealT = Math.min(1, revealT + dt / 2.2);
    }
    const revealEase = 1 - Math.pow(1 - revealT, 3);

    const aspect = width / Math.max(1, height);
    const scrollNorm = (smoothScroll / Math.max(1, height)) * 0.55;

    const apexX = aspect * ((aspect > 1 ? 0.035 : 0.05) + (aspect > 1 ? 0.42 : 0.25) * Math.sin(scrollNorm * 1.1 + 0.08)) + ptrX * 0.04;
    const curvature = (aspect > 1 ? 0.8 : 0.45) + 0.3 * Math.cos(scrollNorm * 0.9);
    const apexY = -0.12 + 0.45 * Math.sin(scrollNorm * 0.8) - ptrY * 0.03;
    const twist = 2.2 + 0.8 * Math.sin(scrollNorm * 0.5);

    const scrollPages = smoothScroll / Math.max(1, height);
    const uVal = smoothstep(0.35, 1.1, scrollPages);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
    const distToBottom = (maxScroll - smoothScroll) / Math.max(1, height);

    let targetSoft = 0.45;
    let targetGain = 0.72;
    if (isHome) {
      targetSoft = uVal * smoothstep(0.25, 1.2, distToBottom);
      if (aspect <= 1) targetSoft = Math.max(targetSoft, uVal * 0.6);
      targetGain = aspect > 1 ? 1.0 : 1.0 - uVal * 0.35;
    }

    soft += (targetSoft - soft) * Math.min(1, dt * 4);
    gain += (targetGain - gain) * Math.min(1, dt * 4);

    const activeStrands = Math.round(maxStrands + (minStrands - maxStrands) * smoothstep(0.05, 0.5, soft));
    const indexCount = activeStrands * segs * 6;
    const px = 1.0 / Math.max(1, canvas.height) * dpr;

    const he = 1.0 - smoothstep(0.0, 0.35, soft);
    const ve = 0.8 + 0.2 * smoothstep(0.05, 0.5, soft);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);

    // Draw Strands (Glow Pass + Crisp Pass)
    gl.useProgram(progStrand);
    gl.bindBuffer(gl.ARRAY_BUFFER, strandVBO);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, strandIBO);

    const stride = 6 * 4;
    gl.enableVertexAttribArray(sLoc.a_t);
    gl.vertexAttribPointer(sLoc.a_t, 1, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(sLoc.a_side);
    gl.vertexAttribPointer(sLoc.a_side, 1, gl.FLOAT, false, stride, 4);
    gl.enableVertexAttribArray(sLoc.a_seed);
    gl.vertexAttribPointer(sLoc.a_seed, 4, gl.FLOAT, false, stride, 8);

    gl.uniform1f(sLoc.u_time, timeAcc);
    gl.uniform1f(sLoc.u_aspect, aspect);
    gl.uniform1f(sLoc.u_px, px);
    gl.uniform1f(sLoc.u_soft, soft);
    gl.uniform1f(sLoc.u_gain, gain);
    gl.uniform1f(sLoc.u_energy, energy);
    gl.uniform1f(sLoc.u_reveal, revealEase);
    gl.uniform4f(sLoc.u_shape, apexX, curvature, apexY, twist);
    gl.uniform3f(sLoc.u_ptr, ptrX * aspect, -ptrY, ptrOn);

    if (he > 0.02) {
      gl.uniform1f(sLoc.u_width, isMobile ? 5.0 : 7.0);
      gl.uniform1f(sLoc.u_alpha, 0.085 * he * ve);
      gl.drawElements(gl.TRIANGLES, indexCount, indexType, 0);
    }

    gl.uniform1f(sLoc.u_width, 1.0);
    gl.uniform1f(sLoc.u_alpha, ve);
    gl.drawElements(gl.TRIANGLES, indexCount, indexType, 0);

    // Draw Stardust Points
    gl.useProgram(progDust);
    gl.bindBuffer(gl.ARRAY_BUFFER, dustVBO);
    gl.enableVertexAttribArray(dLoc.a_seed);
    gl.vertexAttribPointer(dLoc.a_seed, 4, gl.FLOAT, false, 16, 0);
    gl.uniform1f(dLoc.u_time, timeAcc);
    gl.uniform1f(dLoc.u_aspect, aspect);
    gl.uniform1f(dLoc.u_dpr, dpr);
    gl.uniform1f(dLoc.u_soft, soft);
    gl.uniform1f(dLoc.u_gain, gain);
    gl.uniform1f(dLoc.u_reveal, revealEase);
    gl.uniform4f(dLoc.u_shape, apexX, curvature, apexY, twist);
    gl.drawArrays(gl.POINTS, 0, dustCount);

    // Draw Apex Flare Quad
    const flareIntensity = (1.0 - smoothstep(0.0, 0.35, soft)) * gain * revealEase;
    if (flareIntensity > 0.01) {
      gl.useProgram(progFlare);
      gl.bindBuffer(gl.ARRAY_BUFFER, flareVBO);
      gl.enableVertexAttribArray(fLoc.a_q);
      gl.vertexAttribPointer(fLoc.a_q, 2, gl.FLOAT, false, 8, 0);
      gl.uniform2f(fLoc.u_center, apexX / aspect, apexY);
      gl.uniform2f(fLoc.u_size, 0.8 / aspect, 0.8);
      gl.uniform1f(fLoc.u_intensity, flareIntensity * 0.72);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
