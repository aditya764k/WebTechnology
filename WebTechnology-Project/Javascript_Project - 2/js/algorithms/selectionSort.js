/**
 * selectionSort.js
 * ----------------
 * Selection Sort implemented as a Generator function.
 *
 * JS Concepts Demonstrated:
 *  - Generator functions (function*)
 *  - yield keyword
 *  - Variable tracking (minIdx)
 *  - Conditional swap
 *  - Array destructuring swap
 *
 * How it works:
 *   - Divides array into sorted (left) and unsorted (right) portions
 *   - Finds the MINIMUM element in the unsorted portion
 *   - Swaps it to the beginning of the unsorted portion
 *   - Unlike bubble sort, makes at most n-1 swaps (efficient for writes)
 *
 * Time Complexity: O(n²) always
 * Space Complexity: O(1) — in-place
 */

/**
 * selectionSortGen(arr) — Generator for selection sort animation.
 *
 * Step types:
 *   - 'compare' : comparing arr[j] with current minimum
 *   - 'swap'    : swapping minimum into position
 *   - 'sorted'  : element confirmed in final position
 *   - 'pivot'   : current minimum candidate being tracked
 *
 * @param {number[]} arr
 * @generator
 */
export function* selectionSortGen(arr) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;  // Assume the current position holds the minimum

    for (let j = i + 1; j < n; j++) {
      // Yield comparing step — show bars being examined
      yield { type: 'compare', indices: [minIdx, j] };

      if (arr[j] < arr[minIdx]) {
        minIdx = j;  // Found a new minimum — update min index
      }

      // Show the current minimum tracker as 'pivot' color
      yield { type: 'pivot', indices: [minIdx] };
    }

    // Only swap if minimum is not already in the correct position
    if (minIdx !== i) {
      // Destructuring swap — swap arr[i] and arr[minIdx]
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];

      yield { type: 'swap', indices: [i, minIdx] };
    }

    // The element at position i is now permanently sorted
    yield { type: 'sorted', indices: [i] };
  }

  // Final element is automatically sorted
  yield { type: 'sorted', indices: [n - 1] };
}
