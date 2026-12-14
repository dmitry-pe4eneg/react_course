import type { SavedLocation, SavedLocationsAction } from '../types';

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'add':
      return state.some((item) => item.id === action.location.id)
        ? state.map((item) => (item.id === action.location.id ? action.location : item))
        : [...state, action.location];
    case 'remove':
      return state.filter((item) => item.id !== action.id);
    case 'refetchStarted':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'loading', error: undefined } : item,
      );

    case 'refetchSucceeded':
      return state.map((item) =>
        item.id === action.id
          ? {
              ...item,
              status: 'success',
              error: undefined,
              weather: {
                tempC: action.tempC,
                code: action.code,
                fetchedAt: action.fetchedAt,
              },
            }
          : item,
      );

    case 'refetchFailed':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'error', error: action.error } : item,
      );
  }
}
