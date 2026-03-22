import { browser } from '$app/environment';

// Type
type Theme = 'light' | 'dark';

// State - use 'light' as default since FOIT script handles actual theme
let theme = $state<Theme>('light');

// Derived
const isDark = $derived(theme === 'dark');

// Initialize from localStorage or system preference
function init() {
  if (!browser) return;
  
  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') {
    theme = stored;
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    theme = prefersDark ? 'dark' : 'light';
  }
  
  // Apply to document
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

// Toggle function
function toggle() {
  theme = theme === 'light' ? 'dark' : 'light';
  
  if (browser) {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }
}

export const themeStore = {
  get theme() { return theme; },
  get isDark() { return isDark; },
  init,
  toggle
};