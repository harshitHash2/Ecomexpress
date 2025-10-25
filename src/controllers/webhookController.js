const { WebhookLog, Order } = require('../models');
const crypto = require('crypto');

const razorpayWebhook = async (req, res, next) => {
  try {
    
    await WebhookLog.create({ provider: 'razorpay', payload: req.body });

    const event = req.body.event;
    if (event === 'payment.captured') {
      const payment = req.body.payload.payment.entity;
      
      const order = await Order.findOne({ where: { razorpayOrderId: payment.order_id } });
      console.log(order);
      if (order) { order.status = 'PAID'; order.razorpayPaymentId = payment.id; await order.save(); }
    }

    
    console.log(event);
    res.json({ ok: true });
  } catch (err) { next(err); }
};

module.exports = { razorpayWebhook };
