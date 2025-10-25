const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Store = sequelize.define('Store', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  code: { type: DataTypes.STRING, allowNull: false },
  contact: { type: DataTypes.STRING },
  account_id: { type: DataTypes.INTEGER, allowNull: true }
}, { timestamps: true, indexes: [{ unique: true, fields: ['account_id','code'] }] });

module.exports = Store;
