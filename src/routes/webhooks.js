const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/webhookController');

router.post('/razorpay', express.json({ type: '*/*' }), ctrl.razorpayWebhook);

module.exports = router;
