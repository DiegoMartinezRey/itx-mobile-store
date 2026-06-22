const InfoProduct = ({ product }) => {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-3xl font-bold text-text-primary">
        {product.model}
      </h1>
      <h2 className="text-xl font-semibold text-text-secondary">
        {product.brand}
      </h2>
      <p className="text-2xl font-semibold text-brand">
        {!product.price ? "N/A" : `${product.price} €`}
      </p>
    </div>
  )
}

export default InfoProduct
