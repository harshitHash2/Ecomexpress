const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ProductCategory = sequelize.define('ProductCategory', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ProductId: { type: DataTypes.INTEGER },
  CategoryId: { type: DataTypes.INTEGER }
}, { timestamps: false });

module.exports = ProductCategory;
