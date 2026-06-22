import { useEffect, useState } from "react";
import { getCache, setCache } from "../utils/cache";
import { getProducts } from "../api/products";

function getInitialState() {
  const cached = getCache('products');
  return {
    products: cached || [],
    loading: !cached,
    error: null,
  };
}

export function useProducts() {
  const [state, setState] = useState(getInitialState);

  useEffect(() => {
    if (state.products.length > 0) return;

    let cancelled = false;

    getProducts()
      .then(data => {
        if (cancelled) return;
        setCache('products', data);
        setState({ products: data, loading: false, error: null });
      })
      .catch(err => {
        if (cancelled) return;
        setState(prev => ({ ...prev, loading: false, error: err }));
      });

    return () => { cancelled = true; };
  }, [state.products.length]);

  return state;
}
