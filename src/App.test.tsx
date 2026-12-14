import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { App } from './App';
import { fetchWeather } from './utils/weather';

vi.mock('./utils/weather', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./utils/weather')>();
  return {
    ...actual,
    fetchWeather: vi.fn(),
  };
});

const mockedFetchWeather = vi.mocked(fetchWeather);

const mockApiResponse = {
  name: 'Berlin',
  latitude: 52.52,
  longitude: 13.405,
  weather: {
    tempC: 21,
    code: 0,
  },
};

function testWeatherSearch() {
  it('fetches and displays weather results when searching for a city', async () => {
    mockedFetchWeather.mockResolvedValueOnce(mockApiResponse);

    render(<App />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Berlin' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Berlin')).toBeInTheDocument();
    });

    expect(mockedFetchWeather).toHaveBeenCalledWith(
      'Berlin',
      expect.any(String),
      expect.any(AbortSignal),
    );
  });

  it('displays error message when fetchWeather fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    mockedFetchWeather.mockRejectedValueOnce(new Error('City not found'));

    render(<App />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'UnknownCity' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    await waitFor(() => {
      expect(screen.getByText('City not found')).toBeInTheDocument();
    });

    consoleSpy.mockRestore();
    logSpy.mockRestore();
  });
}

function testSavedLocations() {
  it('saves searched location to saved locations and allows deleting it', async () => {
    mockedFetchWeather.mockResolvedValueOnce(mockApiResponse);

    render(<App />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Berlin' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    const saveButton = await screen.findByRole('button', { name: 'Add to saved' });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getAllByText('Berlin').length).toBeGreaterThanOrEqual(2);
    });

    const deleteButton = screen.getByRole('button', { name: /delete/iu });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(screen.getAllByText('Berlin')).toHaveLength(1);
    });
  });
}

function testRenderingAndErrors() {
  it('renders initial dashboard UI', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Weather Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/iu })).toBeInTheDocument();
  });

  it('catches render errors in ErrorBoundary when test error button is clicked', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Trigger test error' }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Weather Dashboard' })).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
}

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe('Rendering and ErrorBoundary', testRenderingAndErrors);
  describe('Weather search', testWeatherSearch);
  describe('Saved locations', testSavedLocations);
});
