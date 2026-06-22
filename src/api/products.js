import { apiFetch } from './client';

export const getProducts = () => apiFetch('/product');
export const getProductById = (id) => apiFetch(`/product/${id}`);
export const addToCart = (id, colorCode, storageCode) => apiFetch('/cart', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id, colorCode, storageCode }),
});
