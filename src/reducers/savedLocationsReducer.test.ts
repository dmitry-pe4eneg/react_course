import type { SavedLocation } from '../types';
import { savedLocationsReducer } from './savedLocationsReducer.ts';
import { expect } from 'vitest';

const location: SavedLocation = {
  id: 'xxx',
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  units: 'metric',
  status: 'idle',
};

describe('savedLocationsReducer', () => {
  it('adds, adds duplicate, success & check tempC, error, remove', () => {
    let state = savedLocationsReducer([], { type: 'add', location });
    expect(state).toEqual([location]);
    expect(savedLocationsReducer(state, { type: 'add', location })).toEqual(state);

    state = savedLocationsReducer(state, { type: 'refetchStarted', id: 'xxx' });
    expect(state[0].status).toBe('loading');

    state = savedLocationsReducer(state, {
      type: 'refetchSucceeded',
      id: 'xxx',
      tempC: 24,
      code: 3,
      fetchedAt: 0,
    });
    expect(state[0].status).toBe('success');
    expect(state[0].weather?.tempC).toBe(24);
    expect(state[0].weather?.code).toBe(3);
    expect(state[0].weather?.fetchedAt).toBe(0);

    state = savedLocationsReducer(state, {
      type: 'refetchFailed',
      id: 'xxx',
      error: 'Blue screen',
    });
    expect(state[0].error).toBe('Blue screen');

    state = savedLocationsReducer(state, { type: 'remove', id: 'xxx' });
    expect(state).toEqual([]);
  });
});
