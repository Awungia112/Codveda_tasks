// ===== MODERN JAVASCRIPT ANIMATIONS & INTERACTIONS =====

// Utility functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// ===== NAVIGATION =====
class Navigation {
  constructor() {
    this.header = $('.header');
    this.toggle = $('.menu-toggle');
    this.links = $('.nav-links');
    this.navLinks = $$('.nav-link');
    
    this.init();
  }
  
  init() {
    this.setupMobileMenu();
    this.setupScrollEffect();
    this.setupSmoothScrolling();
  }
  
  setupMobileMenu() {
    this.toggle.addEventListener('click', () => {
      this.links.classList.toggle('open');
      this.toggle.classList.toggle('active');
      document.body.style.overflow = this.links.classList.contains('open') ? 'hidden' : '';
    });
    
    // Close menu when clicking on links
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        this.links.classList.remove('open');
        this.toggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
  
  setupScrollEffect() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      // Header background opacity based on scroll
      if (currentScroll > 100) {
        this.header.style.background = 'rgba(2, 2, 2, 0.95)';
        this.header.style.backdropFilter = 'blur(20px)';
      } else {
        this.header.style.background = 'rgba(0, 0, 0, 0.9)';
      }
      
      // Hide/show header on scroll
      if (currentScroll > lastScroll && currentScroll > 200) {
        this.header.style.transform = 'translateY(-100%)';
      } else {
        this.header.style.transform = 'translateY(0)';
      }
      
      lastScroll = currentScroll;
    });
  }
  
  setupSmoothScrolling() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = $(targetId);
        
        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }
}

// ===== SCROLL ANIMATIONS =====
class ScrollAnimations {
  constructor() {
    this.animatedElements = $$('.animate-on-scroll');
    this.solutionItems = $$('.solution-item');
    this.statNumbers = $$('.stat-number');
    
    this.init();
  }
  
  init() {
    this.setupIntersectionObserver();
    this.setupCounterAnimation();
  }
  
  setupIntersectionObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, options);
    
    this.animatedElements.forEach(el => observer.observe(el));
    this.solutionItems.forEach(el => observer.observe(el));
  }
  
  setupCounterAnimation() {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    this.statNumbers.forEach(el => counterObserver.observe(el));
  }
  
  animateCounter(element) {
    const target = parseInt(element.dataset.target);
    if (isNaN(target)) {
      element.textContent = element.dataset.target || '0';
      return;
    }
    
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        const displayValue = Math.floor(current);
        element.textContent = this.formatNumber(displayValue);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = this.formatNumber(target);
      }
    };
    
    updateCounter();
  }
  
  formatNumber(num) {
    if (isNaN(num) || num === null || num === undefined) {
      return '0';
    }
    
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'B';
    } else if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return Math.floor(num).toString();
  }
}

// ===== HERO ANIMATIONS =====
class HeroAnimations {
  constructor() {
    this.heroCards = $$('.hero-card');
    this.floatingShapes = $$('.floating-shape');
    
    this.init();
  }
  
  init() {
    this.setupParallaxEffect();
    this.setupMouseFollowEffect();
    this.setupCardInteractions();
  }
  
  setupParallaxEffect() {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      
      this.floatingShapes.forEach((shape, index) => {
        const speed = 0.2 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
      });
    });
  }
  
  setupMouseFollowEffect() {
    document.addEventListener('mousemove', (e) => {
      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;
      
      this.heroCards.forEach((card, index) => {
        const speed = 0.02 + (index * 0.01);
        const x = (mouseX - 0.5) * 20 * speed;
        const y = (mouseY - 0.5) * 20 * speed;
        
        card.style.transform += ` translate(${x}px, ${y}px)`;
      });
    });
  }
  
  setupCardInteractions() {
    this.heroCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform += ' scale(1.05)';
        card.style.zIndex = '10';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = card.style.transform.replace(' scale(1.05)', '');
        card.style.zIndex = '';
      });
    });
  }
}

// ===== ADVANCED INTERACTIONS =====
class AdvancedInteractions {
  constructor() {
    this.init();
  }
  
  init() {
    this.setupButtonAnimations();
    this.setupCardHoverEffects();
    this.setupLoadingAnimations();
    this.setupCursorEffects();
  }
  
  setupButtonAnimations() {
    const buttons = $$('.btn');
    
    buttons.forEach(btn => {
      btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.02)';
      });
      
      btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
      
      btn.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(0) scale(0.98)';
      });
      
      btn.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-2px) scale(1.02)';
      });
    });
  }
  
  setupCardHoverEffects() {
    const cards = $$('.feature-card, .stat-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px) rotateX(5deg)';
        this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0deg)';
        this.style.boxShadow = '';
      });
    });
  }
  
  setupLoadingAnimations() {
    // Simulate loading states for demo purposes
    const chartBars = $$('.chart-bar');
    
    chartBars.forEach((bar, index) => {
      setTimeout(() => {
        bar.style.animation = `barGrow 1.5s ease-in-out infinite alternate`;
        bar.style.animationDelay = `${index * 0.2}s`;
      }, 1000);
    });
  }
  
  setupCursorEffects() {
    // Create custom cursor for interactive elements
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: rgba(0, 255, 136, 0.4);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.1s ease;
      display: none;
      box-shadow: 0 0 20px rgba(0, 255, 136, 0.6);
    `;
    document.body.appendChild(cursor);
    
    const interactiveElements = $$('a, button, .feature-card, .stat-card');
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.display = 'block';
        cursor.style.transform = 'scale(2)';
      });
      
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        setTimeout(() => {
          cursor.style.display = 'none';
        }, 100);
      });
    });
    
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX - 10 + 'px';
      cursor.style.top = e.clientY - 10 + 'px';
    });
  }
}

// ===== PERFORMANCE OPTIMIZATIONS =====
class PerformanceOptimizer {
  constructor() {
    this.init();
  }
  
  init() {
    this.setupLazyLoading();
    this.setupDebouncing();
    this.setupPreloading();
  }
  
  setupLazyLoading() {
    // Lazy load images and heavy content
    const images = $$('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  }
  
  setupDebouncing() {
    // Debounce scroll and resize events
    let scrollTimeout;
    let resizeTimeout;
    
    window.addEventListener('scroll', () => {
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        // Scroll-dependent animations here
      }, 10);
    });
    
    window.addEventListener('resize', () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        // Resize-dependent calculations here
      }, 250);
    });
  }
  
  setupPreloading() {
    // Preload critical resources
    const criticalImages = [
      // Gaming-related preloaded assets
    ];
    
    criticalImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
class AccessibilityEnhancements {
  constructor() {
    this.init();
  }
  
  init() {
    this.setupKeyboardNavigation();
    this.setupFocusManagement();
    this.setupReducedMotion();
  }
  
  setupKeyboardNavigation() {
    // Enhanced keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openMenu = $('.nav-links.open');
        if (openMenu) {
          openMenu.classList.remove('open');
          $('.menu-toggle').classList.remove('active');
          document.body.style.overflow = '';
        }
      }
    });
  }
  
  setupFocusManagement() {
    // Improve focus visibility
    const focusableElements = $$('a, button, input, textarea, select, [tabindex]');
    
    focusableElements.forEach(el => {
      el.addEventListener('focus', function() {
        this.style.outline = '2px solid #6366f1';
        this.style.outlineOffset = '2px';
      });
      
      el.addEventListener('blur', function() {
        this.style.outline = '';
        this.style.outlineOffset = '';
      });
    });
  }
  
  setupReducedMotion() {
    // Respect user's motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
      document.documentElement.style.setProperty('--animation-duration', '0.01ms');
      $$('*').forEach(el => {
        el.style.animationDuration = '0.01ms';
        el.style.transitionDuration = '0.01ms';
      });
    }
  }
}

// ===== COLORFUL WINDSURF-INSPIRED EFFECTS =====
class ColorfulEffects {
  constructor() {
    this.init();
  }
  
  init() {
    this.setupDynamicGradients();
    this.setupColorfulParticles();
    this.setupInteractiveGlow();
    this.setupRainbowCursor();
  }
  
  setupDynamicGradients() {
    // Dynamic gradient backgrounds that change on scroll
    const gradientElements = $$('.hero, .features, .solutions');
    
    window.addEventListener('scroll', () => {
      const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
      const hue = scrollPercent * 360;
      
      gradientElements.forEach((el, index) => {
        const offset = index * 120;
        el.style.filter = `hue-rotate(${hue + offset}deg)`;
      });
    });
  }
  
  setupColorfulParticles() {
    // Create floating gaming particles
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: -1;
    `;
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 25; i++) {
      this.createParticle(particleContainer);
    }
  }
  
  createParticle(container) {
    const particle = document.createElement('div');
    const colors = ['#00ff88', '#ff0080', '#00d4ff', '#8000ff', '#ff6b00', '#ffaa00'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 6 + 2}px;
      height: ${Math.random() * 6 + 2}px;
      background: ${randomColor};
      border-radius: 50%;
      opacity: ${Math.random() * 0.5 + 0.2};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
      box-shadow: 0 0 10px ${randomColor};
    `;
    
    container.appendChild(particle);
    
    // Remove and recreate particle after animation
    setTimeout(() => {
      particle.remove();
      this.createParticle(container);
    }, (Math.random() * 10 + 10) * 1000);
  }
  
  setupInteractiveGlow() {
    // Add interactive glow effects to elements
    const glowElements = $$('.btn, .feature-card, .nav-link');
    
    glowElements.forEach(el => {
      el.addEventListener('mouseenter', function() {
        const colors = ['#ff0080', '#40e0d0', '#00ff7f', '#ff6b95'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        this.style.boxShadow = `0 0 20px ${randomColor}, 0 0 40px ${randomColor}`;
        this.style.transition = 'all 0.3s ease';
      });
      
      el.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
      });
    });
  }
  
  setupRainbowCursor() {
    // Create rainbow trail cursor effect
    const trail = [];
    const trailLength = 10;
    
    for (let i = 0; i < trailLength; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        opacity: ${1 - i / trailLength};
      `;
      document.body.appendChild(dot);
      trail.push(dot);
    }
    
    document.addEventListener('mousemove', (e) => {
      const colors = ['#ff0080', '#ff8c00', '#40e0d0', '#ee82ee', '#00ff7f'];
      
      trail.forEach((dot, index) => {
        setTimeout(() => {
          dot.style.left = e.clientX + 'px';
          dot.style.top = e.clientY + 'px';
          dot.style.background = colors[index % colors.length];
        }, index * 10);
      });
    });
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  new Navigation();
  new ScrollAnimations();
  new HeroAnimations();
  new AdvancedInteractions();
  new PerformanceOptimizer();
  new AccessibilityEnhancements();
  new ColorfulEffects();
  
  // Add loading complete class
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
});

// ===== ADDITIONAL UTILITIES =====
// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
  const smoothScrollPolyfill = () => {
    const links = $$('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = $(targetId);
        
        if (targetElement) {
          const targetPosition = targetElement.offsetTop - 80;
          const startPosition = window.pageYOffset;
          const distance = targetPosition - startPosition;
          const duration = 1000;
          let start = null;
          
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const ease = easeInOutCubic(progress / duration);
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (progress < duration) {
              requestAnimationFrame(step);
            }
          };
          
          requestAnimationFrame(step);
        }
      });
    });
  };
  
  const easeInOutCubic = (t) => {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  };
  
  smoothScrollPolyfill();
}
