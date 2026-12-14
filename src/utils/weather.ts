import type { Units, LocationWeather } from '../types.ts';
import { UNIT_SYMBOLS } from '../constants.ts';

interface ForecastResponse {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
  };
}

function convertTemperature(inTemperature: Units, outTemperature: Units, temp: number): number {
  if ('metric' === inTemperature && 'imperial' === outTemperature) return (temp * 9) / 5 + 32;
  if ('imperial' === inTemperature && 'metric' === outTemperature) return ((temp - 32) * 5) / 9;
  return temp;
}

export function formatTemperature(tempC: number, units: Units): string {
  return `${Math.round(convertTemperature('metric', units, tempC))} ${UNIT_SYMBOLS[units]}`;
}

export async function fetchWeather(
  city: string,
  units: Units,
  signal?: AbortSignal,
): Promise<LocationWeather> {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name=${encodeURIComponent(city)}`;
  const geoResponse = await fetch(geoUrl, { signal });
  if (!geoResponse.ok) throw new Error(`Failed to retrieve coordinates for ${city}. Server error.`);

  const geoData = await geoResponse.json();

  const place = geoData.results?.[0];
  if (!place) throw new Error(`Could not find coordinates for ${city}.`);

  const temperatureUnit = units === 'imperial' ? 'fahrenheit' : 'celsius';
  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}` +
    `&longitude=${place.longitude}&current=temperature_2m,weather_code` +
    `&temperature_unit=${temperatureUnit}&timezone=auto`;
  const forecastResponse = await fetch(forecastUrl, { signal });
  if (!forecastResponse.ok)
    throw new Error('Weather data is temporarily unavailable. Server error.');

  const forecastData = (await forecastResponse.json()) as ForecastResponse;
  const temperature = forecastData.current?.temperature_2m;
  const code = forecastData.current?.weather_code;
  if (typeof temperature !== 'number' || typeof code !== 'number') {
    throw new TypeError('Weather data was incomplete. Please try again.');
  }

  return {
    name: place.name,
    latitude: place.latitude,
    longitude: place.longitude,
    weather: {
      tempC: convertTemperature(units, 'metric', temperature),
      code,
    },
  };
}
