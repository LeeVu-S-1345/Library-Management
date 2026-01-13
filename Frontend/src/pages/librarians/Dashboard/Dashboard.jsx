// src/pages/librarian/LDashboard.jsx
import LibrarianLayout from "../../../layout/librarians/LibrarianLayout";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <LibrarianLayout>
      <section className="librarian-dashboard">
        <h2 className="librarian-dashboard__title">
          Welcome back, Librarian 👋
        </h2>

        <div className="librarian-dashboard__cards">
          <div className="librarian-dashboard__card">
            <p className="librarian-dashboard__label">Total Readers</p>
            <h3 className="librarian-dashboard__value">120</h3>
          </div>

          <div className="librarian-dashboard__card">
            <p className="librarian-dashboard__label">Books Borrowed</p>
            <h3 className="librarian-dashboard__value">75</h3>
          </div>

          <div className="librarian-dashboard__card">
            <p className="librarian-dashboard__label">Fines this month</p>
            <h3 className="librarian-dashboard__value">$450</h3>
          </div>
        </div>
      </section>
    </LibrarianLayout>
  );
}
