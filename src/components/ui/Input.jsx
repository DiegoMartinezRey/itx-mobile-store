const Input = ({ search, handleChange }) => {
  return (
    <>
      <input
        type="text"
        placeholder="Buscar producto..."
        className="border rounded-md p-2"
        value={search}
        onChange={handleChange}
      />
    </>
  )
}

export default Input
