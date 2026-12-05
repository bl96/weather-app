import { CityWeatherProps } from '../types/city-weather';
import { WeatherResponse } from '../api/weather-response';

export const toCityWeather = (response: WeatherResponse): CityWeatherProps => ({
  name: response.name,
  country: response.sys.country,
  description: response.weather[0].description,
  icon: response.weather[0].icon,
  windSpeed: response.wind.speed,
  temp: response.main.temp,
});
