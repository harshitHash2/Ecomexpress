const { Store, Address, Product } = require('../models');
const sequelize = require('../config/db');

const create = async (req, res, next) => {
  try {
    const { name, code, contact, address } = req.body;
    if (!name || !code || !address || !address.latitude || !address.longitude) return res.status(400).json({ message: 'Missing fields' });
    const store = await Store.create({ name, code, contact, account_id: req.user.account_id || null });
    const addr = await Address.create({ storeId: store.id, ...address });
    res.status(201).json({ store, address: addr });
  } catch (err) { next(err); }
};

const list = async (req, res, next) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) { next(err); }
};

const getOne = async (req, res, next) => {
  try {
    const store = await Store.findByPk(req.params.id);
    if (!store) return res.status(404).json({ message: 'Not found!' });
    const address = await Address.findOne({ where: { storeId: store.id } });
    res.json({ store, address });
  } catch (err) { next(err); }
};

module.exports = { create, list, getOne };
