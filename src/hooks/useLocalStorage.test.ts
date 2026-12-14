import { act, renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => window.localStorage.clear());

  it('reads from storage and updates', () => {
    window.localStorage.setItem('test-key', JSON.stringify('test value'));
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
    expect(result.current[0]).toBe('test value');

    act(() => result.current[1]('updated'));
    expect(JSON.parse(window.localStorage.getItem('test-key') ?? 'null')).toBe('updated');
  });

  it('writes and reads objects', () => {
    const initialObj = { city: 'Berlin', units: 'metric' };
    const updatedObj = { city: 'Munich', units: 'imperial' };

    const { result, unmount } = renderHook(() => useLocalStorage('test-key', initialObj));
    act(() => result.current[1](updatedObj));
    expect(JSON.parse(window.localStorage.getItem('test-key') ?? 'null')).toEqual(updatedObj);

    unmount();
    const { result: reloadedResult } = renderHook(() => useLocalStorage('test-key', initialObj));
    expect(reloadedResult.current[0]).toEqual(updatedObj);
  });

  it('uses invalid JSON', () => {
    window.localStorage.setItem('test-key', '{wrong');
    const { result } = renderHook(() => useLocalStorage('test-key', 'alternative value'));
    expect(result.current[0]).toBe('alternative value');
  });
});
