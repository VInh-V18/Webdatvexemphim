import { useState } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from './MovieCard';
import type { Movie } from '../../types/models';

interface MovieTabSectionProps {
  nowShowing: Movie[];
  comingSoon: Movie[];
}

type Tab = 'now_showing' | 'coming_soon';

// CGV/Lotte-style pill tab switcher between "Đang chiếu" and "Sắp chiếu"
// movie grids, replacing two separately stacked sections.
const MovieTabSection = ({ nowShowing, comingSoon }: MovieTabSectionProps) => {
  const [tab, setTab] = useState<Tab>('now_showing');
  const movies = tab === 'now_showing' ? nowShowing : comingSoon;
  const seeAllLink = tab === 'now_showing' ? '/movies?status=now_showing' : '/movies?status=coming_soon';

  return (
    <section className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div className="cinema-tabs">
          <button className={tab === 'now_showing' ? 'active' : ''} onClick={() => setTab('now_showing')}>
            Đang chiếu
          </button>
          <button className={tab === 'coming_soon' ? 'active' : ''} onClick={() => setTab('coming_soon')}>
            Sắp chiếu
          </button>
        </div>
        <Link to={seeAllLink} className="text-primary small fw-semibold">
          Xem tất cả <i className="bi bi-arrow-right" />
        </Link>
      </div>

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
};

export default MovieTabSection;
