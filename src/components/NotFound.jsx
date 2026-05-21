import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function NotFound() {
  const location = useLocation();

  useEffect(() => {
   
    window.history.replaceState({ is404: true }, '');
  }, [location]);

  return (
    <div style={{ textAlign: 'center', padding: '3rem' }}>
      <h1 style={{ fontSize: '5rem', color: '#e94e1b' }}>404</h1>
      <p style={{ fontSize: '1.25rem', color: '#555' }}>Oops! Page not found.</p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '1.5rem',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#e94e1b',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '5px',
          fontWeight: 'bold',
        }}
      >
        ← Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
