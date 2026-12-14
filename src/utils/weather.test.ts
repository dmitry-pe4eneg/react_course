import { formatTemperature } from './weather.ts';
import { fetchWeather } from './weather.ts';

describe('formatTemperature', () => {
  it('gets temperature in Fahrenheit', () => {
    expect(formatTemperature(0, 'imperial')).toEqual('32 °F');
    expect(formatTemperature(7, 'imperial')).toEqual('45 °F');
  });
});

const mockJsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status });

function testMetricWeather() {
  it('returns metric weather for a found city', async () => {
    const signal = new AbortController().signal;
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        mockJsonResponse({ results: [{ name: 'London', latitude: 51.5, longitude: -0.12 }] }),
      )
      .mockResolvedValueOnce(
        mockJsonResponse({ current: { temperature_2m: 18, weather_code: 1 } }),
      );

    await expect(fetchWeather('London', 'metric', signal)).resolves.toEqual({
      name: 'London',
      latitude: 51.5,
      longitude: -0.12,
      weather: { tempC: 18, code: 1 },
    });

    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      'https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name=London',
      { signal },
    );
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      'https://api.open-meteo.com/v1/forecast?latitude=51.5&longitude=-0.12&current=temperature_2m,weather_code&temperature_unit=celsius&timezone=auto',
      { signal },
    );
  });
}

function testImperialAndEncoding() {
  it('uses imperial units and converts the returned temperature to Celsius', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        mockJsonResponse({ results: [{ name: 'New York', latitude: 40.71, longitude: -74.01 }] }),
      )
      .mockResolvedValueOnce(
        mockJsonResponse({ current: { temperature_2m: 68, weather_code: 2 } }),
      );

    await expect(fetchWeather('New York', 'imperial')).resolves.toEqual({
      name: 'New York',
      latitude: 40.71,
      longitude: -74.01,
      weather: { tempC: 20, code: 2 },
    });

    expect(globalThis.fetch).toHaveBeenNthCalledWith(
      2,
      'https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=auto',
      { signal: undefined },
    );
  });

  it('URL-encodes the city name', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        mockJsonResponse({
          results: [{ name: 'Buenos Aires', latitude: -34.61, longitude: -58.38 }],
        }),
      )
      .mockResolvedValueOnce(
        mockJsonResponse({ current: { temperature_2m: 25, weather_code: 0 } }),
      );

    await fetchWeather('Buenos Aires', 'metric');

    expect(globalThis.fetch).toHaveBeenNthCalledWith(
      1,
      'https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name=Buenos%20Aires',
      { signal: undefined },
    );
  });
}

function testGeocodingErrors() {
  it('throws a city lookup error when geocoding fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(fetchWeather('London', 'metric')).rejects.toThrow(
      'Failed to retrieve coordinates for London. Server error.',
    );
  });

  it('throws an error when no geocoding result exists', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(mockJsonResponse({}));

    await expect(fetchWeather('Nowhere', 'metric')).rejects.toThrow(
      'Could not find coordinates for Nowhere.',
    );
  });
}

function testForecastErrors() {
  it('throws an error when forecast fetching fails', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        mockJsonResponse({ results: [{ name: 'London', latitude: 51.5, longitude: -0.12 }] }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 503 }));

    await expect(fetchWeather('London', 'metric')).rejects.toThrow(
      'Weather data is temporarily unavailable.',
    );
  });

  it('throws an error when forecast data is incomplete', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        mockJsonResponse({ results: [{ name: 'London', latitude: 51.5, longitude: -0.12 }] }),
      )
      .mockResolvedValueOnce(mockJsonResponse({ current: { temperature_2m: 18 } }));

    await expect(fetchWeather('London', 'metric')).rejects.toThrow(
      'Weather data was incomplete. Please try again.',
    );
  });
}

describe('fetchWeather', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe('Metric weather', testMetricWeather);
  describe('Imperial units and URL encoding', testImperialAndEncoding);
  describe('Geocoding errors', testGeocodingErrors);
  describe('Forecast errors', testForecastErrors);
});
