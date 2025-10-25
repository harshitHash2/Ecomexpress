const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const { authenticateAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', authenticateAdmin, upload.array('images', 5), ctrl.create);
router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);
router.get("/category/:categoryId", ctrl.listByCategory);

module.exports = router;
