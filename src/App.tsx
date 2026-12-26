/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */

import { useEffect, useState } from 'react';
import { ThemeContext, type Theme } from './theme/ThemeContext';
import { NavBar } from './components/NavBar.tsx';
import { Cart } from './components/Cart.tsx';
import { ProductList } from './components/ProductList.tsx';
import { getInitialTheme, setTheme } from './theme/theme.ts';

export function App() {
  const [theme, updateTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    setTheme(theme);
  }, [theme]);

  return (
    <>
      <ThemeContext.Provider value={{ theme, updateTheme }}>
        <NavBar />
      </ThemeContext.Provider>
      <main className="container">
        <ProductList />
      </main>
      <Cart />
    </>
  );
}
