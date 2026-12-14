import userEvent from '@testing-library/user-event/dist/cjs/index.js';
import { render, screen } from '@testing-library/react';
import { SavedLocationsCard } from './SavedLocationsCard.tsx';

const baseLocation = {
  id: '12345',
  name: 'Paris',
  units: 'metric' as const,
  status: 'idle' as const,
  latitude: 48.85341,
  longitude: 2.3488,
  weather: {
    tempC: 18,
    code: 1,
    fetchedAt: 0,
  },
};

function testCardStates() {
  it('Shows temperature only if weather exists', () => {
    const locationWithoutWeather = { ...baseLocation, weather: undefined };
    const { container } = render(
      <SavedLocationsCard
        location={locationWithoutWeather}
        onRefetch={vi.fn()}
        onDelete={vi.fn()}
      />,
    );

    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(container.querySelector('.saved-temperature')).not.toBeInTheDocument();
  });

  it('Shows error message if status == "error"', () => {
    const errorLocation = {
      ...baseLocation,
      status: 'error' as const,
      error: 'Failed to fetch weather',
    };

    render(<SavedLocationsCard location={errorLocation} onRefetch={vi.fn()} onDelete={vi.fn()} />);

    expect(screen.getByText('Failed to fetch weather')).toBeInTheDocument();
  });

  it('disable Refetch button if status == "loading"', () => {
    const loadingLocation = { ...baseLocation, status: 'loading' as const };

    render(
      <SavedLocationsCard location={loadingLocation} onRefetch={vi.fn()} onDelete={vi.fn()} />,
    );

    expect(screen.getByRole('button', { name: /refetch/iu })).toBeDisabled();
    expect(screen.getByRole('button', { name: /delete/iu })).toBeEnabled();
  });
}

function testCardActions() {
  it('run onRefetch and onDelete when buttons pressed', async () => {
    const user = userEvent.setup();
    const onRefetch = vi.fn();
    const onDelete = vi.fn();

    render(
      <SavedLocationsCard location={baseLocation} onRefetch={onRefetch} onDelete={onDelete} />,
    );

    await user.click(screen.getByRole('button', { name: /refetch/iu }));
    expect(onRefetch).toHaveBeenCalledWith({
      id: '12345',
      type: 'refetchStarted',
    });

    await user.click(screen.getByRole('button', { name: /delete/iu }));
    expect(onDelete).toHaveBeenCalledWith('12345');
  });
}

describe('SavedLocationsCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Display states', testCardStates);
  describe('User interactions', testCardActions);
});
