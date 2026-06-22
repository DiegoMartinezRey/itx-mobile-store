const Input = ({ search, handleChange }) => {
  return (
    <input
      type="text"
      placeholder="Buscar producto..."
      className="w-full sm:w-64 rounded-lg border border-border bg-surface-input px-4 py-2 text-text-primary placeholder-text-muted focus:border-brand focus:outline-none transition-colors"
      value={search}
      onChange={handleChange}
    />
  )
}

export default Input
