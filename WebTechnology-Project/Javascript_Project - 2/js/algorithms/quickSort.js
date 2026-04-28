/**
 * quickSort.js
 * ------------
 * Quick Sort implemented as a Generator function.
 *
 * JS Concepts Demonstrated:
 *  - Generator functions (function*)
 *  - yield* (generator delegation)
 *  - Recursion
 *  - Pivot selection (Lomuto partition scheme)
 *  - In-place partitioning
 *  - Array destructuring swap
 *
 * How it works:
 *   - Picks a pivot (last element in partition)
 *   - Partition: all elements < pivot go left, all > pivot go right
 *   - Pivot is placed in its final sorted position
 *   - Recursively apply to the left and right sub-arrays
 *   - Average O(n log n), but O(n²) worst case on sorted input
 *
 * Time Complexity: O(n log n) average, O(n²) worst
 * Space Complexity: O(log n) — recursive call stack
 */

/**
 * quickSortGen(arr, low, high) — Top-level quick sort generator.
 *
 * @param {number[]} arr
 * @param {number} [low=0]
 * @param {number} [high=arr.length-1]
 * @generator
 */
export function* quickSortGen(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    // Partition the array around a pivot, get pivot's final index
    const [pivotIdx, steps] = _partition(arr, low, high);

    // Yield all steps collected during partitioning
    yield* steps;  // yield* iterates over the steps array

    // Recursively sort elements before and after pivot
    yield* quickSortGen(arr, low, pivotIdx - 1);
    yield* quickSortGen(arr, pivotIdx + 1, high);
  }

  // Single element is already sorted
  if (low === high) {
    yield { type: 'sorted', indices: [low] };
  }
}

/**
 * _partition(arr, low, high) — Lomuto partition scheme.
 * Picks arr[high] as the pivot, then moves all elements less than pivot
 * to the left of a pointer 'i', and places pivot in its final position.
 *
 * Returns [pivotIndex, steps[]] — not a generator, it collects steps internally
 * because we need pivotIdx to know where to recurse.
 *
 * @param {number[]} arr
 * @param {number} low
 * @param {number} high
 * @returns {[number, Array]} - [pivotFinalIndex, steps]
 */
function _partition(arr, low, high) {
  const pivot = arr[high];   // Choose last element as pivot
  let i = low - 1;           // i tracks where smaller elements end up

  const steps = [];          // Collect steps instead of yielding (non-generator)

  // Mark the pivot bar with 'pivot' state
  steps.push({ type: 'pivot', indices: [high] });

  for (let j = low; j < high; j++) {
    // Compare current element with pivot
    steps.push({ type: 'compare', indices: [j, high] });

    if (arr[j] <= pivot) {
      i++;
      // Swap arr[i] and arr[j] — move element less than pivot to left
      [arr[i], arr[j]] = [arr[j], arr[i]];
      steps.push({ type: 'swap', indices: [i, j] });
    }
  }

  // Place pivot in its final correct position
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  steps.push({ type: 'swap', indices: [i + 1, high] });

  // Mark pivot as sorted
  steps.push({ type: 'sorted', indices: [i + 1] });

  return [i + 1, steps];  // Return pivot's final index and all collected steps
}
