import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="section container text-center" style={{ paddingTop: '6rem' }}>
      <h1 style={{ fontSize: '6rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ color: 'var(--color-gray-500)', marginBottom: '2rem' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">Return Home</Link>
    </div>
  );
}
