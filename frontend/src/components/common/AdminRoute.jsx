import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

// Blocks access to the admin area unless the user is an authenticated admin.
const AdminRoute = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default AdminRoute;
