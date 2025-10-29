import { useState } from "react";
import "./index.css"; // ✅ Make sure this line is here

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!query.trim()) {
      setError("Please enter a book title!");
      return;
    }

    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("No books found for your search.");
      } else {
        setBooks(data.docs.slice(0, 20)); // Limit to 20 results
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>📚 Book Finder</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchBooks()}
        />
        <button onClick={searchBooks}>Search</button>
      </div>

      {loading && <p className="loading">Loading books...</p>}
      {error && <p className="message">{error}</p>}

      <div className="books-grid">
        {books.map((book, index) => (
          <div key={index} className="book-card">
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/150x200?text=No+Cover"
              }
              alt={book.title}
            />
            <h2>{book.title}</h2>
            <p>{book.author_name ? book.author_name[0] : "Unknown Author"}</p>
            <p>{book.first_publish_year ? `📅 ${book.first_publish_year}` : ""}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
