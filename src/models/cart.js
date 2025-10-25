const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Cart = sequelize.define('Cart', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  CustomerId: { type: DataTypes.INTEGER }
}, { timestamps: true });

module.exports = Cart;
