import { z } from 'zod';

// "Praha, , wien,Praha " -> ["Praha", "wien"]: trimmed, no empty entries, no case-insensitive duplicates,
// input order kept.
export const parseCities = (query: string): string[] => {
  const seen = new Set<string>();
  return query
    .split(',')
    .map((city) => city.trim())
    .filter((city) => {
      const key = city.toLowerCase();
      if (!city || seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
};

export const citySearchSchema = z.object({
  query: z
    .string()
    .transform(parseCities)
    .pipe(z.array(z.string()).min(1, 'Enter at least one city')),
});

export type CitySearchInput = z.input<typeof citySearchSchema>;
export type CitySearchOutput = z.output<typeof citySearchSchema>;
