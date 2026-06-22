import { useEffect, useState } from "react";
import { getCache, setCache } from "../utils/cache";
import { getProducts } from "../api/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cached = getCache('products');
    if (cached) { setProducts(cached); setLoading(false); return; }

    getProducts()
      .then(data => { setCache('products', data); setProducts(data); })
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
}
