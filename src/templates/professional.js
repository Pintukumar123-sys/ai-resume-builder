/* ============================================
   Professional Resume Template
   Traditional, formal, ATS-friendly
   ============================================ */

export function renderProfessionalTemplate(data) {
  const p = data.personal || {};
  const edu = data.education || [];
  const exp = data.experience || [];
  const skills = data.skills || [];
  const projects = data.projects || [];
  const certs = data.certifications || [];

  return `
    <div class="resume-professional" style="
      min-height: 297mm;
      font-family: 'Inter', 'Georgia', serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #2c3e50;
      background: #ffffff;
      padding: 0;
    ">
      <!-- Header -->
      <div style="
        background: linear-gradient(135deg, #0d3b66, #1b4f72);
        color: white;
        padding: 36px 40px;
        text-align: center;
      ">
        <h1 style="font-size: 22pt; font-weight: 800; margin: 0 0 4px; letter-spacing: 1px;">${(p.name || 'Your Name').toUpperCase()}</h1>
        <p style="font-size: 11pt; color: #87CEEB; font-weight: 500; margin: 0 0 16px;">${p.title || 'Professional Title'}</p>
        <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 20px; font-size: 8.5pt; color: #b0d4f1;">
          ${p.email ? `<span>✉ ${p.email}</span>` : ''}
          ${p.phone ? `<span>☎ ${p.phone}</span>` : ''}
          ${p.location ? `<span>⊕ ${p.location}</span>` : ''}
          ${p.linkedin ? `<span>◉ ${p.linkedin}</span>` : ''}
          ${p.website ? `<span>◎ ${p.website}</span>` : ''}
        </div>
      </div>

      <div style="padding: 32px 40px;">
        <!-- Summary -->
        ${p.summary ? `
          <div style="margin-bottom: 26px;">
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 12px;">Professional Summary</h2>
            <p style="font-size: 9.5pt; color: #444; line-height: 1.7;">${p.summary}</p>
          </div>
        ` : ''}

        <!-- Experience -->
        ${exp.length > 0 ? `
          <div style="margin-bottom: 26px;">
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Professional Experience</h2>
            ${exp.map(e => `
              <div style="margin-bottom: 18px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 11pt; font-weight: 700; color: #2c3e50; margin: 0;">${e.role || 'Role'}</h3>
                  <span style="font-size: 8.5pt; color: #0d3b66; font-weight: 600;">${e.startDate || ''}${e.endDate ? ` — ${e.endDate}` : ''}</span>
                </div>
                <p style="font-size: 9.5pt; color: #1b4f72; font-weight: 500; font-style: italic; margin: 2px 0 10px;">${e.company || 'Company'}</p>
                <p style="font-size: 9pt; color: #555; line-height: 1.65;">${e.description || ''}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Two-column layout for Education + Skills -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 26px;">
          <!-- Education -->
          ${edu.length > 0 ? `
            <div>
              <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Education</h2>
              ${edu.map(e => `
                <div style="margin-bottom: 12px;">
                  <h3 style="font-size: 10pt; font-weight: 600; color: #2c3e50; margin: 0;">${e.degree || ''} ${e.field ? `in ${e.field}` : ''}</h3>
                  <p style="font-size: 9pt; color: #666; margin: 2px 0;">${e.school || ''}</p>
                  <p style="font-size: 8pt; color: #888;">${e.startDate || ''}${e.endDate ? ` — ${e.endDate}` : ''} ${e.gpa ? `| GPA: ${e.gpa}` : ''}</p>
                </div>
              `).join('')}
            </div>
          ` : '<div></div>'}

          <!-- Skills -->
          ${skills.length > 0 ? `
            <div>
              <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Core Skills</h2>
              <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${skills.map(s => `
                  <span style="
                    display: inline-block;
                    padding: 4px 12px;
                    background: #f0f4f8;
                    border: 1px solid #d0dce8;
                    border-radius: 4px;
                    font-size: 8.5pt;
                    color: #2c3e50;
                    font-weight: 500;
                  ">${s.name}</span>
                `).join('')}
              </div>
            </div>
          ` : '<div></div>'}
        </div>

        <!-- Projects -->
        ${projects.length > 0 ? `
          <div style="margin-bottom: 26px;">
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Notable Projects</h2>
            ${projects.map(proj => `
              <div style="margin-bottom: 14px;">
                <h3 style="font-size: 10pt; font-weight: 600; color: #2c3e50; margin: 0 0 4px;">${proj.name || 'Project'}</h3>
                <p style="font-size: 9pt; color: #555; line-height: 1.6;">${proj.description || ''}</p>
                ${proj.techStack ? `<p style="font-size: 8pt; color: #1b4f72; margin-top: 4px;"><em>Technologies: ${proj.techStack}</em></p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Certifications -->
        ${certs.length > 0 ? `
          <div>
            <h2 style="font-size: 11pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6px; margin-bottom: 14px;">Certifications</h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              ${certs.map(c => `
                <div style="padding: 10px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
                  <p style="font-size: 9pt; font-weight: 600; color: #2c3e50; margin: 0;">${c.name}</p>
                  <p style="font-size: 8pt; color: #888; margin: 2px 0 0;">${c.issuer || ''} ${c.date ? `· ${c.date}` : ''}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}
