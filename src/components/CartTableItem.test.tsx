import { render, screen } from '@testing-library/react';
import { CartTableItem } from './CartTableItem';
import { MOCK_CART_ITEM } from '../data/mocks.ts';

describe('CartTableItem', () => {
  const mockAddItem = vi.fn();
  const mockReduceItem = vi.fn();

  it('renders cart item details, image, quantity, and total line price correctly', () => {
    render(
      <table>
        <tbody>
          <CartTableItem
            cartItem={MOCK_CART_ITEM}
            addItem={mockAddItem}
            reduceItem={mockReduceItem}
          />
        </tbody>
      </table>,
    );

    const image = screen.getByRole('img', { name: MOCK_CART_ITEM.title });
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', MOCK_CART_ITEM.image);

    expect(screen.getByText(MOCK_CART_ITEM.title)).toBeInTheDocument();
    expect(
      screen.getByText(`#${MOCK_CART_ITEM.id} · $${MOCK_CART_ITEM.price}`),
    ).toBeInTheDocument();
    expect(screen.getByText(MOCK_CART_ITEM.quantity)).toBeInTheDocument();
    expect(screen.getByText('$219.9')).toBeInTheDocument();
  });
});
