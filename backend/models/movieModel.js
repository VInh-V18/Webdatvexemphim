const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Movie = sequelize.define('Movie', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(255), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  duration: { type: DataTypes.INTEGER, allowNull: false, comment: 'Duration in minutes' },
  poster: { type: DataTypes.STRING(255), allowNull: true },
  trailer: { type: DataTypes.STRING(255), allowNull: true },
  release_date: { type: DataTypes.DATEONLY, allowNull: true },
  status: {
    type: DataTypes.ENUM('now_showing', 'coming_soon', 'ended'),
    allowNull: false,
    defaultValue: 'coming_soon',
  },
  genre_id: { type: DataTypes.INTEGER, allowNull: true },
  director_id: { type: DataTypes.INTEGER, allowNull: true },
  language: { type: DataTypes.STRING(50), allowNull: true },
  age_rating: { type: DataTypes.STRING(10), allowNull: true },
}, {
  tableName: 'movies',
  indexes: [
    { fields: ['status'] },
    { fields: ['title'] },
    { fields: ['release_date'] },
  ],
});

module.exports = Movie;
