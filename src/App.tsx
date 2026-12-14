/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { createContext, useReducer, useEffect, useState, type MouseEventHandler } from 'react';
import type {
  Units,
  SavedLocation,
  SearchRequest,
  SearchState,
  SearchResult,
  SavedLocationsAction,
} from './types';
import { LOCAL_STORAGE_KEY } from './constants.ts';
import { savedLocationsReducer } from './reducers/savedLocationsReducer.ts';
import { SearchForm } from './components/SearchForm.tsx';
import { WeatherResults } from './components/WeatherResults.tsx';
import { fetchWeather } from './utils/weather.ts';
import { useLocalStorage } from './hooks/useLocalStorage.ts';
import { SavedLocations } from './components/SavedLocations.tsx';
import * as React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';

function saveWeatherResult(
  result: SearchResult | null,
  dispatch: (action: SavedLocationsAction) => void,
) {
  if (!result) return;
  const location: SavedLocation = {
    id: `${result.latitude.toFixed(4)},${result.longitude.toFixed(4)}`,
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    units: result.units,
    weather: { ...result.weather, fetchedAt: Date.now() },
    status: 'success',
  };
  dispatch({ type: 'add', location });
}
function getWeather(
  request: SearchRequest,
  setState: React.Dispatch<React.SetStateAction<SearchState>>,
) {
  const controller = new AbortController();
  void fetchWeather(request.city, request.units, controller.signal)
    .then((data) =>
      setState({ status: 'success', request, result: { ...data, units: request.units } }),
    )
    .catch((cause) => {
      console.log(`fetchWeather Error:`);
      console.error(cause);
      setState({
        status: 'error',
        request,
        error: cause instanceof Error ? cause.message : 'Could not load weather.',
      });
    });
  return () => controller.abort();
}

export const ResultContext = createContext<SearchResult | null>(null);
export const OnStoreContext = createContext<MouseEventHandler<HTMLButtonElement> | undefined>(
  () => {},
);
function TestErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);
  if (shouldThrow) throw new Error('This error was triggered by the test button.');
  return (
    <button type="button" className="test-error" onClick={() => setShouldThrow(true)}>
      Trigger test error
    </button>
  );
}
export function App() {
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    LOCAL_STORAGE_KEY,
    [],
  );
  const [locations, dispatch] = useReducer(savedLocationsReducer, storedLocations);
  const [state, setState] = useState<SearchState>({ status: 'idle' });
  const request = state.status === 'idle' ? null : state.request;
  const error = state.status === 'error' ? state.error : '';
  const result = state.status === 'success' ? state.result : null;

  useEffect(() => {
    setStoredLocations(locations);
  }, [locations, setStoredLocations]);

  useEffect(() => {
    if (!request) return;
    getWeather(request, setState);
  }, [request]);

  return (
    <ResultContext.Provider value={result}>
      <main className="app">
        <h1>Weather Dashboard</h1>
        <ErrorBoundary>
          <SearchForm
            onSearch={(city: string, units: Units) => {
              setState({ status: 'loading', request: { city, units } });
            }}
          />
          <OnStoreContext.Provider value={() => saveWeatherResult(result, dispatch)}>
            {state.status === 'loading' ? (
              <p className="loading">Loading...</p>
            ) : (
              <WeatherResults error={error} />
            )}
          </OnStoreContext.Provider>
          <SavedLocations
            locations={locations}
            onRefetch={dispatch}
            onDelete={(id: string) => dispatch({ type: 'remove', id })}
          />
          <TestErrorTrigger />
        </ErrorBoundary>
      </main>
    </ResultContext.Provider>
  );
}
