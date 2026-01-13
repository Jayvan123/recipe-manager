const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="search"
      placeholder="Search by recipe name or ingredient..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full mb-6 border-2 p-3 rounded-lg focus:outline-none focus:border-blue-500"
    />
  )
}

export default SearchBar