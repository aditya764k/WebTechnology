import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Lazy loading pages (optional, but good for structure)
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import LostItems from './pages/LostItems';
import FoundItems from './pages/FoundItems';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import ItemDetail from './pages/ItemDetail';
import MyReports from './pages/MyReports';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 64px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/lost" element={<LostItems />} />
          <Route path="/lost/:id" element={<ItemDetail type="lost" />} />

          <Route path="/found" element={<FoundItems />} />
          <Route path="/found/:id" element={<ItemDetail type="found" />} />

          <Route
            path="/report-lost"
            element={<ProtectedRoute><ReportLost /></ProtectedRoute>}
          />
          <Route
            path="/report-found"
            element={<ProtectedRoute><ReportFound /></ProtectedRoute>}
          />
          <Route
            path="/my-reports"
            element={<ProtectedRoute><MyReports /></ProtectedRoute>}
          />

          <Route
            path="/admin"
            element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
