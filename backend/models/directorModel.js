const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Director = sequelize.define('Director', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  photo: { type: DataTypes.STRING(255), allowNull: true },
  bio: { type: DataTypes.TEXT, allowNull: true },
}, {
  tableName: 'directors',
  updatedAt: false,
});

module.exports = Director;
