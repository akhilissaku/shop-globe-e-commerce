import { useSelector } from 'react-redux';
import CartItem from './CartItem';

function Cart() {
  const items = useSelector(state => state.cart);

  return (
    <div>
      <h2>Your Cart</h2>
      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}

export default Cart;
