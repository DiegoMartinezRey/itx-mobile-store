import { apiFetch } from './client';

export const getProducts = () => apiFetch('/products');
export const getProductById = (id) => apiFetch(`/product/${id}`);
export const addToCart = (id) => apiFetch(`/cart`, {
  method: 'POST',
  body: JSON.stringify({ productId: id }),
});
