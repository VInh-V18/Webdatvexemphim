import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { useAppDispatch } from '../redux/hooks';
import { logout } from '../redux/slices/authSlice';

interface MenuItem {
  to: string;
  label: string;
  icon: string;
  end?: boolean;
}

const menuItems: MenuItem[] = [
  { to: '/admin', label: 'Dashboard', icon: 'bi-speedometer2', end: true },
  { to: '/admin/movies', label: 'Phim', icon: 'bi-film' },
  { to: '/admin/genres', label: 'Thể loại', icon: 'bi-tags' },
  { to: '/admin/actors', label: 'Diễn viên', icon: 'bi-person-badge' },
  { to: '/admin/directors', label: 'Đạo diễn', icon: 'bi-person-video2' },
  { to: '/admin/cinemas', label: 'Rạp chiếu', icon: 'bi-building' },
  { to: '/admin/rooms', label: 'Phòng chiếu', icon: 'bi-grid-3x3' },
  { to: '/admin/seats', label: 'Ghế', icon: 'bi-square' },
  { to: '/admin/showtimes', label: 'Suất chiếu', icon: 'bi-clock-history' },
  { to: '/admin/bookings', label: 'Vé', icon: 'bi-ticket-perforated' },
  { to: '/admin/users', label: 'Người dùng', icon: 'bi-people' },
  { to: '/admin/promotions', label: 'Khuyến mãi', icon: 'bi-percent' },
  { to: '/admin/banners', label: 'Banner', icon: 'bi-image' },
  { to: '/admin/comments', label: 'Bình luận', icon: 'bi-chat-dots' },
  { to: '/admin/reviews', label: 'Đánh giá', icon: 'bi-star' },
];

// Layout wrapper for the admin dashboard area: sidebar navigation + content.
const AdminLayout = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="d-flex">
      <aside className="admin-sidebar p-3" style={{ width: 260 }}>
        <h5 className="text-primary fw-bold mb-4"><i className="bi bi-film me-1" /> MovieTix Admin</h5>
        <nav className="nav flex-column gap-1">
          {menuItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="nav-link px-3 py-2">
              <i className={`bi ${item.icon} me-2`} /> {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex-grow-1">
        <header className="navbar navbar-light bg-white border-bottom px-4">
          <span>Xin chào, <strong>{user?.fullname}</strong></span>
          <div className="d-flex gap-2">
            <NavLink className="btn btn-outline-secondary btn-sm" to="/">Về trang chủ</NavLink>
            <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Đăng xuất</button>
          </div>
        </header>
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
