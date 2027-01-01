import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartTable } from './CartTable';
import { useCart } from '../cart/store';

describe('CartTable component', () => {
  beforeEach(() => {
    useCart.setState({ items: [] });
  });

  it('renders "Your cart is empty" when there are no items', () => {
    render(<CartTable />);
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('renders cart items and totals correctly when cart has items', () => {
    useCart.setState({ items: [{ id: 1, quantity: 22 }] });

    render(<CartTable />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Total Count')).toBeInTheDocument();
    expect(screen.getByText('Sum')).toBeInTheDocument();

    const cell = screen.getByRole('cell', { name: 'Total count' });
    expect(cell).toHaveTextContent('22');

    const increaseBtn = screen.getByRole('button', { name: '+' });
    fireEvent.click(increaseBtn);
    expect(cell).toHaveTextContent('23');
    expect(useCart.getState().items[0]).toStrictEqual({ id: 1, quantity: 23 });

    const decreaseBtn = screen.getByRole('button', { name: '-' });
    fireEvent.click(decreaseBtn);
    expect(cell).toHaveTextContent('22');
    expect(useCart.getState().items[0]).toStrictEqual({ id: 1, quantity: 22 });
  });
});
