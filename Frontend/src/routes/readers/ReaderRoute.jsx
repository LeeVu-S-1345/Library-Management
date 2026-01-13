import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ReaderRoute({ children }) {
  const auth = useAuth();

  // Chưa đăng nhập → vẫn cho vào (guest)
  if (!auth.isAuthed) return children;
  
  if (auth.user.role === 'librarian') return <Navigate to="/librarian/dashboard" replace />;

  if (auth.user.role === 'manager') return <Navigate to="/manager/dashboard" replace />;

  return children;
}
