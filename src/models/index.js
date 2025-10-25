const sequelize = require('../config/db');
const User = require('./user');
const Customer = require('./customer');
const Address = require('./address');
const Brand = require('./brand');
const Category = require('./category');
const Product = require('./product');
const Store = require('./store');
const ProductStore = require('./productStore');
const ProductCategory = require('./productCategory');
const Cart = require('./cart');
const CartItem = require('./cartItem');
const Order = require('./order');
const OrderItem = require('./orderItem');
const WebhookLog = require('./webhookLog');

const models = {
  sequelize,
  User, Customer, Address, Brand, Category, Product, Store,
  ProductStore, ProductCategory, Cart, CartItem, Order, OrderItem, WebhookLog
};

User.hasMany(Brand, { foreignKey: 'created_by' });
Brand.belongsTo(User, { as: 'creator', foreignKey: 'created_by' });

Customer.hasMany(Address, { foreignKey: 'customerId' });
Address.belongsTo(Customer, { foreignKey: 'customerId' });

Product.belongsTo(Brand);
Brand.hasMany(Product);

Product.belongsToMany(Category, { through: ProductCategory });
Category.belongsToMany(Product, { through: ProductCategory });

Product.belongsToMany(Store, { through: ProductStore });
Store.belongsToMany(Product, { through: ProductStore });

Cart.belongsTo(Customer);
Cart.hasMany(CartItem);

CartItem.belongsTo(Product);
CartItem.belongsTo(Store);

Order.belongsTo(Customer);
Order.hasMany(OrderItem);
OrderItem.belongsTo(Product);
OrderItem.belongsTo(Store);

module.exports = models;
