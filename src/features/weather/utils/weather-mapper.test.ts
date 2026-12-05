import { WeatherResponse } from '../api/weather-response';
import { toCityWeather } from './weather-mapper';

const response: WeatherResponse = {
  coord: { lon: 17.1067, lat: 48.1482 },
  weather: [{ id: 803, main: 'Clouds', description: 'broken clouds', icon: '04d' }],
  base: 'stations',
  main: { temp: 7.62, feels_like: 5.21, pressure: 1021, humidity: 76, temp_min: 6.1, temp_max: 8.9 },
  visibility: 10000,
  wind: { speed: 3.6, deg: 300 },
  clouds: { all: 75 },
  dt: 1765020000,
  sys: { type: 2, id: 2034425, country: 'SK', sunrise: 1764999000, sunset: 1765029000 },
  timezone: 3600,
  id: 3060972,
  name: 'Bratislava',
  cod: 200,
};

describe('toCityWeather', () => {
  it('maps the OpenWeatherMap response to CityWeather props', () => {
    expect(toCityWeather(response)).toEqual({
      name: 'Bratislava',
      country: 'SK',
      description: 'broken clouds',
      icon: '04d',
      windSpeed: 3.6,
      temp: 7.62,
    });
  });
});
