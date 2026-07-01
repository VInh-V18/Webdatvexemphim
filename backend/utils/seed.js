// Development seed script: creates tables (if needed) and inserts sample
// data so the frontend has something to display out of the box.
// Run with: npm run seed
require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User, Genre, Cinema, Room, Seat, Movie, Showtime } = require('../models');

const run = async () => {
  await sequelize.authenticate();
  await sequelize.sync({ force: false });

  const [adminUser] = await User.findOrCreate({
    where: { email: 'admin@movie.com' },
    defaults: {
      fullname: 'Administrator',
      password: await bcrypt.hash('Admin@123', 10),
      role: 'admin',
    },
  });

  const [actionGenre] = await Genre.findOrCreate({ where: { name: 'Hành động' } });
  const [animationGenre] = await Genre.findOrCreate({ where: { name: 'Hoạt hình' } });

  const [cinema] = await Cinema.findOrCreate({
    where: { name: 'CGV Vincom Center' },
    defaults: { address: '72 Le Thanh Ton, Q1, TP.HCM', hotline: '1900 6017' },
  });

  const [room] = await Room.findOrCreate({
    where: { cinema_id: cinema.id, name: 'Room 1' },
    defaults: { total_seats: 40 },
  });

  const existingSeats = await Seat.count({ where: { room_id: room.id } });
  if (existingSeats === 0) {
    const rows = 'ABCDE'.split('');
    const seatsToCreate = [];
    rows.forEach((rowLetter) => {
      for (let i = 1; i <= 8; i += 1) {
        seatsToCreate.push({ room_id: room.id, seat_number: `${rowLetter}${i}`, seat_type: i > 6 ? 'vip' : 'standard' });
      }
    });
    await Seat.bulkCreate(seatsToCreate);
  }

  const [movie] = await Movie.findOrCreate({
    where: { title: 'Avengers: Endgame' },
    defaults: {
      description: 'Sau các sự kiện tàn khốc của Infinity War, đội Avengers còn lại phải tìm cách đảo ngược hành động của Thanos.',
      duration: 181,
      trailer: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
      release_date: '2019-04-26',
      status: 'now_showing',
      genre_id: actionGenre.id,
      language: 'Tiếng Anh - Phụ đề Việt',
      age_rating: 'T13',
    },
  });

  await Showtime.findOrCreate({
    where: { movie_id: movie.id, room_id: room.id, show_date: new Date().toISOString().slice(0, 10), show_time: '19:00:00' },
    defaults: { price: 90000 },
  });

  console.log('Seed completed. Admin login: admin@movie.com / Admin@123');
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
