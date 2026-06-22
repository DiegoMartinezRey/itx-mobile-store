import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useProductDetails } from "../../hooks/useProductDetails";
import { useCart } from "../../hooks/useCart";
import { useCurrentProduct } from "../../context/CurrentProductContext";
import SelectOption from "../../components/ProductDetail/SelectOption";
import InfoProduct from "../../components/ProductDetail/InfoProduct";
import DescriptionProduct from "../../components/ProductDetail/DescriptionProduct";

const ProductDetails = () => {
  const { id } = useParams();
  const { product, loading, error } = useProductDetails(id);
  const { addToCart, adding } = useCart();
  const { set: setCurrentProduct } = useCurrentProduct();

  const [selectedStorage, setSelectedStorage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [addError, setAddError] = useState(null);

  useEffect(() => {
    setCurrentProduct(product);
    return () => setCurrentProduct(null);
  }, [product, setCurrentProduct]);

  const effectiveStorage = selectedStorage || product?.options?.storages?.[0]?.code || "";
  const effectiveColor = selectedColor || product?.options?.colors?.[0]?.code || "";

  const handleAddToCart = async () => {
    if (!effectiveStorage || !effectiveColor) return;
    setAddError(null);
    const result = await addToCart(product.id, effectiveColor, effectiveStorage);
    if (!result.success) {
      setAddError(result.error);
    }
  };

  if (loading) return <p className="text-text-secondary text-center py-12">Loading...</p>

  if (error) return (
    <div className="text-center py-12">
      <p className="text-status-error mb-4">No pudimos cargar el producto.</p>
      <Link to="/" className="text-brand hover:underline">Volver al listado</Link>
    </div>
  );

  if (!product) return (
    <div className="text-center py-12">
      <p className="text-text-secondary mb-4">Producto no encontrado.</p>
      <Link to="/" className="text-brand hover:underline">Volver al listado</Link>
    </div>
  );

  return (
    <div className="w-[90%] md:w-[80%] max-w-6xl mx-auto my-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <img
            src={product.imgUrl}
            alt={product.model}
            className="w-full rounded-lg object-cover border border-border"
          />
        </div>
        <div className="flex flex-col gap-4">
          <InfoProduct product={product} />
          <DescriptionProduct product={product} />
          <div className="flex flex-col gap-2">
            <SelectOption
              label="Storage"
              option="storages"
              product={product}
              value={effectiveStorage}
              onChange={(e) => setSelectedStorage(e.target.value)}
            />
            <SelectOption
              label="Color"
              option="colors"
              product={product}
              value={effectiveColor}
              onChange={(e) => setSelectedColor(e.target.value)}
            />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAddToCart}
              disabled={adding}
              className="rounded-lg bg-brand px-6 py-3 text-surface font-semibold hover:bg-brand-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {adding ? "Adding..." : "Add to Cart"}
            </button>
          </div>
          {addError && (
            <p className="text-sm text-status-error">{addError}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
