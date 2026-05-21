import { useDispatch } from 'react-redux';
import { removeFromCart, increaseQty, decreaseQty } from '../redux/cartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div
      style={{
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        borderBottom: '1px solid #ddd',
        padding: '1rem 0'
      }}
    >
      
      <img
        src={item.thumbnail}
        alt={item.title}
        style={{
          width: '100px',
          height: '100px',
          objectFit: 'contain',
          border: '1px solid #eee',
          borderRadius: '8px'
        }}
      />

      {/* 📄 Product Details */}
      <div style={{ flex: 1 }}>
        <h4>{item.title}</h4>
        <p>${item.price} x {item.quantity}</p>

        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button onClick={() => dispatch(decreaseQty(item.id))}>−</button>
          <span>{item.quantity}</span>
          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
        </div>
      </div>

      
      <button
        onClick={() => dispatch(removeFromCart(item.id))}
        style={{
          background: '#e94e1b',
          color: '#fff',
          border: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
