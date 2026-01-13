import { useState } from "react";
import LibrarianLayout from "../../../layout/librarians/LibrarianLayout";
import "./ReaderHistory.css";

const MOCK_HISTORY = [
  {
    id: 1,
    reader: "Nguyen Van A",
    book: "Clean Code",
    room: "A1",
    quantity: 1,
    borrowedDate: "2024-10-01",
    returnedDate: "2024-10-10",
    status: "Returned",
  },
  {
    id: 2,
    reader: "Tran Thi B",
    book: "Design Patterns",
    room: "B2",
    quantity: 1,
    borrowedDate: "2024-10-05",
    returnedDate: null,
    status: "Overdue",
  },
  {
    id: 3,
    reader: "Le Van C",
    book: "Refactoring",
    room: "A1",
    quantity: 2,
    borrowedDate: "2024-09-20",
    returnedDate: null,
    status: "Lost",
  },
  {
    id: 4,
    reader: "Pham Thi D",
    book: "Domain-Driven Design",
    room: "C3",
    quantity: 1,
    borrowedDate: "2024-10-08",
    returnedDate: null,
    status: "Borrowing",
  },
];

export default function ReaderHistory() {
  const [selected, setSelected] = useState(null);

  return (
    <LibrarianLayout>
      <div className="reader-history">
        <h2 className="page-title">Reader Borrowing History</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Reader</th>
                <th>Book</th>
                <th>Room</th>
                <th>Qty</th>
                <th>Borrowed</th>
                <th>Returned</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_HISTORY.map((item) => (
                <tr
                  key={item.id}
                  className="clickable"
                  onClick={() => setSelected(item)}
                >
                  <td>{item.reader}</td>
                  <td>{item.book}</td>
                  <td>{item.room}</td>
                  <td>{item.quantity}</td>
                  <td>{item.borrowedDate}</td>
                  <td>{item.returnedDate || "-"}</td>
                  <td>
                    <span
                      className={`status ${item.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* DETAIL MODAL */}
        {selected && (
          <div className="modal-overlay" onClick={() => setSelected(null)}>
            <div
              className="modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Borrowing Details</h3>

              <p><strong>Reader:</strong> {selected.reader}</p>
              <p><strong>Book:</strong> {selected.book}</p>
              <p><strong>Room:</strong> {selected.room}</p>
              <p><strong>Quantity:</strong> {selected.quantity}</p>
              <p><strong>Borrowed Date:</strong> {selected.borrowedDate}</p>
              <p>
                <strong>Returned Date:</strong>{" "}
                {selected.returnedDate || "Not returned"}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`status ${selected.status.toLowerCase()}`}>
                  {selected.status}
                </span>
              </p>

              <button className="close-btn" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </LibrarianLayout>
  );
}
