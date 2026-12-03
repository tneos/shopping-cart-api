import {useState, createContext, useContext, useEffect} from "react";

const CartContext = createContext();

export const CartProvider = ({children}) => {
  const [cart, setCart] = useState(() => {
    // Get value from local storage if it exists
    const localStorageValue = localStorage.getItem("cart");
    return localStorageValue ? JSON.parse(localStorageValue) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = product => {
    setCart(prev => {
      // Find if item exists in cart already
      const existing = prev.find(item => item.id === product.id);
      // If in cart already increase quantity
      if (existing) {
        return prev.map(item => (item.id === product.id ? {...item, qty: item.qty + 1} : item));
      }

      // Return state with new object(qty: 1)
      return [...prev, {...product, qty: 1}];
    });
  };

  const removeFromCart = id => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{cart, addToCart, removeFromCart, clearCart}}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};
