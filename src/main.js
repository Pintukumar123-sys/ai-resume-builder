/* ============================================
   AI Resume & Portfolio Builder — Main Entry
   ============================================ */

// Styles
import './styles/index.css';
import './styles/animations.css';
import './styles/landing.css';
import './styles/form.css';
import './styles/preview.css';
import './styles/portfolio.css';

// Router
import { Router } from './utils/router.js';

// Pages
import { renderLanding } from './pages/landing.js';
import { renderForm } from './pages/form.js';
import { renderPreview } from './pages/preview.js';
import { renderPortfolio } from './pages/portfolio.js';

// ---- Initialize App ----
const app = document.getElementById('app');

const router = new Router(app);

router
  .on('/', renderLanding)
  .on('/builder', renderForm)
  .on('/preview', renderPreview)
  .on('/portfolio', renderPortfolio);

// Resolve initial route
router.resolve();

// ---- Scroll Animation Observer ----
function setupScrollObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  // Observe elements after each route change
  const observe = () => {
    document
      .querySelectorAll('.animate-on-scroll, .stagger-children')
      .forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          observer.observe(el);
        }
      });
  };

  // Run on route change
  window.addEventListener('hashchange', () => {
    // Slight delay to let the new page render
    setTimeout(observe, 50);
  });

  // Run on initial load
  setTimeout(observe, 100);
}

setupScrollObserver();

// ---- Mouse-tracking glow effect for CTA sections ----
document.addEventListener('mousemove', (e) => {
  const ctaBox = document.querySelector('.cta-box');
  if (ctaBox) {
    const rect = ctaBox.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ctaBox.style.setProperty('--mouse-x', x + '%');
    ctaBox.style.setProperty('--mouse-y', y + '%');
  }
});

// ---- Prevent unsaved data loss ----
window.addEventListener('beforeunload', (e) => {
  // Only warn if user is on the form page
  if (window.location.hash === '#/builder') {
    // The form auto-saves, so this is just a safety net
    // We don't block navigation since data is auto-saved
  }
});

console.log(
  '%c🚀 ResumeAI Builder loaded',
  'color: #4F6BFF; font-weight: bold; font-size: 14px;'
);
