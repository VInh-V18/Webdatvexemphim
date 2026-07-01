import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-dark text-light pt-5 pb-3 mt-5">
    <div className="container">
      <div className="row">
        <div className="col-md-4 mb-4">
          <h5 className="text-primary fw-bold"><i className="bi bi-film me-1" /> MovieTix</h5>
          <p className="text-secondary">
            Hệ thống đặt vé xem phim trực tuyến nhanh chóng, tiện lợi trên toàn quốc.
          </p>
        </div>
        <div className="col-md-4 mb-4">
          <h6>Liên kết</h6>
          <ul className="list-unstyled">
            <li><Link className="text-secondary" to="/movies?status=now_showing">Phim đang chiếu</Link></li>
            <li><Link className="text-secondary" to="/movies?status=coming_soon">Phim sắp chiếu</Link></li>
            <li><Link className="text-secondary" to="/">Khuyến mãi</Link></li>
          </ul>
        </div>
        <div className="col-md-4 mb-4">
          <h6>Liên hệ</h6>
          <p className="text-secondary mb-1"><i className="bi bi-geo-alt me-1" /> 72 Le Thanh Ton, Q1, TP.HCM</p>
          <p className="text-secondary mb-1"><i className="bi bi-telephone me-1" /> 1900 6017</p>
          <p className="text-secondary mb-1"><i className="bi bi-envelope me-1" /> support@movietix.vn</p>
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
