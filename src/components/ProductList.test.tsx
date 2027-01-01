import { render, screen } from '@testing-library/react';
import { ProductList } from './ProductList';
import { PRODUCTS } from '../data/products';

describe('ProductList', () => {
  it('renders the product catalog section with all products', () => {
    render(<ProductList />);

    const section = screen.getByLabelText('Product catalog');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('product-grid');

    const firstProduct = PRODUCTS[0];
    expect(screen.getByText(firstProduct.title)).toBeInTheDocument();
    expect(screen.getByText(`$${firstProduct.price}`)).toBeInTheDocument();
    expect(screen.getByText(`#${firstProduct.id}`)).toBeInTheDocument();
  });
});
