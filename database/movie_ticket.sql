-- =====================================================================
-- MOVIE TICKET BOOKING SYSTEM - MySQL 8 DATABASE SCHEMA
-- =====================================================================
-- This file is provided as the reference schema for the project.
-- The backend uses Sequelize ORM; Sequelize can auto-sync these tables,
-- but this script is the canonical structure with all keys and indexes
-- and can be run directly with: mysql -u root -p < movie_ticket.sql
-- =====================================================================

-- Force the client/connection charset to utf8mb4 regardless of the MySQL
-- client's default (many installs default to latin1), otherwise the
-- Vietnamese seed data below gets mangled (mojibake) on import.
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS movie_ticket
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE movie_ticket;

-- ---------------------------------------------------------------------
-- Table: users
-- ---------------------------------------------------------------------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullname VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20) DEFAULT NULL,
  avatar VARCHAR(255) DEFAULT NULL,
  role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  reset_password_token VARCHAR(255) DEFAULT NULL,
  reset_password_expires DATETIME DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_role (role)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: genres
-- ---------------------------------------------------------------------
CREATE TABLE genres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: directors
-- ---------------------------------------------------------------------
CREATE TABLE directors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  photo VARCHAR(255) DEFAULT NULL,
  bio TEXT DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: actors
-- ---------------------------------------------------------------------
CREATE TABLE actors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  photo VARCHAR(255) DEFAULT NULL,
  bio TEXT DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: movies
-- ---------------------------------------------------------------------
CREATE TABLE movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT DEFAULT NULL,
  duration INT NOT NULL COMMENT 'Duration in minutes',
  poster VARCHAR(255) DEFAULT NULL,
  trailer VARCHAR(255) DEFAULT NULL COMMENT 'YouTube URL or video ID',
  release_date DATE DEFAULT NULL,
  status ENUM('now_showing', 'coming_soon', 'ended') NOT NULL DEFAULT 'coming_soon',
  genre_id INT DEFAULT NULL,
  director_id INT DEFAULT NULL,
  language VARCHAR(50) DEFAULT NULL,
  age_rating VARCHAR(10) DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_movies_genre FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE SET NULL,
  CONSTRAINT fk_movies_director FOREIGN KEY (director_id) REFERENCES directors(id) ON DELETE SET NULL,
  INDEX idx_movies_status (status),
  INDEX idx_movies_title (title),
  INDEX idx_movies_release_date (release_date)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: movie_actors (many-to-many)
-- ---------------------------------------------------------------------
CREATE TABLE movie_actors (
  movie_id INT NOT NULL,
  actor_id INT NOT NULL,
  PRIMARY KEY (movie_id, actor_id),
  CONSTRAINT fk_ma_movie FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  CONSTRAINT fk_ma_actor FOREIGN KEY (actor_id) REFERENCES actors(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: cinemas
-- ---------------------------------------------------------------------
CREATE TABLE cinemas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  address VARCHAR(255) NOT NULL,
  hotline VARCHAR(20) DEFAULT NULL,
  image VARCHAR(255) DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_cinemas_name (name)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: rooms
-- ---------------------------------------------------------------------
CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cinema_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  total_seats INT NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_rooms_cinema FOREIGN KEY (cinema_id) REFERENCES cinemas(id) ON DELETE CASCADE,
  INDEX idx_rooms_cinema (cinema_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: seats
-- ---------------------------------------------------------------------
CREATE TABLE seats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_id INT NOT NULL,
  seat_number VARCHAR(10) NOT NULL,
  seat_type ENUM('standard', 'vip', 'couple') NOT NULL DEFAULT 'standard',
  CONSTRAINT fk_seats_room FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
  UNIQUE KEY uq_seat_room_number (room_id, seat_number),
  INDEX idx_seats_room (room_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: showtimes
-- ---------------------------------------------------------------------
CREATE TABLE showtimes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  movie_id INT NOT NULL,
  room_id INT NOT NULL,
  show_date DATE NOT NULL,
  show_time TIME NOT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_showtimes_movie FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  CONSTRAINT fk_showtimes_room FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
  INDEX idx_showtimes_movie (movie_id),
  INDEX idx_showtimes_room (room_id),
  INDEX idx_showtimes_date (show_date)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: bookings
-- ---------------------------------------------------------------------
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  total_price DECIMAL(10,2) NOT NULL DEFAULT 0,
  status ENUM('pending', 'paid', 'cancelled') NOT NULL DEFAULT 'pending',
  promotion_id INT DEFAULT NULL,
  CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_bookings_user (user_id),
  INDEX idx_bookings_status (status)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: booking_details
-- ---------------------------------------------------------------------
CREATE TABLE booking_details (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  showtime_id INT NOT NULL,
  seat_id INT NOT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  CONSTRAINT fk_bd_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_bd_showtime FOREIGN KEY (showtime_id) REFERENCES showtimes(id) ON DELETE CASCADE,
  CONSTRAINT fk_bd_seat FOREIGN KEY (seat_id) REFERENCES seats(id) ON DELETE CASCADE,
  UNIQUE KEY uq_showtime_seat (showtime_id, seat_id),
  INDEX idx_bd_booking (booking_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: reviews (rating + comment tied to a rating)
-- ---------------------------------------------------------------------
CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_reviews_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_reviews_movie FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE KEY uq_review_user_movie (user_id, movie_id),
  INDEX idx_reviews_movie (movie_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: comments (free-form discussion, separate from star reviews)
-- ---------------------------------------------------------------------
CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_comments_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_comments_movie FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  INDEX idx_comments_movie (movie_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: favorites
-- ---------------------------------------------------------------------
CREATE TABLE favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_favorites_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_favorites_movie FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE KEY uq_favorite_user_movie (user_id, movie_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: promotions
-- ---------------------------------------------------------------------
CREATE TABLE promotions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT DEFAULT NULL,
  discount DECIMAL(5,2) NOT NULL DEFAULT 0 COMMENT 'Percentage discount 0-100',
  image VARCHAR(255) DEFAULT NULL,
  start_date DATE DEFAULT NULL,
  end_date DATE DEFAULT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Table: banners
-- ---------------------------------------------------------------------
CREATE TABLE banners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  image VARCHAR(255) NOT NULL,
  title VARCHAR(255) DEFAULT NULL,
  link VARCHAR(255) DEFAULT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =====================================================================
-- SEED DATA (minimal, for local development/testing)
-- =====================================================================

INSERT INTO genres (name) VALUES
  ('Hành động'), ('Kinh dị'), ('Hài hước'), ('Tình cảm'), ('Hoạt hình'), ('Viễn tưởng');

INSERT INTO cinemas (name, address, hotline) VALUES
  ('CGV Vincom Center', '72 Le Thanh Ton, Q1, TP.HCM', '1900 6017'),
  ('Lotte Cinema Diamond', '34 Le Duan, Q1, TP.HCM', '1900 5555');

INSERT INTO rooms (cinema_id, name, total_seats) VALUES
  (1, 'Room 1', 40), (1, 'Room 2', 40), (2, 'Room 1', 60);

-- Admin account: email admin@movie.com / password: Admin@123
-- (bcrypt hash of "Admin@123", generated with bcrypt.hash('Admin@123', 10))
INSERT INTO users (fullname, email, password, role) VALUES
  ('Administrator', 'admin@movie.com', '$2b$10$k/3/zqqnlWno79BhAN9ONelU8S2rNczmhsAFMYbWp1GMqVymTLfYq', 'admin');
