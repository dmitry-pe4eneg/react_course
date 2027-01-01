import { render, screen } from '@testing-library/react';
import { NavBar } from './NavBar';

vi.mock('./ThemeToggle', () => ({
  ThemeToggle: () => <div data-testid="mock-theme-toggle">ThemeToggle</div>,
}));
vi.mock('./CartButton', () => ({
  CartButton: () => <div data-testid="mock-cart-button">CartButton</div>,
}));

describe('NavBar', () => {
  it('renders header, brand title, ThemeToggle, and CartButton', () => {
    const { container } = render(<NavBar />);

    const header = container.querySelector('header.shop-header');
    expect(header).toBeInTheDocument();

    const brand = screen.getByText('Mini-shop');
    expect(brand).toHaveClass('brand-title');
    expect(brand.tagName).toBe('LI');

    expect(screen.getByTestId('mock-theme-toggle')).toBeInTheDocument();
    expect(screen.getByTestId('mock-cart-button')).toBeInTheDocument();
  });
});
