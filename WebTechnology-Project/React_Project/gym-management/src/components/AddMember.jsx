// src/components/AddMember.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddMember({ addMember }) {
  const [formData, setFormData] = useState({ name: '', plan: 'Basic', price: '', expiry: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addMember({ ...formData, id: Date.now(), status: "Active", paid: false, price: Number(formData.price) });
    navigate('/members');
  };

  return (
    <div className="form-panel">
      <h2>Enroll New Member</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required 
          onChange={(e) => setFormData({...formData, name: e.target.value})} />
        
        <select onChange={(e) => setFormData({...formData, plan: e.target.value})}>
          <option value="Basic">Basic Plan</option>
          <option value="Pro">Pro Plan</option>
          <option value="Elite">Elite Plan</option>
        </select>

        <input type="number" placeholder="Fee Amount (Rs)" required 
          onChange={(e) => setFormData({...formData, price: e.target.value})} />

        <label>Membership Expiry</label>
        <input type="date" required 
          onChange={(e) => setFormData({...formData, expiry: e.target.value})} />

        <button className="primary-btn">Register & Generate Invoice</button>
      </form>
    </div>
  );
}
export default AddMember;