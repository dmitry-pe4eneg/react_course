/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */

import { useEffect, useState } from 'react';
import { ThemeContext, type Theme } from './context/ThemeContext';
import { NavBar } from './components/NavBar.tsx';
import { Cart } from './components/Cart.tsx';
import { ProductList } from './components/ProductList.tsx';

const STORAGE_KEY = 'app-theme';

function getInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === 'dark' || saved === 'light' ? saved : 'light';
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <NavBar />
      </ThemeContext.Provider>
      <main className="container">
        <ProductList />
      </main>
      <Cart />
    </>
  );
}
