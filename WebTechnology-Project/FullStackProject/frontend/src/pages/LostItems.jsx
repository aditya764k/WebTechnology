import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { LOST_STATUSES } from '../utils/constants';
import ItemCard from '../components/ItemCard';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';

export default function LostItems() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  // Parse URL query params into state
  const query = new URLSearchParams(location.search);
  const [filters, setFilters] = useState({
    search:    query.get('search')    || '',
    category:  query.get('category')  || '',
    status:    query.get('status')    || 'open', // Default to open
    startDate: query.get('startDate') || '',
    endDate:   query.get('endDate')   || '',
  });

  const fetchItems = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ ...filters, page, limit: 12 });
      // Remove empty params
      for (const [key, val] of params.entries()) {
        if (!val) params.delete(key);
      }

      const res = await api.get(`/lost?${params.toString()}`);
      setItems(res.data.data);
      setPagination(res.data.pagination);
      // Update URL without reloading
      navigate(`/lost?${params.toString()}`, { replace: true });
    } catch {
      // Error handled by generic UI or interceptor
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems(1);
    // eslint-disable-next-line
  }, [filters]);

  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleReset = () => setFilters({ search: '', category: '', status: '', startDate: '', endDate: '' });

  return (
    <div className="section container">
      <div className="page-header" style={{ paddingTop: 0 }}>
        <h1>Lost Items</h1>
        <p>Browse items reported as lost by students and staff.</p>
      </div>

      <FilterBar filters={filters} onChange={handleFilterChange} onReset={handleReset} statusOptions={LOST_STATUSES} />

      {loading ? (
        <Loader />
      ) : items.length > 0 ? (
        <>
          <div className="items-grid">
            {items.map((item) => <ItemCard key={item.id} item={item} type="lost" />)}
          </div>
          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                disabled={!pagination.hasPrev}
                onClick={() => fetchItems(pagination.page - 1)}
              >
                ←
              </button>
              {Array.from({ length: pagination.totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={`page-btn ${pagination.page === i + 1 ? 'active' : ''}`}
                  onClick={() => fetchItems(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="page-btn"
                disabled={!pagination.hasNext}
                onClick={() => fetchItems(pagination.page + 1)}
              >
                →
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <h3>No lost items found</h3>
          <p>Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
}
