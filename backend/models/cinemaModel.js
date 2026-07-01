const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Cinema = sequelize.define('Cinema', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  address: { type: DataTypes.STRING(255), allowNull: false },
  hotline: { type: DataTypes.STRING(20), allowNull: true },
  image: { type: DataTypes.STRING(255), allowNull: true },
}, {
  tableName: 'cinemas',
  updatedAt: false,
});

module.exports = Cinema;
