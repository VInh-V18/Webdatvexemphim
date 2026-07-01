const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Seat = sequelize.define('Seat', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  room_id: { type: DataTypes.INTEGER, allowNull: false },
  seat_number: { type: DataTypes.STRING(10), allowNull: false },
  seat_type: {
    type: DataTypes.ENUM('standard', 'vip', 'couple'),
    allowNull: false,
    defaultValue: 'standard',
  },
}, {
  tableName: 'seats',
  timestamps: false,
  indexes: [{ unique: true, fields: ['room_id', 'seat_number'] }],
});

module.exports = Seat;
