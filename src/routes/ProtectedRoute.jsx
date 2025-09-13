import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated = false; // TODO: Replace with real auth check
  return isAuthenticated ? children : <Navigate to="/login" />;
}
