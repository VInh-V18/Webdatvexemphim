import { useEffect, useState } from 'react';
import api from '../services/api';
import movieService from '../services/movieService';
import cinemaService from '../services/cinemaService';
import BannerSlider from '../components/home/BannerSlider';
import MovieTabSection from '../components/home/MovieTabSection';
import CinemaSection from '../components/home/CinemaSection';
import PromotionSection from '../components/home/PromotionSection';
import Loader from '../components/common/Loader';
import type { ApiDataResponse, Banner, Cinema, Movie, Promotion } from '../types/models';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [nowShowing, setNowShowing] = useState<Movie[]>([]);
  const [comingSoon, setComingSoon] = useState<Movie[]>([]);
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [bannersRes, nowShowingRes, comingSoonRes, cinemasRes, promotionsRes] = await Promise.all([
          api.get<ApiDataResponse<Banner[]>>('/banners').then((r) => r.data),
          movieService.getMovies({ status: 'now_showing', limit: 10 }),
          movieService.getMovies({ status: 'coming_soon', limit: 10 }),
          cinemaService.getCinemas(),
          api.get<ApiDataResponse<Promotion[]>>('/promotions').then((r) => r.data),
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
      <MovieTabSection nowShowing={nowShowing} comingSoon={comingSoon} />
      <CinemaSection cinemas={cinemas} />
      <PromotionSection promotions={promotions} />
    </div>
  );
};

export default HomePage;
