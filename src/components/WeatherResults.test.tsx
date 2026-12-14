import { render, screen } from '@testing-library/react';
import { WeatherResults } from './WeatherResults';

describe('WeatherResults', () => {
  it('Error: renders error message', () => {
    render(<WeatherResults error="Failed to fetch weather data" />);

    const errorElement = screen.getByText('Failed to fetch weather data');
    expect(errorElement).toBeInTheDocument();
    expect(errorElement).toHaveClass('error');
  });

  it('Without Errors: not render error message', () => {
    const { container } = render(<WeatherResults error="" />);

    expect(container.querySelector('.error')).not.toBeInTheDocument();
  });
});
