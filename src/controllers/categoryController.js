const { Category } = require('../models');

const create = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Name required' });
    const existing = await Category.findOne({ where: { account_id: req.user.account_id || null, name } });
    if (existing) return res.status(400).json({ message: 'Category exists' });
    const cat = await Category.create({ name, account_id: req.user.account_id || null });
    res.status(201).json(cat);
  } catch (err) { next(err); }
};

const list = async (req, res, next) => {
  try {
    const cats = await Category.findAll({ where: { account_id: req.user.account_id || null } });
    res.json(cats);
  } catch (err) { next(err); }
};

const getOne = async (req, res, next) => {
  try {
    const cat1 = await Category.findByPk(req.params.id);
    if (!cat1) return res.status(404).json({ message: 'Not found' });




    
    res.json(cat1);
  } catch (err) { next(err); }
};

module.exports = { create, list, getOne };
