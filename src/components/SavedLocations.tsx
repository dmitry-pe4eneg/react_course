import { SavedLocationsCard } from './SavedLocationsCard.tsx';
import type { SavedLocation, SavedLocationsAction } from '../types.ts';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRefetch: (action: SavedLocationsAction) => void;
  onDelete: (id: string) => void;
}

export function SavedLocations({ locations, onRefetch, onDelete }: SavedLocationsProps) {
  return (
    <section className="saved-locations">
      <h2>Saved locations</h2>
      {locations.length === 0 ? (
        <p>No saved locations</p>
      ) : (
        <ul className="saved-list">
          {locations.map((location) => (
            <SavedLocationsCard
              key={location.id}
              location={location}
              onRefetch={onRefetch}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
