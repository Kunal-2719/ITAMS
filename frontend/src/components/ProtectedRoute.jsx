import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getDashboardRoute } from "../utils/roleRoutes.js";

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <p className="text-sm text-gray-600">Loading...</p>
    </div>
  );
}

export default function ProtectedRoute({ allowedRole, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={getDashboardRoute(user.role)} replace />;
  }

  return children;
}
