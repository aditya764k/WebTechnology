import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { DEPARTMENTS } from '../utils/constants';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', department: '' });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Please fill required fields');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');

    const res = await register(form);
    if (res.success) {
      toast.success('Registration successful!');
      navigate('/my-reports');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="section container" style={{ maxWidth: '480px', marginTop: '2rem' }}>
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <img src="/logo.jpg" alt="DKTE Logo" style={{ height: '60px', marginBottom: '1rem', borderRadius: '4px' }} />
          <h2 style={{ color: 'var(--color-primary)', margin: 0 }}>Create Account</h2>
          <p style={{ color: 'var(--color-gray-500)', fontSize: '0.85rem', marginTop: '0.25rem' }}>Join DKTE Lost & Found</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} className="form-control" required />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="form-control" placeholder="student@dkte.ac.in" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} className="form-control" minLength="6" required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select name="role" value={form.role} onChange={handleChange} className="form-control">
                <option value="student">Student</option>
                <option value="staff">Staff</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <select name="department" value={form.department} onChange={handleChange} className="form-control">
                <option value="">Select...</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '.875rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
