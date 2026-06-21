import { Link, useParams } from "react-router-dom";
import { useProductDetails } from "../../hooks/useProductDetails";

const ProductDetails = () => {
  const { id } = useParams();
  const { product, loading, error } = useProductDetails(id);

  if (loading) return <p>Loading...</p>

  if (error) return (
    <div className="text-center py-12">
      <p className="text-status-error mb-4">No pudimos cargar el producto.</p>
      <Link to="/" className="btn-secondary">Volver al listado</Link>
    </div>
  );

  if (!product) return (
    <div className="text-center py-12">
      <p className="text-text-secondary mb-4">Producto no encontrado.</p>
      <Link to="/" className="btn-secondary">Volver al listado</Link>
    </div>
  );

  return (
    <div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <img
            src={product.imgUrl}
            alt="Producto"
            className="w-full rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold">
            {product.model}
          </h1>

          <p className="mt-2 text-2xl font-semibold text-green-600">
            {!product.price ? "N/A" : `${product.price} €`}
          </p>

          <ul className="mt-6 text-gray-600">
            <li><span className="font-bold">CPU: </span>{product.cpu || "N/A"}</li>
            <li><span className="font-bold">RAM: </span>{product.ram || "N/A"}</li>
            <li><span className="font-bold">OS: </span>{product.os || "N/A"}</li>
            <li><span className="font-bold">Display Resolution: </span>{product.displayResolution || "N/A"}</li>
            <li><span className="font-bold">Battery: </span>{product.battery || "N/A"}</li>
            <li><span className="font-bold">Primary Camera: </span>{product.primaryCamera || "N/A"}</li>
            <li><span className="font-bold">Secondary Camera: </span>{product.secondaryCmera || "N/A"}</li>
            <li><span className="font-bold">Dimentions: </span>{product.dimentions || "N/A"}</li>
            <li><span className="font-bold">Weight: </span>{product.weight || "N/A"}</li>
            <li></li>
          </ul>

          <div className="mt-6">
            <label className="mb-2 block font-medium">
              Quantity
            </label>
            {product.options.storages.length > 0 && (
              <select className="w-full rounded-md border px-3 py-2">
                {product.options.storages.map((storage) => (
                  <option key={storage.code} value={storage.code}>
                    {storage.name}
                  </option>
                ))}
              </select>
            )}

            <label className="mb-2 mt-4 block font-medium">
              Color
            </label>

            {product.options.colors.length > 0 && (
              <select className="w-full rounded-md border px-3 py-2">
                {product.options.colors.map((color) => (
                  <option key={color.code} value={color.code}>
                    {color.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-md bg-black px-6 py-3 text-white hover:opacity-90">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
