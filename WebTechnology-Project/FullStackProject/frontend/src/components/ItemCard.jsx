import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { formatDate, getImageUrl, CATEGORY_EMOJI, truncate } from '../utils/formatters';

/**
 * ItemCard — renders a lost or found item as a card.
 * type: 'lost' | 'found'
 */
export default function ItemCard({ item, type = 'lost' }) {
  const emoji  = CATEGORY_EMOJI[item.category] || '📦';
  const href   = `/${type}/${item.id}`;
  const imgUrl = getImageUrl(item.image_url);
  const location = type === 'lost' ? item.location_lost : item.location_found;
  const dateLabel = type === 'lost' ? `Lost: ${formatDate(item.date_lost)}` : `Found: ${formatDate(item.date_found)}`;

  return (
    <article className="card">
      {imgUrl ? (
        <img src={imgUrl} alt={item.title} className="card-img" />
      ) : (
        <div
          className="card-img"
          style={{
            background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-gray-100))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '3rem',
          }}
          aria-hidden
        >
          {emoji}
        </div>
      )}
      <div className="card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '.5rem', marginBottom: '.5rem' }}>
          <h3 style={{ fontSize: '1rem', flex: 1 }}>
            <Link to={href} style={{ color: 'var(--color-gray-900)' }}>{item.title}</Link>
          </h3>
          <StatusBadge status={item.status} />
        </div>

        {item.description && (
          <p style={{ fontSize: '.85rem', color: 'var(--color-gray-500)', marginBottom: '.75rem' }}>
            {truncate(item.description, 90)}
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '.3rem', fontSize: '.8rem', color: 'var(--color-gray-500)' }}>
          <span>📍 {location || 'Location not specified'}</span>
          <span>🗓 {dateLabel}</span>
          <span>{emoji} {item.category?.replace(/_/g, ' ')}</span>
          {item.reporter_name && <span>👤 {item.reporter_name}</span>}
        </div>

        <div style={{ marginTop: '1rem' }}>
          <Link to={href} className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
