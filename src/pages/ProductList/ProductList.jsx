import { useState } from "react";
import ProductItem from "../../components/ProductItem/ProductItem"
import { useProducts } from "../../hooks/useProducts.js";
import Input from "../../components/ui/Input.jsx";

const ProductList = () => {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.brand.toLowerCase().includes(search.toLowerCase()) ||
      product.model.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-text-secondary text-center py-12">loading...</p>;
  if (error) return <p className="text-status-error text-center py-12">Error: {error.message}</p>;

  return (
    <div className="p-4 md:p-6 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-text-primary">Products</h2>
        <Input search={search} handleChange={(e) => setSearch(e.target.value)} />
      </div>
      {filteredProducts.length === 0 && (
        <p className="text-text-secondary text-center py-8">No products were found.</p>
      )}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductItem key={product.id} id={product.id} brand={product.brand} model={product.model} price={product.price} imgUrl={product.imgUrl} />
        ))}
      </div>
    </div>
  )
}

export default ProductList
