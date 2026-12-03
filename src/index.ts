/**
 * Estimates a one-repetition maximum using Lander's formula.
 *
 * @param weight The weight lifted.
 * @param reps The number of repetitions performed with `weight`.
 * @returns The estimated one-repetition maximum.
 *
 * @example
 * ```ts
 * lander(100, 6);
 * // => 117.27093643891793
 * ```
 */
export function lander(weight: number, reps: number): number {
  return (100 * weight) / (101.3 - 2.671_23 * reps);
}
