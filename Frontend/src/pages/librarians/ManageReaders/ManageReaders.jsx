// src/pages/librarian/ManageReaders.jsx
import LibrarianLayout from "../../../layout/librarians/LibrarianLayout";
import "./ManageReaders.css";

export default function ManageReaders() {
  const readers = [
    { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Suspended" },
  ];

  return (
    <LibrarianLayout>
      <section className="librarian-page librarian-manage-readers">
        {/* PAGE HEADER */}
        <header className="librarian-page__header">
          <h2 className="librarian-page__title">Manage Readers</h2>
        </header>

        {/* PAGE CONTENT */}
        <div className="librarian-page__content">
          <table className="librarian-table librarian-readers-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th className="librarian-table__actions">Actions</th>
              </tr>
            </thead>

            <tbody>
              {readers.map((reader) => (
                <tr key={reader.id}>
                  <td>{reader.name}</td>
                  <td>{reader.email}</td>
                  <td>
                    <span
                      className={`librarian-status librarian-status--${reader.status.toLowerCase()}`}
                    >
                      {reader.status}
                    </span>
                  </td>
                  <td className="librarian-table__actions">
                    {reader.status !== "Active" && (
                      <button className="librarian-btn librarian-btn--success">
                        Activate
                      </button>
                    )}

                    {reader.status === "Active" && (
                      <button className="librarian-btn librarian-btn--warning">
                        Deactivate
                      </button>
                    )}

                    <button className="librarian-btn librarian-btn--danger">
                      Delete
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
