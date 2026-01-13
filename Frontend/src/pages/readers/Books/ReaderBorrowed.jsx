import ReaderLayout from "../../../layout/readers/ReaderLayout";
import "./ReaderBorrowed.css";
import { useEffect, useState } from "react";
import api from "../../../lib/axiosReader";
import { useAuth } from "../../../context/AuthContext";

function ReaderBorrowed() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const auth = useAuth();

  useEffect(() => {
    const fetchBorrowedBooks = async () => {
      try {
        if(auth.user){
          const books = await api.get(`/api/books/borrowing`);
          if (!books) {
            throw new Error("Failed to fetch borrowed books");
          }
          setBorrowedBooks(books.data);
        }
      } catch (error) {
        console.error("Borrowed books error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBorrowedBooks();
  }, []);

  return (
    <ReaderLayout>
      <h2 className="page-title">My Borrowed Books</h2>

      <div className="borrowed-card">
        {loading ? (
          <p>Loading borrowed books...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Book</th>
                <th>Author</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {borrowedBooks.length === 0 ? (
                <tr>
                  <td colSpan="4">No borrowed books 📚</td>
                </tr>
              ) : (
                borrowedBooks.map((book) => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>
                      {new Date(book.borrow_date).toLocaleDateString()}
                    </td>
                    <td>
                      {new Date(book.due_date).toLocaleDateString()}
                    </td>
                    <td>
                      {book.status}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </ReaderLayout>
  );
}

export default ReaderBorrowed;
