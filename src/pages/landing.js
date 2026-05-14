/* ============================================
   Landing Page — PREMIUM EDITION
   ============================================ */

export function renderLanding(app) {
  app.innerHTML = `
    <!-- Navigation -->
    <nav class="navbar" id="navbar">
      <div class="container">
        <a href="#/" class="nav-logo">
          <div class="nav-logo-icon">R</div>
          <span>ResumeAI</span>
        </a>
        <div class="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#/builder" class="btn btn-primary btn-sm">Get Started</a>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-grid"></div>
      <div class="hero-orb-3"></div>

      <!-- Floating decorative elements -->
      <div class="hero-deco hero-deco-1"></div>
      <div class="hero-deco hero-deco-2"></div>
      <div class="hero-deco hero-deco-3"></div>
      <div class="hero-deco hero-deco-4"></div>
      <div class="hero-deco hero-deco-5"></div>

      <!-- Particle system -->
      <div class="particles-container" id="particles"></div>

      <div class="hero-content container">
        <div class="hero-badge">
          <span class="badge">✨ AI-Powered Resume Builder</span>
        </div>
        <h1>Build Your <span class="text-gradient" id="hero-typed">Perfect Resume</span> in Minutes</h1>
        <p class="hero-subtitle">
          Fill in a simple form, choose from stunning templates, and download your professional resume as PDF — all powered by smart AI suggestions.
        </p>
        <div class="hero-cta">
          <a href="#/builder" class="btn btn-primary btn-lg" id="hero-cta-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            Start Building
          </a>
          <a href="#how-it-works" class="btn btn-secondary btn-lg">
            See How It Works
          </a>
        </div>
        <div class="hero-stats" id="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-value" data-count="3">0</div>
            <div class="hero-stat-label">Resume Templates</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value" data-text="PDF">PDF</div>
            <div class="hero-stat-label">Instant Download</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value" data-text="AI">AI</div>
            <div class="hero-stat-label">Smart Suggestions</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-value" data-count="100" data-suffix="%">0%</div>
            <div class="hero-stat-label">Free & Private</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="section" id="features">
      <div class="container">
        <div class="section-header animate-on-scroll">
          <span class="badge">Features</span>
          <h2 style="margin-top: var(--sp-4);">Everything You Need to <span class="text-gradient">Stand Out</span></h2>
          <p>Professional tools to create resumes that get noticed by recruiters and pass ATS systems.</p>
        </div>
        <div class="features-grid stagger-children animate-on-scroll">
          <div class="card feature-card hover-shine">
            <div class="feature-icon purple">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
            </div>
            <h3>AI-Powered Suggestions</h3>
            <p>Get smart recommendations to improve your resume content, from action verbs to quantifiable achievements.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
            </div>
            <h3>Multiple Templates</h3>
            <p>Choose from Modern, Professional, and Creative templates — each designed to highlight your strengths uniquely.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            </div>
            <h3>PDF Download</h3>
            <p>Generate a high-quality PDF resume with one click. Print-ready and perfectly formatted every time.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <h3>Portfolio Generator</h3>
            <p>Automatically create a stunning personal portfolio website from your resume data — no coding required.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
            </div>
            <h3>Mobile-Friendly</h3>
            <p>Build your resume on any device. Fully responsive design that works seamlessly on phone, tablet, and desktop.</p>
          </div>
          <div class="card feature-card hover-shine">
            <div class="feature-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3>Free & Private</h3>
            <p>Your data stays on your device. No sign-ups, no servers, no tracking. 100% private and completely free.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section" id="how-it-works" style="background: var(--bg-surface);">
      <div class="container">
        <div class="section-header animate-on-scroll">
          <span class="badge">Simple Process</span>
          <h2 style="margin-top: var(--sp-4);">Three Steps to Your <span class="text-gradient">Dream Resume</span></h2>
          <p>No complicated tools or design skills needed. Just fill, choose, and download.</p>
        </div>
        <div class="steps-grid stagger-children animate-on-scroll">
          <div class="card step-card">
            <div class="step-number">1</div>
            <h3>Fill Your Details</h3>
            <p class="text-secondary">Enter your information in a simple step-by-step form. Name, education, skills, experience — just type in plain English.</p>
          </div>
          <div class="card step-card">
            <div class="step-number">2</div>
            <h3>Choose a Template</h3>
            <p class="text-secondary">Pick from our professionally designed templates. Switch instantly and see a live preview of your resume.</p>
          </div>
          <div class="card step-card">
            <div class="step-number">3</div>
            <h3>Download & Share</h3>
            <p class="text-secondary">Download your resume as a polished PDF or generate a personal portfolio website to share with anyone.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section" id="testimonials">
      <div class="container">
        <div class="section-header animate-on-scroll">
          <span class="badge">Loved by Users</span>
          <h2 style="margin-top: var(--sp-4);">What People Are <span class="text-gradient">Saying</span></h2>
          <p>Join thousands who've already built their dream resumes.</p>
        </div>
        <div class="testimonials-grid stagger-children animate-on-scroll">
          <div class="card testimonial-card">
            <div class="testimonial-text">I built my resume in less than 10 minutes and got an interview call the very next week. The AI suggestions were incredibly helpful!</div>
            <div class="testimonial-author">
              <div class="testimonial-avatar">SP</div>
              <div class="testimonial-info">
                <strong>Sarah Park</strong>
                <span>Software Engineer</span>
              </div>
            </div>
          </div>
          <div class="card testimonial-card">
            <div class="testimonial-text">The portfolio generator is a game-changer. I shared it with recruiters and it made a huge impression. Best free tool I've used.</div>
            <div class="testimonial-author">
              <div class="testimonial-avatar">MR</div>
              <div class="testimonial-info">
                <strong>Michael Rodriguez</strong>
                <span>UX Designer</span>
              </div>
            </div>
          </div>
          <div class="card testimonial-card">
            <div class="testimonial-text">Clean templates, easy to use, and my data stays private. I've recommended it to all my classmates who are job hunting.</div>
            <div class="testimonial-author">
              <div class="testimonial-avatar">AK</div>
              <div class="testimonial-info">
                <strong>Aisha Khan</strong>
                <span>CS Graduate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-box animate-on-scroll">
          <h2>Ready to Build Your <span class="text-gradient">Perfect Resume?</span></h2>
          <p>It's free, private, and takes less than 10 minutes. No sign-up required.</p>
          <a href="#/builder" class="btn btn-primary btn-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Start Building Now
          </a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <p class="footer-text">© ${new Date().getFullYear()} ResumeAI Builder by Pintu. Free & open-source.</p>
        <div class="footer-links">
          <a href="#/">Home</a>
          <a href="#/builder">Builder</a>
          <a href="#features">Features</a>
        </div>
      </div>
    </footer>
  `;

  // ===== INTERACTIVE ENHANCEMENTS =====

  // 1. Navbar scroll effect
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // 2. Smooth scroll for anchor links
  app.querySelectorAll('a[href^="#"]:not([href^="#/"])').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 3. Particle generator
  createParticles();

  // 4. Animated counters
  animateCounters();

  // 5. Typewriter effect for hero text
  typewriterEffect();

  // 6. Parallax on mouse move
  setupParallax();

  // 7. Tilt effect on feature cards
  setupCardTilt();
}

// ===== PARTICLE SYSTEM =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 25;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 12 + 8;
    const delay = Math.random() * 10;
    const hue = Math.random() > 0.5 ? 230 : 270;
    const opacity = Math.random() * 0.4 + 0.1;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      background: hsla(${hue}, 90%, 70%, ${opacity});
      box-shadow: 0 0 ${size * 3}px hsla(${hue}, 90%, 60%, ${opacity * 0.5});
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(particle);
  }
}

// ===== ANIMATED COUNTERS =====
function animateCounters() {
  const stats = document.querySelectorAll('.hero-stat-value[data-count]');

  setTimeout(() => {
    stats.forEach(stat => {
      const target = parseInt(stat.dataset.count);
      const suffix = stat.dataset.suffix || '';
      const duration = 1500;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        stat.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          stat.classList.add('counted');
        }
      }

      requestAnimationFrame(update);
    });
  }, 800); // Delay so it starts after hero animation
}

// ===== TYPEWRITER EFFECT =====
function typewriterEffect() {
  const el = document.getElementById('hero-typed');
  if (!el) return;

  const phrases = ['Perfect Resume', 'Career Story', 'Dream Portfolio', 'Professional Brand'];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  // Add cursor
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  el.parentNode.insertBefore(cursor, el.nextSibling);

  // Start after initial animation
  setTimeout(() => {
    function type() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        el.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
      } else {
        el.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2500; // Pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
      }

      setTimeout(type, speed);
    }

    // Start with delete after showing initial text
    isDeleting = true;
    charIndex = phrases[0].length;
    setTimeout(type, 2000);
  }, 1200);
}

// ===== PARALLAX ON MOUSE MOVE =====
function setupParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const decos = hero.querySelectorAll('.hero-deco');
  const orb = hero.querySelector('.hero-orb-3');

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    decos.forEach((deco, i) => {
      const speed = (i + 1) * 8;
      deco.style.transform += ''; // reset
      deco.style.translate = `${x * speed}px ${y * speed}px`;
    });

    if (orb) {
      orb.style.translate = `${x * -15}px ${y * -15}px`;
    }
  });
}

// ===== 3D TILT ON CARDS =====
function setupCardTilt() {
  const cards = document.querySelectorAll('.feature-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (y - 0.5) * -8;
      const rotateY = (x - 0.5) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
