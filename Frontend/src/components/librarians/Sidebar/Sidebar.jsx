// src/components/librarian/Sidebar/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineBookOpen,
  HiOutlineLibrary,
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineCalendar,
} from "react-icons/hi";
import "./Sidebar.css";

export default function LibrarianSidebar() {
  return (
    <aside className="librarian-sidebar">
      {/* BRAND */}
      <div className="librarian-sidebar__header">
        <div className="librarian-sidebar__brand">
          <HiOutlineLibrary className="brand-icon" />
          <span className="brand-text">Library</span>
        </div>
      </div>

      {/* NAV */}
      <nav className="librarian-sidebar__nav">
        <NavLink
          to="/librarian/dashboard"
          className={({ isActive }) =>
            `librarian-sidebar__item ${isActive ? "active" : ""}`
          }
        >
          <HiOutlineHome className="item-icon" />
          <span className="item-text">Dashboard</span>
        </NavLink>

        <NavLink
          to="/librarian/readers"
          className={({ isActive }) =>
            `librarian-sidebar__item ${isActive ? "active" : ""}`
          }
        >
          <HiOutlineUsers className="item-icon" />
          <span className="item-text">Readers</span>
        </NavLink>

        <NavLink
          to="/librarian/books"
          className={({ isActive }) =>
            `librarian-sidebar__item ${isActive ? "active" : ""}`
          }
        >
          <HiOutlineBookOpen className="item-icon" />
          <span className="item-text">Books</span>
        </NavLink>

        <NavLink
          to="/librarian/borrowings"
          className={({ isActive }) =>
            `librarian-sidebar__item ${isActive ? "active" : ""}`
          }
        >
          <HiOutlineClipboardList className="item-icon" />
          <span className="item-text">Borrowing</span>
        </NavLink>

        <NavLink
          to="/librarian/readers-history"
          className={({ isActive }) =>
            `librarian-sidebar__item ${isActive ? "active" : ""}`
          }
        >
          <HiOutlineClock className="item-icon" />
          <span className="item-text">History</span>
        </NavLink>

        <NavLink
          to="/librarian/schedule"
          className={({ isActive }) =>
            `librarian-sidebar__item ${isActive ? "active" : ""}`
          }
        >
          <HiOutlineCalendar className="item-icon" />
          <span className="item-text">Work Schedule</span>
        </NavLink>
      </nav>
    </aside>
  );
}
