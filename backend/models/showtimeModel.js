const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Showtime = sequelize.define('Showtime', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  movie_id: { type: DataTypes.INTEGER, allowNull: false },
  room_id: { type: DataTypes.INTEGER, allowNull: false },
  show_date: { type: DataTypes.DATEONLY, allowNull: false },
  show_time: { type: DataTypes.TIME, allowNull: false },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
}, {
  tableName: 'showtimes',
  updatedAt: false,
  indexes: [{ fields: ['movie_id'] }, { fields: ['room_id'] }, { fields: ['show_date'] }],
});

module.exports = Showtime;
