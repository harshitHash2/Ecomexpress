const { Cart, CartItem, Product, ProductStore } = require('../models');

const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ where: { CustomerId: req.customer.id }, include: { model: CartItem } });
    res.json(cart);
  } catch (err) { next(err); }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, storeId, quantity=1 } = req.body;
    const product = await Product.findByPk(productId);
    //console.log(product.stock);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    
    const mapping = await ProductStore.findOne({ where: { ProductId: productId, StoreId: storeId } });
    if (!mapping) return res.status(400).json({ message: 'Product not available in store' });
    if (quantity > 0 && product.stock && quantity > product.stock) return res.status(400).json({ message: 'Insufficient stock' });
    const cart = await Cart.findOne({ where: { CustomerId: req.customer.id } });
    let item = await CartItem.findOne({ where: { CartId: cart.id, ProductId: productId, StoreId: storeId } });
    if (item) { item.quantity += +quantity; await item.save(); }
    else { item = await CartItem.create({ CartId: cart.id, ProductId: productId, StoreId: storeId, quantity, price_snapshot: product.price }); }
    res.json(item);
  } catch (err) { next(err); }
};

const updateItem = async (req, res, next) => {
  try {
    const item = await CartItem.findOne({ where: { id: req.params.itemId } });
    if (!item) return res.status(404).json({ message: 'Not found' });
    item.quantity = req.body.quantity || item.quantity;
    await item.save();
    res.json(item);
  } catch (err) { next(err); }
};

const removeItem = async (req, res, next) => {
  try {
    const item = await CartItem.findOne({ where: { id: req.params.itemId } });
    if (!item) return res.status(404).json({ message: 'Not found' });
    await item.destroy();
    res.json({ message: 'Removed' });
  } catch (err) { next(err); }
};

module.exports = { getCart, addToCart, updateItem, removeItem };
