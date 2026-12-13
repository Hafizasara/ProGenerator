import { ref } from 'vue';

const PROFILE_STORAGE_KEY = 'autoquiz_university_profile';

function loadInitialBranding() {
  try {
    const raw = typeof localStorage !== 'undefined'
      ? (localStorage.getItem(PROFILE_STORAGE_KEY) || localStorage.getItem('autoquiz_university_settings'))
      : null;
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        logoUrl: parsed.logoUrl || '',
        name: parsed.name || 'Punjab Tianjin University of Technology (PTUT)',
        domain: parsed.domain || 'ptut.edu.pk'
      };
    }
  } catch {
    // Ignore storage errors
  }
  return {
    logoUrl: '',
    name: 'Punjab Tianjin University of Technology (PTUT)',
    domain: 'ptut.edu.pk'
  };
}

const initial = loadInitialBranding();
export const universityLogoUrl = ref(initial.logoUrl);
export const universityBrandName = ref(initial.name);
export const universityBrandDomain = ref(initial.domain);

export function setUniversityBranding({ logoUrl, name, domain } = {}) {
  if (logoUrl !== undefined) universityLogoUrl.value = logoUrl || '';
  if (name !== undefined && name) universityBrandName.value = name;
  if (domain !== undefined && domain) universityBrandDomain.value = domain;
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === PROFILE_STORAGE_KEY || e.key === 'autoquiz_university_settings') {
      const next = loadInitialBranding();
      universityLogoUrl.value = next.logoUrl;
      universityBrandName.value = next.name;
      universityBrandDomain.value = next.domain;
    }
  });
}

