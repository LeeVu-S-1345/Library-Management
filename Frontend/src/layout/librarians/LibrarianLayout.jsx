// src/layout/librarians/LibrarianLayout.jsx
import "./LibrarianLayout.css";
import Header from "../../components/librarians/Header/Header";
import Sidebar from "../../components/librarians/Sidebar/Sidebar";
import Footer from "../../components/librarians/Footer/Footer";

export default function LibrarianLayout({ children }) {
  return (
    <div className="librarian-layout">
      {/* HEADER */}
      <header className="librarian-header">
        <Header />
      </header>

      {/* BODY: SIDEBAR + MAIN */}
      <div className="librarian-body">
        <aside className="librarian-sidebar">
          <Sidebar />
        </aside>

        <main className="librarian-main">
          {children}
        </main>
      </div>
    </div>
  );
}