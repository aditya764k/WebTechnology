import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

/**
 * MatchModal — allow a user to request a match between a lost & found item.
 * Props: isOpen, onClose, lostItemId, foundItemId, itemTitle
 */
export default function MatchModal({ isOpen, onClose, lostItemId, foundItemId, itemTitle }) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await api.post('/matches', { lost_item_id: lostItemId, found_item_id: foundItemId });
      toast.success('Match request submitted! The item owner will be notified.');
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit match request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Request Match</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <p style={{ color: 'var(--color-gray-500)', marginBottom: '1rem' }}>
          You are requesting a match for: <strong>{itemTitle}</strong>
        </p>
        <div style={{ background: 'var(--color-primary-light)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.5rem', fontSize: '.875rem', color: 'var(--color-primary)' }}>
          <strong>How it works:</strong> The item owner will be notified. An admin will review and approve or reject the match. If approved, both items will be marked as matched/claimed.
        </div>
        <div style={{ display: 'flex', gap: '.75rem', justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Submitting…' : 'Submit Request'}
          </button>
        </div>
      </div>
    </div>
  );
}
