const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  account_id: { type: DataTypes.INTEGER, allowNull: true }
}, { timestamps: true, indexes: [{ unique: true, fields: ['account_id','name'] }] });

module.exports = Category;
