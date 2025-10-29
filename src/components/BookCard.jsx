export default function BookCard({ book, isFavorite, onToggleFavorite }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x220?text=No+Cover";

  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition relative overflow-hidden">
      <button
        onClick={() => onToggleFavorite(book)}
        className={`absolute top-3 right-3 text-2xl transition transform hover:scale-110 ${
          isFavorite ? "text-red-500 animate-ping-once" : "text-gray-400"
        }`}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <img
        src={coverUrl}
        alt={book.title}
        className="w-full h-60 object-cover rounded-md mb-3"
      />
      <h2 className="font-semibold text-lg truncate">{book.title}</h2>
      <p className="text-sm text-gray-600 truncate">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="text-sm text-gray-500">
        {book.first_publish_year ? `📅 ${book.first_publish_year}` : ""}
      </p>
    </div>
  );
}
