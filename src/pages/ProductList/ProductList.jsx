import ProductItem from "../../components/ProductItem/ProductItem"
import { useProducts } from "../../hooks/useProducts.js";

const ProductList = () => {
  const { products, loading, error } = useProducts();

  if (loading) return <p>loading...</p>;

  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="text-2xl font-bold p-4">
      <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
        {products.map((product) => (
          <ProductItem key={product.id} id={product.id} brand={product.brand} model={product.model} price={product.price} imgUrl={product.imgUrl} />
        ))}
      </div>
    </div>
  )
}

export default ProductList
