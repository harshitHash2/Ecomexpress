const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/cartController');
const { authenticateCustomer } = require('../middleware/auth');

router.use(authenticateCustomer);
router.get('/', ctrl.getCart);
router.post('/add', ctrl.addToCart);
router.put('/item/:itemId', ctrl.updateItem);
router.delete('/item/:itemId', ctrl.removeItem);

module.exports = router;
