import { createContext, useContext, useState, useCallback } from 'react';

const CurrentProductContext = createContext(null);

export function CurrentProductProvider({ children }) {
  const [product, setProduct] = useState(null);

  const set = useCallback((value) => setProduct(value), []);

  return (
    <CurrentProductContext.Provider value={{ product, set }}>
      {children}
    </CurrentProductContext.Provider>
  );
}

export function useCurrentProduct() {
  return useContext(CurrentProductContext);
}
