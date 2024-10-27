// StoreContext.js
import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [session, setSession] = useState(null);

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

  return (
    <StoreContext.Provider value={{ cart, setCart, session, setSession }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
