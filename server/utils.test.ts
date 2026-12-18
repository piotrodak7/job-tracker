import { describe, it, expect } from 'vitest';
import { withoutNulls } from './utils.ts';

describe('withoutNulls', () => {
  it('removes fields with null', () => {
    expect(withoutNulls({ a: null, b: 0 })).toEqual({ b: 0 });
  });

  it('keeps empty string, 0 and false', () => {
    expect(withoutNulls({ a: '', b: 0, c: false })).toEqual({
      a: '',
      b: 0,
      c: false,
    });
  });

  it('returns an empty object for an empty object', () => {
    expect(withoutNulls({})).toEqual({});
  });
});
