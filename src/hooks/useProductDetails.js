import { useState, useEffect } from 'react';
import { getProductById } from '../api/products';
import { getCache, setCache } from '../utils/cache';

export function useProductDetails(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    const cacheKey = `product:${id}`;
    const cached = getCache(cacheKey);

    if (cached) {
      setProduct(cached);
      setLoading(false);
      return;
    }

    getProductById(id)
      .then(data => {
        setCache(cacheKey, data);
        setProduct(data);
      })
      .catch(err => setError(err))
      .finally(() => setLoading(false));

  }, [id]);

  return { product, loading, error };
}
