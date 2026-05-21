import { useSelector } from 'react-redux';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Checkout() {
  const cartItems = useSelector(state => state.cart);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleOrder = (e) => {
    e.preventDefault();

    if (!name || !email || !address) {
      alert("Please fill in all fields.");
      return;
    }

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate('/');
  };

  const containerStyle = {
    maxWidth: '600px',
    margin: '3rem auto',
    padding: '2rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Arial, sans-serif'
  };

  const inputStyle = {
    padding: '0.75rem',
    fontSize: '1rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    backgroundColor: '#eef4ff',
    marginBottom: '1rem',
    width: '100%'
  };

  const labelStyle = {
    fontWeight: 'bold',
    marginBottom: '0.5rem'
  };

  const buttonStyle = {
    backgroundColor: '#e94e1b',
    color: 'white',
    border: 'none',
    padding: '0.9rem',
    width: '100%',
    fontSize: '1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    marginTop: '1rem'
  };

  const summaryStyle = {
    marginTop: '1rem',
    fontSize: '1.1rem'
  };

  const modalOverlay = {
    position: 'fixed',
    top: 0, left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.4)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999
  };

  const modalBox = {
    background: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
  };

  return (
    <>
      <div style={containerStyle}>
        <h2 style={{ marginBottom: '1.5rem' }}>Checkout</h2>

        <form onSubmit={handleOrder}>
          <div>
            <label style={labelStyle}>Full Name*</label>
            <input
              type="text"
              style={inputStyle}
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Email*</label>
            <input
              type="email"
              style={inputStyle}
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Address*</label>
            <textarea
              rows="4"
              style={inputStyle}
              placeholder="Shipping address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            ></textarea>
          </div>

          <div style={summaryStyle}>
            <p><strong>Total Items:</strong> {cartItems.length}</p>
            <p><strong>Total Amount:</strong> ${totalAmount.toFixed(2)}</p>
          </div>

          <button type="submit" style={buttonStyle}>
            Place Order
          </button>
        </form>
      </div>

      
      {showModal && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3>Thank you for placing your order!</h3>
            <p>Your order has been placed successfully.</p>
            <button
              onClick={closeModal}
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                border: 'none',
                backgroundColor: '#e94e1b',
                color: '#fff',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Checkout;
