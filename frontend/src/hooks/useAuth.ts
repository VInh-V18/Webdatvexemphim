import { useAppSelector } from '../redux/hooks';

// Convenience hook to read the current auth state from Redux.
const useAuth = () => {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const isAdmin = user?.role === 'admin';
  return { user, isAuthenticated, isAdmin };
};

export default useAuth;
