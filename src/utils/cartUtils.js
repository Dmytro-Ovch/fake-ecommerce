export const addToCart = (cart, setCart, product) => {
  setCart(prev => {
    const quantity = prev[product.id]?.quantity || 0;
    return { ...prev, [product.id]: { ...product, quantity: quantity + 1 } };
  });
};

export const removeFromCart = (cart, setCart, productId) => {
  setCart(prev => {
    const item = prev[productId];
    if (!item) return prev;
    if (item.quantity === 1) {
      const newCart = { ...prev };
      delete newCart[productId];
      return newCart;
    }
    return {
      ...prev,
      [productId]: { ...item, quantity: item.quantity - 1 },
    };
  });
};
