import { Routes, Route } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import MovieListPage from './pages/MovieListPage';
import MovieDetailPage from './pages/MovieDetailPage';
import BookingPage from './pages/BookingPage';
import PaymentPage from './pages/PaymentPage';
import BookingHistoryPage from './pages/BookingHistoryPage';
import ProfilePage from './pages/ProfilePage';
import FavoritesPage from './pages/FavoritesPage';
import NotFoundPage from './pages/NotFoundPage';

import DashboardPage from './pages/admin/DashboardPage';
import AdminMoviesPage from './pages/admin/AdminMoviesPage';
import AdminGenresPage from './pages/admin/AdminGenresPage';
import AdminActorsPage from './pages/admin/AdminActorsPage';
import AdminDirectorsPage from './pages/admin/AdminDirectorsPage';
import AdminCinemasPage from './pages/admin/AdminCinemasPage';
import AdminRoomsPage from './pages/admin/AdminRoomsPage';
import AdminSeatsPage from './pages/admin/AdminSeatsPage';
import AdminShowtimesPage from './pages/admin/AdminShowtimesPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminPromotionsPage from './pages/admin/AdminPromotionsPage';
import AdminBannersPage from './pages/admin/AdminBannersPage';
import AdminCommentsPage from './pages/admin/AdminCommentsPage';
import AdminReviewsPage from './pages/admin/AdminReviewsPage';

function App() {
  return (
    <Routes>
      {/* Public / customer-facing routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="/movies" element={<MovieListPage />} />
        <Route path="/movies/:id" element={<MovieDetailPage />} />

        {/* Requires login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/bookings/history" element={<BookingHistoryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Route>
      </Route>

      {/* Admin dashboard routes */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="movies" element={<AdminMoviesPage />} />
          <Route path="genres" element={<AdminGenresPage />} />
          <Route path="actors" element={<AdminActorsPage />} />
          <Route path="directors" element={<AdminDirectorsPage />} />
          <Route path="cinemas" element={<AdminCinemasPage />} />
          <Route path="rooms" element={<AdminRoomsPage />} />
          <Route path="seats" element={<AdminSeatsPage />} />
          <Route path="showtimes" element={<AdminShowtimesPage />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="promotions" element={<AdminPromotionsPage />} />
          <Route path="banners" element={<AdminBannersPage />} />
          <Route path="comments" element={<AdminCommentsPage />} />
          <Route path="reviews" element={<AdminReviewsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
