const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const WebhookLog = sequelize.define('WebhookLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  provider: { type: DataTypes.STRING },
  payload: { type: DataTypes.JSON }
}, { timestamps: true });

module.exports = WebhookLog;
