import "./ReaderBooks.css";
import ReaderLayout from "../../../layout/readers/ReaderLayout";
import { useEffect, useState } from "react";
import api from "../../../lib/axiosReader";
import { useAuth } from "../../../context/AuthContext";

function ReaderBooks() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();

  const fetchBooks = async () => {
    try {
      if (!user) return;

      setLoading(true);

      const response = await api.get("/api/books", {
        params: {
          search,
          page,
          limit: 9,
        },
      });

      setBooks(response.data.data);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Books fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Debounced search
  useEffect(() => {
    if (!user) return;

    const timer = setTimeout(() => {
      fetchBooks();
    }, 400);

    return () => clearTimeout(timer);
  }, [search, page, user]);

  return (
    <ReaderLayout>
      <h2 className="page-title">Search Books</h2>

      {/* SEARCH */}
      <div className="books-filter">
        <input
          type="text"
          placeholder="Search by title or author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* BOOK LIST */}
      <div className="books-grid">
        {loading ? (
          <p>Loading books...</p>
        ) : books.length === 0 ? (
          <p>No books found 📚</p>
        ) : (
          books.map((book) => (
            <div className="book-card" key={book.id}>
              <h4>{book.title}</h4>

              <p>
                <strong>Author:</strong> {book.author}
              </p>
              <p>
                <strong>Available:</strong>{" "}
                {book.available} / {book.total}
              </p>
              <p>
                <strong>Room:</strong> {book.room}
              </p>

              <button className="primary-btn">
                View details
              </button>
            </div>
          ))
        )}
      </div>

      {/* PAGINATION */}
      {!loading && totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          <span>
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </ReaderLayout>
  );
}

export default ReaderBooks;
