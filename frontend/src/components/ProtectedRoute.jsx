import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

// convenience for the user only: the API checks every request again
function ProtectedRoute({ role, children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (role && user.role !== role) {
    return <p role="alert">You do not have permission to open this page.</p>;
  }
  return children;
}

export default ProtectedRoute;
