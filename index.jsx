// Default configuration
    const defaultConfig = {
      hero_title: 'Transform Your Ideas Into <span>Reality</span>',
      hero_subtitle: 'Build beautiful, powerful mobile applications without writing a single line of code. Join thousands of creators worldwide.',
      features_title: 'Powerful Features for Modern Apps',
      primary_color: '#5846f9',
      secondary_color: '#7c6afc',
      text_color: '#444444',
      background_color: '#f8f9ff',
      accent_color: '#1a1a2e'
    };
    
    let config = { ...defaultConfig };
    
    // SDK Integration
    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange: async (newConfig) => {
          config = { ...defaultConfig, ...newConfig };
          updateUI();
        },
        mapToCapabilities: (cfg) => ({
          recolorables: [
            {
              get: () => cfg.primary_color || defaultConfig.primary_color,
              set: (value) => {
                cfg.primary_color = value;
                window.elementSdk.setConfig({ primary_color: value });
              }
            },
            {
              get: () => cfg.background_color || defaultConfig.background_color,
              set: (value) => {
                cfg.background_color = value;
                window.elementSdk.setConfig({ background_color: value });
              }
            },
            {
              get: () => cfg.text_color || defaultConfig.text_color,
              set: (value) => {
                cfg.text_color = value;
                window.elementSdk.setConfig({ text_color: value });
              }
            },
            {
              get: () => cfg.accent_color || defaultConfig.accent_color,
              set: (value) => {
                cfg.accent_color = value;
                window.elementSdk.setConfig({ accent_color: value });
              }
            }
          ],
          borderables: [],
          fontEditable: undefined,
          fontSizeable: undefined
        }),
        mapToEditPanelValues: (cfg) => new Map([
          ['hero_title', cfg.hero_title || defaultConfig.hero_title],
          ['hero_subtitle', cfg.hero_subtitle || defaultConfig.hero_subtitle],
          ['features_title', cfg.features_title || defaultConfig.features_title]
        ])
      });
    }
    
    function updateUI() {
      // Update hero section
      const heroTitle = document.getElementById('heroTitle');
      const heroSubtitle = document.getElementById('heroSubtitle');
      const featuresTitle = document.getElementById('featuresTitle');
      
      if (heroTitle) heroTitle.innerHTML = config.hero_title || defaultConfig.hero_title;
      if (heroSubtitle) heroSubtitle.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;
      if (featuresTitle) featuresTitle.textContent = config.features_title || defaultConfig.features_title;
      
      // Update colors
      const primaryColor = config.primary_color || defaultConfig.primary_color;
      const bgColor = config.background_color || defaultConfig.background_color;
      const textColor = config.text_color || defaultConfig.text_color;
      const accentColor = config.accent_color || defaultConfig.accent_color;
      
      // Update primary color elements
      document.documentElement.style.setProperty('--primary', primaryColor);
      
      // Update specific elements
      const logo = document.querySelector('.logo');
      if (logo) logo.style.color = primaryColor;
      
      const navBtn = document.querySelector('.nav-btn');
      if (navBtn) navBtn.style.background = primaryColor;
      
      const btnPrimary = document.querySelectorAll('.btn-primary');
      btnPrimary.forEach(btn => {
        btn.style.background = primaryColor;
      });
      
      const statNumbers = document.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        stat.style.color = primaryColor;
      });
      
      const featureIcons = document.querySelectorAll('.feature-icon');
      featureIcons.forEach(icon => {
        icon.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${config.secondary_color || defaultConfig.secondary_color} 100%)`;
      });
      
      const sectionSubtitles = document.querySelectorAll('.section-subtitle');
      sectionSubtitles.forEach(sub => {
        sub.style.color = primaryColor;
      });
      
      const heroBadge = document.querySelector('.hero-badge');
      if (heroBadge) {
        heroBadge.style.background = `${primaryColor}1a`;
        heroBadge.style.color = primaryColor;
      }
      
      const checkIcons = document.querySelectorAll('.check-icon');
      checkIcons.forEach(icon => {
        icon.style.background = primaryColor;
      });
      
      const pricingSection = document.querySelector('.pricing');
      if (pricingSection) {
        pricingSection.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${config.secondary_color || defaultConfig.secondary_color} 100%)`;
      }
      
      const pricingAmounts = document.querySelectorAll('.pricing-price .amount');
      pricingAmounts.forEach(amount => {
        amount.style.color = primaryColor;
      });
      
      // Update background color
      const hero = document.querySelector('.hero');
      if (hero) hero.style.background = `linear-gradient(135deg, ${bgColor} 0%, ${bgColor}ee 100%)`;
      
      const features = document.querySelector('.features');
      if (features) features.style.background = bgColor;
      
      const testimonials = document.querySelector('.testimonials');
      if (testimonials) testimonials.style.background = bgColor;
      
      // Update text colors
      const textElements = document.querySelectorAll('.hero-subtitle, .section-desc, .feature-desc, .stat-label');
      textElements.forEach(el => {
        el.style.color = textColor;
      });
      
      // Update accent color
      const footer = document.querySelector('.footer');
      if (footer) footer.style.background = accentColor;
      
      const appStoreBtns = document.querySelectorAll('.app-store-btn');
      appStoreBtns.forEach(btn => {
        btn.style.background = accentColor;
      });
    }
    
    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
    });
    
    closeMenu.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
    
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    
    // Animated counter
    const animateCounters = () => {
      const counters = document.querySelectorAll('.stat-number');
      
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + '+';
          }
        };
        
        updateCounter();
      });
    };
    
    // Intersection Observer for counter animation
    const statsSection = document.querySelector('.stats');
    let counterAnimated = false;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
          counterAnimated = true;
          animateCounters();
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
    
    // Watch demo button
    const watchDemo = document.getElementById('watchDemo');
    watchDemo.addEventListener('click', () => {
      const ctaSection = document.getElementById('cta');
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
    
    // Initialize UI
    updateUI();
    (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9c7165694306b9d8',t:'MTc2OTk0ODM1Ni4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
