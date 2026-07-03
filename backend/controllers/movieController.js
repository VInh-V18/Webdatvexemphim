const { Op } = require('sequelize');
const { Movie, Genre, Director, Actor, Showtime, Room, BookingDetail } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { getPagination, buildPaginatedResponse } = require('../utils/paginate');

// @desc    Get movies with search, filter (genre/cinema/status), sort & pagination
// @route   GET /api/movies
// @access  Public
const getMovies = asyncHandler(async (req, res) => {
  const { search, genreId, cinemaId, status, sortBy = 'created_at', order = 'DESC' } = req.query;
  const { page, limit, offset } = getPagination(req.query);

  const where = {};
  if (search) where.title = { [Op.like]: `%${search}%` };
  if (genreId) where.genre_id = genreId;
  if (status) where.status = status;

  const allowedSortFields = ['created_at', 'title', 'release_date', 'duration'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
  const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

  // Filtering by cinema is resolved to a plain list of movie ids first,
  // rather than joining showtimes -> rooms directly on the paginated query:
  // combining a nested `required: true` include with LIMIT/OFFSET makes
  // Sequelize wrap the query in a subquery that drops the showtimes join,
  // producing an "Unknown column" SQL error.
  if (cinemaId) {
    const rooms = await Room.findAll({ where: { cinema_id: cinemaId }, attributes: ['id'] });
    const roomIds = rooms.map((r) => r.id);
    const showtimes = await Showtime.findAll({ where: { room_id: roomIds }, attributes: ['movie_id'] });
    const movieIds = [...new Set(showtimes.map((s) => s.movie_id))];
    where.id = movieIds.length ? movieIds : -1; // no matches => guaranteed empty result
  }

  const include = [
    { model: Genre, attributes: ['id', 'name'] },
    { model: Director, attributes: ['id', 'name'] },
  ];

  const { rows, count } = await Movie.findAndCountAll({
    where,
    include,
    order: [[sortField, sortOrder]],
    limit,
    offset,
    distinct: true,
  });

  res.json({ success: true, ...buildPaginatedResponse(rows, count, page, limit) });
});

// @desc    Get single movie detail (with genre, director, actors)
// @route   GET /api/movies/:id
// @access  Public
const getMovieById = asyncHandler(async (req, res) => {
  const movie = await Movie.findByPk(req.params.id, {
    include: [
      { model: Genre, attributes: ['id', 'name'] },
      { model: Director, attributes: ['id', 'name', 'photo'] },
      { model: Actor, attributes: ['id', 'name', 'photo'], through: { attributes: [] } },
    ],
  });

  if (!movie) throw new ApiError(404, 'Movie not found');
  res.json({ success: true, data: movie });
});

// @desc    Create a new movie
// @route   POST /api/movies
// @access  Private/Admin
const createMovie = asyncHandler(async (req, res) => {
  const { title, description, duration, trailer, release_date, status, genre_id, director_id, language, age_rating, actorIds } = req.body;

  const movie = await Movie.create({
    title,
    description,
    duration,
    trailer,
    release_date: release_date || null,
    status,
    genre_id: genre_id || null,
    director_id: director_id || null,
    language,
    age_rating,
    poster: req.file ? `/uploads/${req.file.filename}` : null,
  });

  if (actorIds) {
    const ids = Array.isArray(actorIds) ? actorIds : JSON.parse(actorIds);
    await movie.setActors(ids);
  }

  res.status(201).json({ success: true, message: 'Movie created', data: movie });
});

// @desc    Update a movie
// @route   PUT /api/movies/:id
// @access  Private/Admin
const updateMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findByPk(req.params.id);
  if (!movie) throw new ApiError(404, 'Movie not found');

  // Fields whose column is nullable but not a plain string: an empty string
  // from a form must become NULL, otherwise MySQL rejects it as an invalid
  // date/integer value.
  const nullableFields = ['release_date', 'genre_id', 'director_id'];
  const fields = ['title', 'description', 'duration', 'trailer', 'release_date', 'status', 'genre_id', 'director_id', 'language', 'age_rating'];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      movie[field] = nullableFields.includes(field) && req.body[field] === '' ? null : req.body[field];
    }
  });

  if (req.file) movie.poster = `/uploads/${req.file.filename}`;
  await movie.save();

  if (req.body.actorIds) {
    const ids = Array.isArray(req.body.actorIds) ? req.body.actorIds : JSON.parse(req.body.actorIds);
    await movie.setActors(ids);
  }

  res.json({ success: true, message: 'Movie updated', data: movie });
});

// @desc    Delete a movie
// @route   DELETE /api/movies/:id
// @access  Private/Admin
const deleteMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findByPk(req.params.id);
  if (!movie) throw new ApiError(404, 'Movie not found');

  // Deleting a movie cascades through its showtimes to booking_details,
  // which would silently orphan any already-paid bookings.
  const showtimeIds = (await Showtime.findAll({ where: { movie_id: movie.id }, attributes: ['id'] })).map((s) => s.id);
  if (showtimeIds.length > 0) {
    const existingBookings = await BookingDetail.count({ where: { showtime_id: showtimeIds } });
    if (existingBookings > 0) {
      throw new ApiError(409, 'Cannot delete a movie that has showtimes with existing bookings');
    }
  }

  await movie.destroy();
  res.json({ success: true, message: 'Movie deleted' });
});

module.exports = { getMovies, getMovieById, createMovie, updateMovie, deleteMovie };
