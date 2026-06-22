const InfoProduct = ({ product }) => {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-3xl font-bold">
        {product.model}
      </h1>
      <h2 className="text-xl font-semibold text-gray-700">
        {product.brand}
      </h2>
      <p className="text-2xl font-semibold text-green-600">
        {!product.price ? "N/A" : `${product.price} €`}
      </p>
    </div>
  )
}

export default InfoProduct
