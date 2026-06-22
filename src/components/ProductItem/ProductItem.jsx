import { Link } from "react-router-dom"

const ProductItem = ({ id, brand, model, price, imgUrl }) => {
  return (
    <Link to={`/products/${id}`} className="flex flex-col gap-2 p-3 rounded-lg bg-surface-card border border-border shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-brand hover:cursor-pointer md:hover:scale-[1.02]">
      <img src={imgUrl} alt={model} className="w-full object-cover rounded-md" />
      <div className="flex flex-col gap-1 p-1">
        <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">{brand}</span>
        <span className="text-lg font-bold text-text-primary">{model}</span>
        <span className="text-sm font-semibold text-brand">{price ? `${price}€` : "N/A"}</span>
      </div>
    </Link>
  )
}

export default ProductItem
