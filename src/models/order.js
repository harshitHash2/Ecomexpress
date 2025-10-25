const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Order = sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  CustomerId: { type: DataTypes.INTEGER },
  total: { type: DataTypes.FLOAT, allowNull: false },
  tax: { type: DataTypes.FLOAT, defaultValue: 0 },
  fees: { type: DataTypes.FLOAT, defaultValue: 0 },
  status: { type: DataTypes.ENUM('CREATED','PAYMENT_PENDING','PAID','FAILED','CANCELLED'), defaultValue: 'CREATED' },
  razorpayOrderId: { type: DataTypes.STRING },
  razorpayPaymentId: { type: DataTypes.STRING }
}, { timestamps: true });

module.exports = Order;
