import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { FOUND_STATUSES } from '../utils/constants';
import ItemCard from '../components/ItemCard';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';
import { useNotifications } from '../context/NotificationContext';

export default function FoundItems() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const { clearNewFoundCount } = useNotifications();

  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);
  const [filters, setFilters] = useState({
    search:    query.get('search')    || '',
    category:  query.get('category')  || '',
    status:    query.get('status')    || 'available',
    startDate: query.get('startDate') || '',
    endDate:   query.get('endDate')   || '',
  });

  const fetchItems = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ ...filters, page, limit: 12 });
      for (const [key, val] of params.entries()) {
        if (!val) params.delete(key);
      }

      const res = await api.get(`/found?${params.toString()}`);
      setItems(res.data.data);
      setPagination(res.data.pagination);
      navigate(`/found?${params.toString()}`, { replace: true });
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    clearNewFoundCount();
    fetchItems(1);
    // eslint-disable-next-line
  }, [filters]);

  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleReset = () => setFilters({ search: '', category: '', status: '', startDate: '', endDate: '' });

  return (
    <div className="section container">
      <div className="page-header" style={{ paddingTop: 0 }}>
        <h1>Found Items</h1>
        <p>Browse items found on campus. If something belongs to you, request a match to claim it.</p>
      </div>

      <FilterBar filters={filters} onChange={handleFilterChange} onReset={handleReset} statusOptions={FOUND_STATUSES} />

      {loading ? (
        <Loader />
      ) : items.length > 0 ? (
        <>
          <div className="items-grid">
            {items.map((item) => <ItemCard key={item.id} item={item} type="found" />)}
          </div>
          {pagination.totalPages > 1 && (
            <div className="pagination">
              <button className="page-btn" disabled={!pagination.hasPrev} onClick={() => fetchItems(pagination.page - 1)}>←</button>
              {Array.from({ length: pagination.totalPages }, (_, i) => (
                <button key={i + 1} className={`page-btn ${pagination.page === i + 1 ? 'active' : ''}`} onClick={() => fetchItems(i + 1)}>
                  {i + 1}
                </button>
              ))}
              <button className="page-btn" disabled={!pagination.hasNext} onClick={() => fetchItems(pagination.page + 1)}>→</button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
          <h3>No found items</h3>
          <p>Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
}
