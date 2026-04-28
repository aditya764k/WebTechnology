/**
 * visualizer.js
 * -------------
 * Responsible for all DOM manipulation of the bar chart.
 * Creates, updates, and colors bars based on algorithm steps.
 *
 * JS Concepts Demonstrated:
 *  - Class syntax (OOP)
 *  - DOM manipulation (createElement, appendChild, style)
 *  - CSS class toggling (classList.add/remove/toggle)
 *  - Template literals
 *  - Closures (internal state)
 *  - Data attributes (dataset)
 */

export class Visualizer {
  /**
   * @param {HTMLElement} container - The bars-wrapper div
   * @param {number[]} array - Array of values to visualize
   */
  constructor(container, array) {
    this.container = container;
    this.array = array;
    this.bars = [];      // Array of DOM bar elements
    this._render();
  }

  /**
   * _render() — private method.
   * Clears the container and creates one <div> bar per array element.
   * Each bar's height is a percentage of the container height.
   */
  _render() {
    // Clear existing bars
    this.container.innerHTML = '';
    this.bars = [];

    // Create each bar element using DOM API
    this.array.forEach((value, index) => {
      const bar = document.createElement('div');
      bar.classList.add('bar');

      // Set height as percentage — maps array value (5–100) to CSS %
      bar.style.height = `${value}%`;

      // Store the numeric value in a data attribute for reference
      bar.dataset.value = value;
      bar.dataset.index = index;

      // Animate bar on creation
      bar.style.animationDelay = `${index * 3}ms`;

      this.container.appendChild(bar);
      this.bars.push(bar);
    });
  }

  /**
   * update(array) — replaces the current array and re-renders bars.
   * Called when "New Array" button is clicked.
   *
   * @param {number[]} array
   */
  update(array) {
    this.array = array;
    this._render();
  }

  /**
   * setHeight(index, value) — updates a single bar's height.
   * Called during swaps/merges to animate value changes.
   *
   * @param {number} index
   * @param {number} value
   */
  setHeight(index, value) {
    if (!this.bars[index]) return;
    this.array[index] = value;
    this.bars[index].style.height = `${value}%`;
    this.bars[index].dataset.value = value;
  }

  /**
   * setState(index, state) — applies a CSS class to show algorithm phase.
   * States: 'default' | 'comparing' | 'swapping' | 'pivot' | 'sorted'
   *
   * @param {number} index
   * @param {string} state
   */
  setState(index, state) {
    if (!this.bars[index]) return;
    const bar = this.bars[index];

    // Remove all state classes first
    bar.classList.remove(
      'bar--comparing',
      'bar--swapping',
      'bar--pivot',
      'bar--sorted'
    );

    // Apply the new state class (if not default)
    if (state !== 'default') {
      bar.classList.add(`bar--${state}`);
    }
  }

  /**
   * setMultipleStates(indices, state) — sets the same state on multiple bars.
   * Convenience method to set comparing state on a pair.
   *
   * @param {number[]} indices
   * @param {string} state
   */
  setMultipleStates(indices, state) {
    indices.forEach(i => this.setState(i, state));
  }

  /**
   * markSorted(index) — permanently marks a bar as sorted (green).
   *
   * @param {number} index
   */
  markSorted(index) {
    this.setState(index, 'sorted');
  }

  /**
   * markAllSorted() — marks every bar as sorted (used on completion).
   */
  markAllSorted() {
    this.bars.forEach((_, i) => this.markSorted(i));
  }

  /**
   * resetAllStates() — removes all color states on every bar.
   * Called before starting a new sort.
   */
  resetAllStates() {
    this.bars.forEach((_, i) => this.setState(i, 'default'));
  }

  /**
   * getSize() — returns current number of bars.
   *
   * @returns {number}
   */
  getSize() {
    return this.bars.length;
  }
}
