// src/components/MembersList.jsx
function MembersList({ members, deleteMember, togglePayment }) {
  return (
    <div className="list-panel">
      <h2>Member Directory</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Plan</th>
            <th>Fee (Rs)</th>
            <th>Expiry Date</th>
            <th>Payment</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map(m => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td><span className={`plan-tag ${m.plan.toLowerCase()}`}>{m.plan}</span></td>
              <td>₹{m.price}</td>
              <td>{m.expiry}</td>
              <td>
                <button onClick={() => togglePayment(m.id)} className={`status-btn ${m.paid ? 'paid' : 'unpaid'}`}>
                  {m.paid ? "Paid" : "Pending"}
                </button>
              </td>
              <td>
                <button className="del-icon" onClick={() => deleteMember(m.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default MembersList;