import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="container text-center py-5">
    <h1 className="display-1 fw-bold text-primary">404</h1>
    <p className="fs-5 mb-4">Trang bạn tìm kiếm không tồn tại.</p>
    <Link to="/" className="btn btn-primary">Về trang chủ</Link>
  </div>
);

export default NotFoundPage;
