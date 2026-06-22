const SelectOption = ({ label, option, product }) => {

  if (!product || !product.options || !product.options[option]) {
    return null;
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="block font-medium">
        {label}
      </label>
      {product.options[option].length > 0 && (
        <select className="w-full rounded-md border px-3 py-2">
          {product.options[option].map((option) => (
            <option key={option.code} value={option.code}>
              {option.name}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default SelectOption;
