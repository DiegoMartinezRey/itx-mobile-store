import { useState, useEffect } from 'react';
import { getProductById } from '../api/products';
import { getCache, setCache } from '../utils/cache';

function getInitialState(id) {
  if (!id) return { product: null, loading: false, error: null };

  const cacheKey = `product:${id}`;
  const cached = getCache(cacheKey);
  return {
    product: cached || null,
    loading: !cached,
    error: null,
  };
}

export function useProductDetails(id) {
  const [state, setState] = useState(() => getInitialState(id));

  useEffect(() => {
    if (!id || state.product) return;

    let cancelled = false;

    getProductById(id)
      .then(data => {
        if (cancelled) return;
        setCache(`product:${id}`, data);
        setState({ product: data, loading: false, error: null });
      })
      .catch(err => {
        if (cancelled) return;
        setState(prev => ({ ...prev, loading: false, error: err }));
      });

    return () => { cancelled = true; };
  }, [id, state.product]);

  return state;
}
