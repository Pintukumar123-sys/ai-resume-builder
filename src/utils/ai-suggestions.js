/* ============================================
   AI Suggestions Engine (Heuristic-Based)
   ============================================ */

/**
 * Analyze resume data and return contextual suggestions.
 * Each suggestion has: { type, message, section, priority }
 * priority: 'high' | 'medium' | 'low'
 */
export function generateSuggestions(data) {
  const suggestions = [];

  // --- Personal Section ---
  const p = data.personal || {};

  if (!p.summary || p.summary.trim().length < 40) {
    suggestions.push({
      type: 'warning',
      message: 'Your professional summary is too short. Aim for 2–3 sentences that highlight your key strengths, experience level, and career goals.',
      section: 'personal',
      priority: 'high',
    });
  } else if (p.summary.length > 500) {
    suggestions.push({
      type: 'tip',
      message: 'Your summary is quite long. Keep it concise — 2–3 impactful sentences work best for first impressions.',
      section: 'personal',
      priority: 'medium',
    });
  }

  if (!p.title || p.title.trim().length === 0) {
    suggestions.push({
      type: 'warning',
      message: 'Add a professional title (e.g., "Full-Stack Developer" or "Marketing Manager") to immediately convey your role.',
      section: 'personal',
      priority: 'high',
    });
  }

  if (!p.linkedin) {
    suggestions.push({
      type: 'tip',
      message: 'Adding your LinkedIn profile URL helps recruiters verify your professional network and endorsements.',
      section: 'personal',
      priority: 'low',
    });
  }

  // --- Experience Section ---
  const exp = data.experience || [];
  if (exp.length === 0) {
    suggestions.push({
      type: 'warning',
      message: 'You haven\'t added any work experience. Even internships, freelance work, or volunteer roles count!',
      section: 'experience',
      priority: 'high',
    });
  } else {
    exp.forEach((item, i) => {
      const desc = item.description || '';
      // Check for metrics
      const hasNumbers = /\d+%|\d+ /.test(desc);
      if (desc.length > 20 && !hasNumbers) {
        suggestions.push({
          type: 'tip',
          message: `Experience #${i + 1} ("${item.role || 'Untitled'}"): Add metrics to quantify your impact. For example, "Increased sales by 30%" or "Managed a team of 5."`,
          section: 'experience',
          priority: 'medium',
        });
      }

      // Check for weak verbs
      const weakVerbs = ['worked on', 'helped with', 'was responsible for', 'did', 'handled'];
      const descLower = desc.toLowerCase();
      const foundWeak = weakVerbs.find(v => descLower.includes(v));
      if (foundWeak) {
        const strongAlternatives = {
          'worked on': 'developed, engineered, architected',
          'helped with': 'contributed to, facilitated, spearheaded',
          'was responsible for': 'led, managed, oversaw',
          'did': 'executed, implemented, delivered',
          'handled': 'managed, coordinated, streamlined',
        };
        suggestions.push({
          type: 'tip',
          message: `Experience #${i + 1}: Replace "${foundWeak}" with a stronger action verb like: ${strongAlternatives[foundWeak]}.`,
          section: 'experience',
          priority: 'medium',
        });
      }

      if (desc.trim().length < 20 && desc.trim().length > 0) {
        suggestions.push({
          type: 'warning',
          message: `Experience #${i + 1}: Your description is very brief. Add 2–3 bullet points describing your key responsibilities and achievements.`,
          section: 'experience',
          priority: 'high',
        });
      }
    });
  }

  // --- Skills Section ---
  const skills = data.skills || [];
  if (skills.length === 0) {
    suggestions.push({
      type: 'warning',
      message: 'Add your technical and soft skills. Most effective resumes list 8–12 key skills.',
      section: 'skills',
      priority: 'high',
    });
  } else if (skills.length < 4) {
    suggestions.push({
      type: 'tip',
      message: `You have only ${skills.length} skill(s). Consider adding more — 8–12 skills gives recruiters a clearer picture of your abilities.`,
      section: 'skills',
      priority: 'medium',
    });
  } else if (skills.length > 20) {
    suggestions.push({
      type: 'tip',
      message: 'You have many skills listed. Consider keeping only the most relevant ones to avoid diluting your strengths.',
      section: 'skills',
      priority: 'low',
    });
  }

  // --- Education Section ---
  const edu = data.education || [];
  if (edu.length === 0) {
    suggestions.push({
      type: 'tip',
      message: 'Consider adding your educational background — degree, school, and graduation year.',
      section: 'education',
      priority: 'medium',
    });
  }

  // --- Projects Section ---
  const projects = data.projects || [];
  if (projects.length === 0) {
    suggestions.push({
      type: 'tip',
      message: 'Adding projects demonstrates practical skills. Include personal projects, open-source contributions, or academic work.',
      section: 'projects',
      priority: 'medium',
    });
  } else {
    projects.forEach((proj, i) => {
      if (!proj.techStack || proj.techStack.trim().length === 0) {
        suggestions.push({
          type: 'tip',
          message: `Project #${i + 1} ("${proj.name || 'Untitled'}"): Add the tech stack you used — this helps recruiters match your skills.`,
          section: 'projects',
          priority: 'low',
        });
      }
    });
  }

  // --- Certifications Section ---
  const certs = data.certifications || [];
  if (certs.length === 0 && exp.length > 0) {
    suggestions.push({
      type: 'tip',
      message: 'Consider adding relevant certifications. Industry certifications (AWS, Google, PMP, etc.) strengthen your profile.',
      section: 'certifications',
      priority: 'low',
    });
  }

  // --- General Tips (always show at least one) ---
  if (suggestions.length === 0) {
    suggestions.push({
      type: 'success',
      message: 'Your resume is looking great! All key sections are well-filled. Consider having someone review it for a final polish.',
      section: 'general',
      priority: 'low',
    });
  }

  // Sort by priority
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  suggestions.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return suggestions;
}

/** Get suggestion icon based on type */
export function getSuggestionIcon(type) {
  switch (type) {
    case 'warning':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
    case 'tip':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    case 'success':
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    default:
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }
}
