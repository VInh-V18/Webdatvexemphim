import { Link } from 'react-router-dom';

const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

const resolvePoster = (poster) => (poster ? `${uploadsUrl}${poster}` : 'https://via.placeholder.com/300x420?text=No+Poster');

// Reusable movie thumbnail used on the home page and movie list.
const MovieCard = ({ movie }) => (
  <Link to={`/movies/${movie.id}`} className="text-decoration-none text-dark">
    <div className="movie-card mb-3">
      <img src={resolvePoster(movie.poster)} alt={movie.title} className="movie-poster mb-2" />
      <h6 className="mb-1 text-truncate" title={movie.title}>{movie.title}</h6>
      <small className="text-muted">{movie.Genre?.name || 'Đang cập nhật'}</small>
    </div>
  </Link>
);

export default MovieCard;
