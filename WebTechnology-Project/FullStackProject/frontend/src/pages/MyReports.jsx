import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import toast from 'react-hot-toast';
import { formatDate } from '../utils/formatters';

export default function MyReports() {
  const [activeTab, setActiveTab] = useState('lost'); // 'lost', 'found', 'matches'
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, type: null });

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'matches') {
        const res = await api.get('/matches');
        setData(res.data.data);
      } else {
        const res = await api.get(`/${activeTab}/me`);
        setData(res.data.data);
      }
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [activeTab]);

  const confirmDelete = async () => {
    try {
      await api.delete(`/${deleteModal.type}/${deleteModal.id}`);
      toast.success('Item deleted successfully');
      setDeleteModal({ open: false, id: null, type: null });
      fetchData();
    } catch {
      toast.error('Failed to delete item');
    }
  };

  return (
    <div className="section container">
      <div className="page-header" style={{ paddingTop: 0 }}>
        <h1>My Reports</h1>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'lost' ? 'active' : ''}`} onClick={() => setActiveTab('lost')}>My Lost Items</button>
        <button className={`tab-btn ${activeTab === 'found' ? 'active' : ''}`} onClick={() => setActiveTab('found')}>My Found Items</button>
        <button className={`tab-btn ${activeTab === 'matches' ? 'active' : ''}`} onClick={() => setActiveTab('matches')}>My Match Requests</button>
      </div>

      {loading ? <Loader /> : (
        <div className="table-wrap">
          <table>
            <thead>
              {activeTab === 'matches' ? (
                <tr>
                  <th>Date</th>
                  <th>Lost Item</th>
                  <th>Found Item</th>
                  <th>Requester</th>
                  <th>Status</th>
                </tr>
              ) : (
                <tr>
                  <th>Date</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              )}
            </thead>
            <tbody>
              {data.length > 0 ? data.map(item => (
                <tr key={item.id}>
                  {activeTab === 'matches' ? (
                    <>
                      <td>{formatDate(item.created_at)}</td>
                      <td><Link to={`/lost/${item.lost_item_id}`} style={{ color: 'var(--color-primary)' }}>{item.lost_title}</Link></td>
                      <td><Link to={`/found/${item.found_item_id}`} style={{ color: 'var(--color-primary)' }}>{item.found_title}</Link></td>
                      <td>{item.requester_name}</td>
                      <td><StatusBadge status={item.status} /></td>
                    </>
                  ) : (
                    <>
                      <td>{formatDate(item.created_at)}</td>
                      <td><Link to={`/${activeTab}/${item.id}`} style={{ color: 'var(--color-primary)' }}>{item.title}</Link></td>
                      <td>{item.category}</td>
                      <td><StatusBadge status={item.status} /></td>
                      <td>
                        <button className="btn btn-sm btn-danger" onClick={() => setDeleteModal({ open: true, id: item.id, type: activeTab })}>Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="text-center" style={{ padding: '2rem' }}>No {activeTab} found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteModal.open}
        title="Delete Item"
        message="Are you sure you want to delete this item? This action cannot be undone."
        confirmLabel="Delete"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ open: false, id: null, type: null })}
      />
    </div>
  );
}
