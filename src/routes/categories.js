const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/categoryController');
const { authenticateAdmin } = require('../middleware/auth');

router.post('/', authenticateAdmin, ctrl.create);
router.get('/', authenticateAdmin, ctrl.list);
router.get('/:id', authenticateAdmin, ctrl.getOne);

module.exports = router;
