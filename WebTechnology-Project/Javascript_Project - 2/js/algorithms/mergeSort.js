/**
 * mergeSort.js
 * ------------
 * Merge Sort with a flat step-collection approach for animation.
 *
 * JS Concepts Demonstrated:
 *  - Generator functions (function*)
 *  - Recursion
 *  - Divide and conquer pattern
 *  - Array slicing and merging
 *  - yield* (delegating to sub-generators)
 *
 * How it works:
 *   - Recursively splits array into halves until each has 1 element
 *   - Merges adjacent sorted sub-arrays back together in order
 *   - The merge step compares elements from both halves and places
 *     the smaller one into the correct position in the main array
 *
 * Time Complexity: O(n log n) always
 * Space Complexity: O(n) — auxiliary array used during merge
 */

/**
 * mergeSortGen(arr, left, right) — Generator for merge sort.
 * Operates directly on arr, updating heights via yielded steps.
 *
 * Step types:
 *   - 'compare' : comparing elements from two sub-arrays
 *   - 'swap'    : placing an element into the merged position
 *   - 'sorted'  : element confirmed in final position
 *
 * @param {number[]} arr
 * @param {number} [left=0]
 * @param {number} [right=arr.length-1]
 * @generator
 */
export function* mergeSortGen(arr, left = 0, right = arr.length - 1) {
  if (left >= right) {
    // Base case: single element is trivially sorted
    yield { type: 'sorted', indices: [left] };
    return;
  }

  // Find the midpoint — integer division
  const mid = Math.floor((left + right) / 2);

  // yield* delegates to the sub-generators (recursive calls)
  // This means all steps from the recursive call are yielded to our caller
  yield* mergeSortGen(arr, left, mid);
  yield* mergeSortGen(arr, mid + 1, right);

  // Now merge the two sorted halves
  yield* _mergeGen(arr, left, mid, right);
}

/**
 * _mergeGen — private generator that merges arr[left..mid] and arr[mid+1..right].
 *
 * @param {number[]} arr
 * @param {number} left
 * @param {number} mid
 * @param {number} right
 * @generator
 */
function* _mergeGen(arr, left, mid, right) {
  // Copy the two sub-arrays using slice() — this is the O(n) space cost
  const leftArr  = arr.slice(left, mid + 1);     // left half
  const rightArr = arr.slice(mid + 1, right + 1); // right half

  let i = 0;          // pointer for leftArr
  let j = 0;          // pointer for rightArr
  let k = left;       // pointer for position in original arr

  while (i < leftArr.length && j < rightArr.length) {
    // Compare current elements of both halves
    yield { type: 'compare', indices: [left + i, mid + 1 + j] };

    if (leftArr[i] <= rightArr[j]) {
      // Left element is smaller — place it at position k
      arr[k] = leftArr[i];
      i++;
    } else {
      // Right element is smaller — place it at position k
      arr[k] = rightArr[j];
      j++;
    }

    // Yield a swap step to update the bar height in the visualizer
    yield { type: 'swap', indices: [k] };
    k++;
  }

  // Copy remaining elements from leftArr (if any)
  while (i < leftArr.length) {
    arr[k] = leftArr[i];
    yield { type: 'swap', indices: [k] };
    i++;
    k++;
  }

  // Copy remaining elements from rightArr (if any)
  while (j < rightArr.length) {
    arr[k] = rightArr[j];
    yield { type: 'swap', indices: [k] };
    j++;
    k++;
  }

  // Mark the merged range as sorted
  for (let idx = left; idx <= right; idx++) {
    yield { type: 'sorted', indices: [idx] };
  }
}
