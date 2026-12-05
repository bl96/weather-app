import React, { FunctionComponent } from 'react';
import { useAppSelector } from '../../../app/hooks';
import { selectCities } from '../cities-slice';
import { useCitySearchForm } from '../hooks/use-city-search-form';
import { CityResult } from './city-result';

const Weather: FunctionComponent = () => {
  const { register, errors, onSubmit } = useCitySearchForm();
  const cities = useAppSelector(selectCities);

  return (
    <div>
      <h1 className="app-name">
        Weather App<span>🌤</span>
      </h1>
      <form onSubmit={onSubmit} noValidate>
        <div className="search-bar">
          <input
            type="text"
            className="city-search"
            placeholder="Search cities, e.g. Praha, Wien"
            {...register('query')}
          />
        </div>
        {errors.query && (
          <span className="error-message">
            <span style={{ fontSize: '20px' }}>{errors.query.message}</span>
          </span>
        )}
      </form>

      {cities.map((city) => (
        <CityResult key={city} city={city} />
      ))}
    </div>
  );
}

export default Weather;
