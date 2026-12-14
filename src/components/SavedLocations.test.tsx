import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SavedLocations } from './SavedLocations';
import { SavedLocationsCard } from './SavedLocationsCard';
import type { SavedLocation } from '../types.ts';

vi.mock('./SavedLocationsCard', () => ({
  SavedLocationsCard: vi.fn(({ location }) => (
    <li data-testid="saved-location-card">{location.name}</li>
  )),
}));

const mockLocations: SavedLocation[] = [
  {
    id: '1',
    name: 'Buenos Aires',
    units: 'metric' as const,
    status: 'idle' as const,
    latitude: 0,
    longitude: 0,
  },
  {
    id: '2',
    name: 'Berlin',
    units: 'metric' as const,
    status: 'idle' as const,
    latitude: 0,
    longitude: 0,
  },
];

describe('SavedLocations', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows "No saved locations" message', () => {
    render(<SavedLocations locations={[]} onRefetch={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByRole('heading', { name: /Saved locations/iu })).toBeInTheDocument();
    expect(screen.getByText('No saved locations')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('checks locations cards', () => {
    const mockOnRefetch = vi.fn();
    const mockOnDelete = vi.fn();

    render(
      <SavedLocations
        locations={mockLocations}
        onRefetch={mockOnRefetch}
        onDelete={mockOnDelete}
      />,
    );

    // Сообщение о пустом списке отсутствует
    expect(screen.queryByText('No saved locations yet.')).not.toBeInTheDocument();

    // Список <ul> и нужное количество карточек присутствуют в DOM
    expect(screen.getByRole('list')).toBeInTheDocument();
    const cards = screen.getAllByTestId('saved-location-card');
    expect(cards).toHaveLength(2);
    expect(cards[0]).toHaveTextContent('Buenos Aires');
    expect(cards[1]).toHaveTextContent('Berlin');

    expect(SavedLocationsCard).toHaveBeenCalledTimes(2);
    expect(vi.mocked(SavedLocationsCard).mock.calls[0][0]).toEqual({
      location: mockLocations[0],
      onRefetch: mockOnRefetch,
      onDelete: mockOnDelete,
    });
    expect(vi.mocked(SavedLocationsCard).mock.calls[1][0]).toEqual({
      location: mockLocations[1],
      onRefetch: mockOnRefetch,
      onDelete: mockOnDelete,
    });
  });
});
