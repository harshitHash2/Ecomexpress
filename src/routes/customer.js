const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/customerAuthController');
const { authenticateCustomer } = require('../middleware/auth');
const controller2 = require('../controllers/contactController');

router.post('/register', ctrl.register);
router.post('/login', ctrl.login);
router.get('/me', authenticateCustomer, ctrl.me);
router.put('/address/:addressId', authenticateCustomer, ctrl.updateAddress);
router.post('/contactme', controller2.sendContact);

module.exports = router;
