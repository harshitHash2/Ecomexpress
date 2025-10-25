const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ProductStore = sequelize.define('ProductStore', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ProductId: { type: DataTypes.INTEGER },
  StoreId: { type: DataTypes.INTEGER }
}, { timestamps: false });

module.exports = ProductStore;
