import { useGetCityWeatherQuery } from '../api/weather-api';

export const useCityWeather = (city: string) => {
  const { data, isFetching, error } = useGetCityWeatherQuery(city);

  let errorMessage: string | undefined;
  if (error) {
    const notFound = 'status' in error && error.status === 404;
    errorMessage = notFound ? `Sorry, ${city} not found` : `Sorry, weather for ${city} could not be loaded`;
  }

  return { weather: data, isFetching, errorMessage };
};
