import { Link } from 'react-router-dom';
import { placeholderImage } from '../../utils/placeholder';
import type { Movie } from '../../types/models';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

const resolvePoster = (poster?: string | null) =>
  poster ? `${uploadsUrl}${poster}` : placeholderImage(300, 420, 'No Poster');

interface MovieCardProps {
  movie: Movie;
}

// Reusable movie thumbnail used on the home page and movie list, styled
// after cinema-chain movie tiles: age-rating badge on the poster corner
// and a "ĐẶT VÉ" call-to-action revealed on hover.
const MovieCard = ({ movie }: MovieCardProps) => (
  <Link to={`/movies/${movie.id}`} className="text-decoration-none text-dark">
    <div className="movie-card mb-3">
      <div className="movie-poster-wrap">
        <img src={resolvePoster(movie.poster)} alt={movie.title} className="movie-poster" />
        {movie.age_rating && <span className="age-badge">{movie.age_rating}</span>}
        <div className="movie-poster-overlay">
          <span className="btn-book-now">Đặt vé</span>
        </div>
      </div>
      <h6 className="mb-1 mt-2 text-truncate" title={movie.title}>{movie.title}</h6>
      <small className="text-muted">{movie.Genre?.name || 'Đang cập nhật'}</small>
    </div>
  </Link>
);

export default MovieCard;
