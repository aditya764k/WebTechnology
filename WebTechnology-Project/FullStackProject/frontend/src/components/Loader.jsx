export default function Loader({ text = 'Loading…' }) {
  return (
    <div className="loader" role="status" aria-label={text}>
      <div style={{ textAlign: 'center' }}>
        <div className="spinner" />
        <p style={{ marginTop: '1rem', color: 'var(--color-gray-400)', fontSize: '.875rem' }}>{text}</p>
      </div>
    </div>
  );
}
