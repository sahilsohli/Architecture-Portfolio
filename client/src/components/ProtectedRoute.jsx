import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const adminEmail = localStorage.getItem("adminEmail");

  // block access if not logged in
  if (!token || !adminEmail) {
    return <Navigate to="/secret-login-portal" replace />;
  }

  return children;
};

export default ProtectedRoute;
