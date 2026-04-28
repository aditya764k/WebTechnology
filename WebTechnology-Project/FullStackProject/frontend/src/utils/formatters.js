/**
 * Format an ISO/MySQL date string to a human-readable date.
 * e.g. "2026-04-20" → "Apr 20, 2026"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Relative time — e.g. "2 hours ago", "3 days ago"
 */
export function timeAgo(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins  < 1)  return 'Just now';
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  < 30) return `${days}d ago`;
  return formatDate(dateStr);
}

/**
 * Capitalize first letter of a string.
 */
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Build image URL from a stored filename.
 * If the filename is already a full URL, return as-is.
 */
export function getImageUrl(filename) {
  if (!filename) return null;
  if (filename.startsWith('http')) return filename;
  const base = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
  return `${base}/uploads/${filename}`;
}

/**
 * Category emoji mapping for quick visual cues.
 */
export const CATEGORY_EMOJI = {
  electronics: '💻',
  clothing:    '👕',
  stationery:  '📚',
  id_card:     '🪪',
  keys:        '🔑',
  other:       '📦',
};

export function truncate(str, max = 100) {
  if (!str || str.length <= max) return str;
  return str.slice(0, max) + '…';
}
