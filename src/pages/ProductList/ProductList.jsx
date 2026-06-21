import ProductItem from "../../components/ProductItem/ProductItem"
import { PRODUCTS } from "../../constants/test.js"

const ProductList = () => {

  return (
    <div className="text-2xl font-bold">
      <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
        {PRODUCTS.map((product) => (
          <ProductItem key={product.id} id={product.id} brand={product.brand} model={product.model} price={product.price} imgUrl={product.imgUrl} />
        ))}
      </div>
    </div>
  )
}

export default ProductList
