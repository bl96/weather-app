import React, { FunctionComponent, useEffect } from 'react';
import { toDate } from '../utils/tools';
import { CityWeatherProps } from '../types/city-weather';

export const CityWeather: FunctionComponent<CityWeatherProps> = ({ name, country, description, icon, windSpeed, temp }) => (
  <div>
    CityWeather
  </div>
)

