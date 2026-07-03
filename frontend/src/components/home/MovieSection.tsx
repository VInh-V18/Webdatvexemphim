import { Link } from 'react-router-dom';
import MovieCard from './MovieCard';
import type { Movie } from '../../types/models';

interface MovieSectionProps {
  title?: string;
  movies: Movie[];
  seeAllLink?: string;
}

// Horizontal grid of movies with a "see all" link, used for
// "Phim nổi bật" / "Phim đang chiếu" / "Phim sắp chiếu" sections.
const MovieSection = ({ title, movies, seeAllLink }: MovieSectionProps) => (
  <section className="container my-5">
    {title && (
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold border-start border-4 border-primary ps-2 mb-0">{title}</h4>
        {seeAllLink && (
          <Link to={seeAllLink} className="text-primary small fw-semibold">
            Xem tất cả <i className="bi bi-arrow-right" />
          </Link>
        )}
      </div>
    )}
    <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3">
      {movies.length === 0 && <p className="text-muted">Chưa có phim nào.</p>}
      {movies.map((movie) => (
        <div className="col" key={movie.id}>
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  </section>
);

export default MovieSection;
