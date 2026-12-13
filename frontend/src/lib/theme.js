import { ref } from 'vue';

const STORAGE_KEY = 'autoquiz_night_mode';

function readInitialTheme() {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export const isNightMode = ref(readInitialTheme());

export function applyThemeClass(enabled) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', Boolean(enabled));
  root.classList.toggle('night-mode', Boolean(enabled));
  root.style.colorScheme = enabled ? 'dark' : 'light';
}

export function setNightMode(enabled) {
  const next = Boolean(enabled);
  isNightMode.value = next;
  applyThemeClass(next);
  try {
    localStorage.setItem(STORAGE_KEY, next ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export function toggleNightMode() {
  setNightMode(!isNightMode.value);
  return isNightMode.value;
}

// Apply immediately on module load
applyThemeClass(isNightMode.value);

// Sync across browser tabs if changed in another tab
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      const next = e.newValue === 'true';
      isNightMode.value = next;
      applyThemeClass(next);
    }
  });
}

