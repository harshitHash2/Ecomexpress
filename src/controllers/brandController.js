const { Brand } = require("../models");

const create = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Name required" });
    const existing = await Brand.findOne({
      where: { account_id: req.user.account_id || null, name },
    });

    console.log(existing);
    if (existing) return res.status(400).json({ message: "Brand exists" });
    const brand = await Brand.create({
      name,
      account_id: req.user.account_id || null,
      created_by: req.user.id,
    });
    res.status(201).json(brand);
  } catch (err) {
    next(err);
  }
};

const list = async (req, res, next) => {
  try {
    const brands = await Brand.findAll({
      where: { account_id: req.user.account_id || null },
    });
    res.json(brands);
  } catch (err) {
    next(err);
  }
};

const getOne = async (req, res, next) => {
  try {
    const brand = await Brand.findByPk(req.params.id);
    if (!brand) return res.status(404).json({ message: "Not found" });
    res.json(brand);
  } catch (err) {
    next(err);
  }
};

module.exports = { create, list, getOne };
