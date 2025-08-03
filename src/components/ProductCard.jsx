import { addToCart, removeFromCart } from '../utils/cartUtils';

const ProductCard = ({ product, cart, setCart }) => {
  const inCart = cart[product.id];

  const formattedPrice = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(product.price);

  return (
    <div className="border rounded-lg p-4 flex flex-col justify-between shadow-sm hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mx-auto mb-4"
      />
      <div className="flex-1">
        <h3 className="text-sm font-semibold mb-1">{product.title}</h3>
        <p className="text-xs text-gray-500 mb-1 capitalize">{product.category}</p>
        <p className="font-bold mb-3">{formattedPrice}</p>
      </div>

      {inCart ? (
        <div className="flex items-center justify-between">
          <button
            onClick={() => removeFromCart(cart, setCart, product.id)}
            className="px-2 py-1 bg-red-500 text-white rounded"
          >
            -
          </button>
          <span>{inCart.quantity}</span>
          <button
            onClick={() => addToCart(cart, setCart, product)}
            className="px-2 py-1 bg-green-500 text-white rounded"
          >
            +
          </button>
        </div>
      ) : (
        <button
          onClick={() => addToCart(cart, setCart, product)}
          className="mt-2 px-4 py-1 bg-yellow-600 text-white rounded hover:bg-blue-700 transition"
        >
          In den Warenkorb
        </button>
      )}
    </div>
  );
};

export default ProductCard;
