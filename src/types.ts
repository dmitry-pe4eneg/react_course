import { UNIT_SYMBOLS } from './constants';

// 'metric' | 'imperial'
export type Units = keyof typeof UNIT_SYMBOLS;

export type Status = 'idle' | 'loading' | 'success' | 'error';

export type SearchRequest = { city: string; units: Units };

export type SearchState =
  | { status: 'idle' }
  | { status: 'loading'; request: SearchRequest }
  | { status: 'success'; request: SearchRequest; result: SearchResult }
  | { status: 'error'; request: SearchRequest; error: string };

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface WeatherResult {
  tempC: number;
  code: number;
}
export interface LocationWeather {
  name: string;
  latitude: number;
  longitude: number;
  weather: WeatherResult;
}

export interface SearchResult extends LocationWeather {
  units: Units;
}

export type SavedLocationsAction =
  | { type: 'add'; location: SavedLocation }
  | { type: 'remove'; id: string }
  | { type: 'refetchStarted'; id: string }
  | { type: 'refetchSucceeded'; id: string; tempC: number; code: number; fetchedAt: number }
  | { type: 'refetchFailed'; id: string; error: string };
