import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatDate, getImageUrl, CATEGORY_EMOJI } from '../utils/formatters';
import StatusBadge from '../components/StatusBadge';
import Loader from '../components/Loader';
import MatchModal from '../components/MatchModal';
import toast from 'react-hot-toast';

export default function ItemDetail({ type = 'lost' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [matchModalOpen, setMatchModalOpen] = useState(false);

  // For claiming a found item, we need to pick WHICH of our lost items to match it against
  const [myLostItems, setMyLostItems] = useState([]);
  const [selectedLostId, setSelectedLostId] = useState('');
  const [claimLoading, setClaimLoading] = useState(false);

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      try {
        const res = await api.get(`/${type}/${id}`);
        setItem(res.data.data);
      } catch {
        toast.error('Item not found.');
        navigate(`/${type}`, { replace: true });
      } finally {
        setLoading(false);
      }
    }
    fetchDetail();
  }, [id, type, navigate, user]);

  const handleRequestMatch = () => {
    if (!user) {
      toast.error('Please login to request a match.');
      return navigate('/login');
    }
    // We will show a prompt to get the ID of the opposite item.
    // In a full app, we'd show a dropdown of the user's items. Here we just ask for ID for simplicity.
    const oppositeId = prompt(`Enter the ID of your ${type === 'lost' ? 'Found' : 'Lost'} item to request a match:`);
    if (!oppositeId) return;

    const lost_item_id = type === 'lost' ? id : oppositeId;
    const found_item_id = type === 'found' ? id : oppositeId;

    setClaimLoading(true);
    api.post('/matches', { lost_item_id, found_item_id })
      .then(() => toast.success('Match request submitted!'))
      .catch((err) => toast.error(err.response?.data?.message || 'Match request failed.'))
      .finally(() => setClaimLoading(false));
  };

  if (loading) return <Loader />;
  if (!item) return null;

  const emoji = CATEGORY_EMOJI[item.category] || '📦';
  const imgUrl = getImageUrl(item.image_url);
  const isOwner = user?.id === item.user_id;

  return (
    <div className="section container" style={{ maxWidth: '800px' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {imgUrl && (
          <img src={imgUrl} alt={item.title} style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
        )}

        <div style={{ padding: imgUrl ? '0 2rem 2rem' : '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <h1 style={{ marginBottom: '.5rem' }}>{item.title}</h1>
              <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-gray-500)', fontSize: '.9rem' }}>
                <span>{emoji} {item.category?.replace(/_/g, ' ')}</span>
                <span>🗓 {formatDate(type === 'lost' ? item.date_lost : item.date_found)}</span>
                <span>📍 {type === 'lost' ? item.location_lost : item.location_found}</span>
              </div>
            </div>
            <StatusBadge status={item.status} />
          </div>

          <div style={{ marginBottom: '2rem', whiteSpace: 'pre-wrap', color: 'var(--color-gray-700)' }}>
            {item.description || 'No description provided.'}
          </div>

          <div style={{ background: 'var(--color-gray-50)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '.5rem' }}>Reporter Info</h3>
            <p style={{ margin: 0 }}><strong>Name:</strong> {item.reporter_name}</p>
            {item.reporter_department && <p style={{ margin: 0 }}><strong>Department:</strong> {item.reporter_department}</p>}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-secondary" onClick={() => navigate(-1)}>← Back</button>

            {/* If open/available and NOT owner and NOT admin */}
            {(item.status === 'open' || item.status === 'available') && !isOwner && user?.role !== 'admin' && (
              <button className="btn btn-primary" onClick={handleRequestMatch} disabled={claimLoading}>
                {claimLoading ? 'Requesting...' : (type === 'lost' ? 'I Found This' : 'This is Mine')}
              </button>
            )}

            {isOwner && user?.role !== 'admin' && (
               <button className="btn btn-primary" onClick={() => navigate('/my-reports')}>View in My Reports</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
