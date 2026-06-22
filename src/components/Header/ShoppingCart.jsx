import { FaShoppingCart } from "react-icons/fa"

const ShoppingCart = ({ totalItems }) => {
  return (
    <div className="flex items-center justify-center gap-2 border border-border rounded-lg px-3 py-2 hover:cursor-pointer hover:border-brand hover:bg-surface-elevated transition-colors">
      <FaShoppingCart className="h-5 w-5 text-brand" />
      <span className="text-sm font-medium text-text-primary">{totalItems || 0}</span>
    </div>
  )
}

export default ShoppingCart
