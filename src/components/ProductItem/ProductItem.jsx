import { Link } from "react-router-dom"

const ProductItem = ({ id, brand, model, price, imgUrl }) => {
  return (
    <Link to={`/products/${id}`} className="flex flex-col gap-2 p-2 rounded-lg bg-white shadow-sm transition duration-400 hover:shadow-md hover:cursor-pointer md:hover:scale-102">
      <img src={imgUrl} alt="iphone" className="w-full object-cover" />
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-gray-500">{brand}</span>
        <span className="text-lg font-bold">{model}</span>
        <span className="text-sm font-semibold text-gray-500">{price || "N/A"}</span>
      </div>
    </Link>
  )
}

export default ProductItem
