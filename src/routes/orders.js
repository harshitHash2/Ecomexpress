const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/orderController');
const { authenticateCustomer } = require('../middleware/auth');

router.use(authenticateCustomer);
router.post('/create', ctrl.createOrderFromCart);
router.post('/razorpay/create', ctrl.createRazorpayOrder);
router.post('/razorpay/verify', ctrl.verifyPayment);

module.exports = router;
