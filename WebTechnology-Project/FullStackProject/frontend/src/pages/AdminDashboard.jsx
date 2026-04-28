import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import toast from 'react-hot-toast';
import { formatDate } from '../utils/formatters';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [matches, setMatches] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, matches, users

  const [confirmModal, setConfirmModal] = useState({ open: false, id: null, action: null, type: null });

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/dashboard');
      setStats(res.data.data);
      setRecentActivity(res.data.data.recentActivity);
    } catch {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/matches?status=pending');
      setMatches(res.data.data);
    } catch {
      toast.error('Failed to load pending matches');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data.data);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'dashboard') fetchDashboard();
    if (activeTab === 'matches') fetchMatches();
    if (activeTab === 'users') fetchUsers();
  }, [activeTab]);

  const handleMatchAction = async (id, status) => {
    const note = prompt(`Enter a note for ${status === 'approved' ? 'approving' : 'rejecting'} this match (optional):`);
    try {
      await api.put(`/matches/${id}`, { status, admin_note: note });
      toast.success(`Match ${status} successfully`);
      fetchMatches();
    } catch (err) {
      toast.error(err.response?.data?.message || `Failed to ${status} match`);
    }
  };

  const handleDeleteUser = async () => {
    try {
      await api.delete(`/admin/users/${confirmModal.id}`);
      toast.success('User deleted successfully');
      setConfirmModal({ open: false, id: null, action: null, type: null });
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <div className="section container">
      <div className="page-header" style={{ paddingTop: 0 }}>
        <h1>Admin Dashboard</h1>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>Overview</button>
        <button className={`tab-btn ${activeTab === 'matches' ? 'active' : ''}`} onClick={() => setActiveTab('matches')}>Pending Matches</button>
        <button className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>Users</button>
      </div>

      {loading ? <Loader /> : (
        <>
          {activeTab === 'dashboard' && stats && (
            <>
              <div className="admin-stats">
                <div className="admin-stat-card blue">
                  <div className="admin-stat-value">{stats.lostStats.total}</div>
                  <div className="admin-stat-label">Total Lost Items</div>
                </div>
                <div className="admin-stat-card green">
                  <div className="admin-stat-value">{stats.foundStats.total}</div>
                  <div className="admin-stat-label">Total Found Items</div>
                </div>
                <div className="admin-stat-card amber">
                  <div className="admin-stat-value">{stats.matchStats.pending_count || 0}</div>
                  <div className="admin-stat-label">Pending Matches</div>
                </div>
                <div className="admin-stat-card blue">
                  <div className="admin-stat-value">{stats.matchStats.approved_count || 0}</div>
                  <div className="admin-stat-label">Approved Matches</div>
                </div>
              </div>

              <h3>Recent Activity</h3>
              <div className="card" style={{ marginTop: '1rem' }}>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {recentActivity.map((act, i) => (
                    <li key={i} style={{ padding: '1rem', borderBottom: '1px solid var(--color-gray-100)' }}>
                      <span style={{ color: 'var(--color-gray-500)', fontSize: '.85rem', marginRight: '1rem' }}>{formatDate(act.created_at)}</span>
                      <strong>{act.type === 'lost' ? 'Lost' : 'Found'}:</strong> {act.title}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {activeTab === 'matches' && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Lost Item</th>
                    <th>Found Item</th>
                    <th>Requester</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.length > 0 ? matches.map(m => (
                    <tr key={m.id}>
                      <td>{formatDate(m.created_at)}</td>
                      <td><Link to={`/lost/${m.lost_item_id}`} style={{ color: 'var(--color-primary)' }}>{m.lost_title}</Link></td>
                      <td><Link to={`/found/${m.found_item_id}`} style={{ color: 'var(--color-primary)' }}>{m.found_title}</Link></td>
                      <td>{m.requester_name} ({m.requester_email})</td>
                      <td>
                        <div style={{ display: 'flex', gap: '.5rem' }}>
                          <button className="btn btn-sm" style={{ background: 'var(--color-secondary)', color: 'white' }} onClick={() => handleMatchAction(m.id, 'approved')}>Approve</button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleMatchAction(m.id, 'rejected')}>Reject</button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="5" className="text-center" style={{ padding: '2rem' }}>No pending matches.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Joined</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{formatDate(u.created_at)}</td>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className="badge" style={{ background: 'var(--color-gray-100)' }}>{u.role}</span></td>
                      <td>
                        {u.role !== 'admin' && (
                          <button className="btn btn-sm btn-danger" onClick={() => setConfirmModal({ open: true, id: u.id, action: 'delete_user' })}>Delete</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        isOpen={confirmModal.open}
        title="Delete User"
        message="Are you sure you want to delete this user? All their items and match requests will be permanently removed."
        confirmLabel="Delete User"
        danger
        onConfirm={handleDeleteUser}
        onCancel={() => setConfirmModal({ open: false, id: null })}
      />
    </div>
  );
}
