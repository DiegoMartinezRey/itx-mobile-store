const SelectOption = ({ label, option, product, value, onChange }) => {

  if (!product || !product.options || !product.options[option]) {
    return null;
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="block font-medium">
        {label}
      </label>
      {product.options[option].length > 0 && (
        <select
          className="w-full rounded-md border px-3 py-2"
          value={value}
          onChange={onChange}
        >
          {product.options[option].map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.name}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default SelectOption;
