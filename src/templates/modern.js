/* ============================================
   Modern Resume Template
   Clean, minimal with left sidebar
   ============================================ */

export function renderModernTemplate(data) {
  const p = data.personal || {};
  const edu = data.education || [];
  const exp = data.experience || [];
  const skills = data.skills || [];
  const projects = data.projects || [];
  const certs = data.certifications || [];

  const levelPercent = { 'Beginner': 25, 'Intermediate': 50, 'Advanced': 75, 'Expert': 95 };

  return `
    <div class="resume-modern" style="
      display: grid;
      grid-template-columns: 240px 1fr;
      min-height: 297mm;
      font-family: 'Inter', -apple-system, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #1a1a2e;
      background: #ffffff;
    ">
      <!-- Sidebar -->
      <div style="
        background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
        color: #e0e0e0;
        padding: 36px 24px;
      ">
        <!-- Name -->
        <div style="text-align: center; margin-bottom: 28px;">
          <div style="
            width: 80px; height: 80px;
            border-radius: 50%;
            background: linear-gradient(135deg, #4F6BFF, #A855F7);
            margin: 0 auto 14px;
            display: flex; align-items: center; justify-content: center;
            font-size: 28pt; font-weight: 800; color: white;
          ">${(p.name || 'A').charAt(0).toUpperCase()}</div>
          <h1 style="font-size: 15pt; font-weight: 700; color: #ffffff; margin: 0 0 4px;">${p.name || 'Your Name'}</h1>
          <p style="font-size: 9pt; color: #a0a0c0; margin: 0;">${p.title || 'Professional Title'}</p>
        </div>

        <!-- Contact -->
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 8pt; text-transform: uppercase; letter-spacing: 1.5px; color: #6C63FF; margin-bottom: 12px; font-weight: 600;">Contact</h3>
          ${p.email ? `<p style="font-size: 8.5pt; margin-bottom: 6px; word-break: break-all;">📧 ${p.email}</p>` : ''}
          ${p.phone ? `<p style="font-size: 8.5pt; margin-bottom: 6px;">📱 ${p.phone}</p>` : ''}
          ${p.location ? `<p style="font-size: 8.5pt; margin-bottom: 6px;">📍 ${p.location}</p>` : ''}
          ${p.linkedin ? `<p style="font-size: 8.5pt; margin-bottom: 6px; word-break: break-all;">🔗 ${p.linkedin}</p>` : ''}
          ${p.website ? `<p style="font-size: 8.5pt; margin-bottom: 6px; word-break: break-all;">🌐 ${p.website}</p>` : ''}
        </div>

        <!-- Skills -->
        ${skills.length > 0 ? `
          <div style="margin-bottom: 24px;">
            <h3 style="font-size: 8pt; text-transform: uppercase; letter-spacing: 1.5px; color: #6C63FF; margin-bottom: 12px; font-weight: 600;">Skills</h3>
            ${skills.map(s => `
              <div style="margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                  <span style="font-size: 8.5pt;">${s.name}</span>
                  <span style="font-size: 7.5pt; color: #8080a0;">${s.level || ''}</span>
                </div>
                <div style="width: 100%; height: 4px; background: hsla(0,0%,100%,.1); border-radius: 2px;">
                  <div style="width: ${levelPercent[s.level] || 50}%; height: 100%; background: linear-gradient(90deg, #4F6BFF, #A855F7); border-radius: 2px;"></div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Certifications -->
        ${certs.length > 0 ? `
          <div>
            <h3 style="font-size: 8pt; text-transform: uppercase; letter-spacing: 1.5px; color: #6C63FF; margin-bottom: 12px; font-weight: 600;">Certifications</h3>
            ${certs.map(c => `
              <div style="margin-bottom: 10px;">
                <p style="font-size: 8.5pt; font-weight: 600; color: #ffffff;">${c.name}</p>
                <p style="font-size: 7.5pt; color: #8080a0;">${c.issuer || ''} ${c.date ? `· ${c.date}` : ''}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Main Content -->
      <div style="padding: 36px 32px;">
        <!-- Summary -->
        ${p.summary ? `
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Professional Summary</h2>
            <p style="font-size: 9.5pt; color: #444; line-height: 1.65;">${p.summary}</p>
          </div>
        ` : ''}

        <!-- Experience -->
        ${exp.length > 0 ? `
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Work Experience</h2>
            ${exp.map(e => `
              <div style="margin-bottom: 18px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 11pt; font-weight: 600; color: #1a1a2e; margin: 0;">${e.role || 'Role'}</h3>
                  <span style="font-size: 8pt; color: #888;">${e.startDate || ''}${e.endDate ? ` — ${e.endDate}` : ''}</span>
                </div>
                <p style="font-size: 9pt; color: #6C63FF; font-weight: 500; margin: 2px 0 8px;">${e.company || 'Company'}</p>
                <p style="font-size: 9pt; color: #555; line-height: 1.6;">${e.description || ''}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Education -->
        ${edu.length > 0 ? `
          <div style="margin-bottom: 28px;">
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Education</h2>
            ${edu.map(e => `
              <div style="margin-bottom: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;">
                  <h3 style="font-size: 10.5pt; font-weight: 600; color: #1a1a2e; margin: 0;">${e.degree || ''} ${e.field ? `in ${e.field}` : ''}</h3>
                  <span style="font-size: 8pt; color: #888;">${e.startDate || ''}${e.endDate ? ` — ${e.endDate}` : ''}</span>
                </div>
                <p style="font-size: 9pt; color: #666; margin-top: 2px;">${e.school || 'School'} ${e.gpa ? `· GPA: ${e.gpa}` : ''}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Projects -->
        ${projects.length > 0 ? `
          <div>
            <h2 style="font-size: 12pt; font-weight: 700; color: #1a1a2e; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #4F6BFF;">Projects</h2>
            ${projects.map(proj => `
              <div style="margin-bottom: 16px;">
                <h3 style="font-size: 10.5pt; font-weight: 600; color: #1a1a2e; margin: 0 0 4px;">${proj.name || 'Project'}</h3>
                <p style="font-size: 9pt; color: #555; line-height: 1.6; margin-bottom: 4px;">${proj.description || ''}</p>
                ${proj.techStack ? `<p style="font-size: 8pt; color: #6C63FF;"><strong>Tech:</strong> ${proj.techStack}</p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}
