import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getDashboardRoute } from "../utils/roleRoutes.js";

export default function NotFoundPage() {
  const { user, isAuthenticated } = useAuth();

  const destination = isAuthenticated
    ? getDashboardRoute(user.role)
    : "/login";

  const buttonLabel = isAuthenticated
    ? "Return to Dashboard"
    : "Return to Login";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <p className="text-6xl font-bold text-gray-300">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-gray-900">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to={destination}
          className="mt-6 inline-block rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
        >
          {buttonLabel}
        </Link>
      </div>
    </div>
  );
}
