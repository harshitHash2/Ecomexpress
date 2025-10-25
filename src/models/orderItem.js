const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const OrderItem = sequelize.define('OrderItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  OrderId: { type: DataTypes.INTEGER },
  ProductId: { type: DataTypes.INTEGER },
  StoreId: { type: DataTypes.INTEGER },
  quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
  price_snapshot: { type: DataTypes.FLOAT, allowNull: false }
}, { timestamps: true });

module.exports = OrderItem;
