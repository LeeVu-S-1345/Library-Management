import { useState, useEffect } from "react";
import "./Login.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext.jsx";
import axios from "axios";
const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("reader");

  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get("redirect") || "/";

  const LOGIN_API = {
    reader: "/api/auth/login",
    librarian: "/api/auth/librarian/login",
    manager: "/api/auth/manager/login",
  };

  // Detect role from URL path
  useEffect(() => {
    if (location.pathname.startsWith("/librarian")) setRole("librarian");
    else if (location.pathname.startsWith("/manager")) setRole("manager");
    else setRole("reader");
  }, [location.pathname]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Replace this with your backend API call
      const endpoint = LOGIN_API[role];
      const res = await axios.post(API_URL+endpoint, { email, password }, {withCredentials: true});
      auth.login(res.data.user);
      navigate(redirect);
    } catch (err) {
      console.log(err)
      setError(err.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-container login-${role}`}>
      <div className="login-card">
        <h2 className="login-title">{role.charAt(0).toUpperCase() + role.slice(1)} Login</h2>
        <p className="login-subtitle">Enter your credentials to continue as a {role}.</p>

        {error && <div className="login-error">{error}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              className="login-input"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <div className="password-wrapper">
              <input
                className="login-input"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </label>

          <button className="login-button" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Forgot password? <a href="/forgot-password">Reset here</a>
          </p>
        </div>
      </div>
    </div>
  );
}
