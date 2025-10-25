const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/adminAuthController');
const { authenticateAdmin } = require('../middleware/auth');

router.post('/register', ctrl.register);
router.post('/login', ctrl.login);
router.get('/users', authenticateAdmin, ctrl.listUsers);

module.exports = router;
