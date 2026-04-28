/**
 * insertionSort.js
 * ----------------
 * Insertion Sort implemented as a Generator function.
 *
 * JS Concepts Demonstrated:
 *  - Generator functions (function*)
 *  - yield keyword
 *  - While loop with shifting
 *  - In-place array mutation
 *  - Analogy: sorting playing cards in hand
 *
 * How it works:
 *   - Treats the first element as a sorted sub-array
 *   - Picks the next element (key) and inserts it into the correct
 *     position in the sorted sub-array by shifting elements right
 *   - Efficient for nearly-sorted arrays (adaptive algorithm)
 *
 * Time Complexity: O(n²) worst, O(n) best (already sorted)
 * Space Complexity: O(1) — in-place
 */

/**
 * insertionSortGen(arr) — Generator for insertion sort animation.
 *
 * Step types:
 *   - 'compare' : key being compared against sorted portion
 *   - 'swap'    : element shifted right to make room
 *   - 'sorted'  : sorted boundary extended
 *
 * @param {number[]} arr
 * @generator
 */
export function* insertionSortGen(arr) {
  const n = arr.length;

  // First element is trivially sorted
  yield { type: 'sorted', indices: [0] };

  for (let i = 1; i < n; i++) {
    const key = arr[i];  // The element we want to insert into the sorted portion
    let j = i - 1;       // Start comparing from the end of the sorted portion

    // Compare key against each element in the sorted portion (moving left)
    while (j >= 0) {
      yield { type: 'compare', indices: [j, i] };

      if (arr[j] > key) {
        // Shift arr[j] one position to the right — making room for key
        arr[j + 1] = arr[j];
        yield { type: 'swap', indices: [j, j + 1] };
        j--;
      } else {
        break;  // Found the correct position for 'key'
      }
    }

    // Insert the key into its correct position
    arr[j + 1] = key;

    // Mark all elements up to i as sorted (sorted sub-array grows)
    yield { type: 'sorted', indices: [j + 1] };
  }

  // Mark all remaining as sorted
  for (let k = 0; k < n; k++) {
    yield { type: 'sorted', indices: [k] };
  }
}
