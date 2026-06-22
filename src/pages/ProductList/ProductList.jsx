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

  if (loading) return <p>loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="text-2xl font-bold p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2>Products</h2>
        <Input search={search} handleChange={(e) => setSearch(e.target.value)} />
      </div>
      {filteredProducts.length === 0 && <p className="">No products were found.</p>}
      <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
        {filteredProducts.map((product) => (
          <ProductItem key={product.id} id={product.id} brand={product.brand} model={product.model} price={product.price} imgUrl={product.imgUrl} />
        ))}
      </div>
    </div>
  )
}

export default ProductList
