// StoreContext.js
import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [session, setSession] = useState(null);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  useEffect(() => {
    const fetchSession = async () => {
      const res = await fetch("/api/auth/session");
      const data = await res.json();
      if (res.ok) {
        setSession(data);
      } else {
        setSession(null);
      }
    };

    fetchSession();
  }, []);

  const addItemToCart = (item) => {
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      const existingItem = updatedCart.find(cartItem => cartItem.product_id === item.product_id);
      
      if (existingItem) {
        console.log(existingItem);
        existingItem.quantity += 1;
      } else {
        updatedCart.push({ ...item, quantity: 1 });
      }
      
      return updatedCart;
    });
  };

  const removeItemFromCart = (itemId) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.filter(item => item.product_id !== itemId);
      return updatedCart;
    });
  };

  const updateItemQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      return removeItemFromCart(itemId);
    }
    setCart((prevCart) => {
      const updatedCart = prevCart.map(item =>
        item.product_id === itemId ? { ...item, quantity } : item
      );
      return updatedCart;
    });
  };

  return (
    <StoreContext.Provider value={{ 
        cart, 
        setCart, 
        session, 
        setSession,
        addItemToCart,
        removeItemFromCart,
        updateItemQuantity
      }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
