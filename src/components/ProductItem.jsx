import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function ProductItem({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setMessage('✅ Item added to cart');
    setTimeout(() => setMessage(''), 1500); // Clear after 1.5 seconds
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="card" style={{ position: 'relative' }}>
      <img src={product.thumbnail} alt={product.title} />
      <div className="card-body">
        <h3>{product.title}</h3>
        <p>Rating: {product.rating}</p>
        <p>Category: {product.category}</p>
        <p>Brand: {product.brand}</p>

        <button
          onClick={handleAddToCart}
          style={{
            marginBottom: '0.5rem',
            padding: '0.4rem 1rem',
            backgroundColor: '#e94e1b',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Add to Cart
        </button>

        <button
          onClick={handleViewDetails}
          style={{
            backgroundColor: '#555',
            color: '#fff',
            border: 'none',
            padding: '0.4rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          View Details
        </button>

        {message && (
          <div style={{ color: 'green', marginTop: '0.5rem', fontSize: '0.85rem' }}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductItem;
