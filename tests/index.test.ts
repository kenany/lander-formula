import { lander } from 'lander-formula';
import { describe, expect, it } from 'vitest';

describe('lander', () => {
  it('should be a function', () => {
    expect(lander).toBeTypeOf('function');
  });

  it('should estimate 100 for 10', () => {
    expect(Math.abs(lander(100, 10) - 134)).toBeLessThanOrEqual(1);
  });

  it('should estimate 100 for 6', () => {
    expect(Math.abs(lander(100, 6) - 117)).toBeLessThanOrEqual(1);
  });
});
