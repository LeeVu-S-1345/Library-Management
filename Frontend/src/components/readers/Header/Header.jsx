import "./Header.css";
import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaSignOutAlt,
  FaUser,
  FaLock,
  FaChevronDown,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";

function ReaderHeader() {
  const { user, logout } = useAuth();
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="reader-header">
      <h1>📚 Reader Portal</h1>

      {/* NOT LOGGED IN */}
      {!user && (
        <div className="reader-header-auth">
          <Link to="/login">
            <button>
              <FaSignInAlt /> Log in
            </button>
          </Link>
          <Link to="/signup">
            <button className="secondary">
              <FaUserPlus /> Sign up
            </button>
          </Link>
        </div>
      )}

      {/* LOGGED IN */}
      {user && (
        <div className="reader-header-user">
          <span onClick={() => setOpenMenu(!openMenu)}>
            <FaUserCircle className="avatar-icon" />
            {user.name}
            <FaChevronDown />
          </span>

          {openMenu && (
            <ul className="user-menu">
              <li>
                <Link to="/profile">
                  <FaUser /> My profile
                </Link>
              </li>
              <li>
                <Link to="/change-password">
                  <FaLock /> Change password
                </Link>
              </li>
              <li onClick={logout} className="logout">
                <FaSignOutAlt /> Log out
              </li>
            </ul>
          )}
        </div>
      )}
    </header>
  );
}

export default ReaderHeader;