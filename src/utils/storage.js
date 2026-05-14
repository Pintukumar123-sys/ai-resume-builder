/* ============================================
   LocalStorage Persistence
   ============================================ */

const STORAGE_KEY = 'ai_resume_builder_data';

/** Get default empty resume data structure */
export function getDefaultData() {
  return {
    personal: {
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
      summary: '',
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
    selectedTemplate: 'modern',
  };
}

/** Save resume data to localStorage */
export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Failed to save data:', e);
    return false;
  }
}

/** Load resume data from localStorage */
export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    const data = JSON.parse(raw);
    // Merge with defaults to ensure all fields exist
    const defaults = getDefaultData();
    return {
      ...defaults,
      ...data,
      personal: { ...defaults.personal, ...(data.personal || {}) },
    };
  } catch (e) {
    console.error('Failed to load data:', e);
    return getDefaultData();
  }
}

/** Clear all saved data */
export function clearData() {
  localStorage.removeItem(STORAGE_KEY);
}

/** Show auto-save indicator */
export function flashAutoSave() {
  let indicator = document.querySelector('.autosave-indicator');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.className = 'autosave-indicator';
    indicator.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 6 9 17l-5-5"/>
      </svg>
      Saved
    `;
    document.body.appendChild(indicator);
  }
  indicator.classList.add('show');
  clearTimeout(indicator._timeout);
  indicator._timeout = setTimeout(() => {
    indicator.classList.remove('show');
  }, 1500);
}
