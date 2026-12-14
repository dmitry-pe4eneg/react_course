import { useState } from 'react';
import type { SubmitEvent } from 'react';
import type { Units } from '../types';
import { UNIT_SYMBOLS } from '../constants';

interface SearchFormProps {
  onSearch: (city: string, units: Units) => void;
}
export function SearchForm({ onSearch }: SearchFormProps) {
  const [city, setCity] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<Units>('metric');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim(), selectedUnit);
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div>
        <label htmlFor="city">City:</label>
        <input
          type="text"
          id="city"
          name="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          required
        />
      </div>

      <div>
        <label htmlFor="units">Units:</label>
        <select
          id="units"
          name="units"
          value={selectedUnit}
          onChange={(e) => setSelectedUnit(e.target.value as Units)}
        >
          {Object.entries(UNIT_SYMBOLS).map(([unit, symbol]) => (
            <option key={unit} value={unit}>
              {unit} ({symbol})
            </option>
          ))}
        </select>
      </div>

      <button type="submit" disabled={!city.trim()}>
        Search
      </button>
    </form>
  );
}
