import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CityWeatherProps } from '../types/CityWeather';
import { WeatherResponse } from './WeatherResponse';
import { toCityWeather } from '../utils/weatherMapper';

export const weatherApi = createApi({
  reducerPath: 'weatherApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.openweathermap.org/data/2.5/' }),
  endpoints: (builder) => ({
    getCityWeather: builder.query<CityWeatherProps, string, WeatherResponse>({
      query: (city) => ({
        url: 'weather',
        params: {
          q: city,
          units: 'metric',
          appid: process.env.REACT_APP_OPENWEATHER_KEY,
        },
      }),
      transformResponse: toCityWeather,
    }),
  }),
});

export const { useGetCityWeatherQuery } = weatherApi;
