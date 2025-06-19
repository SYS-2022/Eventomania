import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  const addToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
  };

  const increaseQuantity = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decreaseQuantity = (id) => {
    setCart((prev) => {
      if (!prev[id]) return prev; // nothing to decrease
      const updated = { ...prev };
      if (updated[id] === 1) {
        delete updated[id]; // remove item if quantity is 1
      } else {
        updated[id] -= 1;
      }
      return updated;
    });
  };

  const removeFromCart = (id) => {
  setCart((prev) => {
    const updated = { ...prev };
    delete updated[id];
    return updated;
  });
};

  return (
    <CartContext.Provider value={{ cart, addToCart, increaseQuantity, decreaseQuantity , removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
