import React, { FunctionComponent } from 'react';
import { InfinitySpin } from 'react-loader-spinner';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFrown } from '@fortawesome/free-solid-svg-icons';
import { useGetCityWeatherQuery } from '../api/weather-api';
import { CityWeather } from './city-weather';

type CityResultProps = {
  city: string;
};

export const CityResult: FunctionComponent<CityResultProps> = ({ city }) => {
  const { data, isFetching, error } = useGetCityWeatherQuery(city);

  if (isFetching) {
    return (
      <>
        <br />
        <br />
        <InfinitySpin width='100px' />
      </>
    );
  }

  if (error) {
    const notFound = 'status' in error && error.status === 404;
    return (
      <>
        <br />
        <br />
        <span className="error-message">
          <FontAwesomeIcon icon={faFrown} />
          <span style={{ fontSize: '20px' }}>
            {notFound ? ` Sorry, ${city} not found` : ` Sorry, weather for ${city} could not be loaded`}
          </span>
        </span>
      </>
    );
  }

  return data ? <CityWeather {...data} /> : null;
};
