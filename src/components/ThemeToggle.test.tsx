import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeToggle } from './ThemeToggle';
import { ThemeContext } from '../theme/ThemeContext';

describe('ThemeToggle', () => {
  it('renders light theme state correctly and toggles to dark', () => {
    const updateTheme = vi.fn();

    render(
      <ThemeContext.Provider value={{ theme: 'light', updateTheme }}>
        <ThemeToggle />
      </ThemeContext.Provider>,
    );

    const button = screen.getByRole('button', { name: /toggle theme/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Switch to Dark 🌙');

    fireEvent.click(button);

    expect(updateTheme).toHaveBeenCalledTimes(1);

    // Test the updater function passed to updateTheme
    const updaterFn = updateTheme.mock.calls[0][0];
    expect(updaterFn('light')).toBe('dark');
  });
});
