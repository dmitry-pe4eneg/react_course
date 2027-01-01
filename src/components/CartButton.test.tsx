import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CartButton } from './CartButton';
import { useCart } from '../cart/store';

describe('CartButton component', () => {
  beforeEach(() => {
    useCart.setState({ items: [] });
  });

  it('renders cart button without badge when cart is empty', () => {
    render(<CartButton />);
    const label = screen.getByText('Cart');
    expect(label).toBeInTheDocument();
    expect(screen.queryByText(/\/\s*\$/)).not.toBeInTheDocument();
  });

  it('renders cart button with total count and amount badge', () => {
    useCart.setState({ items: [{ id: 1, quantity: 2 }] });

    render(<CartButton />);
    const badge = screen.getByText(/2\s*\/\s*\$\s*219\.9/);
    expect(badge).toBeInTheDocument();
  });
});
