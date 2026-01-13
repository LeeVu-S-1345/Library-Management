import "./Footer.css";

function ReaderFooter() {
  return (
    <footer className="reader-footer">
      © {new Date().getFullYear()} Library Management System
    </footer>
  );
}

export default ReaderFooter;
