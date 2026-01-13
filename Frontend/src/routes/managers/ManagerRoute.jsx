import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ManagerRoute({ children }) {
  const auth = useAuth();

  // Chưa đăng nhập → vẫn cho vào (guest)
  if (!auth.isAuthed) return <Navigate to="/manager/lognin" replace />;

  if (auth.user.role === 'librarian') return <Navigate to="/librarian/dashboard" replace />;

  if (auth.user.role === 'reader') return <Navigate to="/" replace />;

  return <>{children}</>;
}