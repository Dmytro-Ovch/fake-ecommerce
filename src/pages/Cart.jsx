import { useOutletContext } from 'react-router-dom';
import CartTable from '../components/CartTable';

const Cart = () => {
  const { cart, setCart } = useOutletContext();
  const isEmpty = Object.keys(cart).length === 0;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Warenkorb</h2>
      {isEmpty ? (
        <p className="text-gray-600">Dein Warenkorb ist leer.</p>
      ) : (
        <CartTable cart={cart} setCart={setCart} />
      )}
    </div>
  );
};

export default Cart;
