/**
 * stats.js
 * --------
 * Manages the statistics display: comparisons, swaps, time elapsed.
 * Also holds the complexity metadata for all algorithms.
 *
 * JS Concepts Demonstrated:
 *  - Object literals
 *  - Module pattern (exported class)
 *  - DOM query selectors
 *  - setInterval / clearInterval
 *  - Template literals
 *  - Array of objects
 */

// ---- Complexity Metadata ----
// This object defines Big-O for each algorithm.
// Exported separately for the complexity table.
export const ALGORITHM_META = {
  bubble: {
    name: 'Bubble Sort',
    icon: '🫧',
    best:    'O(n)',
    average: 'O(n²)',
    worst:   'O(n²)',
    space:   'O(1)',
    stable:  true,
    description: 'Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass continues until no swaps are needed.'
  },
  selection: {
    name: 'Selection Sort',
    icon: '🎯',
    best:    'O(n²)',
    average: 'O(n²)',
    worst:   'O(n²)',
    space:   'O(1)',
    stable:  false,
    description: 'Divides the array into sorted and unsorted regions. Repeatedly finds the minimum element from the unsorted region and moves it to the sorted region.'
  },
  insertion: {
    name: 'Insertion Sort',
    icon: '🃏',
    best:    'O(n)',
    average: 'O(n²)',
    worst:   'O(n²)',
    space:   'O(1)',
    stable:  true,
    description: 'Builds the sorted array one element at a time by inserting each element into its correct position, like sorting playing cards in your hand.'
  },
  merge: {
    name: 'Merge Sort',
    icon: '🧩',
    best:    'O(n log n)',
    average: 'O(n log n)',
    worst:   'O(n log n)',
    space:   'O(n)',
    stable:  true,
    description: 'Divide-and-conquer algorithm that splits the array in half, recursively sorts both halves, then merges them together in sorted order.'
  },
  quick: {
    name: 'Quick Sort',
    icon: '⚡',
    best:    'O(n log n)',
    average: 'O(n log n)',
    worst:   'O(n²)',
    space:   'O(log n)',
    stable:  false,
    description: 'Picks a pivot element and partitions the array around it so all elements less than the pivot come before it, and greater elements come after. Recursively sorts the sub-arrays.'
  }
};

// ---- Stats Manager Class ----
export class StatsManager {
  /**
   * @param {Object} elements - DOM element references
   */
  constructor(elements) {
    // Destructure the elements object (ES6 destructuring)
    const { comparisons, swaps, time, algo } = elements;
    this.elComparisons = comparisons;
    this.elSwaps = swaps;
    this.elTime = time;
    this.elAlgo = algo;

    // Internal counters
    this._comparisons = 0;
    this._swaps = 0;
    this._startTime = null;
    this._timerInterval = null;
  }

  /**
   * reset() — zeroes all stats and clears the timer.
   */
  reset() {
    this._comparisons = 0;
    this._swaps = 0;
    this._startTime = null;
    this._stopTimer();

    // Update DOM
    this._updateDisplay('comparisons', 0);
    this._updateDisplay('swaps', 0);
    this.elTime.textContent = '0.00s';
  }

  /**
   * startTimer() — begins tracking elapsed time using setInterval.
   * Updates the time display every 50ms.
   */
  startTimer() {
    this._startTime = Date.now();  // captures current timestamp in ms
    this._timerInterval = setInterval(() => {
      const elapsed = Date.now() - this._startTime;
      this.elTime.textContent = (elapsed / 1000).toFixed(2) + 's';
    }, 50);
  }

  /**
   * _stopTimer() — clears the interval to stop the timer.
   */
  _stopTimer() {
    if (this._timerInterval) {
      clearInterval(this._timerInterval);
      this._timerInterval = null;
    }
  }

  /**
   * stopTimer() — public method to stop timing.
   */
  stopTimer() {
    this._stopTimer();
  }

  /**
   * incrementComparisons() — called on every comparison in an algorithm.
   */
  incrementComparisons() {
    this._comparisons++;
    this._updateDisplay('comparisons', this._comparisons);
  }

  /**
   * incrementSwaps() — called on every swap in an algorithm.
   */
  incrementSwaps() {
    this._swaps++;
    this._updateDisplay('swaps', this._swaps);
  }

  /**
   * _updateDisplay(type, value) — updates a stat DOM element with flash animation.
   *
   * @param {'comparisons'|'swaps'} type
   * @param {number} value
   */
  _updateDisplay(type, value) {
    const el = type === 'comparisons' ? this.elComparisons : this.elSwaps;
    el.textContent = value.toLocaleString();

    // Trigger flash animation by toggling class
    el.classList.remove('flashing');
    // Force reflow so animation restarts — a common DOM trick
    void el.offsetWidth;
    el.classList.add('flashing');
  }

  /**
   * setAlgorithm(algoKey) — updates the algorithm name in the stats bar.
   *
   * @param {string} algoKey - e.g. 'bubble'
   */
  setAlgorithm(algoKey) {
    const meta = ALGORITHM_META[algoKey];
    if (meta && this.elAlgo) {
      this.elAlgo.textContent = meta.name;
    }
  }

  /**
   * getSummary() - returns final stats as an object (for overlay display).
   *
   * @returns {{ comparisons: number, swaps: number, time: string }}
   */
  getSummary() {
    const ms = this._startTime ? Date.now() - this._startTime : 0;
    return {
      comparisons: this._comparisons,
      swaps: this._swaps,
      time: (ms / 1000).toFixed(2) + 's'
    };
  }
}

/**
 * buildComplexityTable(tbodyEl) — populates the complexity HTML table.
 *
 * @param {HTMLElement} tbodyEl - The <tbody> element to fill
 */
export function buildComplexityTable(tbodyEl) {
  // Loop over each algorithm using Object.entries (returns [key, value] pairs)
  Object.entries(ALGORITHM_META).forEach(([key, meta]) => {
    const row = document.createElement('tr');

    // Build the table row using template literals
    row.innerHTML = `
      <td>
        <span>${meta.icon}</span> ${meta.name}
      </td>
      <td class="complexity-best">${meta.best}</td>
      <td class="complexity-avg">${meta.average}</td>
      <td class="complexity-worst">${meta.worst}</td>
      <td class="complexity-space">${meta.space}</td>
      <td>
        <span class="badge-stable ${meta.stable ? 'badge-yes' : 'badge-no'}">
          ${meta.stable ? 'Yes' : 'No'}
        </span>
      </td>
    `;

    tbodyEl.appendChild(row);
  });
}
