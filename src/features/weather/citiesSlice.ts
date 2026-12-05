import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type CitiesState = {
  cities: string[];
};

const initialState: CitiesState = {
  cities: [],
};

const citiesSlice = createSlice({
  name: 'cities',
  initialState,
  reducers: {
    citiesSearched(state, action: PayloadAction<string[]>) {
      state.cities = action.payload;
    },
  },
  selectors: {
    selectCities: (state) => state.cities,
  },
});

export const { citiesSearched } = citiesSlice.actions;
export const { selectCities } = citiesSlice.selectors;
export default citiesSlice;
