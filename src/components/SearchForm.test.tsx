import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchForm } from './SearchForm';

describe('SearchForm', () => {
  it('disables Search button if city is empty', async () => {
    const user = userEvent.setup();
    render(<SearchForm onSearch={vi.fn()} />);
    const input = screen.getByLabelText(/city/iu);
    const submitButton = screen.getByRole('button', { name: /search/iu });
    expect(submitButton).toBeDisabled();
    await user.type(input, '   ');
    expect(submitButton).toBeDisabled();
    await user.type(input, 'Minsk');
    expect(submitButton).toBeEnabled();
  });

  it('runs onSearch with trimmed city name and selected units', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();

    render(<SearchForm onSearch={handleSearch} />);

    const cityInput = screen.getByLabelText(/city/iu);
    const unitsSelect = screen.getByLabelText(/units/iu);
    const submitButton = screen.getByRole('button', { name: /search/iu });
    await user.type(cityInput, '  London  ');
    await user.selectOptions(unitsSelect, 'imperial');
    await user.click(submitButton);

    expect(handleSearch).toHaveBeenCalledTimes(1);
    expect(handleSearch).toHaveBeenCalledWith('London', 'imperial');
  });

  it('sends metric unit by default ', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();
    render(<SearchForm onSearch={handleSearch} />);
    await user.type(screen.getByLabelText(/city/iu), 'Boston');
    await user.click(screen.getByRole('button', { name: /search/iu }));
    expect(handleSearch).toHaveBeenCalledWith('Boston', 'metric');
  });
});
