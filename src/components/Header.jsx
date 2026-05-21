import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { useSelector } from 'react-redux';

function Header() {
  const { isLoggedIn, logout } = useAuth();
  const [logoutMsg, setLogoutMsg] = useState('');

  const cartItems = useSelector((state) => state.cart); 
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0); 

  const handleLogout = () => {
    logout();
    setLogoutMsg(' Logout successful!');
    setTimeout(() => setLogoutMsg(''), 2000);
  };

  const logoutButtonStyle = {
    marginLeft: '1rem',
    backgroundColor: '#e94e1b',
    color: 'white',
    border: 'none',
    padding: '0.4rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  };

  return (
    <>
      <header className="header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        borderBottom: '1px solid #ddd'
      }}>
        <div className="logo" style={{ fontWeight: 'bold' }}>ShoppyGlobe</div>

        <nav className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart ({totalItems})</Link>
          <Link to="/contact">Contact</Link>

          {isLoggedIn ? (
            <button onClick={handleLogout} style={logoutButtonStyle}>Logout</button>
          ) : (
            <Link to="/login" style={{ marginLeft: '1rem' }}>Login</Link>
          )}
        </nav>
      </header>

      {logoutMsg && (
        <div style={{
          textAlign: 'center',
          padding: '0.5rem',
          backgroundColor: '#e6ffe6',
          color: 'green',
          fontWeight: 'bold',
        }}>
          {logoutMsg}
        </div>
      )}
    </>
  );
}

export default Header;
