// src/components/Dashboard.jsx
function Dashboard({ stats }) {
  return (
    <div className="dashboard">
      <h1>Management Overview</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Revenue</p>
          <h2>₹ {stats.totalRevenue.toLocaleString('en-IN')}</h2>
        </div>
        <div className="stat-card">
          <p>Active Members</p>
          <h2>{stats.activeMembers}</h2>
        </div>
        <div className="stat-card alert">
          <p>Unpaid Fees</p>
          <h2>{stats.unpaidCount} Pending</h2>
        </div>
        <div className="stat-card">
          <p>Total Registered</p>
          <h2>{stats.totalMembers}</h2>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;