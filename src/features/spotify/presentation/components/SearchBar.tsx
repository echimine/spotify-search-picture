export function SearchBar() {
  return (
    <form action="/" method="get" className="mb-8">
      <div className="flex gap-2">
        <input
          type="text"
          name="q"
          placeholder="Search for a song..."
          className="flex-1 p-2 border border-gray-300 rounded text-black"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Search
        </button>
      </div>
    </form>
  );
}
