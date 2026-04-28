import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import ItemForm from '../components/ItemForm';

export default function ReportFound() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await api.post('/found', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Found item reported successfully!');
      navigate(`/found/${res.data.data.id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to report item.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section container" style={{ maxWidth: '640px' }}>
      <div className="card" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Report Found Item</h2>
        <ItemForm type="found" onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
