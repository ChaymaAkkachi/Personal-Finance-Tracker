import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute({ children, adminOnly }) {
  const user = useSelector((state) => state.auth.user);

  // Not logged in: go to the login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Admin page, but the user is not an admin: go home
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}