import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role")?.toLowerCase();

  // 🔒 Invalid token cases
  if (!token || token === "null" || token === "undefined") {
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }

  // 🔒 Role mismatch
  if (role && userRole !== role.toLowerCase()) {
    if (userRole === "admin") {
      return <Navigate to="/doctor-dashboard" replace />;
    }

    if (userRole === "patient") {
      return <Navigate to="/patient" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;