/**
 * utils.js
 * --------
 * Shared utility functions used across the application.
 *
 * JS Concepts Demonstrated:
 *  - Pure functions
 *  - Promise-based async control
 *  - Default parameters
 *  - Destructuring
 *  - Array spread operator
 */

/**
 * sleep(ms) — returns a Promise that resolves after `ms` milliseconds.
 * Used with `await` to pause algorithm animation between steps.
 *
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise<void>}
 */
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * randomInt(min, max) — returns a random integer between min and max (inclusive).
 *
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * generateArray(size) — creates an array of random integers.
 * Values are between 5 and 100 (normalized for bar heights).
 *
 * @param {number} size - Number of elements
 * @returns {number[]}
 */
export function generateArray(size) {
  return Array.from({ length: size }, () => randomInt(5, 100));
  // Array.from: creates array from array-like or iterable
  // { length: size }: array-like object with only length
  // Arrow function as map: called for each index to generate values
}

/**
 * formatNumber(n) — formats large numbers with commas for readability.
 *
 * @param {number} n
 * @returns {string}
 */
export function formatNumber(n) {
  return n.toLocaleString();
}

/**
 * formatTime(ms) — converts milliseconds to a human-readable string.
 *
 * @param {number} ms
 * @returns {string}
 */
export function formatTime(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

/**
 * clamp(val, min, max) — constrains a value within [min, max].
 *
 * @param {number} val
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/**
 * speedToDelay(speedLevel) — maps 1–5 speed level to animation delay ms.
 * Higher speed = smaller delay.
 *
 * @param {number} speedLevel - Integer from 1 to 5
 * @returns {number} milliseconds
 */
export function speedToDelay(speedLevel) {
  // Delay values: [slow → fast]
  const delays = [500, 150, 50, 10, 1];
  return delays[speedLevel - 1] ?? 50;
}

/**
 * speedToLabel(speedLevel) — converts numeric speed to display label.
 *
 * @param {number} speedLevel
 * @returns {string}
 */
export function speedToLabel(speedLevel) {
  const labels = ['Very Slow', 'Slow', 'Medium', 'Fast', 'Blazing'];
  return labels[speedLevel - 1] ?? 'Medium';
}

/**
 * deepCopy(arr) — creates a shallow copy of a number array.
 * Using spread operator to avoid mutating original array.
 *
 * @param {number[]} arr
 * @returns {number[]}
 */
export function deepCopy(arr) {
  return [...arr]; // spread: creates a new array with same values
}
