import { useState, useCallback } from 'react';
import { CurrentProductContext } from './CurrentProductContext';

export function CurrentProductProvider({ children }) {
  const [product, setProduct] = useState(null);

  const set = useCallback((value) => setProduct(value), []);

  return (
    <CurrentProductContext.Provider value={{ product, set }}>
      {children}
    </CurrentProductContext.Provider>
  );
}
