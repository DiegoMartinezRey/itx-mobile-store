import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigation = useNavigate();

  return (
    <header className="w-full p-2 bg-white">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <span className="text-xl font-bold tracking-tight hover:cursor-pointer" onClick={() => navigation('/')}>
          MyShop
        </span>
        <FaShoppingCart />
      </div>
      <div className="">
        Breadcrumbs
      </div>
    </header>
  )
}

export default Header
