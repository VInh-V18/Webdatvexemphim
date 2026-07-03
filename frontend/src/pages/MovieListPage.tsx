import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import movieService from '../services/movieService';
import adminService from '../services/adminService';
import cinemaService from '../services/cinemaService';
import MovieSection from '../components/home/MovieSection';
import MovieFilter, { type MovieFilterValues } from '../components/movie/MovieFilter';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import useDebounce from '../hooks/useDebounce';
import type { Cinema, Genre, Movie, MovieStatus } from '../types/models';

const MovieListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState<MovieFilterValues>({
    search: searchParams.get('search') || '',
    genreId: searchParams.get('genreId') || '',
    cinemaId: searchParams.get('cinemaId') || '',
    status: searchParams.get('status') || '',
    sortBy: 'created_at',
    order: 'DESC',
  });
  const debouncedSearch = useDebounce(filters.search);

  useEffect(() => {
    Promise.all([adminService.getGenres(), cinemaService.getCinemas()]).then(([genreRes, cinemaRes]) => {
      setGenres(genreRes.data);
      setCinemas(cinemaRes.data);
    });
  }, []);

  useEffect(() => {
    const page = Number(searchParams.get('page')) || 1;
    setLoading(true);
    movieService
      .getMovies({
        ...filters,
        status: filters.status as MovieStatus | '',
        order: filters.order as 'ASC' | 'DESC',
        search: debouncedSearch,
        page,
        limit: 10,
      })
      .then((res) => {
        setMovies(res.items);
        setPagination({ page: res.pagination.page, totalPages: res.pagination.totalPages });
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, filters.genreId, filters.cinemaId, filters.status, filters.sortBy, filters.order, searchParams]);

  const handlePageChange = (page: number) => {
    setSearchParams({ ...Object.fromEntries(searchParams), page: String(page) });
  };

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-4">Danh sách phim</h3>

      <div className="mb-3">
        <input
          className="form-control"
          placeholder="Tìm kiếm theo tên phim..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>

      <MovieFilter genres={genres} filters={filters} onChange={setFilters} />

      <div className="mb-3">
        <select
          className="form-select w-auto"
          value={filters.cinemaId}
          onChange={(e) => setFilters({ ...filters, cinemaId: e.target.value })}
        >
          <option value="">Tất cả rạp</option>
          {cinemas.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <MovieSection title="" movies={movies} />
          <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
};

export default MovieListPage;
