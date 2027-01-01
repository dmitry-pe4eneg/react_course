import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from './ProductCard';
import { useCart } from '../cart/store';
import { MOCK_PRODUCT } from '../data/mocks.ts';

describe('ProductCard component', () => {
  it('renders product details correctly', () => {
    render(<ProductCard product={MOCK_PRODUCT} />);

    expect(screen.getByText(MOCK_PRODUCT.title)).toBeInTheDocument();
    expect(screen.getByText(`\$${MOCK_PRODUCT.price}`)).toBeInTheDocument();
    expect(screen.getByText(`#${MOCK_PRODUCT.id}`)).toBeInTheDocument();

    const img = screen.getByRole('img', { name: MOCK_PRODUCT.title });
    expect(img).toHaveAttribute('src', MOCK_PRODUCT.image);
  });

  it('adds item to cart when "Add to cart" button is clicked', () => {
    useCart.setState({ items: [] });
    render(<ProductCard product={MOCK_PRODUCT} />);
    const addButton = screen.getByRole('button', { name: /add to cart/iu });

    fireEvent.click(addButton);
    expect(useCart.getState().items).toEqual([{ id: MOCK_PRODUCT.id, quantity: 1 }]);
  });
});
