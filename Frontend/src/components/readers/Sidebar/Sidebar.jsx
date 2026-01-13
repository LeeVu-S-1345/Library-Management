import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaSearch,
  FaBookOpen,
  FaHistory,
  FaUser,
} from "react-icons/fa";
import { MdLocalLibrary } from "react-icons/md";

function ReaderSidebar() {
  const menuItems = [
    { path: "/", label: "Dashboard", icon: <FaHome /> },
    { path: "/books", label: "Search Books", icon: <FaSearch /> },
    { path: "/borrowed", label: "My Borrowed Books", icon: <FaBookOpen /> },
    { path: "/history", label: "Borrow History", icon: <FaHistory /> },
    { path: "/profile", label: "Profile", icon: <FaUser /> },
  ];

  return (
    <aside className="reader-sidebar">
      {/* BRAND */}
      <div className="reader-sidebar__title">
        <MdLocalLibrary className="reader-sidebar__library-icon" />
        <span>Library</span>
      </div>

      {/* NAV */}
      <nav className="reader-sidebar__nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `reader-sidebar__link ${isActive ? "active" : ""}`
            }
          >
            <span className="reader-sidebar__icon">
              {item.icon}
            </span>
            <span className="reader-sidebar__text">
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default ReaderSidebar;
