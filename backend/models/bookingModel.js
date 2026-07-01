const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Booking = sequelize.define('Booking', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  booking_date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  total_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
  status: {
    type: DataTypes.ENUM('pending', 'paid', 'cancelled'),
    allowNull: false,
    defaultValue: 'pending',
  },
  promotion_id: { type: DataTypes.INTEGER, allowNull: true },
}, {
  tableName: 'bookings',
  createdAt: false,
  updatedAt: false,
  indexes: [{ fields: ['user_id'] }, { fields: ['status'] }],
});

module.exports = Booking;
