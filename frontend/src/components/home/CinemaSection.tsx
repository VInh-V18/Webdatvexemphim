import type { Cinema } from '../../types/models';

interface CinemaSectionProps {
  cinemas: Cinema[];
}

const CinemaSection = ({ cinemas }: CinemaSectionProps) => (
  <section className="container my-5">
    <h4 className="fw-bold border-start border-4 border-primary ps-2 mb-3">Rạp nổi bật</h4>
    <div className="row g-3">
      {cinemas.map((cinema) => (
        <div className="col-md-6 col-lg-4" key={cinema.id}>
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h6 className="card-title fw-bold"><i className="bi bi-building text-primary me-1" /> {cinema.name}</h6>
              <p className="card-text text-muted small mb-1"><i className="bi bi-geo-alt me-1" /> {cinema.address}</p>
              {cinema.hotline && (
                <p className="card-text text-muted small"><i className="bi bi-telephone me-1" /> {cinema.hotline}</p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default CinemaSection;
