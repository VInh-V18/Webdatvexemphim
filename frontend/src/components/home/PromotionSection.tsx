import type { Promotion } from '../../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

interface PromotionSectionProps {
  promotions: Promotion[];
}

const PromotionSection = ({ promotions }: PromotionSectionProps) => {
  if (!promotions.length) return null;

  return (
    <section className="container my-5">
      <h4 className="fw-bold border-start border-4 border-primary ps-2 mb-3">Khuyến mãi</h4>
      <div className="row g-3">
        {promotions.map((promo) => (
          <div className="col-md-4" key={promo.id}>
            <div className="card h-100 shadow-sm">
              {promo.image && (
                <img src={`${uploadsUrl}${promo.image}`} className="card-img-top" alt={promo.title} style={{ height: 160, objectFit: 'cover' }} />
              )}
              <div className="card-body">
                <h6 className="card-title fw-bold">{promo.title}</h6>
                <p className="card-text text-muted small">{promo.description}</p>
                <span className="badge bg-primary">Giảm {promo.discount}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromotionSection;
