import citiesSlice, { citiesSearched, selectCities } from './cities-slice';

const reducer = citiesSlice.reducer;

describe('citiesSlice', () => {
  it('starts with no cities', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual([]);
  });

  it('citiesSearched replaces the previous list', () => {
    expect(reducer(['Praha'], citiesSearched(['Wien', 'Bratislava']))).toEqual(['Wien', 'Bratislava']);
  });

  it('selectCities reads the list from the root state', () => {
    expect(selectCities({ cities: ['Praha'] })).toEqual(['Praha']);
  });
});
