const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const BookingDetail = sequelize.define('BookingDetail', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  booking_id: { type: DataTypes.INTEGER, allowNull: false },
  showtime_id: { type: DataTypes.INTEGER, allowNull: false },
  seat_id: { type: DataTypes.INTEGER, allowNull: false },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
}, {
  tableName: 'booking_details',
  timestamps: false,
  indexes: [
    { unique: true, fields: ['showtime_id', 'seat_id'] },
    { fields: ['booking_id'] },
  ],
});

module.exports = BookingDetail;
