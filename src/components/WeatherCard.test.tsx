import { render, screen, fireEvent } from '@testing-library/react';
import { WeatherCard } from './WeatherCard';
import { ResultContext, OnStoreContext } from '../App';
import type { SearchResult } from '../types';

const mockResult: SearchResult = {
  name: 'Berlin, Germany',
  latitude: 52.52,
  longitude: 13.405,
  units: 'metric',
  weather: {
    tempC: 18,
    code: 1,
  },
};

describe('WeatherCard', () => {
  it('renders nothing when ResultContext is null', () => {
    const { container } = render(
      <ResultContext.Provider value={null}>
        <WeatherCard />
      </ResultContext.Provider>,
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders location name, formatted temperature, and weather code when result is provided', () => {
    render(
      <ResultContext.Provider value={mockResult}>
        <WeatherCard />
      </ResultContext.Provider>,
    );

    expect(screen.getByText('Berlin, Germany')).toBeInTheDocument();
    expect(screen.getByText(/18/iu)).toBeInTheDocument();
    expect(screen.getByText('Weather code: 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add to saved' })).toBeInTheDocument();
  });

  it('calls onStore handler when "Add to saved" button is clicked', () => {
    const handleStore = vi.fn();

    render(
      <ResultContext.Provider value={mockResult}>
        <OnStoreContext.Provider value={handleStore}>
          <WeatherCard />
        </OnStoreContext.Provider>
      </ResultContext.Provider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Add to saved' }));

    expect(handleStore).toHaveBeenCalledTimes(1);
  });
});
