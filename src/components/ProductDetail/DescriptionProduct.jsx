const DescriptionProduct = ({ product }) => {
  return (
    <ul className="text-text-secondary space-y-1">
      <li><span className="font-bold text-text-primary">CPU: </span>{product.cpu || "N/A"}</li>
      <li><span className="font-bold text-text-primary">RAM: </span>{product.ram || "N/A"}</li>
      <li><span className="font-bold text-text-primary">OS: </span>{product.os || "N/A"}</li>
      <li><span className="font-bold text-text-primary">Display Resolution: </span>{product.displayResolution || "N/A"}</li>
      <li><span className="font-bold text-text-primary">Battery: </span>{product.battery || "N/A"}</li>
      <li><span className="font-bold text-text-primary">Primary Camera: </span>{product.primaryCamera || "N/A"}</li>
      <li><span className="font-bold text-text-primary">Secondary Camera: </span>{product.secondaryCmera || "N/A"}</li>
      <li><span className="font-bold text-text-primary">Dimentions: </span>{product.dimentions || "N/A"}</li>
      <li><span className="font-bold text-text-primary">Weight: </span>{product.weight || "N/A"}</li>
    </ul>
  )
}

export default DescriptionProduct
