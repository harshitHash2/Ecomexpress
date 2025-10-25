const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  sku: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.ENUM('ACTIVE','DRAFT'), defaultValue: 'ACTIVE' },
  images: { type: DataTypes.JSON, allowNull: true },
  account_id: { type: DataTypes.INTEGER, allowNull: true }
}, { timestamps: true, indexes: [{ unique: true, fields: ['account_id','sku'] }] });

module.exports = Product;
