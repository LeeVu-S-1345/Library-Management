import { useState } from "react";
import BorrowingDetailModal from "./BorrowingDetailModal";
import LibrarianLayout from "../../../layout/librarians/LibrarianLayout";
import "./Borrowings.css";

const MOCK_DATA = [
  {
    id: 1,
    reader: "Nguyen Van A",
    room: "A1",
    borrowDate: "2024-10-01",
    dueDate: "2024-10-15",
    books: [
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        returned: false,
      },
      {
        title: "Design Patterns",
        author: "GoF",
        returned: true,
      },
    ],
  },
  {
    id: 2,
    reader: "Tran Thi B",
    room: "B2",
    borrowDate: "2024-10-05",
    dueDate: "2024-10-09",
    books: [
      {
        title: "Refactoring",
        author: "Martin Fowler",
        returned: false,
      },
    ],
  },
];

export default function Borrowings() {
  const [selected, setSelected] = useState(null);
  const [showDueSoon, setShowDueSoon] = useState(false);
  const [roomFilter, setRoomFilter] = useState("");

  const isDueSoon = (dueDate) => {
    const diff =
      (new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24);
    return diff <= 3 && diff >= 0;
  };

  const filtered = MOCK_DATA.filter((b) => {
    if (showDueSoon && !isDueSoon(b.dueDate)) return false;
    if (roomFilter && b.room !== roomFilter) return false;
    return true;
  });

  return (
    <LibrarianLayout>
      <div className="borrowings-page">
        <div className="page-header">
          <h2>Borrowing Records</h2>

          <div className="filters">
            <label className="filter-toggle">
              <input
                type="checkbox"
                checked={showDueSoon}
                onChange={() => setShowDueSoon(!showDueSoon)}
              />
              Due within 3 days
            </label>

            <select
              value={roomFilter}
              onChange={(e) => setRoomFilter(e.target.value)}
              className="room-filter"
            >
              <option value="">All rooms</option>
              <option value="A1">Room A1</option>
              <option value="B2">Room B2</option>
            </select>
          </div>
        </div>

        <table className="borrowings-table">
          <thead>
            <tr>
              <th>Reader</th>
              <th>Room</th>
              <th>Borrow Date</th>
              <th>Due Date</th>
              <th>Books</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id}
                onClick={() => setSelected(item)}
                className="clickable"
              >
                <td>{item.reader}</td>
                <td>{item.room}</td>
                <td>{item.borrowDate}</td>
                <td className={isDueSoon(item.dueDate) ? "due-soon" : ""}>
                  {item.dueDate}
                </td>
                <td>{item.books.length}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {selected && (
          <BorrowingDetailModal
            data={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </div>
    </LibrarianLayout>
  );
}
