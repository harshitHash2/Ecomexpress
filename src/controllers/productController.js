const { Product, Brand, Category, ProductCategory, ProductStore } = require('../models');
const sequelize = require('../config/db');

const create = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { name, sku, description, price, status, brandId, categoryIds = [], 
      //images = [], 
       account_id } = req.body;
       console.log('Request body:', categoryIds);
    console.log('Uploaded files:', req.files);
    const images = req.files?.map(file => file.path) || [];
    console.log('Pr', images);
    if (!name || !sku || !price || !brandId) return res.status(400).json({ message: 'Missing fields' });
    const brand = await Brand.findByPk(brandId);
    console.log('Fo', brand);
    if (!brand) { await t.rollback(); return res.status(400).json({ message: 'Brand not found' }); }
    const product = await Product.create({ name, sku, description, price, status, images, account_id: req.user.account_id || account_id }, { transaction: t });
    if (categoryIds.length) {
      const cats = await Category.findAll({ where: { id: categoryIds } });
      if (cats.length !== categoryIds.length) { await t.rollback(); return res.status(400).json({ message: 'One or more categories not found' }); }
      await product.setCategories(categoryIds, { transaction: t });
    }
    await product.setBrand(brand, { transaction: t });
    await t.commit();
    res.status(201).json(product);
  } catch (err) { await t.rollback(); next(err); }
};

const list = async (req, res, next) => {
  try {
    const { page=1, limit=20, q, brandId, categoryId } = req.query;
    const offset = (page-1)*limit;
    const where = {};
    if (q) where.name = { [require('sequelize').Op.like]: '%' + q + '%' };
    if (brandId) where.BrandId = brandId;
    const { count, rows } = await Product.findAndCountAll({ where, include: [Brand, Category], limit: +limit, offset: +offset });
    res.json({ total: count, page: +page, totalPages: Math.ceil(count/limit), items: rows });
  } catch (err) { next(err); }
};

const getOne = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: [Brand, Category] });
    if (!product) return res.status(404).json({ message: 'Not found!' });
    res.json(product);
  } catch (err) { next(err); }
};

const listByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = { status: "ACTIVE" };

    const { count, rows } = await Product.findAndCountAll({
      where,
      include: [
        { model: Brand, attributes: ["id", "name"] },
        {
          model: Category,
          where: { id: categoryId },
          attributes: ["id", "name"]
        }
      ],
      limit: +limit,
      offset: +offset,
      distinct: true, 
      attributes: ["id", "name", "price", "sku", "images"]
    });

    res.json({
      categoryId,
      total: count,
      page: +page,
      totalPages: Math.ceil(count / limit),
      items: rows
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { create, list, getOne, listByCategory };
