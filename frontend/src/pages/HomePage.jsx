import { useEffect, useState } from 'react';
import api from '../services/api';
import movieService from '../services/movieService';
import cinemaService from '../services/cinemaService';
import BannerSlider from '../components/home/BannerSlider';
import MovieSection from '../components/home/MovieSection';
import CinemaSection from '../components/home/CinemaSection';
import PromotionSection from '../components/home/PromotionSection';
import Loader from '../components/common/Loader';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [banners, setBanners] = useState([]);
  const [nowShowing, setNowShowing] = useState([]);
  const [comingSoon, setComingSoon] = useState([]);
  const [cinemas, setCinemas] = useState([]);
  const [promotions, setPromotions] = useState([]);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [bannersRes, nowShowingRes, comingSoonRes, cinemasRes, promotionsRes] = await Promise.all([
          api.get('/banners').then((r) => r.data),
          movieService.getMovies({ status: 'now_showing', limit: 10 }),
          movieService.getMovies({ status: 'coming_soon', limit: 10 }),
          cinemaService.getCinemas(),
          api.get('/promotions').then((r) => r.data),
        ]);
        setBanners(bannersRes.data);
        setNowShowing(nowShowingRes.items);
        setComingSoon(comingSoonRes.items);
        setCinemas(cinemasRes.data.slice(0, 6));
        setPromotions(promotionsRes.data);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <BannerSlider banners={banners} />
      <MovieSection title="Phim đang chiếu" movies={nowShowing} seeAllLink="/movies?status=now_showing" />
      <MovieSection title="Phim sắp chiếu" movies={comingSoon} seeAllLink="/movies?status=coming_soon" />
      <CinemaSection cinemas={cinemas} />
      <PromotionSection promotions={promotions} />
    </div>
  );
};

export default HomePage;
