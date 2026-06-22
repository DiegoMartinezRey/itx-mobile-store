import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import ShoppingCart from "./ShoppingCart";
import Breadcrumbs from "./Breadcrumbs";

const Header = () => {
  const navigation = useNavigate();
  const { totalItems } = useCart();

  return (
    <header className="w-full bg-surface ">
      <div className="flex items-center justify-between px-4 py-3 md:px-6 border-b border-border">
        <span className="text-xl font-bold tracking-tight text-brand hover:cursor-pointer" onClick={() => navigation('/')}>
          MyShop
        </span>
        <ShoppingCart totalItems={totalItems} />
      </div>
      <Breadcrumbs />
    </header>
  )
}

export default Header
