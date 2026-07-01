import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import useAuth from '../../hooks/useAuth';
import { logout } from '../../redux/slices/authSlice';
import SearchBar from './SearchBar';

const Header = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">
          <i className="bi bi-film me-1" /> MovieTix
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/movies?status=now_showing">Đang chiếu</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/movies?status=coming_soon">Sắp chiếu</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/movies">Tất cả phim</Link>
            </li>
          </ul>
          <div className="mb-2 mb-lg-0 me-lg-3" style={{ minWidth: 250 }}>
            <SearchBar />
          </div>
          {isAuthenticated ? (
            <div className="dropdown">
              <button className="btn btn-outline-light dropdown-toggle" data-bs-toggle="dropdown">
                <i className="bi bi-person-circle me-1" /> {user.fullname}
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                {isAdmin && (
                  <li><Link className="dropdown-item" to="/admin">Trang quản trị</Link></li>
                )}
                <li><Link className="dropdown-item" to="/profile">Thông tin cá nhân</Link></li>
                <li><Link className="dropdown-item" to="/bookings/history">Lịch sử đặt vé</Link></li>
                <li><Link className="dropdown-item" to="/favorites">Phim yêu thích</Link></li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item text-danger" onClick={handleLogout}>Đăng xuất</button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link className="btn btn-outline-light" to="/login">Đăng nhập</Link>
              <Link className="btn btn-primary" to="/register">Đăng ký</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
