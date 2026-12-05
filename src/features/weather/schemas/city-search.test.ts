import { citySearchSchema, parseCities } from './city-search';

describe('parseCities', () => {
  it('splits on commas and trims each city', () => {
    expect(parseCities(' Bratislava,Praha ,  Wien ')).toEqual(['Bratislava', 'Praha', 'Wien']);
  });

  it('drops empty entries', () => {
    expect(parseCities('Praha, , ,Wien,')).toEqual(['Praha', 'Wien']);
  });

  it('drops case-insensitive duplicates and keeps the first spelling', () => {
    expect(parseCities('Praha, praha, PRAHA, Wien')).toEqual(['Praha', 'Wien']);
  });

  it('keeps the input order', () => {
    expect(parseCities('Wien, Bratislava, Praha')).toEqual(['Wien', 'Bratislava', 'Praha']);
  });

  it('returns a single city unchanged', () => {
    expect(parseCities('Košice')).toEqual(['Košice']);
  });
});

describe('citySearchSchema', () => {
  it('turns the query into a list of cities', () => {
    expect(citySearchSchema.parse({ query: 'Praha, Wien' })).toEqual({ query: ['Praha', 'Wien'] });
  });

  it.each(['', '   ', ' , ,'])('rejects %j with a message', (query) => {
    const result = citySearchSchema.safeParse({ query });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Enter at least one city');
      expect(result.error.issues[0].path).toEqual(['query']);
    }
  });

  it.each([undefined, null])('rejects a %p query', (query) => {
    const result = citySearchSchema.safeParse({ query });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['query']);
    }
  });

  it.each([undefined, null])('rejects %p instead of form values', (values) => {
    expect(citySearchSchema.safeParse(values).success).toBe(false);
  });
});
