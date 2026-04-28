import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import { CATEGORIES, DEPARTMENTS } from '../utils/constants';
import { getImageUrl } from '../utils/formatters';

/**
 * ItemForm — shared form for reporting lost and found items.
 * Props: type ('lost'|'found'), initialData (for edit mode), onSubmit (fn → FormData)
 */
export default function ItemForm({ type = 'lost', initialData = {}, onSubmit, loading }) {
  const isLost = type === 'lost';
  const [form, setForm] = useState({
    title:       initialData.title || '',
    description: initialData.description || '',
    category:    initialData.category || '',
    location:    (isLost ? initialData.location_lost : initialData.location_found) || '',
    date:        (isLost ? initialData.date_lost : initialData.date_found) || new Date().toISOString().slice(0, 10),
  });
  const [image, setImage]     = useState(null);
  const [preview, setPreview] = useState(getImageUrl(initialData.image_url) || null);
  const [errors, setErrors]   = useState({});
  const fileRef = useRef(null);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((err) => ({ ...err, [e.target.name]: '' }));
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB.'); return; }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim())    newErrors.title = 'Title is required.';
    if (!form.category)        newErrors.category = 'Category is required.';
    if (!form.date)            newErrors.date = 'Date is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const fd = new FormData();
    fd.append('title',       form.title);
    fd.append('description', form.description);
    fd.append('category',    form.category);
    fd.append(isLost ? 'location_lost' : 'location_found', form.location);
    fd.append(isLost ? 'date_lost'     : 'date_found',     form.date);
    if (image) fd.append('image', image);

    onSubmit(fd);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {/* Title */}
        <div className="form-group">
          <label htmlFor="title" className="form-label">Item Title *</label>
          <input id="title" name="title" className="form-control" value={form.title} onChange={handleChange}
            placeholder={`e.g. ${isLost ? 'Black HP Laptop' : 'Found Blue Jacket'}`} maxLength={200} />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>

        {/* Category + Date (2 col) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="category" className="form-label">Category *</label>
            <select id="category" name="category" className="form-control" value={form.category} onChange={handleChange}>
              <option value="">Select category…</option>
              {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            {errors.category && <span className="form-error">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="date" className="form-label">Date {isLost ? 'Lost' : 'Found'} *</label>
            <input id="date" name="date" type="date" className="form-control" value={form.date} onChange={handleChange}
              max={new Date().toISOString().slice(0, 10)} />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>
        </div>

        {/* Location */}
        <div className="form-group">
          <label htmlFor="location" className="form-label">Location {isLost ? 'Lost' : 'Found'}</label>
          <input id="location" name="location" className="form-control" value={form.location} onChange={handleChange}
            placeholder="e.g. Library 2nd Floor, Room 204…" maxLength={200} />
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea id="description" name="description" className="form-control" rows={4}
            value={form.description} onChange={handleChange}
            placeholder="Describe the item in detail — color, brand, distinguishing features…"
            style={{ resize: 'vertical' }} />
        </div>

        {/* Image Upload */}
        <div className="form-group">
          <label className="form-label">Photo (optional)</label>
          <div
            className={`upload-area${preview ? ' has-file' : ''}`}
            onClick={() => fileRef.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); handleFile({ target: { files: e.dataTransfer.files } }); }}
          >
            {preview ? (
              <img src={preview} alt="Preview" style={{ maxHeight: '180px', margin: '0 auto', borderRadius: 'var(--radius-md)' }} />
            ) : (
              <>
                <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>📷</div>
                <p style={{ fontSize: '.875rem', color: 'var(--color-gray-500)' }}>Click or drag & drop to upload (JPG/PNG/WebP, max 5MB)</p>
              </>
            )}
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} style={{ display: 'none' }} />
          </div>
          {preview && (
            <button type="button" className="btn btn-sm" style={{ marginTop: '.5rem', color: 'var(--color-danger)', background: 'none' }}
              onClick={() => { setImage(null); setPreview(null); }}>
              Remove image
            </button>
          )}
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? 'Submitting…' : (isLost ? '📋 Report Lost Item' : '📦 Report Found Item')}
        </button>
      </div>
    </form>
  );
}
