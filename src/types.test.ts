import { describe, it, expect } from 'vitest';
import { JobApplicationFormValuesSchema } from './types.ts';

describe('JobApplicationFormValuesSchema', () => {
  it('turns empty salary into null', () => {
    const result = JobApplicationFormValuesSchema.safeParse({
      company: 'HP',
      position: 'HP',
      salary: '',
    });
    expect(result.data).toEqual({
      company: 'HP',
      position: 'HP',
      salary: null,
    });
  });

  it('trims company', () => {
    const result = JobApplicationFormValuesSchema.safeParse({
      company: ' HP ',
      position: 'HP',
    });
    expect(result.data).toEqual({ company: 'HP', position: 'HP' });
  });

  it('fails without company', () => {
    const result = JobApplicationFormValuesSchema.safeParse({
      position: 'HP',
    });
    expect(result.success).toBe(false);
  });
});
