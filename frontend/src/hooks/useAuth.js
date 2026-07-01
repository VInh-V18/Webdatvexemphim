import { useSelector } from 'react-redux';

// Convenience hook to read the current auth state from Redux.
const useAuth = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const isAdmin = user?.role === 'admin';
  return { user, isAuthenticated, isAdmin };
};

export default useAuth;
