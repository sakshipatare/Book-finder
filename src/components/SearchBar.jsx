import { useState } from "react";

export default function SearchBar({ onSearch, defaultQuery = "" }) {
  const [query, setQuery] = useState(defaultQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mb-6">
      <input
        type="text"
        placeholder="Search for a book title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-3/4 sm:w-1/2 p-3 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-5 rounded-r-xl hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
}
