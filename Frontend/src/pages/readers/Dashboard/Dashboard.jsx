import "./Dashboard.css";
import ReaderLayout from "../../../layout/readers/ReaderLayout";
import {
  FaBookOpen,
  FaClock,
  FaExclamationTriangle,
  FaMoneyBillWave,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import api from "../../../lib/axiosReader";
import { useAuth } from "../../../context/AuthContext";

function ReaderDashboard() {
  const [summary, setSummary] = useState({
    borrowed: 0,
    dueSoon: 0,
    overdue: 0,
    totalFine: 0,
  });

  const [dueSoonBooks, setDueSoonBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const auth = useAuth();

  const fetchDashboardData = async () => {
    try {
      if(auth.user){
        const res = await api.get(`/api/dashboard/summary`);
        if (!res) {
          throw new Error("Failed to load dashboard data");
        }
        setSummary(res.data);
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDueSoonBooks = async() => {
    try {
      if(auth.user){
        const res = await api.get(`/api/dashboard/due-soon-books`);
        if (!res) {
          throw new Error("Failed to load books to return");
        }
        setDueSoonBooks(res.data);
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboardData();
    fetchDueSoonBooks();
  }, []);

  if (loading) {
    return (
      <ReaderLayout>
        <p>Loading dashboard...</p>
      </ReaderLayout>
    );
  }

  return (
    <ReaderLayout>
      <div className="reader-main-inner">
        <h2 className="dashboard-title">Welcome back 👋</h2>

        {/* SUMMARY CARDS */}
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <FaBookOpen className="card-icon blue" />
            <div>
              <p className="card-label">Borrowed Books</p>
              <h3>{summary.borrowed}</h3>
            </div>
          </div>

          <div className="dashboard-card">
            <FaClock className="card-icon orange" />
            <div>
              <p className="card-label">Due Soon</p>
              <h3>{summary.dueSoon}</h3>
            </div>
          </div>

          <div className="dashboard-card">
            <FaExclamationTriangle className="card-icon red" />
            <div>
              <p className="card-label">Overdue</p>
              <h3>{summary.overdue}</h3>
            </div>
          </div>

          <div className="dashboard-card">
            <FaMoneyBillWave className="card-icon green" />
            <div>
              <p className="card-label">Total Fine</p>
              <h3>{summary.totalFine} VND</h3>
            </div>
          </div>
        </div>

        {/* BOOKS TO RETURN SOON */}
        <section className="dashboard-section">
          <h3>Books to Return Soon</h3>

          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Book Title</th>
                <th>Author</th>
                <th>Due Date</th>
              </tr>
            </thead>
            <tbody>
              {dueSoonBooks.length === 0 ? (
                <tr>
                  <td colSpan="3">No books due soon 🎉</td>
                </tr>
              ) : (
                dueSoonBooks.map((book, index) => (
                  <tr key={index}>
                    <td>{book.title}</td>
                    <td>
                      {book.author}
                    </td>
                    <td>
                      {new Date(book.due).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>

        {/* QUICK ACTIONS */}
        <section className="dashboard-section">
          <h3>Quick Actions</h3>
          <div className="quick-actions">
            <a href="/books">Search Books</a>
            <a href="/borrowed">My Borrowed Books</a>
            <a href="/history">Borrow History</a>
          </div>
        </section>
      </div>
    </ReaderLayout>
  );
}

export default ReaderDashboard;
