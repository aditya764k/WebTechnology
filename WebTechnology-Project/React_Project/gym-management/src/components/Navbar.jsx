// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">⚡ FitCore Gym</div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/members">Members List</Link>
        <Link to="/add" className="btn-accent">New Registration</Link>
      </div>
    </nav>
  );
}

export default Navbar;