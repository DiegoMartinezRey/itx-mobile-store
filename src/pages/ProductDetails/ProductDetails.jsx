import { Link, useParams } from "react-router-dom";
import { useProductDetails } from "../../hooks/useProductDetails";
import SelectOption from "../../components/ProductItem/SelectOption";
import InfoProduct from "../../components/ProductItem/InfoProduct";
import DescriptionProduct from "../../components/ProductItem/DescriptionProduct";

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
            alt={product.model}
            className="w-full rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <InfoProduct product={product} />
          <DescriptionProduct product={product} />
          <div className="flex flex-col gap-2">
            <SelectOption label="Storage" option="storages" product={product} />
            <SelectOption label="Color" option="colors" product={product} />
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
