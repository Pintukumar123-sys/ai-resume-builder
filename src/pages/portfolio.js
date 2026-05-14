/* ============================================
   Portfolio Page
   ============================================ */

import { loadData } from '../utils/storage.js';
import { sampleData } from '../data/sample-data.js';
import { renderPageBackground } from '../utils/page-bg.js';

export function renderPortfolio(app) {
  const raw = loadData();
  const hasData = raw.personal.name && raw.personal.name.trim().length > 0;
  const data = hasData ? raw : sampleData;
  const p = data.personal || {};
  const edu = data.education || [];
  const exp = data.experience || [];
  const skills = data.skills || [];
  const projects = data.projects || [];
  const certs = data.certifications || [];

  const levelPercent = { 'Beginner': 25, 'Intermediate': 50, 'Advanced': 75, 'Expert': 95 };

  // Calculate stats
  const totalProjects = projects.length;
  const totalSkills = skills.length;
  const totalExperience = exp.length;
  const totalCerts = certs.length;

  app.innerHTML = `
    ${renderPageBackground()}
    <div class="portfolio-page">
      <!-- Portfolio Nav -->
      <nav class="portfolio-nav">
        <div class="container">
          <a href="#/" class="nav-logo">
            <div class="nav-logo-icon">R</div>
            <span>${p.name || 'Portfolio'}</span>
          </a>
          <div class="portfolio-nav-links">
            <a href="#portfolio-about">About</a>
            <a href="#portfolio-skills">Skills</a>
            <a href="#portfolio-projects">Projects</a>
            <a href="#portfolio-experience">Experience</a>
            <a href="#portfolio-contact">Contact</a>
          </div>
        </div>
      </nav>

      <!-- Hero -->
      <section class="portfolio-hero" id="portfolio-hero">
        <div class="portfolio-hero-bg"></div>
        <div class="container">
          <div class="portfolio-hero-content">
            <span class="badge" style="margin-bottom: var(--sp-6);">👋 Welcome to my portfolio</span>
            <h1>Hi, I'm <span class="text-gradient">${p.name || 'Your Name'}</span></h1>
            <p class="title-role">${p.title || 'Professional Title'}</p>
            <p>${p.summary || 'Fill in your resume details to generate your portfolio.'}</p>
            <div class="portfolio-hero-links">
              ${p.email ? `<a href="mailto:${p.email}" class="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Get In Touch
              </a>` : ''}
              ${p.linkedin ? `<a href="https://${p.linkedin}" target="_blank" class="btn btn-secondary">LinkedIn →</a>` : ''}
              ${p.website ? `<a href="https://${p.website}" target="_blank" class="btn btn-ghost" style="border: 1px solid var(--bg-glass-border);">Website →</a>` : ''}
            </div>
          </div>
        </div>
      </section>

      <!-- About -->
      <section class="portfolio-about" id="portfolio-about">
        <div class="container">
          <div class="about-grid">
            <div class="about-info animate-on-scroll">
              <span class="badge" style="margin-bottom: var(--sp-4);">About Me</span>
              <h2>Passionate About <span class="text-gradient">Building Great Things</span></h2>
              <p>${p.summary || 'Add your professional summary in the resume builder to populate this section.'}</p>
              <div class="about-details">
                ${p.location ? `
                  <div class="about-detail">
                    <span class="about-detail-label">Location</span>
                    <span class="about-detail-value">📍 ${p.location}</span>
                  </div>
                ` : ''}
                ${p.email ? `
                  <div class="about-detail">
                    <span class="about-detail-label">Email</span>
                    <span class="about-detail-value">📧 ${p.email}</span>
                  </div>
                ` : ''}
                ${edu.length > 0 ? `
                  <div class="about-detail">
                    <span class="about-detail-label">Education</span>
                    <span class="about-detail-value">🎓 ${edu[0].degree || ''} ${edu[0].field ? `in ${edu[0].field}` : ''}</span>
                  </div>
                ` : ''}
                ${p.website ? `
                  <div class="about-detail">
                    <span class="about-detail-label">Website</span>
                    <span class="about-detail-value">🌐 ${p.website}</span>
                  </div>
                ` : ''}
              </div>
            </div>
            <div class="about-stats animate-on-scroll">
              <div class="about-stats-grid">
                <div class="about-stat">
                  <div class="about-stat-value">${totalProjects}+</div>
                  <div class="about-stat-label">Projects</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-value">${totalSkills}</div>
                  <div class="about-stat-label">Skills</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-value">${totalExperience}</div>
                  <div class="about-stat-label">Roles</div>
                </div>
                <div class="about-stat">
                  <div class="about-stat-value">${totalCerts}</div>
                  <div class="about-stat-label">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Skills -->
      ${skills.length > 0 ? `
        <section class="portfolio-skills" id="portfolio-skills">
          <div class="container">
            <div class="section-header animate-on-scroll">
              <span class="badge">Skills</span>
              <h2 style="margin-top: var(--sp-4);">Tools & <span class="text-gradient">Technologies</span></h2>
              <p>Here's what I bring to the table.</p>
            </div>
            <div class="skills-grid stagger-children animate-on-scroll">
              ${skills.map(s => `
                <div class="skill-card" data-level="${levelPercent[s.level] || 50}">
                  <div class="skill-card-name">${s.name}</div>
                  <div class="skill-bar-track">
                    <div class="skill-bar-fill" style="width: 0%;"></div>
                  </div>
                  <div class="skill-card-level">${s.level || 'Intermediate'}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Projects -->
      ${projects.length > 0 ? `
        <section class="portfolio-projects" id="portfolio-projects">
          <div class="container">
            <div class="section-header animate-on-scroll">
              <span class="badge">Projects</span>
              <h2 style="margin-top: var(--sp-4);">Featured <span class="text-gradient">Work</span></h2>
              <p>A selection of projects I'm proud of.</p>
            </div>
            <div class="projects-grid stagger-children animate-on-scroll">
              ${projects.map((proj, i) => `
                <div class="project-card">
                  <div class="project-card-header">
                    <div class="project-card-icon">🚀</div>
                    <h3>${proj.name || 'Project'}</h3>
                    <p>${proj.description || ''}</p>
                  </div>
                  <div class="project-card-body">
                    ${proj.techStack ? `
                      <div class="project-tags">
                        ${proj.techStack.split(',').map(t => `<span class="project-tag">${t.trim()}</span>`).join('')}
                      </div>
                    ` : ''}
                    ${(proj.liveUrl || proj.repoUrl) ? `
                      <div class="project-links">
                        ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" class="project-link">🔗 Live Demo</a>` : ''}
                        ${proj.repoUrl ? `<a href="${proj.repoUrl}" target="_blank" class="project-link">📂 Source Code</a>` : ''}
                      </div>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Experience -->
      ${exp.length > 0 ? `
        <section class="portfolio-experience" id="portfolio-experience">
          <div class="container">
            <div class="section-header animate-on-scroll">
              <span class="badge">Experience</span>
              <h2 style="margin-top: var(--sp-4);">Work <span class="text-gradient">History</span></h2>
              <p>My professional journey so far.</p>
            </div>
            <div class="timeline animate-on-scroll">
              ${exp.map(e => `
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <div class="timeline-date">${e.startDate || ''}${e.endDate ? ` — ${e.endDate}` : ''}</div>
                  <div class="timeline-content">
                    <h3>${e.role || 'Role'}</h3>
                    <h4>${e.company || 'Company'}</h4>
                    <p>${e.description || ''}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      ` : ''}

      <!-- Contact -->
      <section class="portfolio-contact" id="portfolio-contact">
        <div class="container">
          <div class="section-header animate-on-scroll">
            <span class="badge">Contact</span>
            <h2 style="margin-top: var(--sp-4);">Let's <span class="text-gradient">Connect</span></h2>
            <p>I'd love to hear from you. Reach out through any of these channels.</p>
          </div>
          <div class="contact-grid stagger-children animate-on-scroll">
            ${p.email ? `
              <div class="contact-card">
                <div class="contact-card-icon">📧</div>
                <h4>Email</h4>
                <a href="mailto:${p.email}">${p.email}</a>
              </div>
            ` : ''}
            ${p.phone ? `
              <div class="contact-card">
                <div class="contact-card-icon">📱</div>
                <h4>Phone</h4>
                <p>${p.phone}</p>
              </div>
            ` : ''}
            ${p.linkedin ? `
              <div class="contact-card">
                <div class="contact-card-icon">🔗</div>
                <h4>LinkedIn</h4>
                <a href="https://${p.linkedin}" target="_blank">${p.linkedin}</a>
              </div>
            ` : ''}
            ${p.location ? `
              <div class="contact-card">
                <div class="contact-card-icon">📍</div>
                <h4>Location</h4>
                <p>${p.location}</p>
              </div>
            ` : ''}
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="portfolio-footer">
        <p>Built with ❤️ using <a href="#/" style="color: var(--clr-primary-light);">ResumeAI Builder</a></p>
      </footer>

      <!-- Back bar -->
      <div class="portfolio-back-bar">
        <a href="#/preview" class="btn btn-sm btn-ghost">← Resume</a>
        <a href="#/builder" class="btn btn-sm btn-primary">✏️ Edit</a>
      </div>
    </div>
  `;

  // Smooth scroll for portfolio anchors
  app.querySelectorAll('a[href^="#portfolio-"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Animate skill bars when visible
  setTimeout(() => {
    const skillCards = app.querySelectorAll('.skill-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const fill = card.querySelector('.skill-bar-fill');
          const level = card.dataset.level || 50;
          setTimeout(() => {
            fill.style.width = level + '%';
          }, 200);
          observer.unobserve(card);
        }
      });
    }, { threshold: 0.3 });

    skillCards.forEach(card => observer.observe(card));
  }, 100);
}
