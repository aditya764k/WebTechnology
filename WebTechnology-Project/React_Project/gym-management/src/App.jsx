// src/App.jsx
import { useState, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AddMember from './components/AddMember';
import MembersList from './components/MembersList';
import './App.css';

function App() {
  const [members, setMembers] = useState([
    { id: 1, name: "Shivani Patil", plan: "Elite", price: 5000, status: "Active", paid: true, expiry: "2026-12-01" },
    { id: 2, name: "Rahul Deshmukh", plan: "Basic", price: 1200, status: "Active", paid: false, expiry: "2026-05-15" }
  ]);

  // Calculated Metrics
  const stats = useMemo(() => {
    const totalRevenue = members.reduce((acc, curr) => acc + (curr.paid ? curr.price : 0), 0);
    const activeMembers = members.filter(m => m.status === "Active").length;
    const unpaidCount = members.filter(m => !m.paid).length;
    return { totalRevenue, activeMembers, unpaidCount, totalMembers: members.length };
  }, [members]);

  const addMember = (newMember) => setMembers([...members, newMember]);
  
  const deleteMember = (id) => setMembers(members.filter(m => m.id !== id));

  const togglePayment = (id) => {
    setMembers(members.map(m => m.id === id ? { ...m, paid: !m.paid } : m));
  };

  return (
    <BrowserRouter>
      <div className="admin-container">
        <Sidebar />
        <main className="content-area">
          <Routes>
            <Route path="/" element={<Dashboard stats={stats} />} />
            <Route path="/members" element={
              <MembersList members={members} deleteMember={deleteMember} togglePayment={togglePayment} />
            } />
            <Route path="/add" element={<AddMember addMember={addMember} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;