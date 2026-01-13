import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LibrarianRoute({ children }) {
  const auth = useAuth();

  // Chưa đăng nhập → vẫn cho vào (guest)
  if (!auth.isAuthed)
    return children //return <Navigate to="/librarian/login" replace />;

  if (auth.user.role === 'reader') return <Navigate to="/" replace />;

  if (auth.user.role === 'manager') return <Navigate to="/manager/dashboard" replace />;

  return <>{children}</>;
}
