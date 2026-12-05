import React, { FunctionComponent, KeyboardEvent, useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { InfinitySpin } from 'react-loader-spinner';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFrown } from '@fortawesome/free-solid-svg-icons';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { citiesSearched, selectCities } from '../cities-slice';
import { useGetCityWeatherQuery } from '../api/weather-api';
import { toDate } from '../utils/tools';

const Weather: FunctionComponent = () => {
  const [query, setQuery] = useState('');
  const dispatch = useAppDispatch();
  const [city] = useAppSelector(selectCities);
  const { data, isFetching, isError } = useGetCityWeatherQuery(city ?? skipToken);

  const search = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      dispatch(citiesSearched([query.trim()]));
      setQuery('');
    }
  };

  return (
    <div>
      <h1 className="app-name">
        Weather App<span>🌤</span>
      </h1>
      <div className="search-bar">
        <input
          type="text"
          className="city-search"
          placeholder="Search City.."
          name="query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={search}
        />
      </div>

      {isFetching && (
        <>
          <br />
          <br />
          <InfinitySpin width='100px' />
        </>
      )}
      {!isFetching && isError && (
        <>
          <br />
          <br />
          <span className="error-message">
            <FontAwesomeIcon icon={faFrown} />
            <span style={{ fontSize: '20px' }}> Sorry, City not found</span>
          </span>
        </>
      )}

      {!isFetching && data && (
        <div>
          <div className="city-name">
            <h2>
              {data.name}, <span>{data.country}</span>
            </h2>
          </div>
          <div className="date">
            <span>{toDate()}</span>
          </div>
          <div className="icon-temp">
            <img
              className=""
              src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
              alt={data.description}
            />
            {Math.round(data.temp)}
            <sup className="deg">&deg;C</sup>
          </div>
          <div className="des-wind">
            <p>{data.description.toUpperCase()}</p>
            <p>Wind Speed: {data.windSpeed}m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
