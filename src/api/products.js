import { apiFetch } from './client';

export const getProducts = () => apiFetch('/product');
export const getProductById = (id) => apiFetch(`/product/${id}`);
export const addToCart = (id) => apiFetch(`/cart`, {
  method: 'POST',
  body: JSON.stringify({ productId: id }),
});
