import { useState, useEffect, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";

export default function Home() {
  // 🧠 Initialize favorites + last query immediately (before render)
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const [lastQuery, setLastQuery] = useState("");

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

  // 🆕 Pagination states
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // 🧠 Fetch books function
  const fetchBooks = useCallback(
    async (query, currentPage = page) => {
      if (!query) return;
      setLoading(true);
      setError("");
      setLastQuery(query);

      try {
        const res = await fetch(
          `https://openlibrary.org/search.json?title=${query}&page=${currentPage}`
        );
        const data = await res.json();

        if (!data.docs || data.docs.length === 0) {
          setError("No books found. Try a different title.");
        }

        setBooks(data.docs.slice(0, 20));
        setTotalResults(data.numFound || 0);
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [page]
  );

  // ✅ Auto-fetch books on mount if lastQuery exists
  useEffect(() => {
    if (lastQuery) {
      fetchBooks(lastQuery, 1);
    }
  }, [fetchBooks, lastQuery]);

  // ✅ Persist favorites + last query
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // ✅ Fetch when page changes
  useEffect(() => {
    if (lastQuery) {
      fetchBooks(lastQuery, page);
    }
  }, [lastQuery, page, fetchBooks]);

  // ❤️ Toggle favorite
  const toggleFavorite = (book) => {
    const exists = favorites.some((fav) => fav.key === book.key);
    const updated = exists
      ? favorites.filter((fav) => fav.key !== book.key)
      : [...favorites, book];
    setFavorites(updated);
  };

  // 🗑️ Clear all favorites
  const clearFavorites = () => {
    setFavorites([]);
    localStorage.removeItem("favorites");
  };

  const displayedBooks = showFavorites ? favorites : books;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
        📚 Book Finder
      </h1>

      <SearchBar
        onSearch={(query) => {
          setPage(1);
          fetchBooks(query, 1);
        }}
        defaultQuery={lastQuery}
      />

      <div className="flex justify-center gap-4 mb-4 flex-wrap">
        <button
          onClick={() => setShowFavorites(!showFavorites)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition"
        >
          {showFavorites ? "🔍 Show All Books" : "❤️ Show Favorites"}
        </button>

        {showFavorites && favorites.length > 0 && (
          <button
            onClick={clearFavorites}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            🗑️ Clear All Favorites
          </button>
        )}
      </div>

      {loading && <Loader />}
      {error && <p className="text-center text-red-500 mt-4">{error}</p>}

      {/* 🆕 Show total results */}
      {!showFavorites && totalResults > 0 && (
        <p className="text-center text-gray-600 dark:text-gray-300 mt-4">
          {totalResults} results found
        </p>
      )}

      {/* Book grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {displayedBooks.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            isFavorite={favorites.some((fav) => fav.key === book.key)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {!loading && displayedBooks.length === 0 && !error && (
        <p className="text-center text-gray-500 mt-6">
          {showFavorites
            ? "You have no favorite books yet ❤️"
            : "Search for a book to get started!"}
        </p>
      )}

      {/* 🆕 Pagination Controls */}
      {!showFavorites && books.length > 0 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-gray-700 dark:text-gray-300">
            Page {page}
          </span>
          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
