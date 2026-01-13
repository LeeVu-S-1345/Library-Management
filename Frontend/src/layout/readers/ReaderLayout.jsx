import Header from "../../components/readers/Header/Header";
import Sidebar from "../../components/readers/Sidebar/Sidebar";
import Footer from "../../components/readers/Footer/Footer";
import "./ReaderLayout.css";

function ReaderLayout({ children }) {
  return (
    <div className="reader-layout">
      <Header />

      <div className="reader-body">
        <Sidebar />

        <main className="reader-main">
          <div className="reader-page">
            {children}
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}

export default ReaderLayout;
