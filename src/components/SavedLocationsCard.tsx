import { useEffect } from 'react';
import type { SavedLocation, SavedLocationsAction } from '../types';
import { formatTemperature } from '../utils/weather';
import { fetchWeather } from '../utils/weather.ts';

interface SavedLocationsCardProps {
  location: SavedLocation;
  onRefetch: (action: SavedLocationsAction) => void;
  onDelete: (id: string) => void;
}

function refreshLocation(
  location: SavedLocation,
  dispatch: (action: SavedLocationsAction) => void,
): (() => void) | undefined {
  const shouldFetch =
    location.status === 'loading' || (location.status === 'idle' && !location.weather);
  if (!shouldFetch) return;

  const controller = new AbortController();
  void fetchWeather(location.name, location.units, controller.signal)
    .then(({ weather }) => {
      dispatch({
        type: 'refetchSucceeded',
        id: location.id,
        tempC: weather.tempC,
        code: weather.code,
        fetchedAt: Date.now(),
      });
    })
    .catch((error: unknown) => {
      if (!controller.signal.aborted) {
        dispatch({
          type: 'refetchFailed',
          id: location.id,
          error: error instanceof Error ? error.message : 'Could not refetch this location.',
        });
      }
    });

  return () => controller.abort();
}
export function SavedLocationsCard({ location, onRefetch, onDelete }: SavedLocationsCardProps) {
  useEffect(() => refreshLocation(location, onRefetch), [location, onRefetch]);
  return (
    <li className="saved-location">
      <div>
        <strong>{location.name}</strong>
        {location.weather && (
          <span className="saved-temperature">
            {formatTemperature(location.weather.tempC, location.units)}
          </span>
        )}
        {location.status === 'error' && <p className="error">{location.error}</p>}
      </div>
      <div className="saved-actions">
        <button
          type="button"
          onClick={() => onRefetch({ type: 'refetchStarted', id: location.id })}
          disabled={location.status === 'loading'}
        >
          Refetch
        </button>
        <button type="button" className="remove" onClick={() => onDelete(location.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}
