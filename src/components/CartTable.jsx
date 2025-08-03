import { addToCart, removeFromCart } from '../utils/cartUtils';

const CartTable = ({ cart, setCart }) => {
  const items = Object.values(cart);
  const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Produkt</th>
            <th className="p-2 border">Preis</th>
            <th className="p-2 border">Menge</th>
            <th className="p-2 border">Summe</th>
            <th className="p-2 border">Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="p-2 border">{item.title}</td>
              <td className="p-2 border">{item.price.toFixed(2)} €</td>
              <td className="p-2 border text-center">{item.quantity}</td>
              <td className="p-2 border">{(item.price * item.quantity).toFixed(2)} €</td>
              <td className="p-2 border text-center space-x-2">
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => removeFromCart(cart, setCart, item.id)}
                >
                  -
                </button>
                <button
                  className="px-2 py-1 bg-green-500 text-white rounded"
                  onClick={() => addToCart(cart, setCart, item)}
                >
                  +
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-gray-100 font-semibold">
            <td colSpan="3" className="p-2 text-right border">Gesamt:</td>
            <td className="p-2 border">{total.toFixed(2)} €</td>
            <td className="p-2 border"></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default CartTable;
