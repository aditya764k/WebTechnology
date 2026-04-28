import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ItemCard from '../components/ItemCard';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentFound, setRecentFound] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const [dashRes, foundRes] = await Promise.all([
          api.get('/admin/dashboard').catch(() => null), // If not admin, this might fail, but it's okay, we'll handle public stats separately if needed. Wait, admin dashboard is protected. Let's create a public stats endpoint or just fetch totals from public endpoints.
        ]);
      } catch {}

      // Actually, since /admin/dashboard is protected, let's just fetch recent items.
      try {
        const res = await api.get('/found?limit=3&status=available');
        setRecentFound(res.data.data);

        // Quick hack: getting total count from pagination metadata
        const lostRes = await api.get('/lost?limit=1');
        const fndRes  = await api.get('/found?limit=1');
        setStats({
          lost: lostRes.data.pagination.total,
          found: fndRes.data.pagination.total,
        });
      } catch {}
      setLoading(false);
    }
    fetchData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/lost?search=${encodeURIComponent(search)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Lost something? Found something?</h1>
          <p>The official Lost & Found portal for DKTE College. Help your peers recover their belongings.</p>
          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for an item (e.g., 'Laptop', 'Keys')..."
            />
            <button type="submit" className="btn btn-primary" style={{ background: 'var(--color-gray-900)' }}>
              Search
            </button>
          </form>
          {(!user || user.role !== 'admin') && (
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/report-lost" className="btn btn-secondary" style={{ color: '#fff', borderColor: '#fff' }}>I Lost an Item</Link>
              <Link to="/report-found" className="btn btn-primary" style={{ background: '#fff', color: 'var(--color-primary)' }}>I Found an Item</Link>
            </div>
          )}
        </div>
      </section>

      {/* Stats Counter */}
      <section className="section" style={{ background: 'var(--color-white)', borderBottom: '1px solid var(--color-gray-200)', marginTop: '-3rem', position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-value">{stats?.lost || 0}</div>
              <div className="stat-label">Items Lost</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--color-secondary)' }}>{stats?.found || 0}</div>
              <div className="stat-label">Items Found</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: 'var(--color-amber)' }}>24/7</div>
              <div className="stat-label">Campus Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Found Items */}
      <section className="section container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Recently Found Items</h2>
          <Link to="/found" className="btn btn-secondary btn-sm">View All</Link>
        </div>

        {loading ? (
          <Loader />
        ) : recentFound.length > 0 ? (
          <div className="items-grid">
            {recentFound.map((item) => (
              <ItemCard key={item.id} item={item} type="found" />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No recently found items.</p>
          </div>
        )}
      </section>
    </div>
  );
}
