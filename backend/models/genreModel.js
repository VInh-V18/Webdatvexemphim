const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Genre = sequelize.define('Genre', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
}, {
  tableName: 'genres',
  updatedAt: false,
});

module.exports = Genre;
