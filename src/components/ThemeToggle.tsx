import { useContext } from 'react';
import { ThemeContext } from '../theme/ThemeContext';

export function ThemeToggle() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('ThemeToggle must be used within ThemeContext.Provider');
  }

  const { theme, updateTheme } = context;

  const toggleTheme = () => {
    updateTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button type="button" onClick={toggleTheme} aria-label="Toggle theme">
      Switch to {theme === 'light' ? 'Dark 🌙' : 'Light ☀️'}
    </button>
  );
}
