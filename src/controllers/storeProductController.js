const { Store, Product } = require('../models');

const addProducts = async (req, res, next) => {
  try {
    const storeId = req.params.storeId;
    const { productIds = [] } = req.body;
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: 'Store dont exist' });
    const products = await Product.findAll({ where: { id: productIds } });
    await store.addProducts(products);
    res.json({ message: 'Added Success' });
  } catch (err) { next(err); }
};

module.exports = { addProducts };
