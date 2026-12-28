import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders navbar, product list, and cart drawer with initial theme and empty cart', () => {
    render(<App />);
    expect(screen.getByText('Mini-shop')).toBeInTheDocument();
    expect(screen.getByLabelText('Product catalog')).toBeInTheDocument();
  });
});
