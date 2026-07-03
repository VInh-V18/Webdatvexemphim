import { Link } from 'react-router-dom';

// Structured 4-column dark footer modeled after Vietnamese cinema chain
// sites: brand blurb, policy links, contact info, social + app badges.
const Footer = () => (
  <footer className="site-footer text-light pt-5 pb-3 mt-5">
    <div className="container">
      <div className="row">
        <div className="col-md-3 mb-4">
          <h5 className="text-primary fw-bold mb-3"><i className="bi bi-film me-1" /> MovieTix</h5>
          <p className="text-secondary small">
            Hệ thống đặt vé xem phim trực tuyến nhanh chóng, tiện lợi trên toàn quốc.
          </p>
          <div className="mt-3">
            <a href="#" className="social-icon"><i className="bi bi-facebook" /></a>
            <a href="#" className="social-icon"><i className="bi bi-youtube" /></a>
            <a href="#" className="social-icon"><i className="bi bi-instagram" /></a>
            <a href="#" className="social-icon"><i className="bi bi-tiktok" /></a>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <h6 className="mb-3">Phim &amp; Rạp</h6>
          <Link className="footer-link" to="/movies?status=now_showing">Phim đang chiếu</Link>
          <Link className="footer-link" to="/movies?status=coming_soon">Phim sắp chiếu</Link>
          <Link className="footer-link" to="/movies">Tất cả rạp</Link>
          <Link className="footer-link" to="/">Khuyến mãi</Link>
        </div>
        <div className="col-md-3 mb-4">
          <h6 className="mb-3">Hỗ trợ</h6>
          <a className="footer-link" href="#">Điều khoản sử dụng</a>
          <a className="footer-link" href="#">Chính sách bảo mật</a>
          <a className="footer-link" href="#">Hướng dẫn đặt vé</a>
          <a className="footer-link" href="#">Câu hỏi thường gặp</a>
        </div>
        <div className="col-md-3 mb-4">
          <h6 className="mb-3">Liên hệ</h6>
          <p className="text-secondary mb-1 small"><i className="bi bi-geo-alt me-1" /> 72 Le Thanh Ton, Q1, TP.HCM</p>
          <p className="text-secondary mb-1 small"><i className="bi bi-telephone me-1" /> Hotline: 1900 6017</p>
          <p className="text-secondary mb-1 small"><i className="bi bi-envelope me-1" /> support@movietix.vn</p>
        </div>
      </div>
      <hr className="border-secondary" />
      <p className="text-center text-secondary mb-0 small">
        &copy; {new Date().getFullYear()} MovieTix. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
