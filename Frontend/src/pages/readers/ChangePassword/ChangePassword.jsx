import ReaderLayout from "../../../layout/readers/ReaderLayout";
import { useState } from "react";
import { useAuth } from "../../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
// import api from '../../../lib/axiosCustomer.js';
import { message } from "antd";
import "./ChangePassword.css";
import api from "../../../lib/axiosReader.js";

export default function ChangePassword() {
  const auth = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redirect if not authenticated
  if (!auth.isAuthed) {
    return <p>Redirecting…</p>;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    // Validation
    if (!form.currentPassword || !form.newPassword || !form.confirmPassword) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }
    if (form.newPassword.length < 6) {
      setError("New password must be at least 6 characters");
      setLoading(false);
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirm password do not match");
      setLoading(false);
      return;
    }
    if (form.currentPassword === form.newPassword) {
      setError("New password must be different from current password");
      setLoading(false);
      return;
    }

    try {
      await api.put(`api/auth/change-password`, {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      setSuccess(true);
      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      message.success("Password changed successfully. Please sign in again.");

      setTimeout(() => {
        auth.logout();
        nav("/login");
      }, 1700);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to change password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ReaderLayout>
      <div className="reader-main-inner">
        <h2 className="page-title">Change Password</h2>

        <p className="intro-text">
          Keep your account secure. Follow these guidelines when updating your password:
        </p>

        <div className="cp__content">
          {/* FORM CARD */}
          <section className="cp__card">
            <h3 className="cp__cardTitle">Update your password</h3>

            {success && <div className="cp__success">Password changed successfully! Redirecting…</div>}
            {error && <div className="cp__error">{error}</div>}

            <form onSubmit={handleSubmit} className="cp__form">
              <label>
                <span>Current password</span>
                <input
                  type="password"
                  value={form.currentPassword}
                  onChange={(e) => setForm(f => ({ ...f, currentPassword: e.target.value }))}
                  placeholder="Enter your current password"
                  required
                />
              </label>

              <label>
                <span>New password</span>
                <input
                  type="password"
                  value={form.newPassword}
                  onChange={(e) => setForm(f => ({ ...f, newPassword: e.target.value }))}
                  placeholder="Enter new password (min 6 characters)"
                  required
                />
              </label>

              <label>
                <span>Confirm new password</span>
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
                  placeholder="Confirm your new password"
                  required
                />
              </label>

              <div className="cp__actions">
                <button type="submit" className="primary-btn" disabled={loading}>
                  {loading ? "Changing..." : "Change password"}
                </button>
                <button
                  type="button"
                  className="primary-btn secondary"
                  onClick={() => nav("/")}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>

          {/* PASSWORD REQUIREMENTS */}
          <aside className="cp__side">
            <section className="cp__card">
              <h3 className="cp__cardTitle">Password requirements</h3>
              <ul className="cp__list">
                <li>At least 6 characters long</li>
                <li>Different from your current password</li>
                <li>Use letters and numbers for stronger security</li>
                <li>Avoid common words or sequences</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </ReaderLayout>
  );
}
