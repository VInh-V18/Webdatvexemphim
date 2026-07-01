const { sequelize } = require('../config/db');
const User = require('./userModel');
const Genre = require('./genreModel');
const Director = require('./directorModel');
const Actor = require('./actorModel');
const Movie = require('./movieModel');
const Cinema = require('./cinemaModel');
const Room = require('./roomModel');
const Seat = require('./seatModel');
const Showtime = require('./showtimeModel');
const Booking = require('./bookingModel');
const BookingDetail = require('./bookingDetailModel');
const Review = require('./reviewModel');
const Comment = require('./commentModel');
const Favorite = require('./favoriteModel');
const Promotion = require('./promotionModel');
const Banner = require('./bannerModel');

// -----------------------------------------------------------------------
// Associations - mirrors the foreign keys defined in database/movie_ticket.sql
// -----------------------------------------------------------------------

// Movie belongs to Genre / Director
Genre.hasMany(Movie, { foreignKey: 'genre_id', onDelete: 'SET NULL' });
Movie.belongsTo(Genre, { foreignKey: 'genre_id' });

Director.hasMany(Movie, { foreignKey: 'director_id', onDelete: 'SET NULL' });
Movie.belongsTo(Director, { foreignKey: 'director_id' });

// Movie <-> Actor (many-to-many)
Movie.belongsToMany(Actor, { through: 'movie_actors', foreignKey: 'movie_id', otherKey: 'actor_id', timestamps: false });
Actor.belongsToMany(Movie, { through: 'movie_actors', foreignKey: 'actor_id', otherKey: 'movie_id', timestamps: false });

// Cinema -> Room -> Seat
Cinema.hasMany(Room, { foreignKey: 'cinema_id', onDelete: 'CASCADE' });
Room.belongsTo(Cinema, { foreignKey: 'cinema_id' });

Room.hasMany(Seat, { foreignKey: 'room_id', onDelete: 'CASCADE' });
Seat.belongsTo(Room, { foreignKey: 'room_id' });

// Showtime belongs to Movie and Room
Movie.hasMany(Showtime, { foreignKey: 'movie_id', onDelete: 'CASCADE' });
Showtime.belongsTo(Movie, { foreignKey: 'movie_id' });

Room.hasMany(Showtime, { foreignKey: 'room_id', onDelete: 'CASCADE' });
Showtime.belongsTo(Room, { foreignKey: 'room_id' });

// Booking belongs to User
User.hasMany(Booking, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Booking.belongsTo(User, { foreignKey: 'user_id' });

Promotion.hasMany(Booking, { foreignKey: 'promotion_id' });
Booking.belongsTo(Promotion, { foreignKey: 'promotion_id' });

// BookingDetail belongs to Booking, Showtime, Seat
Booking.hasMany(BookingDetail, { foreignKey: 'booking_id', onDelete: 'CASCADE', as: 'details' });
BookingDetail.belongsTo(Booking, { foreignKey: 'booking_id' });

Showtime.hasMany(BookingDetail, { foreignKey: 'showtime_id', onDelete: 'CASCADE' });
BookingDetail.belongsTo(Showtime, { foreignKey: 'showtime_id' });

Seat.hasMany(BookingDetail, { foreignKey: 'seat_id', onDelete: 'CASCADE' });
BookingDetail.belongsTo(Seat, { foreignKey: 'seat_id' });

// Reviews & Comments belong to User and Movie
User.hasMany(Review, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Review.belongsTo(User, { foreignKey: 'user_id' });
Movie.hasMany(Review, { foreignKey: 'movie_id', onDelete: 'CASCADE' });
Review.belongsTo(Movie, { foreignKey: 'movie_id' });

User.hasMany(Comment, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'user_id' });
Movie.hasMany(Comment, { foreignKey: 'movie_id', onDelete: 'CASCADE' });
Comment.belongsTo(Movie, { foreignKey: 'movie_id' });

// Favorites belong to User and Movie
User.hasMany(Favorite, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Favorite.belongsTo(User, { foreignKey: 'user_id' });
Movie.hasMany(Favorite, { foreignKey: 'movie_id', onDelete: 'CASCADE' });
Favorite.belongsTo(Movie, { foreignKey: 'movie_id' });

module.exports = {
  sequelize,
  User,
  Genre,
  Director,
  Actor,
  Movie,
  Cinema,
  Room,
  Seat,
  Showtime,
  Booking,
  BookingDetail,
  Review,
  Comment,
  Favorite,
  Promotion,
  Banner,
};
