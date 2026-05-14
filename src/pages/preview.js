/* ============================================
   Resume Preview Page
   ============================================ */

import { loadData, saveData } from '../utils/storage.js';
import { downloadPDF } from '../utils/pdf.js';
import { generateSuggestions, getSuggestionIcon } from '../utils/ai-suggestions.js';
import { renderModernTemplate } from '../templates/modern.js';
import { renderProfessionalTemplate } from '../templates/professional.js';
import { renderCreativeTemplate } from '../templates/creative.js';
import { sampleData } from '../data/sample-data.js';
import { renderPageBackground } from '../utils/page-bg.js';

const templates = {
  modern: { name: 'Modern', desc: 'Clean & minimal', render: renderModernTemplate },
  professional: { name: 'Professional', desc: 'Traditional & formal', render: renderProfessionalTemplate },
  creative: { name: 'Creative', desc: 'Bold & colorful', render: renderCreativeTemplate },
};

let data = null;
let selectedTemplate = 'modern';

export function renderPreview(app) {
  data = loadData();

  // Use sample data if no user data
  const hasData = data.personal.name && data.personal.name.trim().length > 0;
  const displayData = hasData ? data : sampleData;
  selectedTemplate = data.selectedTemplate || 'modern';

  const suggestions = generateSuggestions(displayData);

  app.innerHTML = `
    ${renderPageBackground()}
    <nav class="navbar scrolled" id="navbar">
      <div class="container">
        <a href="#/" class="nav-logo">
          <div class="nav-logo-icon">R</div>
          <span>ResumeAI</span>
        </a>
        <div class="nav-links">
          <a href="#/builder" class="btn btn-ghost btn-sm">← Edit Resume</a>
          <a href="#/portfolio" class="btn btn-secondary btn-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            View Portfolio
          </a>
        </div>
      </div>
    </nav>

    <div class="preview-page">
      <div class="container">
        ${!hasData ? `
          <div style="background: hsla(40,95%,55%,.08); border: 1px solid hsla(40,95%,55%,.2); border-radius: var(--radius-lg); padding: var(--sp-4) var(--sp-6); margin-top: var(--sp-8); display: flex; align-items: center; gap: var(--sp-3);">
            <span style="font-size: 20px;">ℹ️</span>
            <span style="font-size: var(--fs-sm); color: var(--text-secondary);">
              Showing sample data. <a href="#/builder" style="color: var(--clr-primary-light); text-decoration: underline;">Fill in your details</a> to see your own resume.
            </span>
          </div>
        ` : ''}

        <div class="preview-wrapper">
          <!-- Sidebar -->
          <div class="preview-sidebar">
            <!-- Templates -->
            <div class="sidebar-section">
              <h3 class="sidebar-title">Templates</h3>
              <div class="template-list" id="template-list">
                ${Object.entries(templates).map(([key, tmpl]) => `
                  <div class="template-thumb ${key === selectedTemplate ? 'active' : ''}" data-template="${key}">
                    <div class="template-thumb-preview ${key}"></div>
                    <div class="template-thumb-info">
                      <strong>${tmpl.name}</strong>
                      <span>${tmpl.desc}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Actions -->
            <div class="sidebar-section">
              <h3 class="sidebar-title">Actions</h3>
              <div class="sidebar-actions">
                <button class="btn btn-primary" id="download-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Download PDF
                </button>
                <button class="btn btn-secondary" id="fullscreen-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
                  Preview Full Screen
                </button>
                <a href="#/builder" class="btn btn-ghost" style="width:100%; justify-content:center;">
                  ✏️ Edit Resume
                </a>
              </div>
            </div>

            <!-- AI Tips -->
            ${suggestions.length > 0 ? `
              <div class="sidebar-section ai-panel">
                <div class="ai-panel-header">
                  <h3>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"/><circle cx="12" cy="15" r="2"/></svg>
                    AI Tips
                  </h3>
                </div>
                ${suggestions.slice(0, 5).map(s => `
                  <div class="ai-tip">
                    <span class="ai-tip-icon">${getSuggestionIcon(s.type)}</span>
                    <span>${s.message}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <!-- Resume Display -->
          <div class="preview-main">
            <div class="resume-container" id="resume-render">
              ${templates[selectedTemplate].render(displayData)}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Template switching
  document.querySelectorAll('.template-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      selectedTemplate = thumb.dataset.template;
      data.selectedTemplate = selectedTemplate;
      saveData(data);

      // Update active state
      document.querySelectorAll('.template-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      // Re-render resume
      const resumeEl = document.getElementById('resume-render');
      const displayData = (data.personal.name && data.personal.name.trim().length > 0) ? data : sampleData;
      resumeEl.innerHTML = templates[selectedTemplate].render(displayData);
    });
  });

  // Download PDF
  document.getElementById('download-btn')?.addEventListener('click', async () => {
    const resumeEl = document.getElementById('resume-render');
    const name = (data.personal.name || 'resume').replace(/\s+/g, '_');
    await downloadPDF(resumeEl, `${name}_resume.pdf`);
  });

  // Fullscreen preview
  document.getElementById('fullscreen-btn')?.addEventListener('click', () => {
    const displayData = (data.personal.name && data.personal.name.trim().length > 0) ? data : sampleData;
    const modal = document.createElement('div');
    modal.className = 'preview-modal';
    modal.innerHTML = `
      <button class="preview-modal-close" id="close-modal">✕</button>
      <div class="resume-container" style="max-width: 210mm;">
        ${templates[selectedTemplate].render(displayData)}
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#close-modal').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });
    document.addEventListener('keydown', function handler(e) {
      if (e.key === 'Escape') {
        modal.remove();
        document.removeEventListener('keydown', handler);
      }
    });
  });
}
