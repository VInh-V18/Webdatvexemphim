const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Actor = sequelize.define('Actor', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  photo: { type: DataTypes.STRING(255), allowNull: true },
  bio: { type: DataTypes.TEXT, allowNull: true },
}, {
  tableName: 'actors',
  updatedAt: false,
});

module.exports = Actor;
