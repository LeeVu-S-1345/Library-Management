import { useState } from "react";
import "./Borrowings.css";

export default function BorrowingDetailModal({ data, onClose }) {
  const [books, setBooks] = useState(data.books);

  const toggleReturned = (index) => {
    setBooks((prev) =>
      prev.map((b, i) =>
        i === index ? { ...b, returned: !b.returned } : b
      )
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Borrowing Details</h3>

        <div className="modal-info">
          <p><strong>Reader:</strong> {data.reader}</p>
          <p><strong>Borrow Date:</strong> {data.borrowDate}</p>
          <p><strong>Due Date:</strong> {data.dueDate}</p>
        </div>

        <h4>Books</h4>
        <ul className="book-list">
          {books.map((b, idx) => (
            <li key={idx} className="book-item">
              <div>
                <span>{b.title}</span>
                <small>{b.author}</small>
              </div>

              <button
                className={b.returned ? "returned" : "not-returned"}
                onClick={() => toggleReturned(idx)}
              >
                {b.returned ? "Returned" : "Not Returned"}
              </button>
            </li>
          ))}
        </ul>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
