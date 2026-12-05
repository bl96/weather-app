import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: string[] = [];

const citiesSlice = createSlice({
  name: 'cities',
  initialState,
  reducers: {
    citiesSearched: (_state, action: PayloadAction<string[]>) => action.payload,
  },
  selectors: {
    selectCities: (state) => state,
  },
});

export const { citiesSearched } = citiesSlice.actions;
export const { selectCities } = citiesSlice.selectors;
export default citiesSlice;
