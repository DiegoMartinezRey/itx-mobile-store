import { createContext, useState, useEffect, useCallback } from 'react';
import { addToCart as addToCartApi } from '../api/products';

export const CartContext = createContext(null);

const STORAGE_KEY = 'cart_items';

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = useCallback(async (id, colorCode, storageCode) => {
    setAdding(true);
    try {
      const response = await addToCartApi(id, colorCode, storageCode);

      setItems(prev => {
        const exists = prev.find(
          item => item.id === id && item.colorCode === colorCode && item.storageCode === storageCode
        );

        if (exists) {
          return prev.map(item =>
            item.id === id && item.colorCode === colorCode && item.storageCode === storageCode
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }

        return [...prev, { id, colorCode, storageCode, quantity: 1 }];
      });

      return { success: true, count: response.count };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setAdding(false);
    }
  }, []);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, adding, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}
