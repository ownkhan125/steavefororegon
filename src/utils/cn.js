/**
 * Merge an arbitrary mix of className inputs into a single string.
 *
 * Accepts strings, falsy values, and nested arrays so callers can write
 * conditional class lists inline without an extra dependency. Falsy values
 * are dropped so `cn('a', cond && 'b')` collapses cleanly when `cond` is
 * false.
 *
 * @param {...(string | false | null | undefined | Array<unknown>)} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return inputs.flat(Infinity).filter(Boolean).join(' ')
}
