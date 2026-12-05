import React, { FunctionComponent } from 'react';
import { useCityWeather } from '../hooks/use-city-weather';
import { CityWeather } from './city-weather';
import { ErrorMessage } from './error-message';
import { Loader } from './loader';

type CityResultProps = {
  city: string;
};

export const CityResult: FunctionComponent<CityResultProps> = ({ city }) => {
  const { weather, isFetching, errorMessage } = useCityWeather(city);

  if (isFetching) {
    return <Loader />;
  }

  if (errorMessage) {
    return <ErrorMessage message={errorMessage} />;
  }

  return weather ? <CityWeather {...weather} /> : null;
};
