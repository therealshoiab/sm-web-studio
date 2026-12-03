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

/* 0. HEADER CHINAR-SM BRAND BADGE */
function initBrandLogo() {
  const headerLogos = document.querySelectorAll('.header .logo');
  headerLogos.forEach(logo => {
    if (!logo.querySelector('.logo-chinar-badge')) {
      const img = document.createElement('img');
      img.src = '/assets/images/favicon.svg';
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
    emblem.src = '/assets/images/favicon.svg';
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

/* 2. THEME HANDLING (Light / Dark Switch) */
function initTheme() {
  const themeInputs = document.querySelectorAll('.theme-switch-input');
  if (themeInputs.length === 0) return;

  const currentTheme = localStorage.getItem('theme') || 'dark';

  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    themeInputs.forEach(input => input.checked = true);
  } else {
    themeInputs.forEach(input => input.checked = false);
  }

  themeInputs.forEach(input => {
    input.addEventListener('change', () => {
      const isChecked = input.checked;
      
      // Sync all other theme switches on the page
      themeInputs.forEach(otherInput => {
        if (otherInput !== input) {
          otherInput.checked = isChecked;
        }
      });

      if (isChecked) {
        document.body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.body.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark');
      }
    });
  });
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

/* 11. ANIMATED PURPLE LIGHT-THREADS BACKGROUND */
function initPurpleThreads() {
  if (document.getElementById('purple-threads-canvas')) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'purple-threads-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const mesh = document.querySelector('.bg-mesh-container');
  if (mesh && mesh.parentNode) {
    mesh.parentNode.insertBefore(canvas, mesh.nextSibling);
  } else {
    document.body.prepend(canvas);
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;

  const strandCount = 72;
  const strands = Array.from({ length: strandCount }, (_, i) => {
    const ratio = i / (strandCount - 1);
    const offset = (ratio - 0.5) * 2;
    const centerBias = Math.exp(-offset * offset * 5.2);
    return {
      ratio,
      offset,
      centerBias,
      phase: ratio * Math.PI * 3.1 + (i % 7) * 0.4,
      speed: 0.35 + (i % 6) * 0.06,
      width: 0.55 + centerBias * 1.15,
      hueShift: i % 4
    };
  });

  const particleCount = 75;
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    t: Math.random(),
    speed: 0.03 + Math.random() * 0.06,
    strandIdx: i % strandCount,
    size: 0.8 + Math.random() * 1.7,
    alpha: 0.35 + Math.random() * 0.65
  }));

  function resize(force) {
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    // Ignore minor mobile URL-bar height shifts during scroll to prevent canvas flicker/glitch
    if (!force && Math.abs(newW - width) <= 2 && Math.abs(newH - height) <= 140) {
      return;
    }
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = newW;
    height = newH;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize(true);
  window.addEventListener('resize', () => resize(false), { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(() => resize(true), 200), { passive: true });

  function getPointOnThread(offset, phase, speed, t, time, isMobile) {
    const wave1 = Math.sin(t * 4.5 + time * speed + phase);
    const wave2 = Math.cos(t * 2.8 - time * 0.32 + phase * 0.65);

    if (isMobile) {
      // Dramatic sweeping C-curve from top-right -> tight white-hot waist -> bottom-right
      const u = 1 - t;
      const p0x = width * 1.08, p0y = -height * 0.03;
      const p1x = width * 0.34, p1y = height * 0.32;
      const p2x = width * 0.34, p2y = height * 0.68;
      const p3x = width * 1.04, p3y = height * 1.04;

      const spineX = u*u*u*p0x + 3*u*u*t*p1x + 3*u*t*t*p2x + t*t*t*p3x;
      const spineY = u*u*u*p0y + 3*u*u*t*p1y + 3*u*t*t*p2y + t*t*t*p3y;

      const pinch = 0.04 + Math.pow(Math.abs(t - 0.5) * 2, 1.45) * 0.96;
      const spreadX = offset * (width * 0.24) * pinch + wave1 * 10 * pinch;
      const spreadY = offset * (height * 0.06) * pinch + wave2 * 8 * pinch;
      return { x: spineX + spreadX, y: spineY + spreadY };
    }

    // Desktop: luminous sweeping diagonal optical ribbon from bottom-left/center to top-right
    const baseX = width * (-0.06 + t * 1.14);
    const baseY = height * (0.94 - Math.pow(t, 0.82) * 0.88);
    const ribbonPinch = 0.22 + Math.sin(t * Math.PI) * 0.78;
    const spread = offset * (height * 0.16) * ribbonPinch;
    const flutter = wave1 * 16 + wave2 * 9;
    return {
      x: baseX + offset * 28 + wave2 * 8,
      y: baseY + spread + flutter
    };
  }

  let startTime = performance.now();

  function render(now) {
    const time = (now - startTime) * 0.001;
    const isMobile = width < 768;
    const isLight = document.body.classList.contains('light-theme');

    ctx.clearRect(0, 0, width, height);

    ctx.save();
    ctx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';

    const segments = isMobile ? 36 : 44;

    // 1. Soft wide atmospheric purple aura along the ribbon spine
    if (!isLight) {
      for (const aura of [
        { width: isMobile ? 46 : 64, color: 'rgba(147, 51, 234, 0.16)' },
        { width: isMobile ? 16 : 22, color: 'rgba(217, 70, 239, 0.24)' }
      ]) {
        ctx.beginPath();
        for (let j = 0; j <= segments; j++) {
          const t = j / segments;
          const pt = getPointOnThread(0, 0, 0.4, t, time, isMobile);
          if (j === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = aura.color;
        ctx.lineWidth = aura.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    // 2. 72 dense overlapping fiber-optic strands with white-violet glowing core
    for (let i = 0; i < strandCount; i++) {
      const s = strands[i];
      const baseAlpha = isLight
        ? (0.06 + s.centerBias * 0.16)
        : (0.09 + s.centerBias * 0.44);

      ctx.beginPath();
      for (let j = 0; j <= segments; j++) {
        const t = j / segments;
        const pt = getPointOnThread(s.offset, s.phase, s.speed, t, time, isMobile);
        if (j === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }

      if (!isLight && s.centerBias > 0.72) {
        // White-hot luminous core threads
        ctx.strokeStyle = `rgba(250, 235, 255, ${baseAlpha * 1.15})`;
      } else {
        const grad = ctx.createLinearGradient(0, height * 0.85, width, height * 0.1);
        if (s.hueShift === 0) {
          grad.addColorStop(0, `rgba(124, 58, 237, ${baseAlpha * 0.5})`);
          grad.addColorStop(0.5, `rgba(192, 132, 252, ${baseAlpha * 1.25})`);
          grad.addColorStop(1, `rgba(147, 51, 234, ${baseAlpha * 0.45})`);
        } else if (s.hueShift === 1) {
          grad.addColorStop(0, `rgba(147, 51, 234, ${baseAlpha * 0.45})`);
          grad.addColorStop(0.5, `rgba(232, 121, 249, ${baseAlpha * 1.3})`);
          grad.addColorStop(1, `rgba(99, 102, 241, ${baseAlpha * 0.4})`);
        } else {
          grad.addColorStop(0, `rgba(99, 102, 241, ${baseAlpha * 0.45})`);
          grad.addColorStop(0.5, `rgba(168, 85, 247, ${baseAlpha * 1.2})`);
          grad.addColorStop(1, `rgba(192, 132, 252, ${baseAlpha * 0.4})`);
        }
        ctx.strokeStyle = grad;
      }

      ctx.lineWidth = s.width;
      ctx.stroke();
    }

    // 3. Sparkling stardust particles gliding along the threads
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReducedMotion) {
        p.t = (p.t + p.speed * 0.008) % 1;
      }
      const s = strands[p.strandIdx];
      const pt = getPointOnThread(s.offset, s.phase, s.speed, p.t, time, isMobile);
      const edgeFade = Math.sin(p.t * Math.PI);
      const alpha = p.alpha * edgeFade * (isLight ? 0.55 : 0.95);

      if (alpha > 0.02) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(124, 58, 237, ${alpha})`
          : `rgba(245, 230, 255, ${alpha})`;
        ctx.fill();
      }
    }

    ctx.restore();

    if (!prefersReducedMotion) {
      requestAnimationFrame(render);
    }
  }

  requestAnimationFrame(render);
}
