import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import favoriteService from '../services/favoriteService';
import MovieCard from '../components/home/MovieCard';
import Loader from '../components/common/Loader';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { Favorite } from '../types/models';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = () => {
    setLoading(true);
    favoriteService
      .getMyFavorites()
      .then((res) => setFavorites(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = async (movieId: number) => {
    try {
      await favoriteService.removeFavorite(movieId);
      toast.success('Đã xóa khỏi danh sách yêu thích');
      loadFavorites();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Có lỗi xảy ra'));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-4">Phim yêu thích</h3>
      {favorites.length === 0 && <p className="text-muted">Bạn chưa có phim yêu thích nào.</p>}
      <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3">
        {favorites.map((fav) => (
          <div className="col" key={fav.id}>
            {fav.Movie && <MovieCard movie={fav.Movie} />}
            <button className="btn btn-sm btn-outline-danger w-100 mt-1" onClick={() => handleRemove(fav.movie_id)}>
              <i className="bi bi-trash me-1" /> Bỏ yêu thích
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesPage;
