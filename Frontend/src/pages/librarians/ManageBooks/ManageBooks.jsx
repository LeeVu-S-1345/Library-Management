// src/pages/librarian/ManageBooks.jsx
import LibrarianLayout from "../../../layout/librarians/LibrarianLayout";
import "./ManageBooks.css";

export default function ManageBooks() {
  const books = [
    {
      id: 1,
      title: "Clean Code",
      author: "Robert C. Martin",
      copies: 5,
      status: "Available",
    },
    {
      id: 2,
      title: "Design Patterns",
      author: "GoF",
      copies: 2,
      status: "Borrowed",
    },
  ];

  return (
    <LibrarianLayout>
      <section className="librarian-page librarian-manage-books">
        {/* PAGE HEADER */}
        <header className="librarian-page__header">
          <h2 className="librarian-page__title">Manage Books</h2>
        </header>

        {/* PAGE CONTENT */}
        <div className="librarian-page__content">
          <table className="librarian-table librarian-books-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Total Copies</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.copies}</td>
                  <td>
                    <span
                      className={`librarian-status librarian-status--${book.status.toLowerCase()}`}
                    >
                      {book.status}
                    </span>
                  </td>
                  <td>
                    <button className="librarian-btn librarian-btn--primary">
                      Update Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </LibrarianLayout>
  );
}
