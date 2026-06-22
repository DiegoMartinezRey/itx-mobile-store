const DescriptionProduct = ({ product }) => {
  return (
    <ul className="text-gray-600">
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
  )
}

export default DescriptionProduct
