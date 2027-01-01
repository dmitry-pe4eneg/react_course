import type { Theme } from './ThemeContext.ts';
import { LOCAL_STORAGE_THEME_KEY } from '../constants.ts';

export function getInitialTheme(): Theme {
  const saved = localStorage.getItem(LOCAL_STORAGE_THEME_KEY);
  return saved === 'dark' || saved === 'light' ? saved : 'light';
}

export function setTheme(theme: Theme) {
  localStorage.setItem(LOCAL_STORAGE_THEME_KEY, theme);
  document.documentElement.dataset.theme = theme;
}
