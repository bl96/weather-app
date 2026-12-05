import { configureStore } from '@reduxjs/toolkit';
import citiesSlice from '../features/weather/citiesSlice';
import { weatherApi } from '../features/weather/api/weatherApi';

export const store = configureStore({
  reducer: {
    [citiesSlice.reducerPath]: citiesSlice.reducer,
    [weatherApi.reducerPath]: weatherApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(weatherApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
