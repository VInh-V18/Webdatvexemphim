import { useState, type FormEvent } from 'react';
import useAuth from '../../hooks/useAuth';
import type { Review } from '../../types/models';

interface ReviewListProps {
  reviews: Review[];
  average: number;
  total: number;
  onSubmit: (data: { rating: number; comment: string }) => void;
}

// Displays a movie's reviews (star rating + comment) and lets the
// logged-in user submit their own rating.
const ReviewList = ({ reviews, average, total, onSubmit }: ReviewListProps) => {
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({ rating, comment });
    setComment('');
  };

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <span className="fs-4 fw-bold">{average}</span>
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <i key={i} className={`bi ${i <= Math.round(average) ? 'bi-star-fill' : 'bi-star'}`} />
          ))}
        </div>
        <span className="text-muted">({total} đánh giá)</span>
      </div>

      {isAuthenticated && (
        <form onSubmit={handleSubmit} className="mb-4 border rounded p-3 bg-light">
          <div className="mb-2">
            <label className="form-label">Đánh giá của bạn</label>
            <select className="form-select w-auto" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>{r} sao</option>
              ))}
            </select>
          </div>
          <div className="mb-2">
            <textarea
              className="form-control"
              rows={2}
              placeholder="Chia sẻ cảm nhận của bạn..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-sm">Gửi đánh giá</button>
        </form>
      )}

      {reviews.map((review) => (
        <div key={review.id} className="border-bottom py-2">
          <div className="d-flex justify-content-between">
            <strong>{review.User?.fullname}</strong>
            <span className="star-rating small">
              {Array.from({ length: review.rating }).map((_, i) => <i key={i} className="bi bi-star-fill" />)}
            </span>
          </div>
          <p className="mb-0 text-muted">{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
