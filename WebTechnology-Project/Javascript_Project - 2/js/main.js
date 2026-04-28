/**
 * main.js
 * -------
 * Application entry point.
 * Wires together: UI events, algorithm selection, visualizer, stats.
 *
 * JS Concepts Demonstrated:
 *  - ES6 Modules (import/export)
 *  - Async/Await
 *  - Event Listeners
 *  - State machine (app state object)
 *  - Closure (isStopped flag captured in async loop)
 *  - DOM querySelector / getElementById
 *  - Template literals
 *  - Object destructuring
 *  - Optional AudioContext (Web Audio API)
 *
 * ============================================================
 * APP STATE
 * ============================================================
 * The entire runtime state is in one `state` object.
 * This pattern (single state container) prevents scattered
 * variables and makes debugging easier.
 */

// ---- Imports ----
import { generateArray, sleep, speedToDelay, speedToLabel, deepCopy } from './utils.js';
import { Visualizer } from './visualizer.js';
import { StatsManager, buildComplexityTable, ALGORITHM_META } from './stats.js';

// Algorithm generators
import { bubbleSortGen }    from './algorithms/bubbleSort.js';
import { selectionSortGen } from './algorithms/selectionSort.js';
import { insertionSortGen } from './algorithms/insertionSort.js';
import { mergeSortGen }     from './algorithms/mergeSort.js';
import { quickSortGen }     from './algorithms/quickSort.js';

// ---- DOM Element References ----
// Using getElementById / querySelector for specific selections
const $  = id => document.getElementById(id);   // shorthand helper
const $$ = sel => document.querySelector(sel);   // shorthand for querySelector

const els = {
  barsWrapper:     $('bars-wrapper'),
  vizOverlay:      $('viz-overlay'),
  overlaySub:      $('overlay-sub'),
  btnSort:         $('btn-sort'),
  btnStop:         $('btn-stop'),
  btnGenerate:     $('btn-generate'),
  arraySizeSlider: $('array-size-slider'),
  speedSlider:     $('speed-slider'),
  sizeValue:       $('size-value'),
  speedValue:      $('speed-value'),
  statusText:      $('status-text'),
  badgeDot:        $$('.badge-dot'),
  complexityTbody: $('complexity-tbody'),
  heroPreviw:      $('hero-preview'),
  statComparisons: $('stat-comparisons'),
  statSwaps:       $('stat-swaps'),
  statTime:        $('stat-time'),
  statAlgo:        $('stat-algo'),
};

// ---- Map algorithm key → generator function ----
// Object literal mapping — a lookup table (dictionary pattern)
const ALGO_GENERATORS = {
  bubble:    bubbleSortGen,
  selection: selectionSortGen,
  insertion: insertionSortGen,
  merge:     mergeSortGen,
  quick:     quickSortGen,
};

// ---- App State ----
const state = {
  array:       [],          // current working array
  size:        50,          // number of bars
  speed:       3,           // 1-5 speed level
  algo:        'bubble',    // currently selected algorithm key
  isRunning:   false,       // is a sort in progress?
  isStopped:   false,       // has user requested stop?
};

// ---- Instantiate Helpers ----
// Generate initial array
state.array = generateArray(state.size);

// Create the Visualizer instance (renders bars into DOM)
let visualizer = new Visualizer(els.barsWrapper, state.array);

// Create the StatsManager instance
const stats = new StatsManager({
  comparisons: els.statComparisons,
  swaps:       els.statSwaps,
  time:        els.statTime,
  algo:        els.statAlgo,
});

// ---- Optional Audio Context ----
// Web Audio API — generates tones based on bar value
let audioCtx = null;
function playTone(value, type) {
  try {
    if (!audioCtx) {
      // AudioContext is lazily initialized on first user interaction
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    // Map value (5-100) to frequency (200-1200 Hz)
    // Higher bar = higher pitch
    const freq = 200 + (value / 100) * 1000;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.type = type === 'compare' ? 'sine' : 'triangle';

    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);

    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.1);
  } catch (e) {
    // AudioContext might not be supported — fail silently
  }
}

// ============================================================
// CORE: Run Algorithm
// ============================================================
/**
 * runAlgorithm() — the main async animation loop.
 *
 * This is the heart of the visualizer:
 *  1. Creates a working copy of the array
 *  2. Gets the appropriate generator function
 *  3. Iterates over each yielded step with async/await + sleep()
 *  4. Updates the DOM via the Visualizer instance
 *  5. Updates stats (comparisons, swaps)
 */
async function runAlgorithm() {
  if (state.isRunning) return;  // Prevent double-starting

  // --- Setup ---
  state.isRunning = true;
  state.isStopped = false;
  setUIRunning(true);
  hideOverlay();
  stats.reset();
  stats.setAlgorithm(state.algo);
  stats.startTimer();

  // Reset all bar colors
  visualizer.resetAllStates();

  // Deep copy the array so we don't mutate the UI array directly
  // The generator mutates this copy; we sync bar heights via setState
  const workArray = deepCopy(state.array);

  // Get the generator function from the lookup table
  const generatorFn = ALGO_GENERATORS[state.algo];
  const gen = generatorFn(workArray);  // Create the generator instance

  // --- Animation Loop ---
  // We iterate a generator using .next() which returns { value, done }
  for (let step = gen.next(); !step.done; step = gen.next()) {
    // Check if user pressed Stop — isStopped is a closure over state
    if (state.isStopped) break;

    const { type, indices } = step.value; // Destructure the yielded step object

    // Apply the step to the visualizer
    _applyStep(workArray, type, indices);

    // Wait for the delay before the next step
    const delay = speedToDelay(state.speed);
    if (delay > 0) {
      await sleep(delay);  // Non-blocking pause — other events can fire here
    }
  }

  // --- Completion ---
  stats.stopTimer();

  if (!state.isStopped) {
    // Update the main state array with the sorted working copy
    state.array = workArray;
    visualizer.markAllSorted();  // Turn all bars green

    // Show the results overlay
    const summary = stats.getSummary();
    els.overlaySub.textContent =
      `${summary.comparisons.toLocaleString()} comparisons · ${summary.swaps.toLocaleString()} swaps · ${summary.time}`;
    showOverlay();
  } else {
    // User stopped — sync the partial state
    state.array = workArray;
    visualizer.update(state.array);
  }

  state.isRunning = false;
  setUIRunning(false);
}

/**
 * _applyStep(arr, type, indices) — updates the Visualizer based on step type.
 *
 * This is the bridge between algorithm steps and DOM updates.
 *
 * @param {number[]} arr   - The working array (mutated by the algorithm)
 * @param {string}   type  - Step type from the generator
 * @param {number[]} indices - Bar indices involved
 */
function _applyStep(arr, type, indices) {
  // First, reset colors of all bars that were previously highlighted
  // We selectively reset only the `compare` / `swap` states each frame
  els.barsWrapper.querySelectorAll('.bar--comparing, .bar--swapping, .bar--pivot')
    .forEach(bar => {
      bar.classList.remove('bar--comparing', 'bar--swapping', 'bar--pivot');
    });

  switch (type) {
    case 'compare':
      // Mark bars as comparing (yellow)
      indices.forEach(i => visualizer.setState(i, 'comparing'));
      // Update bar heights to match working array (for shifts/merges)
      indices.forEach(i => visualizer.setHeight(i, arr[i]));
      stats.incrementComparisons();
      playTone(arr[indices[0]], 'compare');
      break;

    case 'swap':
      // Mark bars as swapping (red)
      indices.forEach(i => {
        visualizer.setState(i, 'swapping');
        visualizer.setHeight(i, arr[i]);  // Sync height with working array
      });
      stats.incrementSwaps();
      if (indices[0] !== undefined) playTone(arr[indices[0]], 'swap');
      break;

    case 'pivot':
      // Mark the pivot bar (orange)
      indices.forEach(i => visualizer.setState(i, 'pivot'));
      break;

    case 'sorted':
      // Mark bars as permanently sorted (green)
      indices.forEach(i => {
        visualizer.setHeight(i, arr[i]);
        visualizer.markSorted(i);
      });
      break;
  }
}

// ============================================================
// UI STATE HELPERS
// ============================================================
function setUIRunning(isRunning) {
  // Toggle Sort / Stop button visibility
  els.btnSort.classList.toggle('hidden', isRunning);
  els.btnStop.classList.toggle('hidden', !isRunning);

  // Disable controls while running
  els.btnGenerate.disabled = isRunning;
  els.arraySizeSlider.disabled = isRunning;
  document.querySelectorAll('.algo-btn').forEach(btn => {
    btn.disabled = isRunning;
  });

  // Update header badge
  els.badgeDot.className = isRunning ? 'badge-dot running' : 'badge-dot';
  els.statusText.textContent = isRunning ? 'Sorting...' : 'Ready';
}

function showOverlay() {
  els.vizOverlay.classList.remove('hidden');
}

function hideOverlay() {
  els.vizOverlay.classList.add('hidden');
}

// ============================================================
// EVENT LISTENERS
// ============================================================

// --- Sort Button ---
els.btnSort.addEventListener('click', () => {
  runAlgorithm();
});

// --- Stop Button ---
els.btnStop.addEventListener('click', () => {
  state.isStopped = true;
  // UI resets will happen inside runAlgorithm after the loop breaks
});

// --- Generate New Array Button ---
els.btnGenerate.addEventListener('click', () => {
  hideOverlay();
  stats.reset();
  stats.setAlgorithm(state.algo);
  state.array = generateArray(state.size);
  visualizer.update(state.array);
  setUIRunning(false);
});

// --- Array Size Slider ---
// 'input' event fires continuously as user drags (vs 'change' which fires on release)
els.arraySizeSlider.addEventListener('input', (e) => {
  state.size = parseInt(e.target.value);  // parseInt converts string to number
  els.sizeValue.textContent = state.size;

  // Auto-regenerate array when size changes
  hideOverlay();
  stats.reset();
  state.array = generateArray(state.size);
  visualizer.update(state.array);
});

// --- Speed Slider ---
els.speedSlider.addEventListener('input', (e) => {
  state.speed = parseInt(e.target.value);
  els.speedValue.textContent = speedToLabel(state.speed);
});

// --- Algorithm Picker Buttons ---
// Event Delegation: could also handle on parent, but direct is fine here
document.querySelectorAll('.algo-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (state.isRunning) return;  // Ignore clicks while sorting

    // Update selected algorithm state
    state.algo = btn.dataset.algo;  // Read from data attribute

    // Update active class — remove from all, add to clicked
    document.querySelectorAll('.algo-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update stats display
    stats.setAlgorithm(state.algo);

    // Regenerate array for fresh start
    hideOverlay();
    stats.reset();
    state.array = generateArray(state.size);
    visualizer.update(state.array);
  });
});

// ============================================================
// HERO PREVIEW BARS
// ============================================================
function buildHeroPreview() {
  const preview = els.heroPreviw;
  if (!preview) return;

  // Create 60 random-height decorative bars for the hero section
  const count = 60;
  for (let i = 0; i < count; i++) {
    const bar = document.createElement('div');
    bar.classList.add('bar');
    const height = Math.random() * 80 + 20;  // 20–100%
    bar.style.height = `${height}%`;
    bar.style.animationDelay = `${(i / count) * 3}s`;
    preview.appendChild(bar);
  }
}

// ============================================================
// COMPLEXITY TABLE
// ============================================================
buildComplexityTable(els.complexityTbody);

// ============================================================
// SMOOTH SCROLL for nav links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// INIT
// ============================================================
function init() {
  // Initialize UI labels
  els.sizeValue.textContent = state.size;
  els.speedValue.textContent = speedToLabel(state.speed);

  // Build hero decorative bars
  buildHeroPreview();

  // Set initial stats algo name
  stats.setAlgorithm(state.algo);

  console.log('%c🚀 AlgoViz Initialized', 'color: #6366f1; font-weight: bold; font-size: 14px;');
  console.log('%cJS Concepts: Generators, Async/Await, DOM Manipulation, ES6 Modules', 'color: #22d3ee;');
}

init();
