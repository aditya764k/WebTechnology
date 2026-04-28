import { CATEGORIES } from '../utils/constants';

/**
 * FilterBar — shared filter UI for Lost & Found list pages.
 * Props: filters (object), onChange (fn), onReset (fn), statusOptions (array)
 */
export default function FilterBar({ filters, onChange, onReset, statusOptions = [] }) {
  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="filter-bar">
      {/* Search */}
      <input
        type="search"
        name="search"
        value={filters.search || ''}
        onChange={handleChange}
        placeholder="Search title or description…"
        className="form-control"
        style={{ maxWidth: '280px' }}
      />

      {/* Category */}
      <select name="category" value={filters.category || ''} onChange={handleChange} className="form-control">
        <option value="">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>

      {/* Status */}
      {statusOptions.length > 0 && (
        <select name="status" value={filters.status || ''} onChange={handleChange} className="form-control">
          <option value="">All Statuses</option>
          {statusOptions.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      )}

      {/* Date range */}
      <input
        type="date"
        name="startDate"
        value={filters.startDate || ''}
        onChange={handleChange}
        className="form-control"
        style={{ maxWidth: '160px' }}
        title="From date"
      />
      <input
        type="date"
        name="endDate"
        value={filters.endDate || ''}
        onChange={handleChange}
        className="form-control"
        style={{ maxWidth: '160px' }}
        title="To date"
      />

      <button onClick={onReset} className="btn btn-secondary btn-sm">Reset</button>
    </div>
  );
}
