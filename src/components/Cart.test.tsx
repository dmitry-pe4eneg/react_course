import { render, screen } from '@testing-library/react';
import { Cart } from './Cart';

vi.mock('./CartTable', () => ({
  CartTable: () => <div data-testid="mock-cart-table">CartTable</div>,
}));

describe('Cart', () => {
  it('renders drawer toggle, backdrop, aside, header, close controls, and CartTable', () => {
    const { container } = render(<Cart />);

    const toggle = container.querySelector<HTMLInputElement>('input#cart-drawer-toggle');
    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveAttribute('type', 'checkbox');
    expect(toggle).toHaveClass('drawer-toggle');
    expect(toggle).toHaveAttribute('hidden');
    expect(toggle?.checked).toBe(false);

    const drawer = screen.getByRole('complementary', { name: 'Shopping cart' });
    expect(drawer).toHaveClass('cart-drawer');

    expect(screen.getByRole('heading', { level: 2, name: 'Shopping cart' })).toBeInTheDocument();

    const closeBtn = screen.getByText('Close');
    expect(closeBtn.tagName).toBe('LABEL');
    expect(closeBtn).toHaveAttribute('for', 'cart-drawer-toggle');
    expect(closeBtn).toHaveClass('outline', 'secondary', 'drawer-close-btn');

    const backdrop = container.querySelector('label.drawer-backdrop');
    expect(backdrop).toBeInTheDocument();
    expect(backdrop).toHaveAttribute('for', 'cart-drawer-toggle');
    expect(backdrop).toHaveAttribute('aria-hidden', 'true');
    expect(backdrop).toHaveAttribute('aria-label', 'Close');

    const body = container.querySelector('.drawer-body');
    expect(body).toContainElement(screen.getByTestId('mock-cart-table'));
  });
});
