import { Link, useLocation } from "react-router-dom";
import { useCurrentProduct } from "../../context/CurrentProductContext";

const Breadcrumbs = () => {
  const { pathname } = useLocation();
  const { product } = useCurrentProduct();

  const isHome = pathname === "/";
  const isProductDetail = pathname.startsWith("/products/");

  return (
    <nav aria-label="Breadcrumb" className="px-4 py-2 text-sm text-gray-500">
      <ol className="flex items-center gap-1">
        <li className="flex items-center gap-1">
          {isHome ? (
            <span className="text-gray-700 font-medium">Home</span>
          ) : (
            <>
              <Link to="/" className="hover:underline hover:text-gray-700">
                Home
              </Link>
              {isProductDetail && (
                <>
                  <span className="text-gray-400">/</span>
                  <span className="text-gray-700 font-medium">
                    {product?.model || "..."}
                  </span>
                </>
              )}
            </>
          )}
        </li>
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
