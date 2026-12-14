import { WeatherCard } from './WeatherCard.tsx';

interface WeatherResultsProps {
  error: string;
}
export function WeatherResults({ error }: WeatherResultsProps) {
  return (
    <section className="weather-results">
      {error && <p className="error">{error}</p>}
      <WeatherCard />
    </section>
  );
}
