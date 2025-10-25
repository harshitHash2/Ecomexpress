const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/storeController');
const sp = require('../controllers/storeProductController');
const nearby = require('../controllers/nearbyController');
const { authenticateAdmin } = require('../middleware/auth');

router.post('/', authenticateAdmin, ctrl.create);
router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);
router.post('/:storeId/products', authenticateAdmin, sp.addProducts);
router.post('/nearby', nearby.nearby);

module.exports = router;
