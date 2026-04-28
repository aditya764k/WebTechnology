import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import NotificationBell from './NotificationBell';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/logo.jpg" alt="DKTE Logo" style={{ height: '36px', borderRadius: '4px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--color-primary)', letterSpacing: '-0.01em' }}>DKTE</span>
            <span style={{ fontSize: '0.6rem', fontWeight: 700, color: 'var(--color-gray-500)', letterSpacing: '0.04em' }}>LOST & FOUND</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="navbar-nav" style={{ display: menuOpen ? 'none' : undefined }}>
          <NavLink to="/lost"  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Lost Items</NavLink>
          <NavLink to="/found" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            {({ isActive }) => <FoundNavLink isActive={isActive} />}
          </NavLink>
          {user && user.role !== 'admin' && <NavLink to="/my-reports" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>My Reports</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Admin</NavLink>}
        </div>

        {/* Actions */}
        <div className="navbar-actions">
          {user ? (
            <>
              {user.role !== 'admin' && (
                <>
                  <Link to="/report-lost"  className="btn btn-secondary btn-sm">Report Lost</Link>
                  <Link to="/report-found" className="btn btn-primary  btn-sm">Report Found</Link>
                </>
              )}
              <NotificationBell />
              <button className="btn btn-sm" style={{ color: 'var(--color-gray-500)' }} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary   btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function FoundNavLink({ isActive }) {
  const { newFoundCount, clearNewFoundCount } = useNotifications();
  return (
    <span
      className={`nav-link${isActive ? ' active' : ''}`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '.35rem' }}
      onClick={clearNewFoundCount}
    >
      Found Items
      {newFoundCount > 0 && (
        <span style={{
          background: 'var(--color-danger)', color: '#fff',
          borderRadius: 'var(--radius-full)', fontSize: '.65rem',
          fontWeight: 700, padding: '1px 6px', lineHeight: 1.6,
        }}>
          {newFoundCount}
        </span>
      )}
    </span>
  );
}
