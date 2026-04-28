// src/components/Sidebar.jsx
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>⚡ FitCore</h2>
        <p>Admin Portal</p>
      </div>
      
      <nav className="sidebar-nav">
        <Link to="/">📊 Dashboard</Link>
        <Link to="/members">👥 Members List</Link>
        <Link to="/add">➕ New Registration</Link>
      </nav>
    </aside>
  );
}

export default Sidebar;