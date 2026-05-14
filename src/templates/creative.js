/* ============================================
   Creative Resume Template
   Bold colors, modern typography, visual impact
   ============================================ */

export function renderCreativeTemplate(data) {
  const p = data.personal || {};
  const edu = data.education || [];
  const exp = data.experience || [];
  const skills = data.skills || [];
  const projects = data.projects || [];
  const certs = data.certifications || [];

  const levelPercent = { 'Beginner': 25, 'Intermediate': 50, 'Advanced': 75, 'Expert': 95 };
  const levelColor = { 'Beginner': '#f59e0b', 'Intermediate': '#3b82f6', 'Advanced': '#8b5cf6', 'Expert': '#10b981' };

  return `
    <div class="resume-creative" style="
      min-height: 297mm;
      font-family: 'Inter', -apple-system, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #1e1e2e;
      background: #ffffff;
    ">
      <!-- Hero Header -->
      <div style="
        background: linear-gradient(135deg, #6b21a8, #4F6BFF, #06b6d4);
        padding: 44px 40px 36px;
        color: white;
        position: relative;
        overflow: hidden;
      ">
        <!-- Decorative circle -->
        <div style="position: absolute; top: -40px; right: -40px; width: 200px; height: 200px; border-radius: 50%; background: hsla(0,0%,100%,.08);"></div>
        <div style="position: absolute; bottom: -60px; left: -30px; width: 160px; height: 160px; border-radius: 50%; background: hsla(0,0%,100%,.05);"></div>

        <div style="position: relative; z-index: 1;">
          <h1 style="font-size: 28pt; font-weight: 900; margin: 0 0 6px; letter-spacing: -0.5px;">${p.name || 'Your Name'}</h1>
          <p style="font-size: 13pt; font-weight: 400; opacity: 0.9; margin: 0 0 20px;">${p.title || 'Professional Title'}</p>

          <div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 8.5pt; opacity: 0.85;">
            ${p.email ? `<span>📧 ${p.email}</span>` : ''}
            ${p.phone ? `<span>📱 ${p.phone}</span>` : ''}
            ${p.location ? `<span>📍 ${p.location}</span>` : ''}
            ${p.linkedin ? `<span>🔗 ${p.linkedin}</span>` : ''}
            ${p.website ? `<span>🌐 ${p.website}</span>` : ''}
          </div>
        </div>
      </div>

      <div style="padding: 32px 40px;">
        <!-- Summary -->
        ${p.summary ? `
          <div style="margin-bottom: 28px; padding: 20px 24px; background: linear-gradient(135deg, #f5f3ff, #eff6ff); border-radius: 12px; border-left: 4px solid #6b21a8;">
            <p style="font-size: 10pt; color: #444; line-height: 1.7; margin: 0; font-style: italic;">${p.summary}</p>
          </div>
        ` : ''}

        <!-- Skills (Visual Chips) -->
        ${skills.length > 0 ? `
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
              <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
              Skills & Expertise
            </h2>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${skills.map(s => `
                <span style="
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                  padding: 6px 14px;
                  background: white;
                  border: 1.5px solid ${levelColor[s.level] || '#8b5cf6'}30;
                  border-radius: 20px;
                  font-size: 8.5pt;
                  font-weight: 500;
                  color: #1e1e2e;
                ">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: ${levelColor[s.level] || '#8b5cf6'};"></span>
                  ${s.name}
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Experience -->
        ${exp.length > 0 ? `
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
              <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
              Experience
            </h2>
            ${exp.map(e => `
              <div style="margin-bottom: 20px; padding-left: 20px; border-left: 3px solid #e9d5ff; position: relative;">
                <div style="position: absolute; left: -7px; top: 4px; width: 12px; height: 12px; border-radius: 50%; background: linear-gradient(135deg, #6b21a8, #4F6BFF);"></div>
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 11pt; font-weight: 700; color: #1e1e2e; margin: 0;">${e.role || 'Role'}</h3>
                  <span style="font-size: 8pt; color: #6b21a8; font-weight: 600; background: #f5f3ff; padding: 2px 10px; border-radius: 10px;">${e.startDate || ''}${e.endDate ? ` — ${e.endDate}` : ''}</span>
                </div>
                <p style="font-size: 9.5pt; color: #8b5cf6; font-weight: 600; margin: 2px 0 8px;">${e.company || 'Company'}</p>
                <p style="font-size: 9pt; color: #555; line-height: 1.65;">${e.description || ''}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Two-column: Education + Projects -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px;">
          <!-- Education -->
          ${edu.length > 0 ? `
            <div>
              <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
                Education
              </h2>
              ${edu.map(e => `
                <div style="margin-bottom: 14px; padding: 14px 16px; background: #faf5ff; border-radius: 10px;">
                  <h3 style="font-size: 10pt; font-weight: 700; color: #1e1e2e; margin: 0 0 2px;">${e.degree || ''} ${e.field ? `in ${e.field}` : ''}</h3>
                  <p style="font-size: 9pt; color: #6b21a8; font-weight: 500; margin: 0 0 2px;">${e.school || ''}</p>
                  <p style="font-size: 8pt; color: #888;">${e.startDate || ''}${e.endDate ? ` — ${e.endDate}` : ''} ${e.gpa ? `| GPA: ${e.gpa}` : ''}</p>
                </div>
              `).join('')}
            </div>
          ` : '<div></div>'}

          <!-- Certifications -->
          ${certs.length > 0 ? `
            <div>
              <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
                Certifications
              </h2>
              ${certs.map(c => `
                <div style="margin-bottom: 10px; padding: 12px 16px; background: #eff6ff; border-radius: 10px;">
                  <p style="font-size: 9pt; font-weight: 600; color: #1e1e2e; margin: 0;">${c.name}</p>
                  <p style="font-size: 8pt; color: #888; margin: 2px 0 0;">${c.issuer || ''} ${c.date ? `· ${c.date}` : ''}</p>
                </div>
              `).join('')}
            </div>
          ` : '<div></div>'}
        </div>

        <!-- Projects -->
        ${projects.length > 0 ? `
          <div style="margin-top: 28px;">
            <h2 style="font-size: 13pt; font-weight: 800; color: #6b21a8; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
              <span style="width: 28px; height: 4px; background: linear-gradient(90deg, #6b21a8, #4F6BFF); border-radius: 2px;"></span>
              Projects
            </h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
              ${projects.map(proj => `
                <div style="padding: 16px; background: linear-gradient(135deg, #faf5ff, #f0f4ff); border-radius: 10px; border: 1px solid #e9d5ff;">
                  <h3 style="font-size: 10pt; font-weight: 700; color: #1e1e2e; margin: 0 0 6px;">${proj.name || 'Project'}</h3>
                  <p style="font-size: 8.5pt; color: #555; line-height: 1.55; margin: 0 0 6px;">${proj.description || ''}</p>
                  ${proj.techStack ? `<p style="font-size: 7.5pt; color: #6b21a8; font-weight: 500; margin: 0;"><strong>Stack:</strong> ${proj.techStack}</p>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}
