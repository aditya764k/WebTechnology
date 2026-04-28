/**
 * StatusBadge — pill-shaped color-coded badge.
 * status: 'open' | 'matched' | 'closed' | 'available' | 'claimed' | 'pending' | 'approved' | 'rejected'
 */
export default function StatusBadge({ status }) {
  const label = status?.replace(/_/g, ' ') || '—';
  return <span className={`badge badge-${status}`}>{label}</span>;
}
