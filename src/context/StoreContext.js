// StoreContext.js
import { createContext, useContext, useState, useEffect } from 'react';
import { debounce } from "lodash";

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [session, setSession] = useState(null);

  
  const fetchSession = async () => {
    const res = await fetch("/api/auth/session");
    const data = await res.json();
    if (res.ok) {
      setSession(data);
    } else {
      setSession(null);
    }
  };
  useEffect(() => {

    fetchSession();
  }, []);

  useEffect(() => {
    if (session) {
      fetchCart();
    }
  }, [session]);

  const fetchCart = async () => {
    const res = await fetch("/api/store/cart/getitems");
    const data = await res.json();
    if (res.ok) {
      setCart(data);
    } else {
      setCart([]);
    }
  }

  const syncCartDebounced = debounce(async (productid, quantity) => {
    if (!session) {
      console.error("Not authenticated");
      return;
    }
    const res = await fetch("/api/store/cart/syncitems", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productid, quantity }),
    });
    if (!res.ok) {
      console.error("Failed to sync cart");
    }
  }, 300);

  const addItemToCart = (item) => {
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      const existingItem = updatedCart.find(cartItem => cartItem.product_id === item.product_id);
      
      if (existingItem) {
        existingItem.quantity += 1;
        syncCartDebounced(existingItem.product_id, existingItem.quantity);
      } else {
        updatedCart.push({ ...item, quantity: 1 });
        syncCartDebounced(item.product_id, 1);
      }
      
      return updatedCart;
    });
  };
  
  const updateItemQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      syncCartDebounced(itemId, 0);
      return removeItemFromCart(itemId);
    }
  
    setCart((prevCart) => {
      const updatedCart = prevCart.map(item =>
        item.product_id === itemId ? { ...item, quantity } : item
      );
      syncCartDebounced(itemId, quantity);
      return updatedCart;
    });
  };

  const removeItemFromCart = (itemId) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.filter(item => item.product_id !== itemId);
      return updatedCart;
    });
  };

  // ?==========================

  return (
    <StoreContext.Provider value={{ 
        cart, 
        setCart, 
        session, 
        setSession,
        addItemToCart,
        removeItemFromCart,
        updateItemQuantity,
        fetchCart,
        fetchSession
      }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);

