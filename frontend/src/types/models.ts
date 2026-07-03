// Shared data-model types mirroring the backend Sequelize models
// (see backend/models/*.js). Associated records come back attached
// under their PascalCase model name when the API includes them.

export type UserRole = 'admin' | 'user';

export interface User {
  id: number;
  fullname: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  role: UserRole;
  created_at?: string;
  updated_at?: string;
}

export interface AuthUser extends User {
  token: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface Director {
  id: number;
  name: string;
  photo?: string | null;
  bio?: string | null;
}

export interface Actor {
  id: number;
  name: string;
  photo?: string | null;
  bio?: string | null;
}

export type MovieStatus = 'now_showing' | 'coming_soon' | 'ended';

export interface Movie {
  id: number;
  title: string;
  description?: string | null;
  duration: number;
  poster?: string | null;
  trailer?: string | null;
  release_date?: string | null;
  status: MovieStatus;
  genre_id?: number | null;
  director_id?: number | null;
  language?: string | null;
  age_rating?: string | null;
  Genre?: Genre | null;
  Director?: Director | null;
  Actors?: Actor[];
  created_at?: string;
  updated_at?: string;
}

export interface Cinema {
  id: number;
  name: string;
  address: string;
  hotline?: string | null;
  image?: string | null;
  Rooms?: Room[];
}

export interface Room {
  id: number;
  cinema_id: number;
  name: string;
  total_seats: number;
  Cinema?: Cinema;
}

export type SeatType = 'standard' | 'vip' | 'couple';

export interface Seat {
  id: number;
  room_id: number;
  seat_number: string;
  seat_type: SeatType;
}

export interface SeatWithStatus extends Seat {
  isBooked: boolean;
}

export interface Showtime {
  id: number;
  movie_id: number;
  room_id: number;
  show_date: string;
  show_time: string;
  price: number | string;
  Movie?: Movie;
  Room?: Room;
}

export type BookingStatus = 'pending' | 'paid' | 'cancelled';

export interface BookingDetailItem {
  id: number;
  booking_id: number;
  showtime_id: number;
  seat_id: number;
  price: number | string;
  Seat?: Seat;
  Showtime?: Showtime;
}

export interface Booking {
  id: number;
  user_id: number;
  booking_date: string;
  total_price: number | string;
  status: BookingStatus;
  promotion_id?: number | null;
  details?: BookingDetailItem[];
}

export interface Review {
  id: number;
  user_id: number;
  movie_id: number;
  rating: number;
  comment?: string | null;
  created_at?: string;
  User?: User;
  Movie?: Movie;
}

export interface Comment {
  id: number;
  user_id: number;
  movie_id: number;
  content: string;
  created_at?: string;
  User?: User;
}

export interface Favorite {
  id: number;
  user_id: number;
  movie_id: number;
  created_at?: string;
  Movie?: Movie;
}

export interface Promotion {
  id: number;
  title: string;
  description?: string | null;
  discount: number | string;
  image?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  is_active: boolean;
}

export interface Banner {
  id: number;
  image: string;
  title?: string | null;
  link?: string | null;
  is_active: boolean;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Generic API response envelopes returned by the backend.
export interface ApiDataResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface ApiListResponse<T> {
  success: boolean;
  message?: string;
  items: T[];
  pagination: Pagination;
}
