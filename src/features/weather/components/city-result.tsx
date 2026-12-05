import React, { FunctionComponent } from 'react';
import { useGetCityWeatherQuery } from '../api/weather-api';
import { CityWeather } from './city-weather';
import { ErrorMessage } from './error-message';
import { Loader } from './loader';

type CityResultProps = {
  city: string;
};

export const CityResult: FunctionComponent<CityResultProps> = ({ city }) => {
  const { data, isFetching, error } = useGetCityWeatherQuery(city);

  if (isFetching) {
    return <Loader />;
  }

  if (error) {
    const notFound = 'status' in error && error.status === 404;
    return (
      <ErrorMessage
        message={notFound ? `Sorry, ${city} not found` : `Sorry, weather for ${city} could not be loaded`}
      />
    );
  }

  return data ? <CityWeather {...data} /> : null;
};
