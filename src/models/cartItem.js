const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const CartItem = sequelize.define('CartItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  CartId: { type: DataTypes.INTEGER },
  ProductId: { type: DataTypes.INTEGER },
  StoreId: { type: DataTypes.INTEGER },
  quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
  price_snapshot: { type: DataTypes.FLOAT, allowNull: false }
}, { timestamps: true });

module.exports = CartItem;
