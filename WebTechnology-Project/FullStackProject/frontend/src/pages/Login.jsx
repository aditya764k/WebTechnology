import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error('Please fill all fields');

    const res = await login(email, password);
    if (res.success) {
      toast.success('Logged in successfully!');
      navigate('/my-reports');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="section container" style={{ maxWidth: '400px', marginTop: '2rem' }}>
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <img src="/logo.jpg" alt="DKTE Logo" style={{ height: '60px', marginBottom: '1rem', borderRadius: '4px' }} />
          <h2 style={{ color: 'var(--color-primary)', margin: 0 }}>Login</h2>
          <p style={{ color: 'var(--color-gray-500)', fontSize: '0.85rem', marginTop: '0.25rem' }}>DKTE Lost & Found Portal</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" placeholder="student@dkte.ac.in" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '.875rem' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Register</Link>
        </p>
      </div>
    </div>
  );
}
