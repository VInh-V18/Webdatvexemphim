import type { Banner } from '../../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

interface BannerSliderProps {
  banners: Banner[];
}

// Bootstrap carousel used for the homepage top banner.
const BannerSlider = ({ banners }: BannerSliderProps) => {
  if (!banners.length) return null;

  return (
    <div id="homeBanner" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-indicators">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            type="button"
            data-bs-target="#homeBanner"
            data-bs-slide-to={index}
            className={index === 0 ? 'active' : ''}
          />
        ))}
      </div>
      <div className="carousel-inner">
        {banners.map((banner, index) => (
          <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={banner.id}>
            <a href={banner.link || '#'}>
              <img
                src={`${uploadsUrl}${banner.image}`}
                className="d-block w-100"
                style={{ maxHeight: 480, minHeight: 260, objectFit: 'cover' }}
                alt={banner.title || 'Banner'}
              />
            </a>
          </div>
        ))}
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#homeBanner" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" />
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#homeBanner" data-bs-slide="next">
        <span className="carousel-control-next-icon" />
      </button>
    </div>
  );
};

export default BannerSlider;
