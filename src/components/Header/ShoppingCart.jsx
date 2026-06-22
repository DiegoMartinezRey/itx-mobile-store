import { FaShoppingCart } from "react-icons/fa"

const ShoppingCart = ({ totalItems }) => {
  return (
    <div className="flex items-center justify-center gap-1 border border-gray-300 rounded-md px-3 py-2 hover:cursor-pointer hover:bg-gray-100">
      <FaShoppingCart className="h-5 w-5" />
      <span className="text-sm font-medium">{totalItems || 0}</span>
    </div>
  )
}

export default ShoppingCart
