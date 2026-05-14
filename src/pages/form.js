/* ============================================
   Multi-Step Form Page
   ============================================ */

import { loadData, saveData, flashAutoSave } from '../utils/storage.js';
import { generateSuggestions, getSuggestionIcon } from '../utils/ai-suggestions.js';
import { renderPageBackground } from '../utils/page-bg.js';

const STEPS = [
  { id: 'personal', label: 'Personal', icon: '👤' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'certifications', label: 'Certs', icon: '🏆' },
];

let currentStep = 0;
let data = null;
let autoSaveTimer = null;

export function renderForm(app) {
  data = loadData();
  currentStep = 0;

  app.innerHTML = `
    ${renderPageBackground()}
    <nav class="navbar scrolled" id="navbar">
      <div class="container">
        <a href="#/" class="nav-logo">
          <div class="nav-logo-icon">R</div>
          <span>ResumeAI</span>
        </a>
        <div class="nav-links">
          <a href="#/" class="btn btn-ghost btn-sm">← Home</a>
        </div>
      </div>
    </nav>

    <div class="form-page">
      <div class="form-wrapper container">
        <div class="form-header">
          <h1>Build Your <span class="text-gradient">Resume</span></h1>
          <p class="text-secondary">Fill in your details step by step. Everything auto-saves as you type.</p>
        </div>

        <!-- Step Indicator -->
        <div class="step-indicator" id="step-indicator"></div>

        <!-- Form Container -->
        <div class="form-container" id="form-container"></div>
      </div>
    </div>
  `;

  renderStepIndicator();
  renderCurrentStep();
}

function renderStepIndicator() {
  const container = document.getElementById('step-indicator');
  if (!container) return;

  container.innerHTML = STEPS.map((step, i) => {
    const isActive = i === currentStep;
    const isCompleted = i < currentStep;
    const circleClass = isActive ? 'active' : isCompleted ? 'completed' : '';
    const lineClass = i < currentStep ? 'completed' : '';

    return `
      ${i > 0 ? `<div class="step-line ${lineClass}"></div>` : ''}
      <div class="step-dot">
        <div class="step-circle ${circleClass}" data-step="${i}">
          ${isCompleted ? '✓' : i + 1}
          <span class="step-label">${step.label}</span>
        </div>
      </div>
    `;
  }).join('');

  // Click to navigate
  container.querySelectorAll('.step-circle').forEach(el => {
    el.addEventListener('click', () => {
      const step = parseInt(el.dataset.step);
      collectCurrentStepData();
      currentStep = step;
      renderStepIndicator();
      renderCurrentStep();
    });
  });
}

function renderCurrentStep() {
  const container = document.getElementById('form-container');
  if (!container) return;

  const step = STEPS[currentStep];
  let html = '';

  switch (step.id) {
    case 'personal':   html = renderPersonalStep(); break;
    case 'education':  html = renderEducationStep(); break;
    case 'experience': html = renderExperienceStep(); break;
    case 'skills':     html = renderSkillsStep(); break;
    case 'projects':   html = renderProjectsStep(); break;
    case 'certifications': html = renderCertificationsStep(); break;
  }

  // AI Suggestions
  const suggestions = generateSuggestions(data);
  const relevantSuggestions = suggestions.filter(s => s.section === step.id || s.section === 'general');

  container.innerHTML = `
    <div class="form-step">
      ${html}

      ${relevantSuggestions.length > 0 ? `
        <div class="ai-suggestions">
          <div class="ai-suggestions-header">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"/><circle cx="12" cy="15" r="2"/></svg>
            AI Suggestions
          </div>
          ${relevantSuggestions.map(s => `
            <div class="ai-suggestion-item">
              <span class="ai-suggestion-icon">${getSuggestionIcon(s.type)}</span>
              <span>${s.message}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="form-nav">
        <span class="form-nav-info">Step ${currentStep + 1} of ${STEPS.length}</span>
        <div class="form-nav-buttons">
          ${currentStep > 0 ? `<button class="btn btn-secondary" id="prev-btn">← Back</button>` : ''}
          ${currentStep < STEPS.length - 1
            ? `<button class="btn btn-primary" id="next-btn">Next →</button>`
            : `<a href="#/preview" class="btn btn-primary" id="finish-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                Preview Resume
              </a>`
          }
        </div>
      </div>
    </div>
  `;

  // Nav button listeners
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const finishBtn = document.getElementById('finish-btn');

  if (prevBtn) prevBtn.addEventListener('click', () => goStep(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => goStep(1));
  if (finishBtn) finishBtn.addEventListener('click', () => {
    collectCurrentStepData();
    saveData(data);
  });

  // Auto-save on input
  container.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('input', () => {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = setTimeout(() => {
        collectCurrentStepData();
        saveData(data);
        flashAutoSave();
      }, 800);
    });
  });

  // Add / remove buttons for repeatable sections
  container.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', () => {
      const section = btn.dataset.section;
      addRepeatableItem(section);
    });
  });

  container.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const section = btn.dataset.section;
      const index = parseInt(btn.dataset.index);
      removeRepeatableItem(section, index);
    });
  });
}

function goStep(direction) {
  collectCurrentStepData();
  saveData(data);
  flashAutoSave();
  currentStep = Math.max(0, Math.min(STEPS.length - 1, currentStep + direction));
  renderStepIndicator();
  renderCurrentStep();
  // Scroll to top of form
  document.querySelector('.form-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function addRepeatableItem(section) {
  collectCurrentStepData();
  const templates = {
    education: { school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' },
    experience: { company: '', role: '', startDate: '', endDate: '', description: '' },
    skills: { name: '', level: 'Intermediate' },
    projects: { name: '', description: '', techStack: '', liveUrl: '', repoUrl: '' },
    certifications: { name: '', issuer: '', date: '' },
  };
  data[section] = data[section] || [];
  data[section].push({ ...templates[section] });
  saveData(data);
  renderCurrentStep();
}

function removeRepeatableItem(section, index) {
  collectCurrentStepData();
  data[section].splice(index, 1);
  saveData(data);
  renderCurrentStep();
}

// --- Collect data from current step's form fields ---
function collectCurrentStepData() {
  const container = document.getElementById('form-container');
  if (!container) return;

  const step = STEPS[currentStep];

  if (step.id === 'personal') {
    const fields = ['name', 'title', 'email', 'phone', 'location', 'linkedin', 'website', 'summary'];
    fields.forEach(f => {
      const el = container.querySelector(`[data-field="${f}"]`);
      if (el) data.personal[f] = el.value;
    });
  } else {
    // Repeatable sections
    const items = container.querySelectorAll('.repeatable-item');
    const collected = [];
    items.forEach(item => {
      const obj = {};
      item.querySelectorAll('[data-field]').forEach(el => {
        obj[el.dataset.field] = el.value;
      });
      collected.push(obj);
    });
    if (items.length > 0) {
      data[step.id] = collected;
    }
  }
}

// ========== Step Renderers ==========

function renderPersonalStep() {
  const p = data.personal || {};
  return `
    <h2 class="form-step-title">${STEPS[0].icon} Personal Information</h2>
    <p class="form-step-subtitle">Let's start with the basics. Tell us about yourself.</p>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Full Name *</label>
        <input type="text" class="form-input" data-field="name" value="${esc(p.name)}" placeholder="e.g. John Doe" />
      </div>
      <div class="form-group">
        <label class="form-label">Professional Title *</label>
        <input type="text" class="form-input" data-field="title" value="${esc(p.title)}" placeholder="e.g. Full-Stack Developer" />
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Email</label>
        <input type="email" class="form-input" data-field="email" value="${esc(p.email)}" placeholder="e.g. john@email.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Phone</label>
        <input type="tel" class="form-input" data-field="phone" value="${esc(p.phone)}" placeholder="e.g. +1 (555) 123-4567" />
      </div>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Location</label>
        <input type="text" class="form-input" data-field="location" value="${esc(p.location)}" placeholder="e.g. San Francisco, CA" />
      </div>
      <div class="form-group">
        <label class="form-label">LinkedIn</label>
        <input type="text" class="form-input" data-field="linkedin" value="${esc(p.linkedin)}" placeholder="e.g. linkedin.com/in/johndoe" />
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">Website / Portfolio</label>
      <input type="text" class="form-input" data-field="website" value="${esc(p.website)}" placeholder="e.g. johndoe.dev" />
    </div>

    <div class="form-group">
      <label class="form-label">Professional Summary</label>
      <textarea class="form-textarea" data-field="summary" placeholder="Write 2-3 sentences about your professional background, key skills, and career goals…">${esc(p.summary)}</textarea>
      <span class="form-hint">Tip: Keep it concise and impactful. Focus on what makes you unique.</span>
    </div>
  `;
}

function renderEducationStep() {
  const edu = data.education || [];
  if (edu.length === 0) {
    data.education = [{ school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' }];
  }
  return `
    <h2 class="form-step-title">${STEPS[1].icon} Education</h2>
    <p class="form-step-subtitle">Add your educational background.</p>

    <div class="repeatable-section">
      ${data.education.map((e, i) => `
        <div class="repeatable-item">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Education #${i + 1}</span>
            ${data.education.length > 1 ? `<button class="btn-remove" data-section="education" data-index="${i}">✕</button>` : ''}
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">School / University</label>
              <input type="text" class="form-input" data-field="school" value="${esc(e.school)}" placeholder="e.g. MIT" />
            </div>
            <div class="form-group">
              <label class="form-label">Degree</label>
              <input type="text" class="form-input" data-field="degree" value="${esc(e.degree)}" placeholder="e.g. Bachelor of Science" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Field of Study</label>
              <input type="text" class="form-input" data-field="field" value="${esc(e.field)}" placeholder="e.g. Computer Science" />
            </div>
            <div class="form-group">
              <label class="form-label">GPA (optional)</label>
              <input type="text" class="form-input" data-field="gpa" value="${esc(e.gpa)}" placeholder="e.g. 3.8" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Start Year</label>
              <input type="text" class="form-input" data-field="startDate" value="${esc(e.startDate)}" placeholder="e.g. 2018" />
            </div>
            <div class="form-group">
              <label class="form-label">End Year</label>
              <input type="text" class="form-input" data-field="endDate" value="${esc(e.endDate)}" placeholder="e.g. 2022" />
            </div>
          </div>
        </div>
      `).join('')}
      <button class="btn-add" data-section="education">+ Add Another Education</button>
    </div>
  `;
}

function renderExperienceStep() {
  const exp = data.experience || [];
  if (exp.length === 0) {
    data.experience = [{ company: '', role: '', startDate: '', endDate: '', description: '' }];
  }
  return `
    <h2 class="form-step-title">${STEPS[2].icon} Work Experience</h2>
    <p class="form-step-subtitle">Add your work history, most recent first.</p>

    <div class="repeatable-section">
      ${data.experience.map((e, i) => `
        <div class="repeatable-item">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Experience #${i + 1}</span>
            ${data.experience.length > 1 ? `<button class="btn-remove" data-section="experience" data-index="${i}">✕</button>` : ''}
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Company</label>
              <input type="text" class="form-input" data-field="company" value="${esc(e.company)}" placeholder="e.g. Google" />
            </div>
            <div class="form-group">
              <label class="form-label">Role / Title</label>
              <input type="text" class="form-input" data-field="role" value="${esc(e.role)}" placeholder="e.g. Software Engineer" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Start Date</label>
              <input type="text" class="form-input" data-field="startDate" value="${esc(e.startDate)}" placeholder="e.g. Jan 2022" />
            </div>
            <div class="form-group">
              <label class="form-label">End Date</label>
              <input type="text" class="form-input" data-field="endDate" value="${esc(e.endDate)}" placeholder="e.g. Present" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-textarea" data-field="description" placeholder="Describe your responsibilities, achievements, and impact. Use action verbs and metrics!">${esc(e.description)}</textarea>
          </div>
        </div>
      `).join('')}
      <button class="btn-add" data-section="experience">+ Add Another Experience</button>
    </div>
  `;
}

function renderSkillsStep() {
  const skills = data.skills || [];
  if (skills.length === 0) {
    data.skills = [{ name: '', level: 'Intermediate' }];
  }
  return `
    <h2 class="form-step-title">${STEPS[3].icon} Skills</h2>
    <p class="form-step-subtitle">List your technical and soft skills with proficiency levels.</p>

    <div class="repeatable-section">
      ${data.skills.map((s, i) => `
        <div class="repeatable-item" style="padding: var(--sp-4) var(--sp-5);">
          <div style="display: flex; align-items: center; gap: var(--sp-3);">
            <div style="flex: 1;">
              <input type="text" class="form-input" data-field="name" value="${esc(s.name)}" placeholder="e.g. JavaScript, Python, Project Management" />
            </div>
            <div style="width: 150px;">
              <select class="form-select" data-field="level" style="width: 100%;">
                <option value="Beginner" ${s.level === 'Beginner' ? 'selected' : ''}>Beginner</option>
                <option value="Intermediate" ${s.level === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
                <option value="Advanced" ${s.level === 'Advanced' ? 'selected' : ''}>Advanced</option>
                <option value="Expert" ${s.level === 'Expert' ? 'selected' : ''}>Expert</option>
              </select>
            </div>
            ${data.skills.length > 1 ? `<button class="btn-remove" data-section="skills" data-index="${i}">✕</button>` : ''}
          </div>
        </div>
      `).join('')}
      <button class="btn-add" data-section="skills">+ Add Another Skill</button>
    </div>
  `;
}

function renderProjectsStep() {
  const projects = data.projects || [];
  if (projects.length === 0) {
    data.projects = [{ name: '', description: '', techStack: '', liveUrl: '', repoUrl: '' }];
  }
  return `
    <h2 class="form-step-title">${STEPS[4].icon} Projects</h2>
    <p class="form-step-subtitle">Showcase your best work — personal projects, open-source, or academic.</p>

    <div class="repeatable-section">
      ${data.projects.map((p, i) => `
        <div class="repeatable-item">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Project #${i + 1}</span>
            ${data.projects.length > 1 ? `<button class="btn-remove" data-section="projects" data-index="${i}">✕</button>` : ''}
          </div>
          <div class="form-group">
            <label class="form-label">Project Name</label>
            <input type="text" class="form-input" data-field="name" value="${esc(p.name)}" placeholder="e.g. E-Commerce Platform" />
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-textarea" data-field="description" placeholder="What does it do? What problem does it solve? What was your role?">${esc(p.description)}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Tech Stack</label>
            <input type="text" class="form-input" data-field="techStack" value="${esc(p.techStack)}" placeholder="e.g. React, Node.js, MongoDB" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Live URL (optional)</label>
              <input type="text" class="form-input" data-field="liveUrl" value="${esc(p.liveUrl)}" placeholder="e.g. https://myproject.com" />
            </div>
            <div class="form-group">
              <label class="form-label">Repository URL (optional)</label>
              <input type="text" class="form-input" data-field="repoUrl" value="${esc(p.repoUrl)}" placeholder="e.g. https://github.com/user/repo" />
            </div>
          </div>
        </div>
      `).join('')}
      <button class="btn-add" data-section="projects">+ Add Another Project</button>
    </div>
  `;
}

function renderCertificationsStep() {
  const certs = data.certifications || [];
  if (certs.length === 0) {
    data.certifications = [{ name: '', issuer: '', date: '' }];
  }
  return `
    <h2 class="form-step-title">${STEPS[5].icon} Certifications & Achievements</h2>
    <p class="form-step-subtitle">Add any professional certifications, awards, or achievements.</p>

    <div class="repeatable-section">
      ${data.certifications.map((c, i) => `
        <div class="repeatable-item" style="padding: var(--sp-4) var(--sp-5);">
          <div class="repeatable-item-header">
            <span class="repeatable-item-title">Certification #${i + 1}</span>
            ${data.certifications.length > 1 ? `<button class="btn-remove" data-section="certifications" data-index="${i}">✕</button>` : ''}
          </div>
          <div class="form-group">
            <label class="form-label">Certification / Award Name</label>
            <input type="text" class="form-input" data-field="name" value="${esc(c.name)}" placeholder="e.g. AWS Solutions Architect" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Issuing Organization</label>
              <input type="text" class="form-input" data-field="issuer" value="${esc(c.issuer)}" placeholder="e.g. Amazon Web Services" />
            </div>
            <div class="form-group">
              <label class="form-label">Date</label>
              <input type="text" class="form-input" data-field="date" value="${esc(c.date)}" placeholder="e.g. 2023" />
            </div>
          </div>
        </div>
      `).join('')}
      <button class="btn-add" data-section="certifications">+ Add Another Certification</button>
    </div>
  `;
}

// HTML-escape helper
function esc(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
