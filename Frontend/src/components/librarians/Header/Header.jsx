// src/components/common/Header.jsx
import { useState } from "react";
import {
  FaUserCircle,
  FaChevronDown,
  FaUser,
  FaKey,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="app-header">
      {/* LEFT */}
      <div className="app-header__left">
        <h1 className="app-header__title">Librarian Portal</h1>
      </div>

      {/* RIGHT */}
      <div className="app-header__right">
        <button
          className="user-menu-btn"
          onClick={() => setOpen((o) => !o)}
        >
          <FaUserCircle className="user-icon" />
          <span className="user-label">Librarian</span>
          <FaChevronDown className={`chevron ${open ? "open" : ""}`} />
        </button>

        {open && (
          <div className="user-dropdown">
            <button className="dropdown-item">
              <FaUser /> Profile
            </button>
            <button className="dropdown-item">
              <FaKey /> Change Password
            </button>

            <div className="dropdown-divider" />

            <button className="dropdown-item danger">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
