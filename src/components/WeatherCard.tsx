import type { SearchResult } from '../types.ts';
import { formatTemperature } from '../utils/weather.ts';
import { useContext } from 'react';
import { OnStoreContext, ResultContext } from '../App.tsx';
import type { MouseEventHandler } from 'react';

export function WeatherCard() {
  const result: SearchResult | null = useContext(ResultContext);
  const onStore: MouseEventHandler<HTMLButtonElement> | undefined = useContext(OnStoreContext);
  if (!result) return null;
  return (
    <article className="weather-card">
      <div>
        <p className="location-label">{result.name}</p>
        <p className="temperature">{formatTemperature(result.weather.tempC, result.units)}</p>
        <p>Weather code: {result.weather.code}</p>
      </div>
      <button type="button" onClick={onStore}>
        Add to saved
      </button>
    </article>
  );
}
