import { describe, it, expect, beforeEach } from 'vitest';
import { getInitialTheme, setTheme } from './theme';
import { LOCAL_STORAGE_THEME_KEY } from '../constants';

describe('theme utilities', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  describe('getInitialTheme', () => {
    it('returns dark when localStorage has saved dark theme', () => {
      localStorage.setItem(LOCAL_STORAGE_THEME_KEY, 'dark');
      expect(getInitialTheme()).toBe('dark');
    });

    it('returns light when localStorage is empty', () => {
      expect(getInitialTheme()).toBe('light');
    });
  });

  describe('setTheme', () => {
    it('saves theme to localStorage and sets data-theme attribute on documentElement for dark theme', () => {
      setTheme('dark');

      expect(localStorage.getItem(LOCAL_STORAGE_THEME_KEY)).toBe('dark');
      expect(document.documentElement.dataset.theme).toBe('dark');
    });

    it('saves theme to localStorage and sets data-theme attribute on documentElement for light theme', () => {
      setTheme('light');

      expect(localStorage.getItem(LOCAL_STORAGE_THEME_KEY)).toBe('light');
      expect(document.documentElement.dataset.theme).toBe('light');
    });
  });
});
