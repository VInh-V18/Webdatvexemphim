import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import movieService from '../services/movieService';
import showtimeService from '../services/showtimeService';
import reviewService from '../services/reviewService';
import favoriteService from '../services/favoriteService';
import useAuth from '../hooks/useAuth';
import { useAppDispatch } from '../redux/hooks';
import { setShowtime } from '../redux/slices/bookingSlice';
import ShowtimeSelector from '../components/booking/ShowtimeSelector';
import ReviewList from '../components/movie/ReviewList';
import CommentList from '../components/movie/CommentList';
import Loader from '../components/common/Loader';
import { placeholderImage } from '../utils/placeholder';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { Comment, Movie, Review, Showtime } from '../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

const extractYoutubeId = (url?: string | null) => {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
  return match ? match[1] : url;
};

const MovieDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
  const [reviewData, setReviewData] = useState<{ reviews: Review[]; average: number; total: number }>({
    reviews: [],
    average: 0,
    total: 0,
  });
  const [comments, setComments] = useState<Comment[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadReviews = useCallback(() => {
    if (!id) return;
    reviewService.getReviewsByMovie(id).then((res) => setReviewData(res.data));
  }, [id]);

  const loadComments = useCallback(() => {
    if (!id) return;
    reviewService.getCommentsByMovie(id).then((res) => setComments(res.items));
  }, [id]);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      movieService.getMovieById(id),
      showtimeService.getShowtimes({ movieId: id }),
    ])
      .then(([movieRes, showtimeRes]) => {
        setMovie(movieRes.data);
        setShowtimes(showtimeRes.data);
      })
      .finally(() => setLoading(false));
    loadReviews();
    loadComments();

    if (isAuthenticated) {
      favoriteService.getMyFavorites().then((res) => {
        setIsFavorite(res.data.some((f) => f.movie_id === Number(id)));
      });
    }
  }, [id, isAuthenticated, loadReviews, loadComments]);

  const handleSelectShowtime = (showtime: Showtime) => setSelectedShowtime(showtime);

  const handleProceedToBooking = () => {
    if (!isAuthenticated) {
      toast.info('Vui lòng đăng nhập để đặt vé');
      navigate('/login');
      return;
    }
    if (!selectedShowtime || !movie) {
      toast.warn('Vui lòng chọn suất chiếu');
      return;
    }
    dispatch(setShowtime({ movie, showtime: selectedShowtime }));
    navigate('/booking');
  };

  const handleToggleFavorite = async () => {
    if (!isAuthenticated || !id) {
      navigate('/login');
      return;
    }
    try {
      if (isFavorite) {
        await favoriteService.removeFavorite(id);
        setIsFavorite(false);
      } else {
        await favoriteService.addFavorite(Number(id));
        setIsFavorite(true);
      }
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleSubmitReview = async ({ rating, comment }: { rating: number; comment: string }) => {
    if (!id) return;
    try {
      await reviewService.createReview({ movieId: Number(id), rating, comment });
      toast.success('Cảm ơn bạn đã đánh giá!');
      loadReviews();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleSubmitComment = async (content: string) => {
    if (!id) return;
    try {
      await reviewService.createComment({ movieId: Number(id), content });
      loadComments();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    try {
      await reviewService.deleteComment(commentId);
      loadComments();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;
  if (!movie) return <div className="container py-5">Không tìm thấy phim.</div>;

  const youtubeId = extractYoutubeId(movie.trailer);

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-md-4">
          <img
            src={movie.poster ? `${uploadsUrl}${movie.poster}` : placeholderImage(400, 600, 'No Poster')}
            className="img-fluid rounded shadow"
            alt={movie.title}
          />
        </div>
        <div className="col-md-8">
          <h2 className="fw-bold">{movie.title}</h2>
          <p className="text-muted mb-1">
            <i className="bi bi-clock me-1" /> {movie.duration} phút &nbsp;|&nbsp;
            <i className="bi bi-tag ms-2 me-1" /> {movie.Genre?.name} &nbsp;|&nbsp;
            <i className="bi bi-calendar ms-2 me-1" /> {movie.release_date}
          </p>
          {movie.Director && <p><strong>Đạo diễn:</strong> {movie.Director.name}</p>}
          {movie.Actors && movie.Actors.length > 0 && (
            <p><strong>Diễn viên:</strong> {movie.Actors.map((a) => a.name).join(', ')}</p>
          )}
          <p>{movie.description}</p>
          <button className="btn btn-outline-danger mb-3" onClick={handleToggleFavorite}>
            <i className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'} me-1`} />
            {isFavorite ? 'Đã yêu thích' : 'Thêm vào yêu thích'}
          </button>

          {youtubeId && (
            <div className="ratio ratio-16x9 mb-4">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title="Trailer"
                allowFullScreen
              />
            </div>
          )}

          <h5 className="fw-bold mb-2">Chọn suất chiếu</h5>
          <ShowtimeSelector showtimes={showtimes} selectedShowtimeId={selectedShowtime?.id} onSelect={handleSelectShowtime} />
          <button className="btn btn-primary mt-3" onClick={handleProceedToBooking}>
            Đặt vé ngay
          </button>
        </div>
      </div>

      <hr className="my-5" />
      <div className="row g-4">
        <div className="col-md-6">
          <ReviewList reviews={reviewData.reviews} average={reviewData.average} total={reviewData.total} onSubmit={handleSubmitReview} />
        </div>
        <div className="col-md-6">
          <CommentList comments={comments} onSubmit={handleSubmitComment} onDelete={handleDeleteComment} />
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
