/**
 * bubbleSort.js
 * -------------
 * Bubble Sort implemented as a Generator function.
 *
 * JS Concepts Demonstrated:
 *  - Generator functions (function*)
 *  - yield keyword
 *  - Step object pattern
 *  - Nested loops
 *  - Array destructuring swap (ES6)
 *
 * How it works:
 *   - Compare adjacent elements (arr[j] and arr[j+1])
 *   - If left > right, swap them
 *   - Largest elements "bubble" to the end
 *   - Each pass guarantees one more element is in final position
 *   - Outer pass runs n-1 times; inner loop shrinks each time
 *
 * Time Complexity: O(n²) average/worst, O(n) best (already sorted)
 * Space Complexity: O(1) — in-place, no extra arrays used
 */

/**
 * bubbleSortGen(arr) — Generator that yields steps for animation.
 *
 * Each yielded object describes what happened in this step:
 * {
 *   type: 'compare' | 'swap' | 'sorted',
 *   indices: number[]    — bar indices involved
 * }
 *
 * @param {number[]} arr - The array to sort (mutated in place)
 * @generator
 */
export function* bubbleSortGen(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    // After each pass, the last i elements are in their final place
    for (let j = 0; j < n - 1 - i; j++) {

      // Step 1: Yield a "comparing" step — visualize which two bars are being looked at
      yield { type: 'compare', indices: [j, j + 1] };

      if (arr[j] > arr[j + 1]) {
        // Step 2: Swap using ES6 destructuring swap (no temp variable needed!)
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        // Step 3: Yield a "swap" step — signal that a swap occurred
        yield { type: 'swap', indices: [j, j + 1] };
      }
    }

    // After inner loop, element at position (n-1-i) is now sorted
    yield { type: 'sorted', indices: [n - 1 - i] };
  }

  // The first element is always sorted after all passes
  yield { type: 'sorted', indices: [0] };
}
