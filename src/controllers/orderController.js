const notificationService = require("../services/notificationService");

const { Cart, CartItem, Product, Order, OrderItem } = require('../models');
const sequelize = require('../config/db');
const razorpay = require('../services/razorpayService');

const createOrderFromCart = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const cart = await Cart.findOne({ where: { CustomerId: req.customer.id }, include: { model: CartItem, include: Product }, transaction: t, lock: true });
    if (!cart || !cart.CartItems || cart.CartItems.length === 0) { await t.rollback(); return res.status(400).json({ message: 'Cart empty' }); }
    let total = 0;
    for (const item of cart.CartItems) {
      if (item.Product.stock && item.quantity > item.Product.stock) { await t.rollback(); return res.status(400).json({ message: 'Insufficient stock for product ' + item.Product.name }); }
      total += item.quantity * item.price_snapshot;
    }
    const order = await Order.create({ CustomerId: req.customer.id, total, status: 'CREATED' }, { transaction: t });
    for (const item of cart.CartItems) {
      await OrderItem.create({ OrderId: order.id, ProductId: item.ProductId, StoreId: item.StoreId, quantity: item.quantity, price_snapshot: item.price_snapshot }, { transaction: t });
      
      item.Product.stock = (item.Product.stock || 0) - item.quantity;
      await item.Product.save({ transaction: t });
    }
    
    await CartItem.destroy({ where: { CartId: cart.id }, transaction: t });
    await t.commit();
    res.status(201).json({ orderId: order.id, total });
  } catch (err) { await t.rollback(); next(err); }
};

const createRazorpayOrder = async (req, res, next) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findByPk(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    const amount = Math.round((order.total + (order.tax||0) + (order.fees||0)) * 100); // paise
    const options = { amount, currency: 'INR', receipt: 'rcpt_' + order.id, payment_capture: 1 };
    const rOrder = await razorpay.orders.create(options);
    order.razorpayOrderId = rOrder.id;
    order.status = 'PAYMENT_PENDING';
    console.log('R', rOrder);
    await order.save();
    //await notificationService.orderCreated(req.user.email, response.id, amount);
    res.json({ razorpayOrder: rOrder });
  } catch (err) { next(err); }
};

const verifyPayment = async (req, res, next) => {
  const crypto = require('crypto');
  try {
    console.log(req.body);
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
    const generated_signature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(razorpay_order_id + '|' + razorpay_payment_id).digest('hex');
    console.log('l', generated_signature);
    if (generated_signature !== razorpay_signature) return res.status(400).json({ message: 'Invalid signature' });
    const order = await Order.findByPk(orderId);
    order.razorpayPaymentId = razorpay_payment_id;
    order.status = 'PAID';
    await order.save();
    res.json({ message: 'Payment verified', orderId: order.id });
  } catch (err) { next(err); }
};

module.exports = { createOrderFromCart, createRazorpayOrder, verifyPayment };
